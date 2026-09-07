import { NodeId } from "../../core/types";
import { RailPolarity, SchematicKind } from "../types";

/**
 * Which half of a row a hole is in. The two banks are the whole point of a breadboard's electrical
 * model: within a row, columns a-e are one node and f-j are another, and the centre trough means
 * they are *never* connected. Everything in the solver is bank-aware for that reason.
 */
export type BreadboardBank = "left" | "right";

export interface BreadboardBus {
    /** Column key used for holes on this bus, e.g. "bus-l-". */
    id: string;
    polarity: RailPolarity;
    side: BreadboardBank;
    label: string;
}

export interface BreadboardSpec {
    /** Terminal rows, 1-based. Half-size boards have 30, full-size 63. */
    rows: number;
    /** Column keys of the left bank, e.g. ["a","b","c","d","e"]. */
    leftColumns: string[];
    /** Column keys of the right bank, e.g. ["f","g","h","i","j"]. */
    rightColumns: string[];
    buses: BreadboardBus[];
    /** Rows the solver must leave empty — a mounting hole, a pre-wired area. */
    reservedRows?: number[];
}

/** One hole, addressed the way a person reads a breadboard: a column letter and a row number. */
export interface HoleRef {
    col: string;
    row: number;
}

export interface PlacedPin {
    pinId: string;
    label: string;
    netId: string;
    hole: HoleRef;
}

export interface BreadboardPlacement {
    componentId: NodeId;
    designator: string;
    label: string;
    color: string;
    kind: SchematicKind;
    value?: string;
    pins: PlacedPin[];
    /** Seat-0 hole, and the last seat's — the two ends a 3D or 2D renderer draws a body between. */
    from: HoleRef;
    to?: HoleRef;
}

export interface BreadboardJumper {
    id: string;
    from: HoleRef;
    to: HoleRef;
    netId: string;
    color: string;
    /**
     * - `rail` — joins a pin to a bus strip
     * - `bridge` — joins a multi-pin part's own pin row to the row its net owns
     * - `overflow` — joins a net's two row-halves when more than five pins need it
     */
    reason: "rail" | "overflow" | "bridge";
    label?: string;
}

/** A row-half claimed by a net. The unit the solver actually allocates. */
export interface RowAssignment {
    row: number;
    bank: BreadboardBank;
    netId: string;
    netName: string;
    color: string;
}

export type SolverDiagnosticCode =
    | "no-space"
    | "bank-conflict"
    | "unconnected-pin"
    | "dangling-net"
    | "reversed-polarity"
    | "rail-without-bus"
    | "footprint-inferred";

export interface SolverDiagnostic {
    severity: "warning" | "error";
    code: SolverDiagnosticCode;
    message: string;
    netId?: string;
    componentId?: string;
}

/**
 * @typedef {object} BreadboardLayout
 * @description A solved board: where every pin sits, every jumper needed to make the netlist real,
 * and anything the solver could not satisfy. Every array is sorted, and the solve is deterministic,
 * so two runs over the same netlist produce byte-identical JSON.
 */
export interface BreadboardLayout {
    version: 1;
    spec: BreadboardSpec;
    /** Sorted by designator. */
    placements: BreadboardPlacement[];
    /** Sorted by reason, then row, then column. */
    jumpers: BreadboardJumper[];
    /** Sorted by row, then bank. */
    assignments: RowAssignment[];
    diagnostics: SolverDiagnostic[];
}

export interface SolveOptions {
    spec?: BreadboardSpec;
    /** Blank rows left between placement groups. Defaults to 1. */
    gapRows?: number;
    /** First row to place into. Defaults to 1. */
    startRow?: number;
    /**
     * Give each net its own row and join a multi-pin part's pin rows to them with jumpers, instead
     * of letting the net share the pin's own row. Defaults to true — it costs jumpers but keeps the
     * rows around an IC free, which is what a hand-built board does.
     */
    bridgeIcPins?: boolean;
    railColors?: Record<RailPolarity, string>;
}

/** Thrown only for a malformed board spec or a netlist that references a component that does not exist. Capacity failures are reported as diagnostics instead. */
export class BreadboardSolverError extends Error {}

/** Whether the solver satisfied everything. Warnings are fine; errors mean part of the board is unplaced. */
export const isSolved = (layout: BreadboardLayout): boolean =>
    !layout.diagnostics.some((d) => d.severity === "error");
