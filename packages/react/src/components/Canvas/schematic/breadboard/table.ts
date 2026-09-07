import { BreadboardBank, BreadboardLayout, HoleRef } from "./types";
import { columnsOf } from "./spec";

export interface BreadboardToken {
    /** What to print in the hole — `U1_OUT`, `R1_A`, or a bare net name for a jumper landing. */
    text: string;
    color: string;
    netId: string;
    /** Set when this hole holds a component lead rather than only a jumper end. */
    designator?: string;
}

const holeKey = (hole: HoleRef) => `${hole.col}${hole.row}`;

/** `U1` + `OUT` reads as `U1_OUT` — the spelling the hand-written breadboard tables use. */
const tokenText = (designator: string, pinLabel: string) =>
    (pinLabel ? `${designator}_${pinLabel}` : designator).toUpperCase().replace(/[^A-Z0-9_+-]/g, "_");

/**
 * Every occupied hole, indexed by `"<col><row>"`. A component lead wins over a jumper end, since the
 * lead is what a person is actually looking for when reading the table.
 */
export const indexTokens = (layout: BreadboardLayout): Map<string, BreadboardToken> => {
    const tokens = new Map<string, BreadboardToken>();

    layout.jumpers.forEach((jumper) => {
        [jumper.from, jumper.to].forEach((hole) => {
            if (tokens.has(holeKey(hole))) return;
            tokens.set(holeKey(hole), {
                text: jumper.label ?? jumper.netId,
                color: jumper.color,
                netId: jumper.netId,
            });
        });
    });

    layout.placements.forEach((placement) => {
        placement.pins.forEach((pin) => {
            tokens.set(holeKey(pin.hole), {
                text: tokenText(placement.designator, pin.label),
                color: placement.color,
                netId: pin.netId,
                designator: placement.designator,
            });
        });
    });

    return tokens;
};

/** The span of rows a layout actually uses, so a 63-row board doesn't print 50 empty rows. */
export const usedRowRange = (layout: BreadboardLayout): { from: number; to: number } => {
    const rows = [
        ...layout.assignments.map((a) => a.row),
        ...layout.placements.flatMap((p) => p.pins.map((pin) => pin.hole.row)),
        ...layout.jumpers.flatMap((j) => [j.from.row, j.to.row]),
    ];
    if (rows.length === 0) return { from: 1, to: 1 };
    return { from: Math.min(...rows), to: Math.max(...rows) };
};

export interface BreadboardTableOptions {
    /** Rows to print. Defaults to the span actually used. */
    rows?: { from: number; to: number };
    /** Wrap each token in a coloured span instead of printing it bare. Defaults to false. */
    colored?: boolean;
    /** Append the jumper list under the table. Defaults to true. */
    includeJumpers?: boolean;
    /** Printed in an empty hole. Defaults to a middle dot. */
    empty?: string;
}

/** One bank's five holes for a row, rendered as a single cell. */
export const bankCell = (
    layout: BreadboardLayout,
    tokens: Map<string, BreadboardToken>,
    bank: BreadboardBank,
    row: number,
    options: BreadboardTableOptions = {},
): string => {
    const { colored = false, empty = "·" } = options;
    return columnsOf(layout.spec, bank)
        .map((col) => {
            const token = tokens.get(`${col}${row}`);
            if (!token) return empty;
            return colored ? `<span style="color:${token.color}">${token.text}</span>` : token.text;
        })
        .join(" ");
};

/**
 * @function breadboardLayoutToMarkdown
 * @description Renders a solved board as the markdown table people actually build from: one row per
 * breadboard row, each bank's five holes in one cell, and the bus strips at the outer edges.
 */
export const breadboardLayoutToMarkdown = (
    layout: BreadboardLayout,
    options: BreadboardTableOptions = {},
): string => {
    const { includeJumpers = true } = options;
    const tokens = indexTokens(layout);
    const range = options.rows ?? usedRowRange(layout);

    const negative = layout.spec.buses.filter((b) => b.polarity === "negative").map((b) => b.id);
    const positive = layout.spec.buses.filter((b) => b.polarity === "positive").map((b) => b.id);
    const busMark = (ids: string[], row: number) =>
        ids.some((id) => tokens.has(`${id}${row}`)) ? "●" : "";

    const left = layout.spec.leftColumns.join(" ");
    const right = layout.spec.rightColumns.join(" ");

    const lines = [
        `| Row | Bus− | ${left} | ${right} | Bus+ |`,
        "|----:|:----:|:------|:------|:----:|",
    ];

    for (let row = range.from; row <= range.to; row++) {
        const l = bankCell(layout, tokens, "left", row, options);
        const r = bankCell(layout, tokens, "right", row, options);
        const bare = `${l}${r}`.replace(/[·\s]/g, "").length === 0;
        // Skip rows where nothing at all lands, including on a bus.
        if (bare && !busMark(negative, row) && !busMark(positive, row)) continue;
        lines.push(`| ${row} | ${busMark(negative, row)} | ${l} | ${r} | ${busMark(positive, row)} |`);
    }

    if (includeJumpers && layout.jumpers.length) {
        lines.push("", "**Jumpers**", "", "| # | From | To | Net | Reason | Colour |", "|---|------|----|-----|--------|--------|");
        layout.jumpers.forEach((jumper) => {
            lines.push(`| ${jumper.id} | ${jumper.from.col}${jumper.from.row} | ${jumper.to.col}${jumper.to.row} | ${jumper.label ?? jumper.netId} | ${jumper.reason} | ${jumper.color} |`);
        });
    }

    if (layout.diagnostics.length) {
        lines.push("", "**Diagnostics**", "");
        layout.diagnostics.forEach((d) => lines.push(`- ${d.severity === "error" ? "❌" : "⚠️"} \`${d.code}\` ${d.message}`));
    }

    return lines.join("\n");
};

/** Serializes a solved board. This is the artifact a 3D or external renderer consumes. */
export const breadboardLayoutToJSON = (layout: BreadboardLayout, pretty = true): string =>
    JSON.stringify(layout, null, pretty ? 2 : undefined);

/** Triggers a browser download of the layout as `.json`. Browser-only. */
export const downloadBreadboardJSON = (layout: BreadboardLayout, filename = "breadboard.json"): void => {
    const blob = new Blob([breadboardLayoutToJSON(layout)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = window.document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
};
