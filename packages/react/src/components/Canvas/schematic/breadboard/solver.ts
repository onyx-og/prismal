import { BreadboardFootprint, Net, SchematicComponent, pinKey } from "../types";
import { indexNetsByPin } from "../netlist";
import {
    BreadboardBank, BreadboardBus, BreadboardJumper, BreadboardLayout, BreadboardPlacement,
    BreadboardSolverError, BreadboardSpec, HoleRef, PlacedPin, RowAssignment, SolveOptions,
    SolverDiagnostic,
} from "./types";
import { assertSpec, bankOf, columnsOf, STANDARD_BREADBOARD } from "./spec";

const DEFAULT_RAIL_COLORS = { positive: "#FF4D4D", negative: "#2a2f36" } as const;
const DEFAULT_NET_COLOR = "#3498DB";
const DEFAULT_PART_COLOR = "#7F8C8D";

/** Orders R2 before R10 — a plain string sort would not, and the solve order decides the layout. */
const naturalCompare = (a: string, b: string): number =>
    a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" });

const rowKey = (bank: BreadboardBank, row: number) => `${bank}:${row}`;
const holeKey = (hole: HoleRef) => `${hole.col}${hole.row}`;

/** Fills in a footprint for a part that didn't declare one, from its pin count alone. */
const inferFootprint = (component: SchematicComponent<any>): BreadboardFootprint => ({
    leadSpan: Math.max(1, component.pins.length - 1),
    mount: component.pins.length === 2 ? "axial" : "inline",
    bank: "either",
});

/** A part's pins in physical seat order — the order they sit on the package, not the order they were declared. */
const seatedPins = (component: SchematicComponent<any>) =>
    component.pins
        .map((pin, index) => ({ pin, seat: pin.seat ?? index }))
        .sort((a, b) => a.seat - b.seat);

/**
 * @function solveBreadboard
 * @description Assigns every pin of a netlist to a physical breadboard hole, adding the jumpers
 * needed to make the netlist real, and reports anything it could not satisfy.
 *
 * The solve is deterministic: components are walked in a stable order, every "first available" scan
 * runs low row to high row and left bank to right, and nothing consults a clock or a random source.
 * Two runs over the same netlist produce byte-identical output, which is what makes a solved board
 * safe to commit and diff.
 *
 * Capacity failures do not throw — a board that places twelve of fourteen parts plus a diagnostic
 * saying why the other two didn't fit is directly renderable, and far more useful to a UI than an
 * exception. `BreadboardSolverError` is reserved for a malformed spec or a netlist that names a
 * component which does not exist.
 */
