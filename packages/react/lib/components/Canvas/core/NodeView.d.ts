import { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from "react";
import { CanvasNode } from "./types";
import { NodeRegistry } from "./registry";
export interface NodeViewProps<TNode extends CanvasNode = CanvasNode, TCtx = unknown> {
    node: TNode;
    registry: NodeRegistry<TNode, TCtx>;
    /** The preset's shared render context, handed to this kind's callbacks. */
    ctx: TCtx;
    onPointerDownNode?: (node: TNode, event: ReactPointerEvent) => void;
    onPointerDownPort?: (node: TNode, pointId: string, event: ReactPointerEvent) => void;
    onClickNode?: (node: TNode, event: ReactMouseEvent) => void;
}
declare const _default: <TNode extends CanvasNode<unknown>, TCtx>({ node, registry, ctx, onPointerDownNode, onPointerDownPort, onClickNode, }: NodeViewProps<TNode, TCtx>) => import("react/jsx-runtime").JSX.Element;
export default _default;
