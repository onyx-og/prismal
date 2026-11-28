import { FC, ReactNode } from "react";
import { NodeShapeProps } from "../../core/registry";
import { SchematicComponent, SchematicContext } from "../types";
export type SymbolProps = NodeShapeProps<SchematicComponent<any>, SchematicContext>;
export type SchematicSymbol = FC<SymbolProps>;
/**
 * Every symbol paints its outline through this class so stroke width and colour stay uniform, with
 * the component's own `color` tinting only where a part sets one.
 */
export declare const bodyProps: (node: SchematicComponent<any>) => {
    stroke?: string | undefined;
    className: string;
};
/** The value printed under a symbol — "240R", "100nF". Placed just below the body. */
export declare const ValueLabel: SchematicSymbol;
/**
 * The box a symbol draws into. A rotated part keeps the node box it was given — only the artwork
 * turns — so a quarter-turn swaps the width and height the symbol should draw against.
 */
export declare const frameOf: (node: SchematicComponent<any>, rotation: number) => {
    w: number;
    h: number;
};
/**
 * Draws its children in a frame rotated about the node's centre, so every symbol can be authored
 * once in its natural horizontal orientation and still render vertically.
 *
 * Labels deliberately stay outside this: text should read horizontally whatever the part does.
 */
export declare const SymbolFrame: FC<{
    node: SchematicComponent<any>;
    rotation: number;
    children: ReactNode;
}>;
