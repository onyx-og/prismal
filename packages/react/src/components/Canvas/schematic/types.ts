import { CanvasNode, ConnectionPointSide, ConnectorEndpoint, ShapeRotation } from "../core/types";

/** Which bus strip a net belongs on. A boolean "is a rail" can't say *which* rail, so this names it. */
export type RailPolarity = "positive" | "negative";

/**
 * @typedef {object} Net
 * @description A set of pins that are electrically one node. A net has no direction — there is no
 * source and no destination, only pins that are joined — which is why it is its own entity rather
 * than a `Connector`. Connectors are a *rendering projection* of a net (see `netToConnectors`).
 */
export interface Net {
    id: string;
    /** Display name — GND, VIN, U1_OUT. This is the token the breadboard table prints. */
    name: string;
    /** Every pin joined by this net. Order carries no meaning. */
    pins: ConnectorEndpoint[];
    /** Set on nets that must land on a bus strip instead of a terminal row. */
    rail?: RailPolarity;
    /** Rendering hint only — wire colour on the canvas and in the breadboard table. */
    color?: string;
}

export type PinRole = "passive" | "input" | "output" | "power" | "ground";

/**
 * @typedef {object} ComponentPin
 * @description One terminal of a component. Note there is no `netId` here: `Net.pins` is the single
 * source of truth for connectivity, and the reverse index is derived on demand by `indexNetsByPin`.
 * Storing it on both sides would let them disagree after any edit.
 */
export interface ComponentPin {
    /** Stable within its component — this is the `pointId` a `ConnectorEndpoint` refers to. */
    id: string;
    /** Silkscreen name: "1".."14", "A"/"K", "ADJ"/"OUT"/"IN". */
    label: string;
    role?: PinRole;
    /** Which side of the symbol the pin's stub leaves from. */
    side: ConnectionPointSide;
    /** Position along that side, 0-1. Auto-distributed among same-side pins when omitted. */
    offset?: number;
    /**
     * Physical seat on the package, 0-based, counted along the footprint's `leadSpan`. Defaults to
     * the pin's index in `pins`. This — not `id` — is what the breadboard solver places on a row.
     */
    seat?: number;
}

export type SchematicKind = "resistor" | "capacitor" | "diode" | "ic" | "rail" | "test-point";

/**
 * @typedef {object} BreadboardFootprint
 * @description How a component physically sits on a breadboard. Distinct from how its symbol is
 * drawn: `mount` decides which holes its leads can occupy, `leadSpan` how far apart they are.
 */
export interface BreadboardFootprint {
    /** Rows the package spans, seat 0 to last seat. A 0.1in-pitch inline part is `pins.length - 1`. */
    leadSpan: number;
    /**
     * - `inline` — every pin on its own consecutive row, one column bank (TO-220, SIP)
     * - `axial` — exactly two pins, one at each end of `leadSpan` (resistor, capacitor, diode)
     * - `dip` — pins paired across the centre trough: even seats on the left bank, odd on the right
     */
    mount: "inline" | "axial" | "dip";
    /** Which bank the solver should prefer. Defaults to "either". */
    bank?: "left" | "right" | "either";
    /** Rows the body physically covers, and which therefore can't host another lead. Defaults to `leadSpan + 1`. */
    keepOut?: number;
    /** Polarised parts must not be reversed — the solver keeps seat 0 on the lower row. */
    polarised?: boolean;
}

/**
 * @typedef {object} SchematicComponent
 * @description A part on a schematic. `pins` is the domain model; the engine's `ports` are derived
 * from it by the kind's `ports()` callback — never set `ports` on a schematic component directly, or
 * the two will fork.
 */
export interface SchematicComponent<TData = unknown> extends CanvasNode<TData> {
    kind: SchematicKind;
    /** Reference designator: R1, C3, U1. Unique within a schematic. */
    designator: string;
    /** Printed value: "240R", "100nF", "LM317". */
    value?: string;
    pins: ComponentPin[];
    footprint?: BreadboardFootprint;
    /**
     * Quarter-turns clockwise applied to both the symbol and its pins, so a two-terminal part can
     * stand vertically without redeclaring which side each pin is on.
     *
     * A schematic rotates per *part* — unlike a flowchart, where one `orientation` turns every
     * rotation-aware node at once, because a circuit has no single direction of flow.
     *
     * Rotating swaps the part's effective footprint: give a vertical part a tall `width`/`height`
     * box, since the box is not rotated with it.
     */
    rotation?: ShapeRotation;
    /** Symbol tint, and the colour this part gets in the breadboard table. */
    color?: string;
}

/** The context every schematic kind is rendered and ported against. */
export interface SchematicContext {
    /** The current netlist, so a symbol can label the net at each of its pins. */
    nets: Net[];
    /** Whether to draw each pin's net name beside it. */
    showNetLabels?: boolean;
}

/** Key identifying one pin of one component, used to index nets by pin. */
export const pinKey = (nodeId: string, pointId: string): string => `${nodeId}.${pointId}`;
