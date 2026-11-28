import { CanvasNode, ConnectionPointSide, Connector, Point } from "./types";
export interface RoutedEndpoint<TNode extends CanvasNode = CanvasNode> {
    /** Absolute canvas-space position of the port. */
    position: Point;
    /** The side the port sits on, when its kind declared one. Undefined for the loose end of an in-progress connection. */
    side?: ConnectionPointSide;
    node: TNode;
}
export interface EdgeRouteRequest<TNode extends CanvasNode = CanvasNode> {
    from: RoutedEndpoint<TNode>;
    to: RoutedEndpoint<TNode>;
    /** Absent while a connection is still being dragged. */
    connector?: Connector;
    /** Every node on the canvas, for routers that avoid obstacles. Treat as read-only. */
    nodes: readonly TNode[];
}
export interface EdgeRoute {
    /** SVG path `d`. */
    d: string;
    /** Where to hang the connector's label. Defaults to the midpoint of the from/to segment. */
    labelAnchor?: Point;
}
/**
 * Turns a pair of endpoints into a drawable path. Swapping one of these is how a preset changes the
 * look of every edge at once — the flowchart curves, the schematic turns square corners.
 */
export type EdgeRouter<TNode extends CanvasNode = CanvasNode> = (request: EdgeRouteRequest<TNode>) => EdgeRoute;
/** A smooth cubic bezier between two ports, curving away from each port's side. */
export declare const bezierRouter: EdgeRouter<any>;
/** A plain straight line. */
export declare const straightRouter: EdgeRouter<any>;
export interface OrthogonalRouterOptions {
    /** Straight run off each port before the first turn, px. Defaults to 16. */
    stub?: number;
    /** Corner radius, px. 0 (the default) gives square corners. */
    radius?: number;
    /** Gap left around a node when a wire has to escape past its body, px. Defaults to `stub`. */
    clearance?: number;
}
/**
 * Right-angled routing: a straight stub out of each port, a perpendicular escape when a wire would
 * otherwise cross the body of the node it just left, then axis-aligned runs between the two.
 *
 * It clears each endpoint's *own* node only. It is not a general obstacle-avoiding router and will
 * still cross unrelated parts.
 */
export declare const orthogonalRouter: (options?: OrthogonalRouterOptions) => EdgeRouter<any>;
