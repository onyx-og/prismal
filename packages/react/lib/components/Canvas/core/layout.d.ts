import { RefObject } from "react";
import { CanvasNode, Connector } from "./types";
export interface LayoutRequest<TNode extends CanvasNode = CanvasNode> {
    nodes: readonly TNode[];
    connectors: readonly Connector[];
    /** The container's current size, in content-space px. */
    size: {
        width: number;
        height: number;
    };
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
/**
 * @function layeredLayout
 * @description Arranges nodes into layers that follow their connectors (roots first), spreading
 * layers to fill the canvas and centering each layer's siblings on the cross axis. Assumes a rooted,
 * broadly acyclic graph — it seeds from nodes with no incoming edge, so it suits a flowchart and not
 * an undirected netlist.
 */
export declare const layeredLayout: <TNode extends CanvasNode<unknown>>(options?: AutoLayoutOptions) => LayoutStrategy<TNode>;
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
export declare const gridLayout: <TNode extends CanvasNode<unknown>>(options?: GridLayoutOptions) => LayoutStrategy<TNode>;
/**
 * @deprecated Use `layeredLayout(options)({ nodes, connectors, size })`. Kept so existing callers of
 * the standalone function keep working now that layout is selected by strategy instead.
 */
export declare const autoLayoutNodes: <TNode extends CanvasNode<unknown>>(nodes: TNode[], connectors: Connector[], size: {
    width: number;
    height: number;
}, options?: AutoLayoutOptions) => TNode[];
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
export declare const useAutoLayout: <TNode extends CanvasNode<unknown>>(containerRef: RefObject<Element | null>, nodes: TNode[], connectors: Connector[], onNodesChange: (nodes: TNode[]) => void, options?: UseAutoLayoutOptions<TNode>) => void;
