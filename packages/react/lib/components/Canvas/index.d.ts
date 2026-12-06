import ComponentProps from "../Component";
import { CanvasNode, Connector, NodeInput, NoInfer, PaletteEntry } from "./core/types";
import { NodeRegistry } from "./core/registry";
import { CanvasPreset } from "./core/preset";
import { EdgeRouter } from "./core/routing";
import { AutoLayoutOptions, LayoutStrategy } from "./core/layout";
import { NodeDataField } from "./core/NodeEditor";
import { Viewport } from "./core/useViewport";
import { CanvasOrientation, FlowchartContext } from "./flowchart/orientation";
import { FlowchartNode } from "./flowchart/types";
import "./index.scss";
export type { CanvasOrientation };
export interface CanvasProps<TNode extends CanvasNode = FlowchartNode<any>, TCtx = FlowchartContext> extends ComponentProps {
    nodes: NoInfer<NodeInput<TNode>>[];
    connectors: Connector[];
    onNodesChange?: (nodes: NoInfer<TNode>[]) => void;
    onConnectorsChange?: (connectors: Connector[]) => void;
    /**
     * The bundle of registry, router, layout and palette that makes Canvas behave as one kind of
     * diagram. Defaults to `flowchartPreset` — which is what `Diagram` binds explicitly, so an
     * unconfigured `<Canvas>` and a `<Diagram>` render identically.
     */
    preset?: CanvasPreset<TNode, TCtx>;
    /** Overrides just the preset's registry — e.g. `mergeRegistry(flowchartRegistry, { note: myKind })`. */
    registry?: NodeRegistry<TNode, TCtx>;
    /** Overrides just the preset's edge router. */
    router?: EdgeRouter<NoInfer<TNode>>;
    /** The render context handed to every kind callback. Defaults to the preset's. */
    context?: NoInfer<TCtx>;
    /** Whether shift/ctrl/meta-click adds to the current selection instead of replacing it. Defaults to true. */
    multiSelect?: boolean;
    /**
     * The direction the diagram flows in — "portrait" (top-to-bottom, the default) or "landscape"
     * (left-to-right).
     *
     * @deprecated Flow direction is a flowchart concept, not an engine one — it means nothing to a
     * netlist. Use it on `Diagram` instead; it stays functional here for now.
     */
    orientation?: CanvasOrientation;
    /**
     * Automatically arranges nodes, re-fitting whenever the canvas resizes. `true` uses the preset's
     * default arrangement; pass an options object to tune it, or a `LayoutStrategy` of your own to
     * replace it outright. Off by default so manual node positions are left alone.
     */
    autoLayout?: boolean | AutoLayoutOptions | LayoutStrategy<NoInfer<TNode>>;
    /**
     * Shows a `NodeInspector` fieldset over the canvas whenever exactly one node is selected, its
     * legend hosting an Edit button that opens `NodeEditor` (a Basic-info tab plus a Data tab built
     * from the node's `data` payload). Submitting either tab calls `onNodesChange`. Defaults to true.
     */
    editable?: boolean;
    /** Fields rendered on `NodeEditor`'s Data tab. Inferred from the editing node's `data` when omitted. */
    dataFields?: NodeDataField[];
    /**
     * Entries shown in the floating "add node" palette. Defaults to the preset's — pass a
     * filtered/extended array to disable a built-in one or inject a custom one, e.g.
     * `flowchartPaletteEntries.filter((e) => e.id !== "loop").concat(myEntry)`.
     */
    paletteEntries?: PaletteEntry<any, NoInfer<NodeInput<TNode>>>[];
    /** Shows the floating node palette. Defaults to true when `editable`. */
    showPalette?: boolean;
    /** Whether dragging the empty canvas background (or plain wheel/trackpad scroll) pans the view. Defaults to true. */
    panEnabled?: boolean;
    /** Whether ctrl/cmd+wheel (how browsers report trackpad pinch) and the zoom buttons work. Defaults to true. */
    zoomEnabled?: boolean;
    minZoom?: number;
    maxZoom?: number;
    /** Shows the floating zoom in/out/reset control. Defaults to true when `zoomEnabled`. */
    showZoomControls?: boolean;
    /** Controlled pan/zoom. Omit along with `onViewportChange` to let Canvas manage it internally. */
    viewport?: Viewport;
    onViewportChange?: (viewport: Viewport) => void;
    width?: number | string;
    height?: number | string;
}
/**
 * @component Canvas
 * @description A node-graph canvas: draggable, selectable nodes connected by Connectors, rendered as
 * a single SVG. What a node *is* comes from a `CanvasPreset` — Canvas itself knows only positions,
 * ports and edges — so the same engine drives a flowchart (`Diagram`) and a circuit schematic
 * (`Schematic`). Left unconfigured it uses `flowchartPreset`. Fully controlled: Canvas proposes
 * changes through `onNodesChange`/`onConnectorsChange` rather than owning state itself.
 * @aliases Node editor, Node graph, Graph editor, Flow editor, ~Whiteboard
 * @example
 * <Canvas
 *   nodes={nodes}
 *   connectors={connectors}
 *   onNodesChange={setNodes}
 *   onConnectorsChange={setConnectors}
 *   autoLayout
 * />
 */
declare const Canvas: <TNode extends CanvasNode<unknown> = FlowchartNode<any>, TCtx = FlowchartContext>(props: CanvasProps<TNode, TCtx>) => import("react/jsx-runtime").JSX.Element;
export default Canvas;
export * from "./types";
