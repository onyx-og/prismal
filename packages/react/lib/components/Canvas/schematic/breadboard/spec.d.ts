import { BreadboardBank, BreadboardSpec } from "./types";
/** A full-size solderless breadboard: 63 terminal rows, two five-hole banks, four bus strips. */
export declare const STANDARD_BREADBOARD: BreadboardSpec;
/** A half-size board: same columns, 30 rows. */
export declare const HALF_BREADBOARD: BreadboardSpec;
/** The 40-row board the R3F prototype in `spike/` draws. */
export declare const SPIKE_BREADBOARD: BreadboardSpec;
/** Which bank a column belongs to, or undefined for a bus column. */
export declare const bankOf: (spec: BreadboardSpec, col: string) => BreadboardBank | undefined;
/** The five hole columns of one bank, in order. */
export declare const columnsOf: (spec: BreadboardSpec, bank: BreadboardBank) => string[];
/** Rejects a board that could not be solved against in the first place. */
export declare const assertSpec: (spec: BreadboardSpec, fail: (message: string) => never) => void;
