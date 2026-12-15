// Avoid using alias here.

// The theme token layer (light defaults + the data-theme dark rules). Imported
// here so lib/index.css always carries it -- before this, the tokens only
// reached the bundle through a stray :root include in Alert's stylesheet.
import "./styles/theme.scss";

import Container from "./components/Container";
import Text from "./components/Text";
import Icon from "./components/Icon";
import Button from "./components/Button";
import ButtonGroup from "./components/ButtonGroup";
import Select, { SelectOption } from "./components/Form/Select";
import TextInput from "./components/Form/TextInput";
import Toggle from "./components/Form/Toggle";
import NumberInput from "./components/Form/NumberInput";
import FileInput from "./components/Form/FileInput";
import Range from "./components/Form/Range";
import DateInput from "./components/Form/DateInput";
import DateInputCombo, { DateRange } from "./components/Form/DateInputCombo";
import Textarea, { TextareaProps } from "./components/Form/Textarea";
import Divider, { DividerProps } from "./components/Divider";
import Steps, { StepsProps, StepItem, stepsSlots } from "./components/Steps";
import type { StepsStyles } from "./components/Steps";
import Group, { GroupProps, GroupSelection } from "./components/Group";
import FloatingActionMenu, { FloatingActionMenuProps, FloatingAction } from "./components/FloatingActionMenu";
import Marquee from "./components/Marquee";
import Dropdown from "./components/Dropdown";
import Tooltip from "./components/Tooltip";
import Menu, {MenuItem, MenuItemData, MenuContext, useMenuContext, MenuProps, MenuItemProps, MenuStyles, menuSlots} from "./components/Menu";
import {
    compileStyles, stylesToVars, mergeStyles, defineSlots, slotVar, resolveSlotValue, resolveColor
} from "./utils/styles";
import { getPresetCss, mergePresets, presets } from "./utils/presets";
import type { ThemePreset, PresetTokens, PresetComponents } from "./utils/presets";
import type {
    SlotManifest, SlotPart, SlotKind, StylesContext, Raw,
    SpaceValue, ColorValue, SizeValue, WeightValue, RadiusValue, ShadowValue, JustifyValue, AlignValue
} from "./utils/styles";
import List from "./components/List";
import Masonry from "./components/Masonry";
import Modal from "./components/Modal";
import SearchBar from "./components/SearchBar";
import Sidebar from "./components/Sidebar";
import Sheet, { SheetArea, useSheetArea } from "./components/Sheet";
import type { SheetAreaProps } from "./components/Sheet";
export type { SheetAreaProps };
import ActionBar from "./components/ActionBar";
import type {ActionBarItemConfig} from "./components/ActionBar/types";
import Alert from "./components/Alert";
import { setAccentStyle, setThemeStyle, setBgStyle, getThemeCss, hex2rgba, AccentConfig, ThemeConfig, BgConfig, ThemeScheme } from "./utils/colors";
import ThemeRetint from "./components/ThemeRetint";
import Theme from "./components/Theme";
import Card, {CardProps, cardSlots} from "./components/Card";
import type { CardStyles } from "./components/Card";
import { fieldSlots } from "./components/Form/styles";
import type { FieldStyles } from "./components/Form/styles";
import { buttonSlots } from "./components/Button/styles";
import type { ButtonStyles } from "./components/Button/styles";
import Slider, { SliderAnimation } from "./components/Slider";
import Header from "./components/Header";
import Table, { TableProps, TableRefType, CellData, tableSlots } from "./components/Table";
import type { TableStyles } from "./components/Table";
import Form from "./components/Form";
import {InputRefType} from "./components/Form/types";
import LazyItem from "./components/LazyItem";
import ParallaxItem from "./components/ParallaxItem";
import Pie from "./components/Pie";
import { Graph, GraphType } from "./components/Graph";
import Tabs from "./components/Tabs";
import Accordion from "./components/Accordion";
import View, { ViewItem } from "./components/View";
import Chip, { ChipProps, ChipType, chipSlots } from "./components/Chip";
import ContextMenu, { useContextMenu, ContextMenuButton } from "./components/ContextMenu";
import type { ContextMenuProps, ContextMenuAction, ContextMenuPoint, ContextMenuBind } from "./components/ContextMenu";
import type { ChipStyles } from "./components/Chip";
import Breadcrumb, { BreadcrumbItem, BreadcrumbProps, BreadcrumbItemProps, BreadcrumbItemConfig, breadcrumbSlots } from "./components/Breadcrumb";
import type { BreadcrumbStyles } from "./components/Breadcrumb";
import Gallery, { GalleryProps, gallerySlots } from "./components/Gallery";
import type { GalleryStyles } from "./components/Gallery";
import Sandbox, { SandboxProps } from "./components/Sandbox";
import Canvas, { CanvasProps } from "./components/Canvas";
import Diagram, { DiagramProps } from "./components/Canvas/flowchart";
import Schematic, { SchematicProps } from "./components/Canvas/schematic";
import {
    CanvasOrientation, FlowDirection, FlowchartContext,
    CanvasNode, DiagramNode, NodeId, NodeKind, NodeShape, Point, ConnectionPoint, ConnectionPointSide,
    ShapeRotation, LegacyShapeNode, NodeInput,
    CircleNode, RectangleNode, RectangleVariant, ControlNode, UnionNode, LoopNode, LoopMode, EndNode,
    FlowchartKind, FlowchartNode, FlowchartNodeInput,
    Connector, ConnectorId, ConnectorEndpoint, isBranchingConnector, destinationList,
    NodeKindDefinition, NodeRegistry, NodeShapeProps, InspectorRow, NodeFieldDefinition, CanvasPreset,
    resolveKind, resolvePort, resolvePorts, resolveRotation, mergeRegistry, registryPaletteEntries,
    flowchartRegistry, flowchartPaletteEntries, flowchartPreset,
    EdgeRouter, EdgeRoute, EdgeRouteRequest, bezierRouter, straightRouter, orthogonalRouter,
    LayoutStrategy, LayoutRequest, AutoLayoutOptions, UseAutoLayoutOptions,
    layeredLayout, gridLayout, autoLayoutNodes, useAutoLayout,
    exportCanvasToJSON, importCanvasFromJSON, downloadCanvasJSON, CanvasImportError, CanvasDocument,
    NodeInspector, NodeInspectorProps,
    NodeEditor, NodeEditorProps, NodeDataField,
    useViewport, DEFAULT_VIEWPORT, Viewport, UseViewportOptions,
    ViewportControls, ViewportControlsProps,
    NodePalette, NodePaletteProps, defaultPaletteEntries, PaletteEntry,
    Net, RailPolarity, ComponentPin, PinRole, SchematicKind, SchematicComponent,
    BreadboardFootprint, SchematicContext, NetlistIssue, pinKey,
    netToConnectors, netsToConnectors, connectorsToNets, indexNetsByPin, netAtPin, validateNetlist,
    schematicRegistry, schematicPreset, schematicPaletteEntries, pinsToPorts,
    BreadboardBank, BreadboardBus, BreadboardSpec, HoleRef, PlacedPin,
    BreadboardPlacement, BreadboardJumper, RowAssignment,
    SolverDiagnostic, SolverDiagnosticCode, BreadboardLayout, SolveOptions,
    BreadboardSolverError, isSolved, solveBreadboard, BreadboardTable, BreadboardTableProps,
    STANDARD_BREADBOARD, HALF_BREADBOARD, SPIKE_BREADBOARD, bankOf, columnsOf,
    BreadboardTableOptions, BreadboardToken,
    breadboardLayoutToMarkdown, breadboardLayoutToJSON, downloadBreadboardJSON,
    indexTokens, usedRowRange, bankCell,
} from "./components/Canvas";

