import { FC } from "react";
import { CanvasNode } from "./types";
import { NodeKindDefinition, NodeShapeProps } from "./registry";

const UnknownShape: FC<NodeShapeProps> = ({ node }) => (
    <rect
        className="prismal-canvas-shape prismal-canvas-shape-unknown"
        x={0}
        y={0}
        width={node.width}
        height={node.height}
        rx={4}
    />
);

const UnknownKindLabel: FC<NodeShapeProps> = ({ node }) => (
    <text
        className="prismal-canvas-node-sublabel"
        x={node.width / 2}
        y={node.height / 2 + 11}
        textAnchor="middle"
        dominantBaseline="middle"
    >
        {node.kind}
    </text>
);

/**
 * Stands in for a node whose `kind` isn't in the active registry. Because `kind` is an open string,
 * that's reachable in normal use — an imported document written against another preset, or a
 * registry swapped at runtime — so the engine renders this dashed placeholder (carrying the
 * unresolved kind name, and offering no ports to connect) rather than throwing.
 */
export const unknownKindDefinition: NodeKindDefinition<CanvasNode, unknown> = {
    kind: "unknown",
    label: "Unknown",
    render: UnknownShape,
    ports: () => [],
    decorate: UnknownKindLabel,
};
