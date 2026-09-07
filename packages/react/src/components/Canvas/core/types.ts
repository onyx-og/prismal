import { ReactNode } from "react";

/**
 * Blocks type inference from a position, so only the props meant to drive it do. Without this,
 * Canvas would infer its node type from `nodes` — through the distributive `NodeInput` conditional,
 * which lands on the bare engine node — instead of falling back to its preset's own node type.
 * (TypeScript grew a built-in `NoInfer` in 5.4; this package is pinned to 5.1.)
 */
export type NoInfer<T> = [T][T extends any ? 0 : never];

export type NodeId = string;
export type ConnectorId = string;

export interface Point {
    x: number;
    y: number;
}

export type ConnectionPointSide = "top" | "right" | "bottom" | "left";

/** A fixed connection point rendered on a node's boundary. */
export interface ConnectionPoint {
    id: string;
    side: ConnectionPointSide;
    /** Position along the side, 0-1 (0 = start/left/top corner, 1 = end/right/bottom corner). Defaults to 0.5 (centered). */
    offset?: number;
    /** Optional label rendered next to the point, e.g. "Yes" / "No" on a Control node. */
    label?: string;
}

/**
 * Degrees clockwise a node's ports (and any rotation-aware detail its renderer draws) are turned from
 * that kind's own authored default. Each kind picks its own meaning for "0" — whichever orientation it
 * was drawn in — so this is kind-relative, not a global compass value.
 */
export type ShapeRotation = 0 | 90 | 180 | 270;

/**
 * Which registry entry renders and ports a node. Deliberately an open `string`: a preset declares its
 * own narrowed union (see `FlowchartKind`, `SchematicKind`) without the engine having to know it.
 */
export type NodeKind = string;

/**
 * @typedef {object} CanvasNode
 * @description A node as the engine sees it. Everything kind-specific — a Loop's `mode`, a
 * resistor's `pins` — lives on the preset's own node type and reaches the engine only through that
 * kind's registry callbacks, so this stays closed over exactly the fields Canvas itself reads.
 */
export interface CanvasNode<TData = unknown> {
    id: NodeId;
    /** Selects this node's `NodeKindDefinition` from the registry. */
    kind: NodeKind;
    name: string;
    position: Point;
    /** Arbitrary consumer-defined payload carried by the node. */
    data: TData;
    width: number;
    height: number;
    /**
     * Per-instance connection points. When set, the kind's `ports()` is not called — the escape hatch
     * for a one-off pin arrangement that doesn't warrant its own kind.
     */
    ports?: ConnectionPoint[];
    isDragging?: boolean;
    draggable?: boolean;
    selectable?: boolean;
    isSelected?: boolean;
    /** Whether this node's connection points are shown and usable. */
    connectable?: boolean;
    deletable?: boolean;
    zIndex?: number;
}

export interface ConnectorEndpoint {
    nodeId: NodeId;
    /** Id of a `ConnectionPoint` on that node. */
    pointId: string;
}

/**
 * @typedef {object} Connector
 * @description An edge between two (or more) nodes. `destinationPoints` accepts either a single
 * endpoint or an array, so one source can branch into multiple destinations.
 */
export interface Connector {
    id: ConnectorId;
    sourcePoint: ConnectorEndpoint;
    destinationPoints: ConnectorEndpoint | ConnectorEndpoint[];
    label?: string;
    selectable?: boolean;
    isSelected?: boolean;
    deletable?: boolean;
}

/**
 * @typedef {object} PaletteEntry
 * @description One button in `NodePalette` — the floating "add node" panel Canvas renders in edit
 * mode. Canvas's `paletteEntries` prop takes the full list to render, so disabling a built-in entry
 * or injecting a custom one is plain array composition (filter / concat) rather than a separate prop
 * for each.
 */
export interface PaletteEntry<TData = unknown, TNode = CanvasNode<TData>> {
    /** Stable identity for the entry — what you filter on to disable a built-in one. */
    id: string;
    label: string;
    icon?: ReactNode;
    /** Builds the new node when this entry is clicked. `position` is a reasonable content-space landing spot (roughly the visible canvas center); it becomes the node's `position` as-is. */
    createNode: (position: Point) => TNode;
}

export const isBranchingConnector = (connector: Connector): boolean =>
    Array.isArray(connector.destinationPoints) && connector.destinationPoints.length > 1;

export const destinationList = (connector: Connector): ConnectorEndpoint[] =>
    Array.isArray(connector.destinationPoints) ? connector.destinationPoints : [connector.destinationPoints];

/**
 * A node as authored before nodes discriminated on `kind`. Distributive, so each member of a preset's
 * union keeps its own extras (a Loop's `mode`, a Rectangle's `variant`) alongside the legacy `shape`.
 *
 * @deprecated `shape` was renamed to `kind`. Accepted as Canvas input for one release — Canvas
 * normalizes it away at the prop boundary, so anything handed back through `onNodesChange` is
 * already `kind`-shaped.
 */
export type LegacyShapeNode<TNode extends CanvasNode> =
    TNode extends CanvasNode ? Omit<TNode, "kind"> & { shape: TNode["kind"] } : never;

/** A node in either spelling — what Canvas accepts as input. */
export type NodeInput<TNode extends CanvasNode> = TNode | LegacyShapeNode<TNode>;

/** Rewrites a legacy `shape`-discriminated node to a `kind`-discriminated one. Identity for nodes already using `kind`. */
export const normalizeNode = <TNode extends CanvasNode>(node: NodeInput<TNode>): TNode =>
    "kind" in node
        ? node
        : ({ ...node, kind: (node as unknown as { shape: string }).shape } as unknown as TNode);

/**
 * Normalizes a whole array, preserving the array's identity when nothing needed rewriting — so a
 * consumer already on `kind` never sees a new array reference (and never re-runs the effects keyed
 * on one) merely for passing through this.
 */
export const normalizeNodes = <TNode extends CanvasNode>(nodes: readonly NodeInput<TNode>[]): TNode[] =>
    nodes.some((node) => !("kind" in node))
        ? nodes.map((node) => normalizeNode<TNode>(node))
        : (nodes as TNode[]);
