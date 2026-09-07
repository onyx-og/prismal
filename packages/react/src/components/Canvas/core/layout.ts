import { RefObject, useEffect, useRef } from "react";
import { CanvasNode, Connector, NodeId, destinationList } from "./types";

export interface LayoutRequest<TNode extends CanvasNode = CanvasNode> {
    nodes: readonly TNode[];
    connectors: readonly Connector[];
    /** The container's current size, in content-space px. */
    size: { width: number; height: number };
}

/**
 * Arranges nodes. Pure and total: a strategy that cannot lay a graph out returns `nodes` unchanged
 * rather than throwing, so a bad graph degrades to "not arranged" instead of an unmounted canvas.
 */
export type LayoutStrategy<TNode extends CanvasNode = CanvasNode> = (request: LayoutRequest<TNode>) => TNode[];

export interface AutoLayoutOptions {
    /** Axis the graph flows along. Perpendicular siblings are centered on the cross axis. Defaults to "vertical". */
    direction?: "vertical" | "horizontal";
    /** Minimum gap between sibling nodes on the cross axis, in px. */
    nodeSpacing?: number;
    /** Minimum gap between layers along the flow axis, in px — layers spread further apart on a larger canvas. */
    layerSpacing?: number;
    /** Outer margin kept clear around the canvas edges, in px. */
    padding?: number;
}

const DEFAULT_OPTIONS: Required<AutoLayoutOptions> = {
    direction: "vertical",
    nodeSpacing: 48,
    layerSpacing: 120,
    padding: 40,
};

/** Depth of each node, following connectors forward from the roots (nodes with no incoming edge). */
const computeLayers = (nodes: readonly CanvasNode[], connectors: readonly Connector[]): Map<NodeId, number> => {
    const outgoing = new Map<NodeId, NodeId[]>();
    const indegree = new Map<NodeId, number>();
    nodes.forEach((node) => {
        outgoing.set(node.id, []);
        indegree.set(node.id, 0);
    });

    connectors.forEach((connector) => {
        if (!outgoing.has(connector.sourcePoint.nodeId)) return;
        destinationList(connector).forEach((destination) => {
            if (!indegree.has(destination.nodeId)) return;
            outgoing.get(connector.sourcePoint.nodeId)!.push(destination.nodeId);
            indegree.set(destination.nodeId, (indegree.get(destination.nodeId) ?? 0) + 1);
        });
    });

    const layer = new Map<NodeId, number>();
    const queue: NodeId[] = [];
    nodes.forEach((node) => {
        if ((indegree.get(node.id) ?? 0) === 0) {
            layer.set(node.id, 0);
            queue.push(node.id);
        }
    });
    // Nodes only reachable through a cycle (e.g. a loop's back-edge) never hit indegree 0 —
    // seed them at layer 0 so they still get placed instead of being dropped from the layout.
    nodes.forEach((node) => {
        if (!layer.has(node.id)) layer.set(node.id, 0);
    });

    // Bounded relaxation: a cyclic graph could otherwise push nodes back and forth forever.
    let guard = 0;
    const maxIterations = nodes.length * nodes.length + nodes.length;
    while (queue.length && guard < maxIterations) {
        guard++;
        const id = queue.shift()!;
        const currentLayer = layer.get(id) ?? 0;
        for (const nextId of outgoing.get(id) ?? []) {
            const proposed = currentLayer + 1;
            if (proposed > (layer.get(nextId) ?? 0)) {
                layer.set(nextId, proposed);
                queue.push(nextId);
            }
        }
    }

    return layer;
};

/**
 * @function layeredLayout
 * @description Arranges nodes into layers that follow their connectors (roots first), spreading
 * layers to fill the canvas and centering each layer's siblings on the cross axis. Assumes a rooted,
 * broadly acyclic graph — it seeds from nodes with no incoming edge, so it suits a flowchart and not
 * an undirected netlist.
 */
export const layeredLayout = <TNode extends CanvasNode>(
    options: AutoLayoutOptions = {},
): LayoutStrategy<TNode> => ({ nodes, connectors, size }) => {
    if (nodes.length === 0 || size.width <= 0 || size.height <= 0) return nodes as TNode[];
    const opts = { ...DEFAULT_OPTIONS, ...options };
    const vertical = opts.direction === "vertical";
    const layers = computeLayers(nodes, connectors);

    const byLayer = new Map<number, TNode[]>();
    nodes.forEach((node) => {
        const l = layers.get(node.id) ?? 0;
        if (!byLayer.has(l)) byLayer.set(l, []);
        byLayer.get(l)!.push(node);
    });
    const layerIndexes = [...byLayer.keys()].sort((a, b) => a - b);

    const mainExtent = vertical ? size.height : size.width;
    const availableMain = Math.max(0, mainExtent - opts.padding * 2);
    const fitGap = layerIndexes.length > 1 ? availableMain / (layerIndexes.length - 1) : 0;
    const layerGap = Math.max(opts.layerSpacing, fitGap);

    const crossExtent = vertical ? size.width : size.height;

    return nodes.map((node) => {
        const l = layers.get(node.id) ?? 0;
        const siblings = byLayer.get(l)!;
        const indexInLayer = siblings.indexOf(node);
        const crossSizes = siblings.map((s) => (vertical ? s.width : s.height));
        const totalCross = crossSizes.reduce((sum, s) => sum + s, 0) + opts.nodeSpacing * (siblings.length - 1);

        let crossStart = Math.max(opts.padding, (crossExtent - totalCross) / 2);
        for (let i = 0; i < indexInLayer; i++) crossStart += crossSizes[i] + opts.nodeSpacing;

        const mainPosition = opts.padding + layerIndexes.indexOf(l) * layerGap;
        const position = vertical
            ? { x: crossStart, y: mainPosition }
            : { x: mainPosition, y: crossStart };

        return { ...node, position };
    });
};

