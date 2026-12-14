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

// --- Shorthands ---------------------------------------------------------------

export type SpaceToken = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type SizeToken = 'xs' | 'sm' | 'md' | 'lg' | 'xl';
export type WeightToken = 'regular' | 'medium' | 'semibold' | 'bold';
export type RadiusToken = 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl' | 'full';
export type ShadowToken = 0 | 1 | 2 | 3 | 4 | 5 | 'overlay';
export type ColorToken =
    | 'primary' | 'primary-light' | 'primary-dark'
    | 'surface' | 'surface-raised' | 'text' | 'text-muted' | 'border'
    | 'success' | 'warning' | 'error';

/**
 * A raw CSS value, accepted everywhere a token is. Allowed for one-offs, but
 * it is the one thing a theme can no longer retint, so prefer the tokens.
 * Typed as a branded string so autocomplete still offers the tokens.
 */
export type Raw = string & { readonly __raw?: never };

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

const SPACE: Record<SpaceToken, string> = {
    none: '0',
    xs: 'var(--prismal-space-1)',
    sm: 'var(--prismal-space-2)',
    md: 'var(--prismal-space-3)',
    lg: 'var(--prismal-space-4)',
    xl: 'var(--prismal-space-5)',
};

const COLOR: Record<ColorToken, string> = {
    'primary': 'var(--color-primary)',
    'primary-light': 'var(--color-primary-light)',
    'primary-dark': 'var(--color-primary-dark)',
    'surface': 'var(--prismal-surface)',
    'surface-raised': 'var(--prismal-surface-raised)',
    'text': 'var(--prismal-text)',
    'text-muted': 'var(--prismal-text-muted)',
    'border': 'var(--prismal-border)',
    'success': 'var(--prismal-success)',
    'warning': 'var(--prismal-warning)',
    'error': 'var(--prismal-error)',
};

const JUSTIFY: Record<JustifyValue, string> = {
    start: 'flex-start', center: 'center', end: 'flex-end', between: 'space-between',
};

// A value lands inside a style attribute: strip anything that could end the
// declaration or open a new one.
const clean = (v: string) => v.replace(/[;{}<>]/g, '');

const resolveSpace = (v: unknown): string | undefined => {
    if (Array.isArray(v)) return v.map(resolveSpace).filter(Boolean).join(' ');
    if (typeof v === 'number') return `${v}px`;
    if (typeof v !== 'string') return undefined;
    return SPACE[v as SpaceToken] ?? clean(v);
};

/** `primary`, `primary/12` (12% over transparent), or a raw colour. */
export const resolveColor = (v: unknown): string | undefined => {
    if (typeof v !== 'string') return undefined;
    const [name, pct] = v.split('/');
    const base = COLOR[name as ColorToken];
    if (base && pct !== undefined && /^\d+(\.\d+)?$/.test(pct)) {
        return `color-mix(in srgb, ${base} ${pct}%, transparent)`;
    }
    return base ?? clean(v);
};

const fromScale = (prefix: string, tokens: readonly string[]) => (v: unknown): string | undefined => {
    if (typeof v === 'number') return prefix === '--prismal-elevation-' ? `var(${prefix}${v})` : String(v);
    if (typeof v !== 'string') return undefined;
    return tokens.includes(v) ? `var(${prefix}${v})` : clean(v);
};

const RESOLVE: Record<SlotKind, (v: unknown) => string | undefined> = {
    space: resolveSpace,
    color: resolveColor,
    size: fromScale('--prismal-font-size-', ['xs', 'sm', 'md', 'lg', 'xl']),
    weight: fromScale('--prismal-font-weight-', ['regular', 'medium', 'semibold', 'bold']),
    radius: fromScale('--prismal-radius-', ['none', 'xs', 'sm', 'md', 'lg', 'xl', 'full']),
    shadow: (v) => v === 'overlay' ? 'var(--prismal-shadow-overlay)'
        : typeof v === 'number' ? `var(--prismal-elevation-${v})`
        : typeof v === 'string' ? clean(v) : undefined,
    // Read by the CSS as `display: var(--…-hidden, <its display>)`: only a
    // true value is written; false leaves the slot unset.
    hidden: (v) => v === true ? 'none' : undefined,
    justify: (v) => typeof v === 'string' ? (JUSTIFY[v as JustifyValue] ?? clean(v)) : undefined,
    align: (v) => typeof v === 'string' ? clean(v) : undefined,
    keyword: (v) => typeof v === 'string' && /^[a-z-]+$/i.test(v) ? v : undefined,
};

/** Resolves one shorthand value for a property of the given kind. */
export const resolveSlotValue = (kind: SlotKind, value: unknown) => RESOLVE[kind](value);

// --- Manifest -----------------------------------------------------------------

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
export const defineSlots = <M extends SlotManifest>(manifest: M): M => manifest;

/** Name of a slot variable. Scheme-suffixed slots exist for colour properties only. */
export const slotVar = (
    component: string, part: string, prop: string,
    state?: string, scheme?: 'light' | 'dark'
) => `--prismal-${component}-${part}${state ? `-${state}` : ''}-${prop}${scheme ? `-${scheme}` : ''}`;

// --- Compiling ----------------------------------------------------------------

export interface StylesContext {
    /** The modes the component is in right now. */
    modes?: readonly string[];
    /** The component's nesting depth (1 for the outermost). */
    depth?: number;
}

type Node = { [key: string]: unknown };
const isNode = (v: unknown): v is Node => !!v && typeof v === 'object' && !Array.isArray(v);

