import { CanvasNode, ConnectionPoint, ConnectionPointSide, ConnectorEndpoint, Point, ShapeRotation } from "./types";
import { NodeRegistry } from "./registry";
/** Unit vector pointing out of a node through each side — the direction an edge should leave a port. */
export declare const SIDE_NORMALS: Record<ConnectionPointSide, Point>;
/** Rotates a single side clockwise by `rotation` degrees — for kinds that need to move a visual detail in step with a rotated port. */
export declare const rotateSide: (side: ConnectionPointSide, rotation: ShapeRotation) => ConnectionPointSide;
/** Rotates a whole set of connection points clockwise, keeping every other field. */
export declare const rotatePorts: (ports: ConnectionPoint[], rotation: ShapeRotation) => ConnectionPoint[];
/** Position of a connection point relative to its node's own origin (0,0 = top-left). */
export declare const getPortLocalPosition: <TNode extends CanvasNode<unknown>, TCtx>(registry: Readonly<Record<string, import("./registry").NodeKindDefinition<TNode, TCtx>>>, node: TNode, pointId: string, ctx: TCtx) => Point;
/** Absolute canvas-space position of a connection point. */
export declare const getPortPosition: <TNode extends CanvasNode<unknown>, TCtx>(registry: Readonly<Record<string, import("./registry").NodeKindDefinition<TNode, TCtx>>>, node: TNode, pointId: string, ctx: TCtx) => Point;
export interface ResolvedEndpoint<TNode extends CanvasNode = CanvasNode> {
    node: TNode;
    point: ConnectionPoint | undefined;
    position: Point;
}
/** Looks an endpoint's node up by id and resolves its port's position, or null when the node is gone. */
export declare const resolveEndpoint: <TNode extends CanvasNode<unknown>, TCtx>(registry: Readonly<Record<string, import("./registry").NodeKindDefinition<TNode, TCtx>>>, nodes: readonly TNode[], endpoint: ConnectorEndpoint, ctx: TCtx) => ResolvedEndpoint<TNode> | null;
