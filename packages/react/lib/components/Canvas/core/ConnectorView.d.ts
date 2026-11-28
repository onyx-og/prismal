import { MouseEvent as ReactMouseEvent } from "react";
import { CanvasNode, Connector } from "./types";
import { NodeRegistry } from "./registry";
import { EdgeRouter } from "./routing";
export interface ConnectorViewProps<TNode extends CanvasNode = CanvasNode, TCtx = unknown> {
    connector: Connector;
    nodes: readonly TNode[];
    registry: NodeRegistry<TNode, TCtx>;
    ctx: TCtx;
    router: EdgeRouter<TNode>;
    onClickConnector?: (connector: Connector, event: ReactMouseEvent) => void;
    /** Fades this connector — used while it's the one being rewired by a drag-to-connect gesture, so the in-progress preview line doesn't read as a duplicate. */
    dimmed?: boolean;
}
declare const _default: <TNode extends CanvasNode<unknown>, TCtx>({ connector, nodes, registry, ctx, router, onClickConnector, dimmed, }: ConnectorViewProps<TNode, TCtx>) => import("react/jsx-runtime").JSX.Element | null;
export default _default;
