import { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent, memo } from "react";
import { CanvasNode } from "./types";
import { NodeRegistry, resolveKind, resolvePorts, resolveRotation } from "./registry";
import { getPortLocalPosition } from "./geometry";

export interface NodeViewProps<TNode extends CanvasNode = CanvasNode, TCtx = unknown> {
    node: TNode;
    registry: NodeRegistry<TNode, TCtx>;
    /** The preset's shared render context, handed to this kind's callbacks. */
    ctx: TCtx;
    onPointerDownNode?: (node: TNode, event: ReactPointerEvent) => void;
    onPointerDownPort?: (node: TNode, pointId: string, event: ReactPointerEvent) => void;
    onClickNode?: (node: TNode, event: ReactMouseEvent) => void;
}

/**
 * @component NodeView
 * @description Renders a single node — its kind's shape, its label, and its connection points — and
 * wires up the pointer handlers Canvas uses to drive dragging and selection. Knows nothing about any
 * particular kind: everything specific comes from the node's `NodeKindDefinition`.
 */
const NodeView = <TNode extends CanvasNode, TCtx>({
    node, registry, ctx, onPointerDownNode, onPointerDownPort, onClickNode,
}: NodeViewProps<TNode, TCtx>) => {
    const definition = resolveKind(registry, node.kind);
    const rotation = resolveRotation(registry, node, ctx);
    const ports = resolvePorts(registry, node, ctx);
    const Shape = definition.render;
    const Decorate = definition.decorate;
    const label = definition.labelPosition?.(node, ctx) ?? { x: node.width / 2, y: node.height / 2 };

    let className = `prismal-canvas-node prismal-canvas-node-${node.kind}`;
    if (node.isSelected) className += " prismal-canvas-node-selected";
    if (node.isDragging) className += " prismal-canvas-node-dragging";
    if (node.draggable === false) className += " prismal-canvas-node-static";

    return (
        <g
            className={className}
            transform={`translate(${node.position.x}, ${node.position.y})`}
            data-node-id={node.id}
            onPointerDown={(event) => onPointerDownNode?.(node, event)}
            onClick={(event) => onClickNode?.(node, event)}
        >
            <Shape node={node} ctx={ctx} rotation={rotation} />
            {label ? (
                <text
                    className="prismal-canvas-node-label"
                    x={label.x}
                    y={label.y}
                    textAnchor="middle"
                    dominantBaseline="middle"
                >
                    {node.name}
                </text>
            ) : null}
            {Decorate ? <Decorate node={node} ctx={ctx} rotation={rotation} /> : null}
            {ports.map((port) => {
                const { x, y } = getPortLocalPosition(registry, node, port.id, ctx);
                return (
                    <g key={port.id} className="prismal-canvas-port-group">
                        <circle
                            className="prismal-canvas-port"
                            data-port-id={port.id}
                            cx={x}
                            cy={y}
                            r={5}
                            onPointerDown={(event) => {
                                event.stopPropagation();
                                onPointerDownPort?.(node, port.id, event);
                            }}
                        />
                        {port.label ? (
                            <text
                                className="prismal-canvas-port-label"
                                x={x + (port.side === "left" ? -8 : port.side === "right" ? 8 : 0)}
                                y={y + (port.side === "bottom" ? 14 : port.side === "top" ? -8 : 4)}
                                textAnchor={port.side === "left" ? "end" : port.side === "right" ? "start" : "middle"}
                            >
                                {port.label}
                            </text>
                        ) : null}
                    </g>
                );
            })}
        </g>
    );
};

// Memoized because every drag frame rewrites the whole `nodes` array: only the node whose object
// identity actually changed needs to re-render.
export default memo(NodeView) as typeof NodeView;
