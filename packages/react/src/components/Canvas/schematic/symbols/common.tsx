import { FC, ReactNode } from "react";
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

/**
 * The box a symbol draws into. A rotated part keeps the node box it was given — only the artwork
 * turns — so a quarter-turn swaps the width and height the symbol should draw against.
 */
export const frameOf = (node: SchematicComponent<any>, rotation: number) =>
    rotation % 180 === 0
        ? { w: node.width, h: node.height }
        : { w: node.height, h: node.width };

/**
 * Draws its children in a frame rotated about the node's centre, so every symbol can be authored
 * once in its natural horizontal orientation and still render vertically.
 *
 * Labels deliberately stay outside this: text should read horizontally whatever the part does.
 */
export const SymbolFrame: FC<{ node: SchematicComponent<any>; rotation: number; children: ReactNode }> = ({
    node, rotation, children,
}) => {
    if (!rotation) return <>{children}</>;
    const frame = frameOf(node, rotation);
    return (
        <g transform={
            `translate(${node.width / 2} ${node.height / 2}) rotate(${rotation}) `
            + `translate(${-frame.w / 2} ${-frame.h / 2})`
        }>
            {children}
        </g>
    );
};
