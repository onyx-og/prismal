/**
 * Styles trees: per-part styling for components that render their own parts
 * from data (Menu, Breadcrumb, Steps...). See proposals/styles-tree.md.
 *
 * A tree is compiled to CSS custom properties -- never to an injected
 * <style> -- so it works under a strict CSP and plain CSS can set the same
 * variables. Prismal's stylesheets keep the selectors (states, schemes) and
 * read each slot through a fallback chain (see styles/slots.scss).
 *
 * Tree keys:
 * - a part name (`item`, `icon`...) descends into that part; parts nest
 *   freely, the innermost one wins (`item: { icon: {...} }` styles the icon);
 * - `:state` (`:current`, `:hover`) applies while the part is in that state;
 * - `@mode` (`@collapsed`, `@vertical`) applies while the component is in
 *   that mode -- resolved here, from what the component knows;
 * - `@dark` / `@light` apply in that scheme only -- resolved by CSS, since
 *   an inline style cannot see the scheme; colour properties only;
 * - `level: { 2: {...} }` applies at that nesting depth;
 * - anything else is a property, given as a shorthand (see resolve*).
 */
export type SpaceToken = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type SizeToken = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type WeightToken = 'regular' | 'medium' | 'semibold' | 'bold';
export type RadiusToken = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
export type ShadowToken = 0 | 1 | 2 | 3 | 4 | 5 | 'overlay';
export type ColorToken = 'primary' | 'primary-light' | 'primary-dark' | 'surface' | 'surface-raised' | 'text' | 'text-muted' | 'border' | 'success' | 'warning' | 'error';
/**
 * A raw CSS value, accepted everywhere a token is. Allowed for one-offs, but
 * it is the one thing a theme can no longer retint, so prefer the tokens.
 * Typed as a branded string so autocomplete still offers the tokens.
 */
export type Raw = string & {
    readonly __raw?: never;
};
export type SpaceValue = SpaceToken | Raw;
export type ColorValue = ColorToken | `${ColorToken}/${number}` | 'transparent' | 'inherit' | 'currentColor' | Raw;
export type SizeValue = SizeToken | Raw;
export type WeightValue = WeightToken | Raw;
export type RadiusValue = RadiusToken | Raw;
export type ShadowValue = ShadowToken | Raw;
export type JustifyValue = 'start' | 'center' | 'end' | 'between';
export type AlignValue = 'start' | 'center' | 'end' | 'justify';
/** The kinds of value a slot property takes; picks the shorthand resolver. */
export type SlotKind = 'space' | 'color' | 'size' | 'weight' | 'radius' | 'shadow' | 'hidden' | 'justify'
/** Text alignment: start, center, end, justify. */
 | 'align'
/** A CSS keyword passed through as given (e.g. object-fit's cover/contain). */
 | 'keyword';
/** `primary`, `primary/12` (12% over transparent), or a raw colour. */
export declare const resolveColor: (v: unknown) => string | undefined;
/** Resolves one shorthand value for a property of the given kind. */
export declare const resolveSlotValue: (kind: SlotKind, value: unknown) => string | undefined;
export interface SlotPart {
    /** Property name -> the kind of value it takes. */
    props: Record<string, SlotKind>;
    /** States this part has a read chain for (without the colon). */
    states?: readonly string[];
}
export interface SlotManifest {
    /** Variable prefix: `menu` gives `--prismal-menu-*`. */
    component: string;
    parts: Record<string, SlotPart>;
    /** Modes the component resolves itself (without the `@`). */
    modes: readonly string[];
    /**
     * Mode -> a selector matching the component's root in that mode, for
     * stylesheet output (theme presets), where modes can't be resolved in JS.
     */
    modeSelectors?: Record<string, string>;
    /** Deepest nesting level a `level` key may target. */
    depth?: number;
    /**
     * The selector of the component's root, for stylesheet output (theme
     * presets). Depth rules add `[data-depth="N"]` to it.
     */
    rootSelector?: string;
    /**
     * Adds variables that follow from the compiled ones (e.g. Table turns
     * cell borders on when a border colour is set). Run by both the inline
     * and the stylesheet paths, so a preset behaves like an instance tree.
     */
    derive?: (vars: Record<string, string>) => Record<string, string>;
}
/** Identity, typed: declares a component's slots in one place. */
export declare const defineSlots: <M extends SlotManifest>(manifest: M) => M;
/** Name of a slot variable. Scheme-suffixed slots exist for colour properties only. */
export declare const slotVar: (component: string, part: string, prop: string, state?: string, scheme?: 'light' | 'dark') => string;
export interface StylesContext {
    /** The modes the component is in right now. */
    modes?: readonly string[];
    /** The component's nesting depth (1 for the outermost). */
    depth?: number;
}
type Node = {
    [key: string]: unknown;
};
/**
 * Compiles a styles tree to slot variables for an element's style attribute.
 *
 * Precedence, lowest first: the base tree, then each active `@mode` branch,
 * then the `level` branch for the current depth; branches nested inside a
 * mode or level are resolved again, so `@collapsed: { level: {...} }` works.
 */
export declare const compileStyles: (m: SlotManifest, tree: Node | undefined, ctx?: StylesContext) => Record<string, string>;
/** Every slot variable a tree could set, in any mode or depth. */
export declare const slotNames: (m: SlotManifest, tree: Node | undefined) => string[];
/**
 * The style object for a component root: the compiled tree, plus `initial`
 * (guaranteed-invalid, so the CSS fallback applies) for each variable an
 * enclosing instance of the same component set but this one doesn't --
 * otherwise a nested Menu would inherit its parent's level-1 values.
 */
export declare const stylesToVars: (m: SlotManifest, tree: Node | undefined, ctx: StylesContext, inherited?: readonly string[]) => Record<string, string>;
/**
 * Deep-merges trees left to right (later wins per key), e.g. a preset's tree
 * under an instance's.
 */
export declare const mergeStyles: <T extends object>(...trees: (T | undefined)[]) => T | undefined;
export {};