import {
    useModal, useSidebar,
    useCursorPosition,
    useElementWidth, useElementHeight,
    useIntersectionObserver,
    useTransitionState,
    useElScrollThreshold, useElScrollPosition, useScrollThreshold,
    useBreakpoint
} from "hooks/";
import type { Breakpoint, UseBreakpointOptions, UseBreakpointResult } from "hooks/useBreakpoint";

export {Container, Text};
export {View, ViewItem};
export {Tabs, Accordion};
export {Pie};
export {Graph, GraphType};
export type { SelectOption };
export { ActionBar };
export type { ActionBarItemConfig };
export type { CardProps };
export { ButtonGroup, Button };
export { Slider };
export type { SliderAnimation };
export { Header };
export { Marquee };
export { Table };
export type { TableProps, TableRefType, CellData };
export { List, Masonry };
export { Gallery };
export type { GalleryProps };
export { Canvas, Diagram, Schematic };
export type { CanvasProps, DiagramProps, SchematicProps, CanvasOrientation, FlowDirection, FlowchartContext };
export type {
    CanvasNode, DiagramNode, NodeId, NodeKind, NodeShape, Point, ConnectionPoint, ConnectionPointSide,
    ShapeRotation, LegacyShapeNode, NodeInput,
    CircleNode, RectangleNode, RectangleVariant, ControlNode, UnionNode, LoopNode, LoopMode, EndNode,
    FlowchartKind, FlowchartNode, FlowchartNodeInput,
    Connector, ConnectorId, ConnectorEndpoint,
    NodeKindDefinition, NodeRegistry, NodeShapeProps, InspectorRow, NodeFieldDefinition, CanvasPreset,
    EdgeRouter, EdgeRoute, EdgeRouteRequest,
    LayoutStrategy, LayoutRequest, AutoLayoutOptions, UseAutoLayoutOptions,
    CanvasDocument,
};
export { isBranchingConnector, destinationList };
export { resolveKind, resolvePort, resolvePorts, resolveRotation, mergeRegistry, registryPaletteEntries };
export { flowchartRegistry, flowchartPaletteEntries, flowchartPreset };
export type {
    Net, RailPolarity, ComponentPin, PinRole, SchematicKind, SchematicComponent,
    BreadboardFootprint, SchematicContext, NetlistIssue,
};
export { pinKey, netToConnectors, netsToConnectors, connectorsToNets, indexNetsByPin, netAtPin, validateNetlist };
export { schematicRegistry, schematicPreset, schematicPaletteEntries, pinsToPorts };
export type {
    BreadboardBank, BreadboardBus, BreadboardSpec, HoleRef, PlacedPin,
    BreadboardPlacement, BreadboardJumper, RowAssignment,
    SolverDiagnostic, SolverDiagnosticCode, BreadboardLayout, SolveOptions,
    BreadboardTableOptions, BreadboardToken,
};
export { BreadboardSolverError, isSolved, solveBreadboard, BreadboardTable };
export type { BreadboardTableProps };
export { STANDARD_BREADBOARD, HALF_BREADBOARD, SPIKE_BREADBOARD, bankOf, columnsOf };
export {
    breadboardLayoutToMarkdown, breadboardLayoutToJSON, downloadBreadboardJSON,
    indexTokens, usedRowRange, bankCell,
};
export { bezierRouter, straightRouter, orthogonalRouter };
export { layeredLayout, gridLayout, autoLayoutNodes, useAutoLayout };
export { exportCanvasToJSON, importCanvasFromJSON, downloadCanvasJSON, CanvasImportError };
export { NodeInspector, NodeEditor };
export type { NodeInspectorProps, NodeEditorProps, NodeDataField };
export { useViewport, DEFAULT_VIEWPORT, ViewportControls };
export type { Viewport, UseViewportOptions, ViewportControlsProps };
export { NodePalette, defaultPaletteEntries };
export type { NodePaletteProps, PaletteEntry };
export {Icon, Card, Modal, Alert, SearchBar, Sidebar, Sheet, SheetArea, useSheetArea};
export { Form, Select, TextInput, Toggle, NumberInput, FileInput, Range, DateInput, DateInputCombo, Textarea, InputRefType };
export type { DateRange, TextareaProps };
export { Dropdown, Tooltip };
export { Menu, MenuItem, MenuItemData, MenuContext, useMenuContext, menuSlots };
export type { MenuStyles, BreadcrumbStyles, StepsStyles, TableStyles, GalleryStyles };
export type { ButtonStyles, ChipStyles, CardStyles, FieldStyles };
export { breadcrumbSlots, stepsSlots, tableSlots, gallerySlots, buttonSlots, chipSlots, cardSlots, fieldSlots };
export { compileStyles, stylesToVars, mergeStyles, defineSlots, slotVar, resolveSlotValue, resolveColor };
export { getPresetCss, mergePresets, presets };
export type { ThemePreset, PresetTokens, PresetComponents };
export type {
    SlotManifest, SlotPart, SlotKind, StylesContext, Raw,
    SpaceValue, ColorValue, SizeValue, WeightValue, RadiusValue, ShadowValue, JustifyValue, AlignValue
};
export type { MenuProps, MenuItemProps };
export { LazyItem, ParallaxItem };
export { Chip };
export { ContextMenu, useContextMenu, ContextMenuButton };
export type { ContextMenuProps, ContextMenuAction, ContextMenuPoint, ContextMenuBind };
export type { ChipProps, ChipType };
export { Divider, Steps, FloatingActionMenu, Group };
export type { GroupProps, GroupSelection };
export type { DividerProps, StepsProps, StepItem, FloatingActionMenuProps, FloatingAction };
export { Breadcrumb, BreadcrumbItem };
export type { BreadcrumbProps, BreadcrumbItemProps, BreadcrumbItemConfig };

export { setAccentStyle, setThemeStyle, setBgStyle, getThemeCss, hex2rgba };
export { Theme, ThemeRetint };
export type { AccentConfig, ThemeConfig, BgConfig, ThemeScheme };

// Dev-only tooling, grouped under a namespace rather than exported flat since it's not
// part of the design system itself (e.g. Sandbox is a docs/playground utility).
export const Dev = { Sandbox };
export type { SandboxProps };
export {
    useIntersectionObserver,
    useElementWidth,
    useElementHeight,
    useCursorPosition,
    useModal, useSidebar,
    useTransitionState,
    useElScrollThreshold, useElScrollPosition, useScrollThreshold,
    useBreakpoint
}
export type { Breakpoint, UseBreakpointOptions, UseBreakpointResult };