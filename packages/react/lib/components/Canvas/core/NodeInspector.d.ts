import { CanvasNode } from "./types";
import { NodeRegistry } from "./registry";
export interface NodeInspectorProps<TNode extends CanvasNode = CanvasNode, TCtx = unknown> {
    node: TNode;
    registry: NodeRegistry<TNode, TCtx>;
    ctx: TCtx;
    onEdit?: () => void;
    className?: string;
}
/**
 * @component NodeInspector
 * @description A fieldset-styled summary card for the selected node (inspired by `Card`'s
 * `type="fieldset"` + `legend`), whose legend hosts the Edit button that opens `NodeEditor`.
 * Canvas renders this only while exactly one node is selected. The rows between Kind and Position
 * come from the node's own kind definition, so no kind is named here.
 * @aliases Inspector, Properties panel
 */
declare const NodeInspector: <TNode extends CanvasNode<unknown>, TCtx>({ node, registry, ctx, onEdit, className, }: NodeInspectorProps<TNode, TCtx>) => import("react/jsx-runtime").JSX.Element;
export default NodeInspector;
