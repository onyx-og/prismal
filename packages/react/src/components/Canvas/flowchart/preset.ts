import { CanvasPreset } from "../core/preset";
import { bezierRouter } from "../core/routing";
import { layeredLayout } from "../core/layout";
import { flowchartRegistry } from "./registry";
import { flowchartPaletteEntries } from "./palette";
import { FlowchartNode } from "./types";
import { CanvasOrientation, FlowchartContext, flowOf } from "./orientation";

/**
 * Binds Canvas into a flowchart: the six built-in kinds, curved edges, and layered auto-layout
 * following the connectors. `Diagram` is this preset applied; `Canvas`'s own defaults come from the
 * same object, which is what keeps the two from drifting apart.
 */
export const flowchartPreset: CanvasPreset<FlowchartNode<any>, FlowchartContext> = {
    registry: flowchartRegistry,
    router: bezierRouter,
    defaultLayout: (options) => layeredLayout<FlowchartNode<any>>(options),
    paletteEntries: flowchartPaletteEntries,
    defaultContext: { flow: "vertical" },
    contextFor: (orientation) => ({ flow: flowOf((orientation as CanvasOrientation) ?? "portrait") }),
    variant: "flowchart",
};
