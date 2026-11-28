import { ConnectionPoint, ConnectionPointSide, Point, ShapeRotation } from "../core/types";
import { FlowchartKind, FlowchartNode } from "./types";
import { FlowDirection } from "./orientation";
export { rotateSide } from "../core/geometry";
/**
 * @deprecated Ports come from the node's own kind now — use `resolvePorts(registry, node, ctx)`, or
 * `getPortsForNode(node, flowDirection)` when you already have a flowchart node.
 */
export declare const getNodePorts: (kind: FlowchartKind, rotation?: ShapeRotation) => ConnectionPoint[];
/** @deprecated Use `resolvePort(registry, node, pointId, ctx)`. */
export declare const getPort: (kind: FlowchartKind, pointId: string, rotation?: ShapeRotation) => ConnectionPoint | undefined;
/**
 * Every built-in flowchart kind's ports at `rotation: 0`.
 *
 * @deprecated For introspection only, and no longer authoritative — a kind's `ports()` may vary per
 * node (a Union's `inputs`, a Control's `branches`). Prefer `getPortsForNode`.
 */
export declare const DEFAULT_PORTS: Record<FlowchartKind, ConnectionPoint[]>;
/** @deprecated Use `resolvePorts(flowchartRegistry, node, { flow })`. */
export declare const getPortsForNode: (node: FlowchartNode<any>, flowDirection?: FlowDirection) => ConnectionPoint[];
/** @deprecated Use `resolvePort(flowchartRegistry, node, pointId, { flow })`. */
export declare const getPortForNode: (node: FlowchartNode<any>, pointId: string, flowDirection?: FlowDirection) => ConnectionPoint | undefined;
/** @deprecated Use `resolveRotation(flowchartRegistry, node, { flow })`. */
export declare const getNodeRotation: (node: {
    kind: FlowchartKind;
    rotation?: ShapeRotation;
}, flowDirection?: FlowDirection) => ShapeRotation;
/** @deprecated Use `bezierRouter` (or any other `EdgeRouter`) via Canvas's `router` prop. */
export declare const buildConnectorPath: (from: Point, fromSide: ConnectionPointSide | undefined, to: Point, toSide: ConnectionPointSide | undefined) => string;
