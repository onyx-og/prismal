import {
    MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent,
    useMemo, useRef, useState,
} from "react";
import ComponentProps from "../Component";
import {
    CanvasNode, Connector, ConnectorId, NodeId, NodeInput, NoInfer, PaletteEntry, Point, normalizeNodes,
} from "./core/types";
import { NodeRegistry, resolvePort } from "./core/registry";
import { CanvasPreset } from "./core/preset";
import { EdgeRouter } from "./core/routing";
import { AutoLayoutOptions, LayoutStrategy, useAutoLayout } from "./core/layout";
import { getPortPosition } from "./core/geometry";
import NodeView from "./core/NodeView";
import ConnectorView from "./core/ConnectorView";
import NodeInspector from "./core/NodeInspector";
import NodeEditor, { NodeDataField } from "./core/NodeEditor";
import ViewportControls from "./core/ViewportControls";
import NodePalette from "./core/NodePalette";
import { useCanvas } from "./core/useCanvas";
import { useViewport, Viewport } from "./core/useViewport";
import { flowchartPreset } from "./flowchart/preset";
import { CanvasOrientation, FlowchartContext } from "./flowchart/orientation";
import { FlowchartNode } from "./flowchart/types";
import "./index.scss";

export type { CanvasOrientation };

export interface CanvasProps<
    TNode extends CanvasNode = FlowchartNode<any>,
    TCtx = FlowchartContext,
