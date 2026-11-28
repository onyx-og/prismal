import { KeyboardEvent as ReactKeyboardEvent, MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent, RefObject } from "react";
import { CanvasNode, Connector, ConnectorId, NodeId, Point } from "./types";
import { Viewport } from "./useViewport";
export interface UseCanvasOptions<TNode extends CanvasNode = CanvasNode> {
    nodes: TNode[];
    connectors: Connector[];
    onNodesChange?: (nodes: TNode[]) => void;
    onConnectorsChange?: (connectors: Connector[]) => void;
    /** Whether shift/ctrl/meta-click adds to the current selection instead of replacing it. Defaults to true. */
    multiSelect?: boolean;
    /** Current pan/zoom, so pointer positions can be mapped back to content-space coordinates. */
    viewport?: Viewport;
}
interface RewireTarget {
    connectorId: ConnectorId;
    role: "source" | "destination";
}
export interface ConnectingState {
    pointerId: number;
    sourceNodeId: NodeId;
    sourcePointId: string;
    /** Pointer position, in canvas-local coordinates — where the in-progress connector's loose end is drawn. */
    currentPoint: Point;
    /**
     * Set when the dragged-from port already belongs to a connector: dropping on a new port then
     * moves that connector's matching endpoint instead of adding a second connector alongside it.
     */
    rewire?: RewireTarget;
}
/**
 * @function useCanvas
 * @description Drives Canvas's pointer interactions — node dragging, drag-to-connect (dragging a
 * port that already belongs to a connector rewires that connector's matching endpoint instead of
 * adding a new one alongside it), click-to-select (with shift/ctrl/meta for multi-select), and
 * Delete/Backspace removal of selected, deletable nodes and connectors. Canvas stays controlled:
 * this hook only ever proposes new arrays through `onNodesChange`/`onConnectorsChange`, it holds no
 * node state of its own besides the in-flight drag.
 */
export declare const useCanvas: <TNode extends CanvasNode<unknown>>(containerRef: RefObject<SVGSVGElement | null>, options: UseCanvasOptions<TNode>) => {
    connecting: ConnectingState | null;
    handlePointerDownNode: (node: TNode, event: ReactPointerEvent) => void;
    handlePointerDownPort: (node: TNode, pointId: string, event: ReactPointerEvent) => void;
    handlePointerMove: (event: ReactPointerEvent) => void;
    handlePointerUp: (event: ReactPointerEvent) => void;
    handleClickNode: (node: TNode, event: ReactMouseEvent) => void;
    handleClickConnector: (connector: Connector, event: ReactMouseEvent) => void;
    clearSelection: () => void;
    deleteSelected: () => void;
    handleKeyDown: (event: ReactKeyboardEvent) => void;
};
export {};
