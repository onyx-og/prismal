import { Fragment } from "react";
import Card from "components/Card";
import Button from "components/Button";
import { CanvasNode } from "./types";
import { NodeRegistry, resolveKind } from "./registry";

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
const NodeInspector = <TNode extends CanvasNode, TCtx>({
    node, registry, ctx, onEdit, className,
}: NodeInspectorProps<TNode, TCtx>) => {
    const definition = resolveKind(registry, node.kind);
    const rows = definition.inspect?.(node, ctx) ?? [];

    let className_ = "prismal-canvas-inspector";
    if (className) className_ = `${className_} ${className}`;

    return (
        <Card
            className={className_}
            type="fieldset"
            padding="s"
            legend={
                <span className="prismal-canvas-inspector-legend">
                    <span className="prismal-canvas-inspector-legend-title">{node.name}</span>
                    <Button type="text" size="sm" iconName="edit" title="Edit node" onClick={onEdit} />
                </span>
            }
        >
            <dl className="prismal-canvas-inspector-fields">
                <dt>Kind</dt>
                <dd>{definition.label}</dd>
                {rows.map((row) => (
                    <Fragment key={row.label}>
                        <dt>{row.label}</dt>
                        <dd>{row.value}</dd>
                    </Fragment>
                ))}
                <dt>Position</dt>
                <dd>{Math.round(node.position.x)}, {Math.round(node.position.y)}</dd>
            </dl>
        </Card>
    );
};

export default NodeInspector;
