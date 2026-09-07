import { BreadboardBank, BreadboardSpec } from "./types";

const LEFT = ["a", "b", "c", "d", "e"];
const RIGHT = ["f", "g", "h", "i", "j"];

const buses = [
    { id: "bus-l-", polarity: "negative" as const, side: "left" as const, label: "GND" },
    { id: "bus-l+", polarity: "positive" as const, side: "left" as const, label: "V+" },
    { id: "bus-r+", polarity: "positive" as const, side: "right" as const, label: "V+" },
    { id: "bus-r-", polarity: "negative" as const, side: "right" as const, label: "GND" },
];

/** A full-size solderless breadboard: 63 terminal rows, two five-hole banks, four bus strips. */
export const STANDARD_BREADBOARD: BreadboardSpec = {
    rows: 63,
    leftColumns: LEFT,
    rightColumns: RIGHT,
    buses,
};

/** A half-size board: same columns, 30 rows. */
export const HALF_BREADBOARD: BreadboardSpec = { ...STANDARD_BREADBOARD, rows: 30 };

/** The 40-row board the R3F prototype in `spike/` draws. */
export const SPIKE_BREADBOARD: BreadboardSpec = { ...STANDARD_BREADBOARD, rows: 40 };

/** Which bank a column belongs to, or undefined for a bus column. */
export const bankOf = (spec: BreadboardSpec, col: string): BreadboardBank | undefined => {
    if (spec.leftColumns.includes(col)) return "left";
    if (spec.rightColumns.includes(col)) return "right";
    return undefined;
};

/** The five hole columns of one bank, in order. */
export const columnsOf = (spec: BreadboardSpec, bank: BreadboardBank): string[] =>
    bank === "left" ? spec.leftColumns : spec.rightColumns;

/** Rejects a board that could not be solved against in the first place. */
export const assertSpec = (spec: BreadboardSpec, fail: (message: string) => never): void => {
    if (!Number.isInteger(spec.rows) || spec.rows < 1) fail(`Breadboard spec has ${spec.rows} rows.`);
    if (spec.leftColumns.length === 0 || spec.rightColumns.length === 0) {
        fail("Breadboard spec must have columns in both banks.");
    }
    const overlap = spec.leftColumns.filter((c) => spec.rightColumns.includes(c));
    if (overlap.length) fail(`Columns ${overlap.join(", ")} are in both banks.`);
    if (spec.buses.length === 0) fail("Breadboard spec has no bus strips, so no rail net could be placed.");
};