> extends ComponentProps {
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

const noop = () => {};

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
const Canvas = <TNode extends CanvasNode = FlowchartNode<any>, TCtx = FlowchartContext>(
    props: CanvasProps<TNode, TCtx>,
) => {
    const {
        "data-id": dataId,
        className, style,
        nodes: nodesProp, connectors,
        onNodesChange, onConnectorsChange,
        preset = flowchartPreset as unknown as CanvasPreset<TNode, TCtx>,
        registry: registryProp,
        router: routerProp,
        context,
        multiSelect = true,
        orientation = "portrait",
        autoLayout = false,
        editable = true,
        dataFields,
        paletteEntries,
        showPalette = editable,
        panEnabled = true,
        zoomEnabled = true,
        minZoom, maxZoom,
        showZoomControls = zoomEnabled,
        viewport: viewportProp, onViewportChange,
        width = "100%", height = "100%",
    } = props;

    const containerRef = useRef<SVGSVGElement>(null);
    const [editingNodeId, setEditingNodeId] = useState<NodeId | null>(null);

    const registry = registryProp ?? preset.registry;
    const router = routerProp ?? preset.router;
    const palette = paletteEntries ?? (preset.paletteEntries as PaletteEntry<any, NodeInput<TNode>>[]);

    // `shape` was the pre-rename spelling of `kind`; rewriting it once here means nothing downstream
    // — including what goes back out through `onNodesChange` — ever sees the legacy spelling.
    const nodes = useMemo(() => normalizeNodes<TNode>(nodesProp), [nodesProp]);

    const ctx = useMemo(
        () => context ?? preset.contextFor?.(orientation) ?? preset.defaultContext,
        [context, preset, orientation],
    );

    const {
        viewport, lastPanMoved,
        handleBackgroundPointerDown,
        handlePointerMove: handleViewportPointerMove, handlePointerUp: handleViewportPointerUp,
        handleWheel, zoomIn, zoomOut, resetView,
    } = useViewport(containerRef, {
        viewport: viewportProp, onViewportChange, panEnabled, zoomEnabled, minZoom, maxZoom,
    });

    const {
        connecting,
        handlePointerDownNode, handlePointerDownPort, handlePointerMove, handlePointerUp,
        handleClickNode, handleClickConnector, clearSelection, handleKeyDown,
    } = useCanvas<TNode>(containerRef, { nodes, connectors, onNodesChange, onConnectorsChange, multiSelect, viewport });

    const orientationDirection = orientation === "landscape" ? "horizontal" : "vertical";
    const layoutStrategy = typeof autoLayout === "function" ? autoLayout : undefined;
    const layoutOptions: AutoLayoutOptions = typeof autoLayout === "object" ? autoLayout : {};
    useAutoLayout<TNode>(
        containerRef,
        nodes,
        connectors,
        onNodesChange ?? noop,
        {
            enabled: autoLayout !== false,
            strategy: layoutStrategy
                ?? preset.defaultLayout?.({ direction: orientationDirection, ...layoutOptions }),
            signature: preset.variant,
        },
    );

    let className_ = `prismal-canvas prismal-canvas-${preset.variant} prismal-canvas-${orientation === "landscape" ? "l" : "p"}`;
    if (panEnabled) className_ = `${className_} prismal-canvas-pannable`;
    if (className) className_ = `${className_} ${className}`;

    const sortedNodes = useMemo(
        () => [...nodes].sort((a, b) => (a.zIndex ?? 0) - (b.zIndex ?? 0)),
        [nodes],
    );

    const handleAnyPointerMove = (event: ReactPointerEvent<SVGSVGElement>) => {
        handlePointerMove(event);
        handleViewportPointerMove(event);
    };

    const handleAnyPointerUp = (event: ReactPointerEvent<SVGSVGElement>) => {
        handlePointerUp(event);
        handleViewportPointerUp(event);
    };

    const handleBackgroundClick = (event: ReactMouseEvent<SVGSVGElement>) => {
        if (event.target !== containerRef.current) return;
        if (lastPanMoved.current) {
            lastPanMoved.current = false;
            return;
        }
        clearSelection();
    };

    const selectedNodes = nodes.filter((node) => node.isSelected);
    const inspectedNode = editable && selectedNodes.length === 1 ? selectedNodes[0] : null;
    const editingNode = editingNodeId ? nodes.find((node) => node.id === editingNodeId) ?? null : null;

    const submitNodeEdit = (updated: TNode) => {
        onNodesChange?.(nodes.map((node) => (node.id === updated.id ? updated : node)));
    };

    const handleAddNode = (entry: PaletteEntry<any, NodeInput<TNode>>) => {
        const rect = containerRef.current?.getBoundingClientRect();
        const centerScreen = rect ? { x: rect.width / 2, y: rect.height / 2 } : { x: 0, y: 0 };
        // Small jitter so repeatedly clicking the same palette entry doesn't stack nodes exactly on top of each other.
        const jitter = () => (Math.random() - 0.5) * 40;
        const position: Point = {
            x: (centerScreen.x - viewport.x) / viewport.scale + jitter(),
            y: (centerScreen.y - viewport.y) / viewport.scale + jitter(),
        };
        const [created] = normalizeNodes<TNode>([entry.createNode(position)]);
        onNodesChange?.([
            ...nodes.map((node) => (node.isSelected ? { ...node, isSelected: false } : node)),
            { ...created, isSelected: true },
        ]);
    };

    const addConnector = (connector: Connector) => {
        onConnectorsChange?.([...connectors, connector]);
    };

    const removeConnector = (connectorId: ConnectorId) => {
        onConnectorsChange?.(connectors.filter((c) => c.id !== connectorId));
    };

    // The in-progress connection is routed through the very same EdgeRouter as a committed one, so
    // the line you drag is the line you get.
    const connectingSource = connecting ? nodes.find((n) => n.id === connecting.sourceNodeId) : undefined;
    const connectingPreview = connecting && connectingSource
        ? router({
            from: {
                position: getPortPosition(registry, connectingSource, connecting.sourcePointId, ctx),
                side: resolvePort(registry, connectingSource, connecting.sourcePointId, ctx)?.side,
                node: connectingSource,
            },
            to: { position: connecting.currentPoint, node: connectingSource },
            nodes,
        })
        : null;

    return (
        <div className="prismal-canvas-wrapper">
            <svg
                ref={containerRef}
                data-id={dataId}
                className={className_}
                style={{ width, height, ...style }}
                tabIndex={0}
                onPointerDown={handleBackgroundPointerDown}
                onPointerMove={handleAnyPointerMove}
                onPointerUp={handleAnyPointerUp}
                onPointerLeave={handleAnyPointerUp}
                onWheel={handleWheel}
                onKeyDown={handleKeyDown}
                onClick={handleBackgroundClick}
            >
                <defs>
                    <marker
                        id="prismal-canvas-arrow" viewBox="0 0 10 10"
                        refX="8" refY="5" markerWidth="8" markerHeight="8"
                        orient="auto-start-reverse"
                    >
                        <path d="M 0 0 L 10 5 L 0 10 z" />
                    </marker>
                </defs>
                <g className="prismal-canvas-viewport" transform={`translate(${viewport.x} ${viewport.y}) scale(${viewport.scale})`}>
                    <g className="prismal-canvas-connectors">
                        {connectors.map((connector) => (
                            <ConnectorView
                                key={connector.id}
                                connector={connector}
                                nodes={nodes}
                                registry={registry}
                                ctx={ctx}
                                router={router}
                                onClickConnector={handleClickConnector}
                                dimmed={connecting?.rewire?.connectorId === connector.id}
                            />
                        ))}
                        {connectingPreview ? (
                            <path className="prismal-canvas-connector-preview" d={connectingPreview.d} fill="none" />
                        ) : null}
                    </g>
                    <g className="prismal-canvas-nodes">
                        {sortedNodes.map((node) => (
                            <NodeView
                                key={node.id}
                                node={node}
                                registry={registry}
                                ctx={ctx}
                                onPointerDownNode={handlePointerDownNode}
                                onPointerDownPort={handlePointerDownPort}
                                onClickNode={handleClickNode}
                            />
                        ))}
                    </g>
                </g>
            </svg>
            {showPalette ? (
                <NodePalette entries={palette} onAdd={handleAddNode} />
            ) : null}
            {showZoomControls ? (
                <ViewportControls scale={viewport.scale} onZoomIn={zoomIn} onZoomOut={zoomOut} onReset={resetView} />
            ) : null}
            {inspectedNode ? (
                <NodeInspector
                    node={inspectedNode}
                    registry={registry}
                    ctx={ctx}
                    onEdit={() => setEditingNodeId(inspectedNode.id)}
                />
            ) : null}
            {editable ? (
                <NodeEditor
                    node={editingNode}
                    visible={!!editingNode}
                    registry={registry}
                    ctx={ctx}
                    dataFields={dataFields}
                    nodes={nodes}
                    connectors={connectors}
                    onClose={() => setEditingNodeId(null)}
                    onSubmit={submitNodeEdit}
                    onAddConnector={addConnector}
                    onRemoveConnector={removeConnector}
                />
            ) : null}
        </div>
    );
};

export default Canvas;

export * from "./types";
