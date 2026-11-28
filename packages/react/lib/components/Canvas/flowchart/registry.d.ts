import { ShapeRotation } from "../core/types";
import { NodeKindDefinition } from "../core/registry";
import { FlowchartNode } from "./types";
import { FlowchartContext } from "./orientation";
/**
 * The six built-in flowchart kinds. Compose off this rather than forking it —
 * `mergeRegistry(flowchartRegistry, { note: myNoteKind })` to add one, or pass a filtered
 * `paletteEntries` to hide one from the palette while keeping it renderable.
 */
export declare const flowchartRegistry: Readonly<Record<string, NodeKindDefinition<FlowchartNode<any>, FlowchartContext>>>;
export type { ShapeRotation };
