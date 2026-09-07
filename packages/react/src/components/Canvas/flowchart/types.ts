import { CanvasNode, NodeInput, ShapeRotation } from "../core/types";

export type FlowchartKind = "circle" | "rectangle" | "control" | "union" | "loop" | "end";

/**
 * @typedef {object} FlowchartBase
 * @description Fields shared by every flowchart node, on top of the engine's own `CanvasNode`.
 */
export interface FlowchartBase<TData = unknown> extends CanvasNode<TData> {
    kind: FlowchartKind;
    /**
     * Rotates this node's ports (and, for the kinds that draw one, its glyph) from the kind's own
     * authored default. Left unset, the diagram picks it from its `orientation` — set it only to
     * override that per-node.
     */
    rotation?: ShapeRotation;
}

export interface CircleNode<TData = unknown> extends FlowchartBase<TData> {
    kind: "circle";
}

export type RectangleVariant = "sharp" | "rounded" | "pill";

export interface RectangleNode<TData = unknown> extends FlowchartBase<TData> {
    kind: "rectangle";
    variant?: RectangleVariant;
    /** Overrides the corner radius implied by `variant`, in px. */
    borderRadius?: number;
}

/** A branching / decision node, e.g. an "if" — one input, two outputs. */
export interface ControlNode<TData = unknown> extends FlowchartBase<TData> {
    kind: "control";
    /** Labels for the two outputs, in [truthy, falsy] order. Defaults to ["Yes", "No"]. */
    branches?: [string, string];
}

/** A converge node — multiple inputs, one output. */
export interface UnionNode<TData = unknown> extends FlowchartBase<TData> {
    kind: "union";
    /** Number of labeled input ports to render, spread evenly along the input side. Defaults to 2. */
    inputs?: number;
}

export type LoopMode = "do-while" | "foreach";

export interface LoopNode<TData = unknown> extends FlowchartBase<TData> {
    kind: "loop";
    mode: LoopMode;
}

/** A terminal node — one input, no outputs. */
export interface EndNode<TData = unknown> extends FlowchartBase<TData> {
    kind: "end";
}

export type FlowchartNode<TData = unknown> =
    | CircleNode<TData>
    | RectangleNode<TData>
    | ControlNode<TData>
    | UnionNode<TData>
    | LoopNode<TData>
    | EndNode<TData>;

/** A flowchart node in either spelling — what Canvas and Diagram accept as input. */
export type FlowchartNodeInput<TData = unknown> = NodeInput<FlowchartNode<TData>>;
