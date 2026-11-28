import { CanvasPreset } from "../core/preset";
import { FlowchartNode } from "./types";
import { FlowchartContext } from "./orientation";
/**
 * Binds Canvas into a flowchart: the six built-in kinds, curved edges, and layered auto-layout
 * following the connectors. `Diagram` is this preset applied; `Canvas`'s own defaults come from the
 * same object, which is what keeps the two from drifting apart.
 */
export declare const flowchartPreset: CanvasPreset<FlowchartNode<any>, FlowchartContext>;
