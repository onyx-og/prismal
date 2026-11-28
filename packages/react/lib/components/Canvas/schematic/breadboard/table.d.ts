import { BreadboardBank, BreadboardLayout } from "./types";
export interface BreadboardToken {
    /** What to print in the hole — `U1_OUT`, `R1_A`, or a bare net name for a jumper landing. */
    text: string;
    color: string;
    netId: string;
    /** Set when this hole holds a component lead rather than only a jumper end. */
    designator?: string;
}
/**
 * Every occupied hole, indexed by `"<col><row>"`. A component lead wins over a jumper end, since the
 * lead is what a person is actually looking for when reading the table.
 */
export declare const indexTokens: (layout: BreadboardLayout) => Map<string, BreadboardToken>;
/** The span of rows a layout actually uses, so a 63-row board doesn't print 50 empty rows. */
export declare const usedRowRange: (layout: BreadboardLayout) => {
    from: number;
    to: number;
};
export interface BreadboardTableOptions {
    /** Rows to print. Defaults to the span actually used. */
    rows?: {
        from: number;
        to: number;
    };
    /** Wrap each token in a coloured span instead of printing it bare. Defaults to false. */
    colored?: boolean;
    /** Append the jumper list under the table. Defaults to true. */
    includeJumpers?: boolean;
    /** Printed in an empty hole. Defaults to a middle dot. */
    empty?: string;
}
/** One bank's five holes for a row, rendered as a single cell. */
export declare const bankCell: (layout: BreadboardLayout, tokens: Map<string, BreadboardToken>, bank: BreadboardBank, row: number, options?: BreadboardTableOptions) => string;
/**
 * @function breadboardLayoutToMarkdown
 * @description Renders a solved board as the markdown table people actually build from: one row per
 * breadboard row, each bank's five holes in one cell, and the bus strips at the outer edges.
 */
export declare const breadboardLayoutToMarkdown: (layout: BreadboardLayout, options?: BreadboardTableOptions) => string;
/** Serializes a solved board. This is the artifact a 3D or external renderer consumes. */
export declare const breadboardLayoutToJSON: (layout: BreadboardLayout, pretty?: boolean) => string;
/** Triggers a browser download of the layout as `.json`. Browser-only. */
export declare const downloadBreadboardJSON: (layout: BreadboardLayout, filename?: string) => void;
