import { FC, ReactNode } from "react";
import { CanvasNode, ConnectionPoint, NodeKind, PaletteEntry, Point, ShapeRotation } from "./types";
/** Props every kind's `render` (and `decorate`) receives. Drawn in node-local coords: (0,0) is the node's top-left, extending to `node.width` × `node.height`. */
export interface NodeShapeProps<TNode extends CanvasNode = CanvasNode, TCtx = unknown> {
    node: TNode;
    /**
     * Preset-supplied context, the same value for every node on the canvas. The flowchart puts its
     * flow direction here; the schematic puts its netlist. Opaque to the engine.
     */
    ctx: TCtx;
    /** Already resolved via the kind's own `rotation` hook, so renderers never re-derive it. */
    rotation: ShapeRotation;
}
/** One `<dt>`/`<dd>` pair in `NodeInspector`. */
export interface InspectorRow {
    label: string;
    value: ReactNode;
}
/** One extra control on `NodeEditor`'s Basic tab, beyond the `name` field every node has. */
export interface NodeFieldDefinition<TNode extends CanvasNode = CanvasNode> {
    key: string;
    label: string;
    valueType?: "string" | "number" | "select";
    /** Choices for `valueType: "select"`. */
    options?: {
        value: string;
        label: string;
    }[];
    /** Reads the current value off the node. Defaults to `node[key]`. */
    get?: (node: TNode) => string | number | undefined;
    /** Returns the patched node. Defaults to `{ ...node, [key]: value }`. */
    set?: (node: TNode, value: string) => TNode;
}
/**
 * @typedef {object} NodeKindDefinition
 * @description Everything the engine needs to know about one kind of node, in one place. This
 * replaces the four parallel `Record<NodeShape, …>` tables the flowchart used to keep in sync
 * (renderers, ports, rotation defaults, inspector labels) — adding a kind is now adding one entry.
 */
export interface NodeKindDefinition<TNode extends CanvasNode = CanvasNode, TCtx = unknown> {
    /** Must equal this entry's key in the registry. */
    kind: NodeKind;
    /** Human-readable name, shown as `NodeInspector`'s "Kind" row. */
    label: string;
    /** The node's SVG body. */
    render: FC<NodeShapeProps<TNode, TCtx>>;
    /**
     * This node's connection points. Called per *instance*, not per kind — so an IC can return 14
     * points and a resistor 2, which a static per-kind table could never express.
     */
    ports: (node: TNode, ctx: TCtx) => ConnectionPoint[];
    /** This node's effective rotation. Defaults to 0 (no rotation). */
    rotation?: (node: TNode, ctx: TCtx) => ShapeRotation;
    /** Where the node's name label sits, node-local. Return `null` to suppress the label. Defaults to the node's centre. */
    labelPosition?: (node: TNode, ctx: TCtx) => Point | null;
    /** Extra SVG drawn after the label — a sublabel, a badge, a polarity mark. */
    decorate?: FC<NodeShapeProps<TNode, TCtx>>;
    /** Extra rows for `NodeInspector`, after the built-in Kind row and before Position. */
    inspect?: (node: TNode, ctx: TCtx) => InspectorRow[];
    /** Extra fields for `NodeEditor`'s Basic tab. */
    fields?: NodeFieldDefinition<TNode>[];
    /** This kind's entry in the node palette. Omit to keep the kind out of the palette. */
    palette?: Omit<PaletteEntry<unknown, TNode>, "id">;
}
export type NodeRegistry<TNode extends CanvasNode = CanvasNode, TCtx = unknown> = Readonly<Record<NodeKind, NodeKindDefinition<TNode, TCtx>>>;
/**
 * This kind's definition, or `unknownKindDefinition` when the registry has no entry for it. Never
 * returns undefined: with an open `kind`, an unrecognized one is reachable through an imported
 * document or a swapped preset, and rendering a placeholder beats throwing mid-tree.
 */
export declare const resolveKind: <TNode extends CanvasNode<unknown>, TCtx>(registry: Readonly<Record<string, NodeKindDefinition<TNode, TCtx>>>, kind: NodeKind) => NodeKindDefinition<TNode, TCtx>;
/** A node's connection points: its own `ports` override if it has one, else its kind's. Empty when the node isn't `connectable`. */
export declare const resolvePorts: <TNode extends CanvasNode<unknown>, TCtx>(registry: Readonly<Record<string, NodeKindDefinition<TNode, TCtx>>>, node: TNode, ctx: TCtx) => ConnectionPoint[];
/** One of a node's connection points by id, or undefined. */
export declare const resolvePort: <TNode extends CanvasNode<unknown>, TCtx>(registry: Readonly<Record<string, NodeKindDefinition<TNode, TCtx>>>, node: TNode, pointId: string, ctx: TCtx) => ConnectionPoint | undefined;
/** A node's effective rotation, or 0 for kinds that don't rotate. */
export declare const resolveRotation: <TNode extends CanvasNode<unknown>, TCtx>(registry: Readonly<Record<string, NodeKindDefinition<TNode, TCtx>>>, node: TNode, ctx: TCtx) => ShapeRotation;
/**
 * Composes registries left-to-right, later entries winning — `mergeRegistry(flowchartRegistry, { note: myNoteKind })`
 * to extend a preset, or to override one of its kinds without forking the whole table.
 */
export declare const mergeRegistry: <TNode extends CanvasNode<unknown>, TCtx>(...parts: Readonly<Record<string, NodeKindDefinition<TNode, TCtx>>>[]) => Readonly<Record<string, NodeKindDefinition<TNode, TCtx>>>;
/** Every palette entry a registry declares, in the registry's own key order. */
export declare const registryPaletteEntries: <TNode extends CanvasNode<unknown>, TCtx>(registry: Readonly<Record<string, NodeKindDefinition<TNode, TCtx>>>) => PaletteEntry<unknown, TNode>[];
