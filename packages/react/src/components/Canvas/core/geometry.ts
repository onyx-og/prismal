import {
    CanvasNode, ConnectionPoint, ConnectionPointSide, ConnectorEndpoint, Point, ShapeRotation,
} from "./types";
import { NodeRegistry, resolvePort } from "./registry";

/** Unit vector pointing out of a node through each side — the direction an edge should leave a port. */
export const SIDE_NORMALS: Record<ConnectionPointSide, Point> = {
    top: { x: 0, y: -1 },
    bottom: { x: 0, y: 1 },
    left: { x: -1, y: 0 },
    right: { x: 1, y: 0 },
};

const CLOCKWISE_SIDES: ConnectionPointSide[] = ["top", "right", "bottom", "left"];

/** Rotates a single side clockwise by `rotation` degrees — for kinds that need to move a visual detail in step with a rotated port. */
export const rotateSide = (side: ConnectionPointSide, rotation: ShapeRotation): ConnectionPointSide =>
    CLOCKWISE_SIDES[(CLOCKWISE_SIDES.indexOf(side) + rotation / 90) % 4];

/** Rotates a whole set of connection points clockwise, keeping every other field. */
export const rotatePorts = (ports: ConnectionPoint[], rotation: ShapeRotation): ConnectionPoint[] =>
    rotation === 0 ? ports : ports.map((port) => ({ ...port, side: rotateSide(port.side, rotation) }));

/** Position of a connection point relative to its node's own origin (0,0 = top-left). */
export const getPortLocalPosition = <TNode extends CanvasNode, TCtx>(
    registry: NodeRegistry<TNode, TCtx>,
    node: TNode,
    pointId: string,
    ctx: TCtx,
): Point => {
    const port = resolvePort(registry, node, pointId, ctx);
    const offset = port?.offset ?? 0.5;
    const { width, height } = node;

    switch (port?.side) {
        case "top": return { x: width * offset, y: 0 };
        case "bottom": return { x: width * offset, y: height };
        case "left": return { x: 0, y: height * offset };
        case "right": return { x: width, y: height * offset };
        default: return { x: width / 2, y: height / 2 };
    }
};

/** Absolute canvas-space position of a connection point. */
export const getPortPosition = <TNode extends CanvasNode, TCtx>(
    registry: NodeRegistry<TNode, TCtx>,
    node: TNode,
    pointId: string,
    ctx: TCtx,
): Point => {
    const local = getPortLocalPosition(registry, node, pointId, ctx);
    return { x: node.position.x + local.x, y: node.position.y + local.y };
};

export interface ResolvedEndpoint<TNode extends CanvasNode = CanvasNode> {
    node: TNode;
    point: ConnectionPoint | undefined;
    position: Point;
}

/** Looks an endpoint's node up by id and resolves its port's position, or null when the node is gone. */
export const resolveEndpoint = <TNode extends CanvasNode, TCtx>(
    registry: NodeRegistry<TNode, TCtx>,
    nodes: readonly TNode[],
    endpoint: ConnectorEndpoint,
    ctx: TCtx,
): ResolvedEndpoint<TNode> | null => {
    const node = nodes.find((n) => n.id === endpoint.nodeId);
    if (!node) return null;
    return {
        node,
        point: resolvePort(registry, node, endpoint.pointId, ctx),
        position: getPortPosition(registry, node, endpoint.pointId, ctx),
    };
};
