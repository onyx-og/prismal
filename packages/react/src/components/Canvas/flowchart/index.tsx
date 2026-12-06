import Canvas, { CanvasProps } from "../index";
import { FlowchartContext, CanvasOrientation } from "./orientation";
import { FlowchartNode } from "./types";
import { flowchartPreset } from "./preset";

export interface DiagramProps<TData = unknown>
    extends Omit<CanvasProps<FlowchartNode<TData>, FlowchartContext>, "preset" | "orientation"> {
    /**
     * The direction the diagram flows in — "portrait" (top-to-bottom, the default) or "landscape"
     * (left-to-right). Sets the default rotation of the kinds whose ports follow the flow
     * (Decision, Merge, Loop, End), drives `autoLayout`'s direction, and is set as a CSS modifier
     * class for orientation-specific styling.
     */
    orientation?: CanvasOrientation;
}

/**
 * @component Diagram
 * @description A flowchart: Circle, Rectangle, Decision, Merge, Loop and End nodes joined by curved
 * connectors, laid out along the diagram's `orientation`. This is `Canvas` bound to
 * `flowchartPreset` — the same preset `Canvas` falls back to when it isn't given one, so
 * `<Diagram>` and a bare `<Canvas>` render identically. Reach for `Canvas` directly only to swap the
 * registry, router or layout.
 * @aliases Flowchart, Flow diagram, ~Process map
 * @example
 * <Diagram
 *   nodes={nodes}
 *   connectors={connectors}
 *   onNodesChange={setNodes}
 *   onConnectorsChange={setConnectors}
 *   orientation="landscape"
 *   autoLayout
 * />
 */
const Diagram = <TData,>(props: DiagramProps<TData>) => (
    <Canvas<FlowchartNode<TData>, FlowchartContext>
        {...props}
        preset={flowchartPreset as never}
    />
);

export default Diagram;

export { flowchartPreset } from "./preset";
export { flowchartRegistry } from "./registry";
export { flowchartPaletteEntries } from "./palette";
export * from "./types";
export * from "./orientation";
export * from "./ports";
