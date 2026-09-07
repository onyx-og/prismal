/**
 * Canvas's public type surface, in one place.
 *
 * Canvas used to be a flowchart with a closed `NodeShape` union baked into its core. It is now a
 * generic engine (`Canvas`) plus presets (`Diagram`, `Schematic`), and nodes discriminate on `kind`
 * rather than `shape`. The `@deprecated` aliases below keep the old spelling compiling for one
 * release — each names its replacement.
 */

import {
    CanvasNode as CoreCanvasNode,
    PaletteEntry as CorePaletteEntry,
} from "./core/types";
import { CanvasDocument as CoreCanvasDocument, importCanvasFromJSON as coreImport } from "./core/serialize";
import { FlowchartKind, FlowchartNode, FlowchartNodeInput } from "./flowchart/types";
import { flowchartPaletteEntries } from "./flowchart/palette";

/* ── The engine's own model ─────────────────────────────────────────────────────────────────── */

export type {
    NodeId, ConnectorId, Point,
    ConnectionPoint, ConnectionPointSide,
    NodeKind, ShapeRotation,
    Connector, ConnectorEndpoint,
    LegacyShapeNode, NodeInput,
} from "./core/types";
export type { CanvasNode as DiagramNode } from "./core/types";
export { isBranchingConnector, destinationList, normalizeNode, normalizeNodes } from "./core/types";

export type {
    NodeKindDefinition, NodeRegistry, NodeShapeProps, InspectorRow, NodeFieldDefinition,
} from "./core/registry";
export {
    resolveKind, resolvePort, resolvePorts, resolveRotation, mergeRegistry, registryPaletteEntries,
} from "./core/registry";
export { unknownKindDefinition } from "./core/fallback";

export type { CanvasPreset } from "./core/preset";

export type { EdgeRouter, EdgeRoute, EdgeRouteRequest, RoutedEndpoint, OrthogonalRouterOptions } from "./core/routing";
export { bezierRouter, straightRouter, orthogonalRouter } from "./core/routing";

export type { LayoutStrategy, LayoutRequest, AutoLayoutOptions, UseAutoLayoutOptions, GridLayoutOptions } from "./core/layout";
export { layeredLayout, gridLayout, useAutoLayout, autoLayoutNodes } from "./core/layout";

export type { ResolvedEndpoint } from "./core/geometry";
export {
    getPortPosition, getPortLocalPosition, resolveEndpoint, rotateSide, rotatePorts, SIDE_NORMALS,
} from "./core/geometry";

export { exportCanvasToJSON, downloadCanvasJSON, CanvasImportError } from "./core/serialize";

export { default as NodeInspector } from "./core/NodeInspector";
export type { NodeInspectorProps } from "./core/NodeInspector";
export { default as NodeEditor } from "./core/NodeEditor";
export type { NodeEditorProps, NodeDataField } from "./core/NodeEditor";
export { default as NodeView } from "./core/NodeView";
export type { NodeViewProps } from "./core/NodeView";
export { default as ConnectorView } from "./core/ConnectorView";
export type { ConnectorViewProps } from "./core/ConnectorView";
export { useViewport, DEFAULT_VIEWPORT } from "./core/useViewport";
export type { Viewport, UseViewportOptions } from "./core/useViewport";
export { default as ViewportControls } from "./core/ViewportControls";
export type { ViewportControlsProps } from "./core/ViewportControls";
export { default as NodePalette } from "./core/NodePalette";
export type { NodePaletteProps } from "./core/NodePalette";
export { useCanvas } from "./core/useCanvas";
export type { UseCanvasOptions, ConnectingState } from "./core/useCanvas";

/* ── The flowchart preset ───────────────────────────────────────────────────────────────────── */

