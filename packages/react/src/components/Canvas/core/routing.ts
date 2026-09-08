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
    /** Gap left around a node when a wire has to escape past its body, px. Defaults to `stub`. */
    clearance?: number;
}

const isHorizontal = (side: ConnectionPointSide) => side === "left" || side === "right";

/** Falls back to the dominant axis of the run when a port didn't declare a side. */
const inferSide = (from: Point, to: Point): ConnectionPointSide => {
    if (Math.abs(to.x - from.x) >= Math.abs(to.y - from.y)) return to.x >= from.x ? "right" : "left";
    return to.y >= from.y ? "bottom" : "top";
};

interface Box { left: number; right: number; top: number; bottom: number; cx: number; cy: number }

const boxOf = (node: CanvasNode): Box => ({
    left: node.position.x,
    right: node.position.x + node.width,
    top: node.position.y,
    bottom: node.position.y + node.height,
    cx: node.position.x + node.width / 2,
    cy: node.position.y + node.height / 2,
});

/** The axis a wire is free to move along next, out of one endpoint. */
type Axis = "h" | "v";

/**
 * How a wire leaves one port: the stub, plus — when it would otherwise have to double back across
 * its own node — a perpendicular segment that clears the body first.
 *
 * This is what keeps a two-terminal part readable. A resistor's A and B pins sit on opposite sides at
 * the same offset, so a wire from A heading right would run straight through the body and out over B,
 * leaving no way to see which terminal it actually lands on. Escaping perpendicular makes the
 * connection unambiguous and keeps the body clear, without the router needing to know about any node
 * but this one.
 */
const departure = (
    port: Point,
    side: ConnectionPointSide | undefined,
    stubEnd: Point,
    node: CanvasNode,
    target: Point,
    clearance: number,
): { points: Point[]; axis: Axis } => {
    const horizontal = isHorizontal(side ?? inferSide(port, target));
    // A loose end being dragged has no side and no node of its own to clear.
    if (!side) return { points: [stubEnd], axis: horizontal ? "h" : "v" };

    const box = boxOf(node);
    const normal = SIDE_NORMALS[side];
    const mustClear = horizontal
        ? (normal.x < 0 ? target.x > box.left : target.x < box.right)
        : (normal.y < 0 ? target.y > box.top : target.y < box.bottom);

    if (!mustClear) return { points: [stubEnd], axis: horizontal ? "h" : "v" };

    // The escape segment itself is perpendicular, but the wire resumes along the port's own axis
    // once clear of the body — so the axis handed to `join` is the same either way. Only the extra
    // waypoint differs.
    if (horizontal) {
        // Ties go up, so parallel wires off a row of identical parts stay parallel.
        const y = target.y <= box.cy ? box.top - clearance : box.bottom + clearance;
        return { points: [stubEnd, { x: stubEnd.x, y }], axis: "h" };
    }
    const x = target.x <= box.cx ? box.left - clearance : box.right + clearance;
    return { points: [stubEnd, { x, y: stubEnd.y }], axis: "v" };
};

/** Orthogonal waypoints joining two points that are each already travelling along a known axis. */
const join = (a: Point, axisA: Axis, b: Point, axisB: Axis): Point[] => {
    if (axisA === "h" && axisB === "h") {
        const mx = (a.x + b.x) / 2;
        return [{ x: mx, y: a.y }, { x: mx, y: b.y }];
    }
    if (axisA === "v" && axisB === "v") {
        const my = (a.y + b.y) / 2;
        return [{ x: a.x, y: my }, { x: b.x, y: my }];
    }
    return axisA === "h" ? [{ x: b.x, y: a.y }] : [{ x: a.x, y: b.y }];
};

/** Drops zero-length segments, which would otherwise emit degenerate corners. */
const dedupe = (points: Point[]): Point[] =>
    points.filter((point, i) => i === 0 || point.x !== points[i - 1].x || point.y !== points[i - 1].y);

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
 * Right-angled routing: a straight stub out of each port, a perpendicular escape when a wire would
 * otherwise cross the body of the node it just left, then axis-aligned runs between the two.
 *
 * It clears each endpoint's *own* node only. It is not a general obstacle-avoiding router and will
 * still cross unrelated parts.
 */
export const orthogonalRouter = (options: OrthogonalRouterOptions = {}): EdgeRouter<any> => {
    const { stub = 16, radius = 0, clearance } = options;

    return ({ from, to }) => {
        const p1 = from.position;
        const p2 = to.position;
        const side1 = from.side ?? inferSide(p1, p2);
        const side2 = to.side ?? inferSide(p2, p1);
        const n1 = SIDE_NORMALS[side1];
        const n2 = SIDE_NORMALS[side2];
        const s1 = { x: p1.x + n1.x * stub, y: p1.y + n1.y * stub };
        const s2 = { x: p2.x + n2.x * stub, y: p2.y + n2.y * stub };
        const gap = clearance ?? stub;

        const d1 = departure(p1, from.side, s1, from.node, p2, gap);
        const d2 = departure(p2, to.side, s2, to.node, p1, gap);
        const end1 = d1.points[d1.points.length - 1];
        const end2 = d2.points[d2.points.length - 1];

        const points = dedupe([
            p1,
            ...d1.points,
            ...join(end1, d1.axis, end2, d2.axis),
            ...[...d2.points].reverse(),
            p2,
        ]);

        return { d: emitPath(points, radius), labelAnchor: midpoint(end1, end2) };
    };
};
