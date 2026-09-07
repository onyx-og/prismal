import { Connector, ConnectorEndpoint, destinationList } from "../core/types";
import { Net, SchematicComponent, pinKey } from "./types";

/**
 * Renders a net as connectors so the existing edge machinery can draw it: a star from `pins[0]` out
 * to every other pin. The centre carries no electrical meaning — it is picked only because a
 * `Connector` needs a source — so never read direction back off these.
 *
 * Ids are `${net.id}:${i}`, which keeps them stable across redraws and lets `connectorsToNets`
 * recognise its own output.
 */
export const netToConnectors = (net: Net): Connector[] => {
    if (net.pins.length < 2) return [];
    const [hub, ...rest] = net.pins;
    return [{
        id: `${net.id}:0`,
        sourcePoint: hub,
        destinationPoints: rest,
        label: net.name,
    }];
};

/** Every net's connectors, flattened — what `<Schematic>` hands to the engine. */
export const netsToConnectors = (nets: Net[]): Connector[] => nets.flatMap(netToConnectors);

/** Maps `"<nodeId>.<pointId>"` to the id of the net that pin belongs to. Built fresh; never stored on the pin. */
export const indexNetsByPin = (nets: Net[]): Map<string, string> => {
    const index = new Map<string, string>();
    nets.forEach((net) => {
        net.pins.forEach((pin) => index.set(pinKey(pin.nodeId, pin.pointId), net.id));
    });
    return index;
};

/** The net a given pin belongs to, or undefined when it is unconnected. */
export const netAtPin = (nets: Net[], nodeId: string, pointId: string): Net | undefined =>
    nets.find((net) => net.pins.some((p) => p.nodeId === nodeId && p.pointId === pointId));

/** Disjoint-set over pin keys — two pins joined by any connector end up in one net. */
class UnionFind {
    private parent = new Map<string, string>();

    find(key: string): string {
        const seen = this.parent.get(key);
        if (seen === undefined) {
            this.parent.set(key, key);
            return key;
        }
        if (seen === key) return key;
        const root = this.find(seen);
        this.parent.set(key, root);
        return root;
    }

    union(a: string, b: string): void {
        const [ra, rb] = [this.find(a), this.find(b)];
        if (ra !== rb) this.parent.set(ra, rb);
    }
}

/**
 * Groups connectors into nets by transitive closure over shared pins: anything reachable through a
 * chain of connectors is one electrical node, which is what makes drawing a wire between two
 * already-connected parts merge their nets rather than create a parallel one.
 *
 * `previous` is used to keep a net's identity (its id, name, rail and colour) when its pin set is
 * unchanged. Without it every redraw would renumber the netlist, and since the breadboard solver
 * orders by net name, a renumber would silently reshuffle a solved board.
 */
export const connectorsToNets = (
    connectors: readonly Connector[],
    components: readonly SchematicComponent<any>[],
    previous: readonly Net[] = [],
): Net[] => {
    const valid = new Set<string>();
    components.forEach((component) => {
        component.pins.forEach((pin) => valid.add(pinKey(component.id, pin.id)));
    });

    const dsu = new UnionFind();
    const endpoints = new Map<string, ConnectorEndpoint>();
    const note = (endpoint: ConnectorEndpoint) => {
        const key = pinKey(endpoint.nodeId, endpoint.pointId);
        if (!valid.has(key)) return undefined;
        endpoints.set(key, endpoint);
        return key;
    };

    connectors.forEach((connector) => {
        const source = note(connector.sourcePoint);
        destinationList(connector).forEach((destination) => {
            const target = note(destination);
            if (source && target) dsu.union(source, target);
        });
    });

    // Sorted so the grouping — and therefore any name we have to invent — is deterministic.
    const keys = [...endpoints.keys()].sort();
    const groups = new Map<string, string[]>();
    keys.forEach((key) => {
        const root = dsu.find(key);
        if (!groups.has(root)) groups.set(root, []);
        groups.get(root)!.push(key);
    });

    const previousBySignature = new Map<string, Net>();
    previous.forEach((net) => {
        previousBySignature.set(
            net.pins.map((p) => pinKey(p.nodeId, p.pointId)).sort().join("|"),
            net,
        );
    });

    let invented = 0;
    return [...groups.values()].map((group) => {
        const signature = [...group].sort().join("|");
        const carried = previousBySignature.get(signature);
        const pins = group.map((key) => endpoints.get(key)!);
        if (carried) return { ...carried, pins };
        invented += 1;
        return { id: `net-${invented}`, name: `N${invented}`, pins };
    });
};

export interface NetlistIssue {
    severity: "warning" | "error";
    code: "unconnected-pin" | "dangling-net" | "duplicate-designator" | "pin-not-found";
    message: string;
    componentId?: string;
    netId?: string;
}

/**
 * Structural checks over a netlist — not electrical rules. Reports rather than throws, so a
 * half-drawn schematic still renders while it is being worked on.
 */
export const validateNetlist = (
    components: readonly SchematicComponent<any>[],
    nets: readonly Net[],
): NetlistIssue[] => {
    const issues: NetlistIssue[] = [];
    const byPin = indexNetsByPin(nets as Net[]);

    const seen = new Map<string, string>();
    components.forEach((component) => {
        const clash = seen.get(component.designator);
        if (clash) {
            issues.push({
                severity: "error",
                code: "duplicate-designator",
                message: `Designator ${component.designator} is used by both ${clash} and ${component.id}.`,
                componentId: component.id,
            });
        } else {
            seen.set(component.designator, component.id);
        }

        component.pins.forEach((pin) => {
            if (!byPin.has(pinKey(component.id, pin.id))) {
                issues.push({
                    severity: "warning",
                    code: "unconnected-pin",
                    message: `${component.designator} pin ${pin.label} is not on any net.`,
                    componentId: component.id,
                });
            }
        });
    });

    const componentIds = new Set(components.map((c) => c.id));
    nets.forEach((net) => {
        net.pins.forEach((pin) => {
            if (!componentIds.has(pin.nodeId)) {
                issues.push({
                    severity: "error",
                    code: "pin-not-found",
                    message: `Net ${net.name} references component ${pin.nodeId}, which does not exist.`,
                    netId: net.id,
                });
            }
        });
        // A rail net legitimately has one pin per branch and is joined by the bus, so it is exempt.
        if (net.pins.length < 2 && !net.rail) {
            issues.push({
                severity: "warning",
                code: "dangling-net",
                message: `Net ${net.name} has fewer than two pins.`,
                netId: net.id,
            });
        }
    });

    return issues;
};
