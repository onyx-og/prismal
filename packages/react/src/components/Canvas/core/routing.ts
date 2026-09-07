import { CanvasNode, ConnectionPointSide, Connector, Point } from "./types";
import { SIDE_NORMALS } from "./geometry";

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

const midpoint = (a: Point, b: Point): Point => ({ x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 });

/** A smooth cubic bezier between two ports, curving away from each port's side. */
export const bezierRouter: EdgeRouter<any> = ({ from, to }) => {
    const distance = Math.max(40, Math.hypot(to.position.x - from.position.x, to.position.y - from.position.y) * 0.5);
    const n1 = SIDE_NORMALS[from.side ?? "bottom"];
    const n2 = SIDE_NORMALS[to.side ?? "top"];
    const c1 = { x: from.position.x + n1.x * distance, y: from.position.y + n1.y * distance };
    const c2 = { x: to.position.x + n2.x * distance, y: to.position.y + n2.y * distance };
    return {
        d: `M ${from.position.x} ${from.position.y} C ${c1.x} ${c1.y}, ${c2.x} ${c2.y}, ${to.position.x} ${to.position.y}`,
        labelAnchor: midpoint(from.position, to.position),
    };
};

/** A plain straight line. */
export const straightRouter: EdgeRouter<any> = ({ from, to }) => ({
    d: `M ${from.position.x} ${from.position.y} L ${to.position.x} ${to.position.y}`,
    labelAnchor: midpoint(from.position, to.position),
});

export interface OrthogonalRouterOptions {
    /** Straight run off each port before the first turn, px. Defaults to 16. */
    stub?: number;
    /** Corner radius, px. 0 (the default) gives square corners. */
    radius?: number;
}

const isHorizontal = (side: ConnectionPointSide) => side === "left" || side === "right";

/** Falls back to the dominant axis of the run when a port didn't declare a side. */
const inferSide = (from: Point, to: Point): ConnectionPointSide => {
    if (Math.abs(to.x - from.x) >= Math.abs(to.y - from.y)) return to.x >= from.x ? "right" : "left";
    return to.y >= from.y ? "bottom" : "top";
};

/** Emits `M`/`L` through the given points, replacing each corner with a quarter-arc when `radius > 0`. */
const emitPath = (points: Point[], radius: number): string => {
    if (radius <= 0) {
        return points.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x} ${p.y}`).join(" ");
    }
    const parts: string[] = [`M ${points[0].x} ${points[0].y}`];
    for (let i = 1; i < points.length - 1; i++) {
        const [prev, corner, next] = [points[i - 1], points[i], points[i + 1]];
        const inLen = Math.hypot(corner.x - prev.x, corner.y - prev.y);
        const outLen = Math.hypot(next.x - corner.x, next.y - corner.y);
        const r = Math.min(radius, inLen / 2, outLen / 2);
        if (r <= 0) {
            parts.push(`L ${corner.x} ${corner.y}`);
            continue;
        }
        const enter = {
            x: corner.x - ((corner.x - prev.x) / inLen) * r,
            y: corner.y - ((corner.y - prev.y) / inLen) * r,
        };
        const exit = {
            x: corner.x + ((next.x - corner.x) / outLen) * r,
            y: corner.y + ((next.y - corner.y) / outLen) * r,
        };
        parts.push(`L ${enter.x} ${enter.y}`, `Q ${corner.x} ${corner.y}, ${exit.x} ${exit.y}`);
    }
    const last = points[points.length - 1];
    parts.push(`L ${last.x} ${last.y}`);
    return parts.join(" ");
};

/**
 * Right-angled routing: a straight stub out of each port, then axis-aligned runs between them. Makes
 * no attempt to avoid other nodes — it routes between two ports, not around the diagram.
 */
export const orthogonalRouter = (options: OrthogonalRouterOptions = {}): EdgeRouter<any> => {
    const { stub = 16, radius = 0 } = options;

    return ({ from, to }) => {
        const p1 = from.position;
        const p2 = to.position;
        const side1 = from.side ?? inferSide(p1, p2);
        const side2 = to.side ?? inferSide(p2, p1);
        const n1 = SIDE_NORMALS[side1];
        const n2 = SIDE_NORMALS[side2];
        const s1 = { x: p1.x + n1.x * stub, y: p1.y + n1.y * stub };
        const s2 = { x: p2.x + n2.x * stub, y: p2.y + n2.y * stub };

        let waypoints: Point[];
        if (isHorizontal(side1) !== isHorizontal(side2)) {
            // Perpendicular: one corner, taking x from whichever end leaves horizontally.
            const corner = isHorizontal(side1) ? { x: s2.x, y: s1.y } : { x: s1.x, y: s2.y };
            waypoints = [corner];
        } else if (isHorizontal(side1)) {
            // Both horizontal: jog across at the midpoint of the run.
            const mx = (s1.x + s2.x) / 2;
            waypoints = [{ x: mx, y: s1.y }, { x: mx, y: s2.y }];
        } else {
            const my = (s1.y + s2.y) / 2;
            waypoints = [{ x: s1.x, y: my }, { x: s2.x, y: my }];
        }

        const points = [p1, s1, ...waypoints, s2, p2];
        return { d: emitPath(points, radius), labelAnchor: midpoint(s1, s2) };
    };
};