export type {
    FlowchartKind, FlowchartNode, FlowchartNodeInput, FlowchartBase,
    CircleNode, RectangleNode, RectangleVariant, ControlNode, UnionNode, LoopNode, LoopMode, EndNode,
} from "./flowchart/types";
export type { CanvasOrientation, FlowDirection, FlowchartContext } from "./flowchart/orientation";
export { flowOf, FLOW_ROTATION, flowRotation } from "./flowchart/orientation";
export { flowchartRegistry } from "./flowchart/registry";
export { flowchartPaletteEntries } from "./flowchart/palette";
export { flowchartPreset } from "./flowchart/preset";
export {
    DEFAULT_PORTS, getNodePorts, getPort, getPortsForNode, getPortForNode, getNodeRotation,
    buildConnectorPath,
} from "./flowchart/ports";

/* ── The schematic preset ───────────────────────────────────────────────────────────────────── */

export type {
    Net, RailPolarity, ComponentPin, PinRole, SchematicKind, SchematicComponent,
    BreadboardFootprint, SchematicContext,
} from "./schematic/types";
export { pinKey } from "./schematic/types";
export type { NetlistIssue } from "./schematic/netlist";
export {
    netToConnectors, netsToConnectors, connectorsToNets, indexNetsByPin, netAtPin, validateNetlist,
} from "./schematic/netlist";
export { schematicRegistry, pinsToPorts } from "./schematic/registry";
export { schematicPreset, schematicPaletteEntries } from "./schematic/preset";

export type {
    BreadboardBank, BreadboardBus, BreadboardSpec, HoleRef, PlacedPin,
    BreadboardPlacement, BreadboardJumper, RowAssignment,
    SolverDiagnostic, SolverDiagnosticCode, BreadboardLayout, SolveOptions,
} from "./schematic/breadboard/types";
export { BreadboardSolverError, isSolved } from "./schematic/breadboard/types";
export {
    STANDARD_BREADBOARD, HALF_BREADBOARD, SPIKE_BREADBOARD, bankOf, columnsOf,
} from "./schematic/breadboard/spec";
export { solveBreadboard } from "./schematic/breadboard/solver";
export { default as BreadboardTable } from "./schematic/breadboard/BreadboardTable";
export type { BreadboardTableProps } from "./schematic/breadboard/BreadboardTable";
export type { BreadboardTableOptions, BreadboardToken } from "./schematic/breadboard/table";
export {
    breadboardLayoutToMarkdown, breadboardLayoutToJSON, downloadBreadboardJSON,
    indexTokens, usedRowRange, bankCell,
} from "./schematic/breadboard/table";

/* ── Deprecated aliases ─────────────────────────────────────────────────────────────────────── */

/**
 * A flowchart node, in either the current `kind` spelling or the legacy `shape` one.
 *
 * @deprecated Nodes discriminate on `kind` now. Use `FlowchartNode` for a flowchart node, or
 * `DiagramNode` for the engine's own generic node.
 */
export type CanvasNode<TData = unknown> = FlowchartNodeInput<TData>;

/** @deprecated Renamed to `FlowchartKind` — the engine's own kind type is the open `NodeKind`. */
export type NodeShape = FlowchartKind;

/**
 * @deprecated Use `PaletteEntry` from a preset's own node type — this alias is pinned to flowchart
 * nodes, and accepts the legacy `shape` spelling in `createNode`'s return.
 */
export type PaletteEntry<TData = unknown> = CorePaletteEntry<TData, FlowchartNodeInput<TData>>;

/** @deprecated Renamed to `flowchartPaletteEntries`. */
export const defaultPaletteEntries = flowchartPaletteEntries as unknown as PaletteEntry[];

/** A serialized diagram. Its `nodes` accept either the `kind` or the legacy `shape` spelling. */
export type CanvasDocument<TData = unknown> = CoreCanvasDocument<TData, FlowchartNodeInput<TData>>;

/** Parses and shape-checks a JSON string produced by `exportCanvasToJSON`. */
export const importCanvasFromJSON = coreImport as <TData = unknown>(json: string) => CanvasDocument<TData>;

// Referenced above only through the aliases; re-stated so `tsc` keeps the imports live.
export type { CoreCanvasNode, FlowchartNode as _FlowchartNode };