export const solveBreadboard = (
    components: readonly SchematicComponent<any>[],
    nets: readonly Net[],
    options: SolveOptions = {},
): BreadboardLayout => {
    const spec: BreadboardSpec = options.spec ?? STANDARD_BREADBOARD;
    const fail = (message: string): never => { throw new BreadboardSolverError(message); };
    assertSpec(spec, fail);

    const {
        gapRows = 1,
        startRow = 1,
        bridgeIcPins = true,
        railColors = DEFAULT_RAIL_COLORS,
    } = options;

    const diagnostics: SolverDiagnostic[] = [];
    const warn = (code: SolverDiagnostic["code"], message: string, extra: Partial<SolverDiagnostic> = {}) =>
        diagnostics.push({ severity: "warning", code, message, ...extra });
    const error = (code: SolverDiagnostic["code"], message: string, extra: Partial<SolverDiagnostic> = {}) =>
        diagnostics.push({ severity: "error", code, message, ...extra });

    /* ── 1. Normalize and validate ──────────────────────────────────────────────────────────── */

    const byId = new Map(components.map((c) => [c.id, c]));
    nets.forEach((net) => {
        net.pins.forEach((pin) => {
            if (!byId.has(pin.nodeId)) {
                fail(`Net ${net.name} references component ${pin.nodeId}, which is not in the netlist.`);
            }
        });
    });

    const footprints = new Map<string, BreadboardFootprint>();
    const ordered = [...components].sort((a, b) => naturalCompare(a.designator, b.designator));
    ordered.forEach((component) => {
        if (component.footprint) {
            footprints.set(component.id, component.footprint);
        } else {
            footprints.set(component.id, inferFootprint(component));
            warn("footprint-inferred", `${component.designator} has no footprint; inferred one from its ${component.pins.length} pins.`, { componentId: component.id });
        }
    });

    const pinNet = indexNetsByPin(nets as Net[]);
    const netById = new Map(nets.map((n) => [n.id, n]));
    const netOf = (componentId: string, pinId: string): Net | undefined => {
        const id = pinNet.get(pinKey(componentId, pinId));
        return id ? netById.get(id) : undefined;
    };

    ordered.forEach((component) => {
        component.pins.forEach((pin) => {
            if (!pinNet.has(pinKey(component.id, pin.id))) {
                warn("unconnected-pin", `${component.designator} pin ${pin.label} is on no net; it will be seated but wired to nothing.`, { componentId: component.id });
            }
        });
    });

    nets.forEach((net) => {
        if (net.pins.length < 2 && !net.rail) {
            const sole = net.pins[0] && byId.get(net.pins[0].nodeId);
            if (!sole || sole.kind !== "test-point") {
                warn("dangling-net", `Net ${net.name} has fewer than two pins.`, { netId: net.id });
            }
        }
    });

    /* ── 2. Rail nets take a bus, not a terminal row ────────────────────────────────────────── */

    const sortedNets = [...nets].sort((a, b) => {
        const rail = Number(!a.rail) - Number(!b.rail);
        return rail !== 0 ? rail : naturalCompare(a.name, b.name);
    });

    const railBus = new Map<string, BreadboardBus>();
    sortedNets.filter((net) => net.rail).forEach((net) => {
        const candidates = spec.buses.filter((bus) => bus.polarity === net.rail);
        if (candidates.length === 0) {
            error("rail-without-bus", `Net ${net.name} is a ${net.rail} rail but the board has no ${net.rail} bus.`, { netId: net.id });
            return;
        }
        // Prefer the side its parts already lean toward, so rail jumpers stay short.
        const votes = new Map<BreadboardBank, number>();
        net.pins.forEach((pin) => {
            const bank = footprints.get(pin.nodeId)?.bank;
            if (bank === "left" || bank === "right") votes.set(bank, (votes.get(bank) ?? 0) + 1);
        });
        const preferred = [...votes.entries()].sort((a, b) => b[1] - a[1])[0]?.[0];
        railBus.set(net.id, candidates.find((bus) => bus.side === preferred) ?? candidates[0]);
    });

    /* ── 3. Board state ─────────────────────────────────────────────────────────────────────── */

    const reserved = new Set(spec.reservedRows ?? []);
    /** Which net owns each row-half. A row-half is the unit of allocation: five holes, one node. */
    const assignments = new Map<string, RowAssignment>();
    /** Every row-half a net owns. More than one means jumpers join them. */
    const netRows = new Map<string, RowAssignment[]>();
    const occupied = new Set<string>();
    const jumpers: BreadboardJumper[] = [];
    /**
     * Row-halves taken by a multi-pin package's own pins. The rows beside a TO-220 or a DIP body are
     * awkward to reach and quickly become crowded, so other parts avoid them when their net owns a
     * bridged row elsewhere — which is the entire reason `bridgeIcPins` allocates one.
     */
    const bodyRows = new Set<string>();

    const colorOf = (net: Net) => net.color ?? (net.rail ? railColors[net.rail] : DEFAULT_NET_COLOR);

    const rowFree = (bank: BreadboardBank, row: number) =>
        row >= 1 && row <= spec.rows && !reserved.has(row) && !assignments.has(rowKey(bank, row));

    const claimRow = (bank: BreadboardBank, row: number, net: Net): RowAssignment => {
        const assignment: RowAssignment = {
            row, bank, netId: net.id, netName: net.name, color: colorOf(net),
        };
        assignments.set(rowKey(bank, row), assignment);
        if (!netRows.has(net.id)) netRows.set(net.id, []);
        netRows.get(net.id)!.push(assignment);
        return assignment;
    };

    /** The lowest free row at or after `from` in this bank, or undefined when the board is full. */
    const nextFreeRow = (bank: BreadboardBank, from: number): number | undefined => {
        for (let row = Math.max(1, from); row <= spec.rows; row++) {
            if (rowFree(bank, row)) return row;
        }
        return undefined;
    };

    /** The free row nearest `near` in this bank, searching outward — used to keep a part's leads close. */
    const nearestFreeRow = (bank: BreadboardBank, near: number, preferAfter = true): number | undefined => {
        for (let delta = 0; delta <= spec.rows; delta++) {
            const first = preferAfter ? near + delta : near - delta;
            const second = preferAfter ? near - delta : near + delta;
            if (rowFree(bank, first)) return first;
            if (delta > 0 && rowFree(bank, second)) return second;
        }
        return undefined;
    };

    /** The first unoccupied hole of a row-half, or undefined when all five are taken. */
    const freeHole = (assignment: RowAssignment): HoleRef | undefined => {
        for (const col of columnsOf(spec, assignment.bank)) {
            const hole = { col, row: assignment.row };
            if (!occupied.has(holeKey(hole))) return hole;
        }
        return undefined;
    };

    /**
     * A free hole on one of the net's row-halves, claiming another row when they are all full.
     *
     * Five holes per row-half is a hard physical limit, so a net with more pins than that genuinely
     * has to span two rows. How they are joined depends on the net: a *rail* net is already joined by
     * its bus strip, so a second row costs nothing but its own rail jumper, while a *signal* net has
     * to be stitched together explicitly with an overflow jumper.
     */
    const holeForNet = (net: Net, prefer: BreadboardBank, near?: number): HoleRef | undefined => {
        const rows = netRows.get(net.id) ?? [];
        const rank = (a: RowAssignment) =>
            Number(a.bank === prefer) * 2 + Number(!bodyRows.has(rowKey(a.bank, a.row)));
        const search = [...rows].sort((a, b) => rank(b) - rank(a));
        for (const assignment of search) {
            const hole = freeHole(assignment);
            if (hole) return hole;
        }

        const anchor = rows[rows.length - 1];
        const bank = anchor?.bank ?? prefer;
        const from = near ?? anchor?.row ?? cursor;
        const row = rows.length ? nearestFreeRow(bank, from + 1) : nearestFreeRow(bank, from);
        if (row === undefined) {
            error("no-space", `Net ${net.name} needs a row but bank ${bank} is full.`, { netId: net.id });
            return undefined;
        }

        const extra = claimRow(bank, row, net);
        if (anchor && !net.rail) {
            // Only a signal net needs stitching; a rail net is already common through its bus.
            const to = freeHole(extra)!;
            jumpers.push({
                id: `J_OVF_${net.name}_${row}`,
                from: firstHole(anchor), to, netId: net.id, color: colorOf(net), reason: "overflow",
                label: net.name,
            });
            occupied.add(holeKey(to));
        }
        return freeHole(extra);
    };

    /** A row-half's first hole, occupied or not — where a jumper lands rather than a lead. */
    const firstHole = (assignment: RowAssignment): HoleRef => ({
        col: columnsOf(spec, assignment.bank)[0],
        row: assignment.row,
    });

    /** Claims a row-half for a net that has none yet, near `near` when there is somewhere to be near. */
    const ensureNetRow = (net: Net, bank: BreadboardBank, near?: number): RowAssignment | undefined => {
        const existing = netRows.get(net.id);
        if (existing && existing.length) return existing[0];
        const row = near !== undefined ? nearestFreeRow(bank, near) : nextFreeRow(bank, startRow);
        if (row === undefined) {
            error("no-space", `No free row in bank ${bank} for net ${net.name}.`, { netId: net.id });
            return undefined;
        }
        return claimRow(bank, row, net);
    };

    const take = (hole: HoleRef): HoleRef => {
        occupied.add(holeKey(hole));
        return hole;
    };

    /* ── 4. Order components so the board reads like the circuit ────────────────────────────── */

    // Parts that share a net are adjacent; walking from the pin-richest part outward in seat order
    // keeps a regulator and its own feedback divider together instead of scattering them by name.
    const adjacency = new Map<string, string[]>();
    ordered.forEach((c) => adjacency.set(c.id, []));
    nets.forEach((net) => {
        if (net.rail) return; // A rail touches everything; it would collapse the whole graph into one blob.
        const ids = [...new Set(net.pins.map((p) => p.nodeId))].sort(naturalCompare);
        ids.forEach((a) => ids.forEach((b) => { if (a !== b) adjacency.get(a)?.push(b); }));
    });

    const walked: SchematicComponent<any>[] = [];
    const seen = new Set<string>();
    const seeds = [...ordered].sort((a, b) => {
        const pins = b.pins.length - a.pins.length;
        return pins !== 0 ? pins : naturalCompare(a.designator, b.designator);
    });
    seeds.forEach((seed) => {
        if (seen.has(seed.id)) return;
        const stack = [seed.id];
        while (stack.length) {
            const id = stack.shift()!;
            if (seen.has(id)) continue;
            seen.add(id);
            const component = byId.get(id);
            if (component) walked.push(component);
            const neighbours = [...new Set(adjacency.get(id) ?? [])]
                .filter((n) => !seen.has(n))
                .sort((a, b) => naturalCompare(byId.get(a)?.designator ?? a, byId.get(b)?.designator ?? b));
            stack.unshift(...neighbours);
        }
    });

    /* ── 5. Place ───────────────────────────────────────────────────────────────────────────── */

    let cursor = startRow;
    const placedPins = new Map<string, PlacedPin[]>();

    const bankFor = (footprint: BreadboardFootprint): BreadboardBank =>
        footprint.bank === "left" ? "left" : "right";

    const inline = walked.filter((c) => footprints.get(c.id)!.mount === "inline" || c.pins.length > 2);
    const axial = walked.filter((c) => !inline.includes(c) && c.pins.length === 2);
    const single = walked.filter((c) => !inline.includes(c) && c.pins.length === 1);

    // 5a. Multi-pin inline parts first: they need a run of consecutive rows in one bank, which is the
    // hardest constraint to satisfy, so they get first pick of the board.
    inline.forEach((component) => {
        const footprint = footprints.get(component.id)!;
        const bank = bankFor(footprint);
        const seats = seatedPins(component);
        const span = seats.length;

        let start: number | undefined;
        for (let candidate = cursor; candidate + span - 1 <= spec.rows; candidate++) {
            let ok = true;
            for (let k = 0; k < span; k++) if (!rowFree(bank, candidate + k)) { ok = false; break; }
            if (ok) { start = candidate; break; }
        }

        if (start === undefined) {
            error("no-space", `${component.designator} needs ${span} consecutive free rows in bank ${bank}; none remain.`, { componentId: component.id });
            return;
        }

        const pins: PlacedPin[] = [];
        seats.forEach(({ pin }, k) => {
            const row = start! + k;
            const net = netOf(component.id, pin.id);
            if (!net) {
                // Unconnected pin: still seated, so the part is physically placed correctly.
                const hole = take({ col: columnsOf(spec, bank)[0], row });
                pins.push({ pinId: pin.id, label: pin.label, netId: "", hole });
                return;
            }
            const assignment = claimRow(bank, row, net);
            bodyRows.add(rowKey(bank, row));
            const seat = freeHole(assignment);
            if (!seat) {
                error("no-space", `${component.designator} pin ${pin.label} has no free hole on row ${row}.`, { componentId: component.id });
                return;
            }
            const hole = take(seat);
            pins.push({ pinId: pin.id, label: pin.label, netId: net.id, hole });

            // Give a signal net its own row further down and bridge to it, so the rows beside the
            // package body stay clear for the parts that hang off it. A rail net needs no such row:
            // it reaches the bus straight from this pin's row.
            if (bridgeIcPins && !net.rail) {
                const bridgeRow = nextFreeRow(bank, start! + span + gapRows);
                if (bridgeRow !== undefined) {
                    const target = claimRow(bank, bridgeRow, net);
                    jumpers.push({
                        id: `J_${component.designator}_${pin.label}`,
                        from: hole,
                        to: firstHole(target),
                        netId: net.id,
                        color: colorOf(net),
                        reason: "bridge",
                        label: net.name,
                    });
                    take(firstHole(target));
                }
            }
        });

        placedPins.set(component.id, pins);
        cursor = start + span + gapRows;
    });

    // 5b. Two-terminal parts span the rows their two nets already own, claiming a row for whichever
    // net does not have one yet — which is what lands a divider resistor directly below the output
    // pin it hangs from.
    axial.forEach((component) => {
        const footprint = footprints.get(component.id)!;
        const bank = bankFor(footprint);
        const seats = seatedPins(component);
        const nets2 = seats.map(({ pin }) => netOf(component.id, pin.id));

        nets2.forEach((net, i) => {
            if (!net || net.rail) return;
            if (netRows.has(net.id)) return;
            const other = nets2[1 - i];
            const anchor = other && netRows.get(other.id)?.[0];
            ensureNetRow(net, bank, anchor ? anchor.row + footprint.leadSpan : cursor);
        });

        const pins: PlacedPin[] = [];
        seats.forEach(({ pin }, k) => {
            const net = nets2[k];
            if (!net) {
                const row = nextFreeRow(bank, cursor) ?? spec.rows;
                pins.push({ pinId: pin.id, label: pin.label, netId: "", hole: take({ col: columnsOf(spec, bank)[0], row }) });
                return;
            }
            // A rail pin still needs a row to sit in before it can jumper across to the bus.
            const hole = holeForNet(net, bank, net.rail ? cursor : undefined);
            if (!hole) return;
            pins.push({ pinId: pin.id, label: pin.label, netId: net.id, hole: take(hole) });
        });

        if (footprint.polarised && pins.length === 2 && pins[0].hole.row > pins[1].hole.row) {
            warn("reversed-polarity", `${component.designator} is polarised but its seat-0 lead sits above seat-1 (rows ${pins[0].hole.row} and ${pins[1].hole.row}).`, { componentId: component.id });
        }

        placedPins.set(component.id, pins);
        cursor = Math.max(cursor, ...pins.map((p) => p.hole.row)) + gapRows;
    });

    // 5c. Single-pin markers — test points, supply flags.
    single.forEach((component) => {
        const footprint = footprints.get(component.id)!;
        const bank = bankFor(footprint);
        const { pin } = seatedPins(component)[0];
        const net = netOf(component.id, pin.id);
        if (!net) {
            placedPins.set(component.id, []);
            return;
        }
        const hole = holeForNet(net, bank, cursor);
        if (!hole) return;
        placedPins.set(component.id, [{ pinId: pin.id, label: pin.label, netId: net.id, hole: take(hole) }]);
    });

    /* ── 6. Rail jumpers ────────────────────────────────────────────────────────────────────── */

    // Every hole sitting on a rail net gets wired across to its bus at the same row.
    const railJumpers: BreadboardJumper[] = [];
    ordered.forEach((component) => {
        (placedPins.get(component.id) ?? []).forEach((placed) => {
            const net = placed.netId ? netById.get(placed.netId) : undefined;
            const bus = net && railBus.get(net.id);
            if (!net || !bus) return;
            railJumpers.push({
                id: `J_${net.name}_${placed.hole.col}${placed.hole.row}`,
                from: placed.hole,
                to: { col: bus.id, row: placed.hole.row },
                netId: net.id,
                color: colorOf(net),
                reason: "rail",
                label: net.name,
            });
        });
    });

    /* ── 7. Emit ────────────────────────────────────────────────────────────────────────────── */

    const placements: BreadboardPlacement[] = ordered
        .filter((component) => (placedPins.get(component.id) ?? []).length > 0)
        .map((component) => {
            const pins = placedPins.get(component.id)!;
            return {
                componentId: component.id,
                designator: component.designator,
                label: component.value ? `${component.designator} ${component.value}` : component.designator,
                color: component.color ?? DEFAULT_PART_COLOR,
                kind: component.kind,
                value: component.value,
                pins,
                from: pins[0].hole,
                to: pins.length > 1 ? pins[pins.length - 1].hole : undefined,
            };
        });

    const reasonOrder = { rail: 0, bridge: 1, overflow: 2 } as const;
    const allJumpers = [...jumpers, ...railJumpers].sort((a, b) =>
        reasonOrder[a.reason] - reasonOrder[b.reason]
        || a.from.row - b.from.row
        || a.from.col.localeCompare(b.from.col));

    const allAssignments = [...assignments.values()].sort((a, b) =>
        a.row - b.row || a.bank.localeCompare(b.bank));

    return Object.freeze({
        version: 1 as const,
        spec,
        placements,
        jumpers: allJumpers,
        assignments: allAssignments,
        diagnostics,
    });
};

export { bankOf, columnsOf };
