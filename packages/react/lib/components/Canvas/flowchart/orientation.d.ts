import { ShapeRotation } from "../core/types";
/** Direction the diagram flows in. "portrait" lays out top-to-bottom; "landscape" left-to-right. */
export type CanvasOrientation = "portrait" | "landscape";
/** The direction a diagram (or a single node's ports) flows in — see `CanvasOrientation`. */
export type FlowDirection = "vertical" | "horizontal";
/** The context every flowchart kind is rendered and ported against. */
export interface FlowchartContext {
    flow: FlowDirection;
}
export declare const flowOf: (orientation: CanvasOrientation) => FlowDirection;
/**
 * Which `rotation` makes each rotation-aware kind's ports match "vertical" (top-to-bottom) vs.
 * "horizontal" (left-to-right) flow — used to pick a default automatically when a node doesn't set
 * its own `rotation`. Each kind's `rotation: 0` is whatever orientation it happened to be authored
 * in (control/loop/end: vertical; union: horizontal), so the two flow directions land on different
 * rotation values per kind — this table is where that mapping is recorded.
 */
export declare const FLOW_ROTATION: Record<string, Record<FlowDirection, ShapeRotation>>;
/**
 * A rotation hook for `NodeKindDefinition.rotation`: the node's own `rotation` when it sets one,
 * otherwise this kind's default for the diagram's current flow direction.
 */
export declare const flowRotation: (kind: string) => (node: {
    rotation?: ShapeRotation;
}, ctx: FlowchartContext) => ShapeRotation;