/**
 * Walks one pass of a tree. `@mode` and `level` branches are skipped here;
 * compileStyles walks the active ones as later passes so that they override
 * the base whatever their position in the object.
 */
const walk = (
    m: SlotManifest, node: Node, out: Map<string, string>,
    part: string | undefined, state: string | undefined, scheme: 'light' | 'dark' | undefined
) => {
    for (const [key, value] of Object.entries(node)) {
        if (key === 'level' || (key.startsWith('@') && key !== '@dark' && key !== '@light')) continue;
        if (key === '@dark' || key === '@light') {
            if (isNode(value)) walk(m, value, out, part, state, key.slice(1) as 'light' | 'dark');
            continue;
        }
        if (key.startsWith(':')) {
            if (isNode(value)) walk(m, value, out, part, key.slice(1), scheme);
            continue;
        }
        if (m.parts[key] && isNode(value)) {
            // A nested part: state applies to the outer part's state, e.g.
            // `item: { ':current': { icon: {...} } }` is the icon of the
            // current item -- read as the icon's own `current` state.
            walk(m, value, out, key, state, scheme);
            continue;
        }
        if (!part) continue;
        const def = m.parts[part];
        const kind = def?.props[key];
        if (!kind) continue;
        if (state && !def.states?.includes(state)) continue;
        // Inline styles can't see the scheme; only colour slots have the
        // suffixed variants the stylesheets choose between.
        if (scheme && kind !== 'color') continue;
        const resolved = resolveSlotValue(kind, value);
        if (resolved === undefined || resolved === '') continue;
        out.set(slotVar(m.component, part, key, state, scheme), resolved);
    }
};

/** The mode and level branches of a tree, at any position, in tree order. */
const branches = (node: Node, modes: readonly string[], depth: number | undefined): Node[] => {
    const found: Node[] = [];
    const visit = (n: Node, prefix: Node[]) => {
        for (const [key, value] of Object.entries(n)) {
            if (!isNode(value)) continue;
            if (key.startsWith('@') && key !== '@dark' && key !== '@light') {
                if (modes.includes(key.slice(1))) found.push(rewrap(prefix, value));
                continue;
            }
            if (key === 'level') {
                const sub = depth !== undefined ? value[String(depth)] : undefined;
                if (isNode(sub)) found.push(rewrap(prefix, sub));
                continue;
            }
            visit(value, [...prefix, { [key]: null }]);
        }
    };
    visit(node, []);
    return found;
};

// Rebuilds the path down to a branch, so a branch nested in a part
// (`submenu: { level: { 2: {...} } }`) keeps applying under that part.
const rewrap = (path: Node[], leaf: Node): Node =>
    path.reduceRight<Node>((acc, seg) => ({ [Object.keys(seg)[0]]: acc }), leaf);

/**
 * Compiles a styles tree to slot variables for an element's style attribute.
 *
 * Precedence, lowest first: the base tree, then each active `@mode` branch,
 * then the `level` branch for the current depth; branches nested inside a
 * mode or level are resolved again, so `@collapsed: { level: {...} }` works.
 */
export const compileStyles = (
    m: SlotManifest, tree: Node | undefined, ctx: StylesContext = {}
): Record<string, string> => {
    const out = new Map<string, string>();
    if (!tree) return {};
    const modes = ctx.modes ?? [];
    const pending: Node[] = [tree];
    // Breadth-first: a branch's own branches apply after it.
    for (let i = 0; i < pending.length && i < 64; i++) {
        walk(m, pending[i], out, undefined, undefined, undefined);
        pending.push(...branches(pending[i], modes, ctx.depth));
    }
    const vars = Object.fromEntries(out);
    return m.derive ? { ...vars, ...m.derive(vars) } : vars;
};

/** Every slot variable a tree could set, in any mode or depth. */
export const slotNames = (m: SlotManifest, tree: Node | undefined): string[] => {
    if (!tree) return [];
    const all = new Set<string>();
    const depths = Array.from({ length: m.depth ?? 3 }, (_, i) => i + 1);
    for (const depth of depths) {
        for (const name of Object.keys(compileStyles(m, tree, { modes: m.modes, depth }))) all.add(name);
        for (const name of Object.keys(compileStyles(m, tree, { modes: [], depth }))) all.add(name);
    }
    return [...all];
};

/**
 * The style object for a component root: the compiled tree, plus `initial`
 * (guaranteed-invalid, so the CSS fallback applies) for each variable an
 * enclosing instance of the same component set but this one doesn't --
 * otherwise a nested Menu would inherit its parent's level-1 values.
 */
export const stylesToVars = (
    m: SlotManifest, tree: Node | undefined, ctx: StylesContext, inherited: readonly string[] = []
): Record<string, string> => {
    const vars = compileStyles(m, tree, ctx);
    for (const name of inherited) if (!(name in vars)) vars[name] = 'initial';
    return vars;
};

/**
 * Deep-merges trees left to right (later wins per key), e.g. a preset's tree
 * under an instance's.
 */
export const mergeStyles = <T extends object>(...trees: (T | undefined)[]): T | undefined => {
    const merge = (a: Node, b: Node): Node => {
        const out: Node = { ...a };
        for (const [k, v] of Object.entries(b)) {
            out[k] = isNode(v) && isNode(out[k]) ? merge(out[k] as Node, v) : v;
        }
        return out;
    };
    const present = trees.filter(Boolean) as unknown as Node[];
    if (!present.length) return undefined;
    return present.reduce((acc, t) => merge(acc, t)) as unknown as T;
};