export interface GridLayoutOptions {
    /** Gap between cells, in px. Defaults to 40. */
    spacing?: number;
    padding?: number;
    /** Cells per row. Defaults to however many fit the container's width. */
    columns?: number;
}

/**
 * @function gridLayout
 * @description Wraps nodes into a plain grid in id order. No edges are consulted, so it works on
 * graphs `layeredLayout` cannot reason about — an undirected netlist has no roots and no direction.
 * It will not produce a *meaningful* arrangement there, just a legible starting one.
 */
export const gridLayout = <TNode extends CanvasNode>(
    options: GridLayoutOptions = {},
): LayoutStrategy<TNode> => ({ nodes, size }) => {
    if (nodes.length === 0) return nodes as TNode[];
    const { spacing = 40, padding = 40 } = options;
    const ordered = [...nodes].sort((a, b) => a.id.localeCompare(b.id));
    const cellWidth = Math.max(...ordered.map((n) => n.width)) + spacing;
    const cellHeight = Math.max(...ordered.map((n) => n.height)) + spacing;
    const columns = options.columns
        || Math.max(1, Math.floor((size.width - padding * 2) / cellWidth));

    const index = new Map(ordered.map((node, i) => [node.id, i]));
    return nodes.map((node) => {
        const i = index.get(node.id) ?? 0;
        return {
            ...node,
            position: {
                x: padding + (i % columns) * cellWidth,
                y: padding + Math.floor(i / columns) * cellHeight,
            },
        };
    });
};

/**
 * @deprecated Use `layeredLayout(options)({ nodes, connectors, size })`. Kept so existing callers of
 * the standalone function keep working now that layout is selected by strategy instead.
 */
export const autoLayoutNodes = <TNode extends CanvasNode>(
    nodes: TNode[],
    connectors: Connector[],
    size: { width: number; height: number },
    options: AutoLayoutOptions = {},
): TNode[] => layeredLayout<TNode>(options)({ nodes, connectors, size });

export interface UseAutoLayoutOptions<TNode extends CanvasNode = CanvasNode> extends AutoLayoutOptions {
    /** Set false to disable without unmounting the hook. Defaults to true. */
    enabled?: boolean;
    /** The arrangement to apply. Defaults to `layeredLayout` with the options given alongside. */
    strategy?: LayoutStrategy<TNode>;
    /**
     * Anything else that should force a re-layout when it changes — a preset folds its registry
     * identity in here, so swapping registries (and therefore port topology) re-runs the layout.
     */
    signature?: string;
}

/**
 * @function useAutoLayout
 * @description Keeps a node graph auto-arranged and responsive: it re-runs the layout strategy
 * whenever the container resizes or the graph's structure changes (nodes/connectors added or
 * removed), but not on every position tweak from a manual drag — so it does not fight the user.
 */
export const useAutoLayout = <TNode extends CanvasNode>(
    containerRef: RefObject<Element | null>,
    nodes: TNode[],
    connectors: Connector[],
    onNodesChange: (nodes: TNode[]) => void,
    options: UseAutoLayoutOptions<TNode> = {},
): void => {
    const { enabled = true, strategy, signature = "", ...layoutOptions } = options;

    const structureSignature = [
        nodes.map((n) => `${n.id}:${n.kind}:${n.width}x${n.height}`).join(","),
        connectors
            .map((c) => `${c.sourcePoint.nodeId}.${c.sourcePoint.pointId}>${destinationList(c).map((d) => `${d.nodeId}.${d.pointId}`).join("|")}`)
            .join(","),
        signature,
    ].join("#");

    const latestNodes = useRef(nodes);
    latestNodes.current = nodes;
    const latestConnectors = useRef(connectors);
    latestConnectors.current = connectors;
    const latestOnNodesChange = useRef(onNodesChange);
    latestOnNodesChange.current = onNodesChange;
    const latestStrategy = useRef<LayoutStrategy<TNode>>(strategy ?? layeredLayout<TNode>(layoutOptions));
    latestStrategy.current = strategy ?? layeredLayout<TNode>(layoutOptions);

    useEffect(() => {
        if (!enabled) return;
        const container = containerRef.current;
        if (!container) return;

        const runLayout = () => {
            const rect = container.getBoundingClientRect();
            if (rect.width <= 0 || rect.height <= 0) return;
            latestOnNodesChange.current(latestStrategy.current({
                nodes: latestNodes.current,
                connectors: latestConnectors.current,
                size: { width: rect.width, height: rect.height },
            }));
        };

        runLayout();

        const observer = new ResizeObserver(runLayout);
        observer.observe(container);
        return () => observer.disconnect();
        // Re-run only when enabled toggles, the container changes, or the graph's structure changes —
        // the strategy and its options are read fresh via ref on every run.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [enabled, containerRef, structureSignature]);
};
