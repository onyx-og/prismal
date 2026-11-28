import { Connector } from "../core/types";
import { Net, SchematicComponent } from "./types";
/**
 * Renders a net as connectors so the existing edge machinery can draw it: a star from `pins[0]` out
 * to every other pin. The centre carries no electrical meaning — it is picked only because a
 * `Connector` needs a source — so never read direction back off these.
 *
 * Ids are `${net.id}:${i}`, which keeps them stable across redraws and lets `connectorsToNets`
 * recognise its own output.
 */
export declare const netToConnectors: (net: Net) => Connector[];
/** Every net's connectors, flattened — what `<Schematic>` hands to the engine. */
export declare const netsToConnectors: (nets: Net[]) => Connector[];
/** Maps `"<nodeId>.<pointId>"` to the id of the net that pin belongs to. Built fresh; never stored on the pin. */
export declare const indexNetsByPin: (nets: Net[]) => Map<string, string>;
/** The net a given pin belongs to, or undefined when it is unconnected. */
export declare const netAtPin: (nets: Net[], nodeId: string, pointId: string) => Net | undefined;
/**
 * Groups connectors into nets by transitive closure over shared pins: anything reachable through a
 * chain of connectors is one electrical node, which is what makes drawing a wire between two
 * already-connected parts merge their nets rather than create a parallel one.
 *
 * `previous` is used to keep a net's identity (its id, name, rail and colour) when its pin set is
 * unchanged. Without it every redraw would renumber the netlist, and since the breadboard solver
 * orders by net name, a renumber would silently reshuffle a solved board.
 */
export declare const connectorsToNets: (connectors: readonly Connector[], components: readonly SchematicComponent<any>[], previous?: readonly Net[]) => Net[];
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
export declare const validateNetlist: (components: readonly SchematicComponent<any>[], nets: readonly Net[]) => NetlistIssue[];
