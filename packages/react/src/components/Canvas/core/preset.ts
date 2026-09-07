import { CanvasNode, PaletteEntry } from "./types";
import { NodeRegistry } from "./registry";
import { EdgeRouter } from "./routing";
import { AutoLayoutOptions, LayoutStrategy } from "./layout";

/**
 * @typedef {object} CanvasPreset
 * @description Everything that makes `Canvas` behave as one particular kind of diagram, in a single
 * object. `Diagram` and `Schematic` are each just `Canvas` bound to one of these — and `Canvas`'s own
 * defaults come from the same object, so a preset and its named component cannot drift apart.
 */
export interface CanvasPreset<TNode extends CanvasNode = CanvasNode, TCtx = unknown> {
    registry: NodeRegistry<TNode, TCtx>;
    /** How every edge is drawn. */
    router: EdgeRouter<TNode>;
    /** Builds this preset's arrangement when `autoLayout` is `true` or an options object. Omit for presets with no sensible automatic layout. */
    defaultLayout?: (options: AutoLayoutOptions) => LayoutStrategy<TNode>;
    paletteEntries: PaletteEntry<unknown, TNode>[];
    /** The render context handed to every kind callback when the caller doesn't supply one. */
    defaultContext: TCtx;
    /**
     * Derives the render context from Canvas's `orientation` prop, for presets that care about it.
     * Falls back to `defaultContext`.
     */
    contextFor?: (orientation: string | undefined) => TCtx;
    /** CSS modifier suffix — `prismal-canvas-<variant>`. */
    variant: string;
}
