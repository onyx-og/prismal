import { ConnectionPoint, ConnectionPointSide, Point, ShapeRotation } from "../core/types";
import { resolvePorts, resolveRotation } from "../core/registry";
import { bezierRouter } from "../core/routing";
import { flowchartRegistry } from "./registry";
import { FlowchartKind, FlowchartNode } from "./types";
import { FlowDirection } from "./orientation";

export { rotateSide } from "../core/geometry";

/**
 * A throwaway node standing in for a real one, so the kind-keyed helpers below can reach the
 * registry's per-instance `ports()` callback without a caller having to hand over a whole node.
 */
const stubNode = (kind: FlowchartKind, rotation?: ShapeRotation) => ({
    id: "", name: "", position: { x: 0, y: 0 } as Point, data: {},
    width: 0, height: 0, kind, rotation,
}) as unknown as FlowchartNode<any>;

/**
 * @deprecated Ports come from the node's own kind now — use `resolvePorts(registry, node, ctx)`, or
 * `getPortsForNode(node, flowDirection)` when you already have a flowchart node.
 */
export const getNodePorts = (
    kind: FlowchartKind,
    rotation: ShapeRotation = 0,
): ConnectionPoint[] =>
    resolvePorts(flowchartRegistry, stubNode(kind, rotation), { flow: "vertical" });

/** @deprecated Use `resolvePort(registry, node, pointId, ctx)`. */
export const getPort = (
    kind: FlowchartKind,
    pointId: string,
    rotation: ShapeRotation = 0,
): ConnectionPoint | undefined => getNodePorts(kind, rotation).find((p) => p.id === pointId);

/**
 * Every built-in flowchart kind's ports at `rotation: 0`.
 *
 * @deprecated For introspection only, and no longer authoritative — a kind's `ports()` may vary per
 * node (a Union's `inputs`, a Control's `branches`). Prefer `getPortsForNode`.
 */
export const DEFAULT_PORTS: Record<FlowchartKind, ConnectionPoint[]> = {
    circle: getNodePorts("circle"),
    rectangle: getNodePorts("rectangle"),
    control: getNodePorts("control"),
    union: getNodePorts("union"),
    loop: getNodePorts("loop"),
    end: getNodePorts("end"),
};

/** @deprecated Use `resolvePorts(flowchartRegistry, node, { flow })`. */
export const getPortsForNode = (
    node: FlowchartNode<any>,
    flowDirection: FlowDirection = "vertical",
): ConnectionPoint[] => resolvePorts(flowchartRegistry, node, { flow: flowDirection });

/** @deprecated Use `resolvePort(flowchartRegistry, node, pointId, { flow })`. */
export const getPortForNode = (
    node: FlowchartNode<any>,
    pointId: string,
    flowDirection: FlowDirection = "vertical",
): ConnectionPoint | undefined => getPortsForNode(node, flowDirection).find((p) => p.id === pointId);

/** @deprecated Use `resolveRotation(flowchartRegistry, node, { flow })`. */
export const getNodeRotation = (
    node: { kind: FlowchartKind; rotation?: ShapeRotation },
    flowDirection: FlowDirection = "vertical",
): ShapeRotation => resolveRotation(flowchartRegistry, node as FlowchartNode<any>, { flow: flowDirection });

/** @deprecated Use `bezierRouter` (or any other `EdgeRouter`) via Canvas's `router` prop. */
export const buildConnectorPath = (
    from: Point, fromSide: ConnectionPointSide | undefined,
    to: Point, toSide: ConnectionPointSide | undefined,
): string => bezierRouter({
    from: { position: from, side: fromSide, node: stubNode("rectangle") },
    to: { position: to, side: toSide, node: stubNode("rectangle") },
    nodes: [],
}).d;
