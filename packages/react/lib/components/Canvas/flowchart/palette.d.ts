import { PaletteEntry } from "../core/types";
import { FlowchartNode } from "./types";
/**
 * The six built-in flowchart shapes, offered as-is by `NodePalette` when Canvas isn't given its own
 * `paletteEntries`. Derived from `flowchartRegistry`, so a kind added to the registry with a
 * `palette` block shows up here automatically. Exported so consumers can compose off of it —
 * `flowchartPaletteEntries.filter(...)` to disable one, `[...flowchartPaletteEntries, myEntry]` to
 * add one — rather than needing a separate "disable" prop.
 */
export declare const flowchartPaletteEntries: PaletteEntry<unknown, FlowchartNode<any>>[];
