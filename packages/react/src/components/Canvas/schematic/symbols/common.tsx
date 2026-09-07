import { FC } from "react";
import { NodeShapeProps } from "../../core/registry";
import { SchematicComponent, SchematicContext } from "../types";

export type SymbolProps = NodeShapeProps<SchematicComponent<any>, SchematicContext>;
export type SchematicSymbol = FC<SymbolProps>;

/**
 * Every symbol paints its outline through this class so stroke width and colour stay uniform, with
 * the component's own `color` tinting only where a part sets one.
 */
export const bodyProps = (node: SchematicComponent<any>) => ({
    className: "prismal-schematic-symbol",
    ...(node.color ? { stroke: node.color } : {}),
});

/** The value printed under a symbol — "240R", "100nF". Placed just below the body. */
export const ValueLabel: SchematicSymbol = ({ node }) => (
    node.value ? (
        <text
            className="prismal-schematic-value"
            x={node.width / 2}
            y={node.height + 12}
            textAnchor="middle"
        >
            {node.value}
        </text>
    ) : null
);
