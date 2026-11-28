import { CanvasNode } from "./types";
import { NodeKindDefinition } from "./registry";
/**
 * Stands in for a node whose `kind` isn't in the active registry. Because `kind` is an open string,
 * that's reachable in normal use — an imported document written against another preset, or a
 * registry swapped at runtime — so the engine renders this dashed placeholder (carrying the
 * unresolved kind name, and offering no ports to connect) rather than throwing.
 */
export declare const unknownKindDefinition: NodeKindDefinition<CanvasNode, unknown>;
