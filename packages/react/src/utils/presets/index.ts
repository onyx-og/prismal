/**
 * Theme presets: a theme's whole look in one object -- token values (scales,
 * palette per scheme, density) and a styles tree per component -- applied to
 * every instance under the theme. See proposals/styles-tree.md.
 *
 * A preset compiles to stylesheet rules (not inline styles: it applies to
 * every instance, portaled ones included) in the `prismal-preset` cascade
 * layer, which sits above Prismal's own defaults (`prismal-tokens`) and below
 * everything unlayered. Precedence, weakest first:
 *
 *   Prismal defaults < preset < host CSS < <Theme> props < instance props/styles
 */
import { setAccentStyle, setThemeStyle, getTokenCss, ThemeConfig } from 'utils/colors';
import {
    compileStyles, mergeStyles, SlotManifest, RadiusToken, SizeToken, WeightToken
} from 'utils/styles';
import { menuSlots } from 'components/Menu/styles';
import type { MenuStyles } from 'components/Menu/styles';
import { breadcrumbSlots } from 'components/Breadcrumb/styles';
import type { BreadcrumbStyles } from 'components/Breadcrumb/styles';
import { stepsSlots } from 'components/Steps/styles';
import type { StepsStyles } from 'components/Steps/styles';
import { tableSlots } from 'components/Table/styles';
import type { TableStyles } from 'components/Table/styles';
import { gallerySlots } from 'components/Gallery/styles';
import type { GalleryStyles } from 'components/Gallery/styles';
import { buttonSlots } from 'components/Button/styles';
import type { ButtonStyles } from 'components/Button/styles';
import { chipSlots } from 'components/Chip/styles';
import type { ChipStyles } from 'components/Chip/styles';
import { cardSlots } from 'components/Card/styles';
import type { CardStyles } from 'components/Card/styles';
import { fieldSlots } from 'components/Form/styles';
import type { FieldStyles } from 'components/Form/styles';

/** Token values a preset sets. Everything is optional; omitted tokens keep Prismal's. */
export interface PresetTokens extends ThemeConfig {
    /** Steps of the radius scale, e.g. `{ md: '.75rem' }`. */
    radius?: Partial<Record<RadiusToken, string>>;
    /**
     * The type scale's base (md). Prismal's is fluid, 1rem to 1.17rem with
     * the viewport; `'1rem'` fixes it. Every step is a multiple of it.
     */
    fontBase?: string;
    /**
     * Steps of the type scale: a number is a multiple of the base (so it
     * stays fluid), a string a fixed size.
     */
    fontSize?: Partial<Record<SizeToken, string | number>>;
    fontWeight?: Partial<Record<WeightToken, string | number>>;
    /** Steps of the elevation scale, and the floating-panel shadow. */
    elevation?: Partial<Record<0 | 1 | 2 | 3 | 4 | 5 | 'overlay', string>>;
    /** Spacing multiplier: .75 compact, 1 default, 1.25 spacious. */
    density?: number;
    borderWidth?: string;
    borderWidthThick?: string;
    /**
     * Any other custom property: the radius every component starts from
     * (`--prismal-radius`), or a component slot that predates styles trees
     * (`--prismal-card-border`, `--prismal-chip-radius`...).
     */
    vars?: Record<string, string>;
}

/** The components a preset can give a styles tree to. */
export interface PresetComponents {
    menu?: MenuStyles;
    breadcrumb?: BreadcrumbStyles;
    steps?: StepsStyles;
    table?: TableStyles;
    gallery?: GalleryStyles;
    button?: ButtonStyles;
    chip?: ChipStyles;
    card?: CardStyles;
    /** Every form field: TextInput, Textarea, Select, NumberInput, DateInput, DateInputCombo. */
    field?: FieldStyles;
}

/**
 * @typedef {object} ThemePreset
 * @description A theme's look: tokens, per-scheme tokens, and per-component
 * styles trees. Presets merge left to right, per key, so one can be spread or
 * layered over another.
 */
export interface ThemePreset {
    /** For debugging and for listing presets; not emitted. */
    name?: string;
    accent?: string;
    accentLight?: string;
    accentDark?: string;
    /** Tokens for both schemes. Palette values here apply in dark too. */
    tokens?: PresetTokens;
    /** Tokens applied only while the light scheme is active. */
    tokensLight?: PresetTokens;
    /** Tokens applied only while the dark scheme is active. */
    tokensDark?: PresetTokens;
    /** A styles tree per component, applied to every instance. */
    components?: PresetComponents;
}

const MANIFESTS: Record<keyof PresetComponents, SlotManifest> = {
    menu: menuSlots as unknown as SlotManifest,
    breadcrumb: breadcrumbSlots as unknown as SlotManifest,
    steps: stepsSlots as unknown as SlotManifest,
    table: tableSlots,
    gallery: gallerySlots as unknown as SlotManifest,
    button: buttonSlots as unknown as SlotManifest,
    chip: chipSlots as unknown as SlotManifest,
    card: cardSlots as unknown as SlotManifest,
    field: fieldSlots as unknown as SlotManifest,
};

// The spacing steps, re-declared wherever density changes: a custom
// property's calc() resolves where it is declared (mirrors vars.space-scale).
const SPACE_STEPS = ['.25rem', '.5rem', '.75rem', '1rem', '1.5rem', '2rem', '3rem'];

const clean = (v: string | number) => String(v).replace(/[;{}<>]/g, '');

// The type scale's steps as multiples of --prismal-font-base (vars.scss).
const FONT_STEPS: Record<SizeToken, number> = { xs: .75, sm: .875, md: 1, lg: 1.125, xl: 1.5 };
const fontStep = (n: number) => `calc(var(--prismal-font-base) * ${clean(n)})`;

/** Turns PresetTokens into custom-property declarations. */
const tokenVars = (t: PresetTokens | undefined): Record<string, string> => {
    if (!t) return {};
    const out: Record<string, string> = {};
    const { radius, fontBase, fontSize, fontWeight, elevation, density, borderWidth, borderWidthThick, vars, ...palette } = t;
    if (Object.keys(palette).length) Object.assign(out, setThemeStyle({}, palette));
    for (const [k, v] of Object.entries(radius ?? {})) out[`--prismal-radius-${k}`] = clean(v);
    // A step's calc() resolves where it is declared, so a new base re-declares
    // every step beside it (mirrors the steps in vars.scss).
    if (fontBase) {
        out['--prismal-font-base'] = clean(fontBase);
        for (const [k, n] of Object.entries(FONT_STEPS)) out[`--prismal-font-size-${k}`] = fontStep(n);
    }
    for (const [k, v] of Object.entries(fontSize ?? {})) {
        out[`--prismal-font-size-${k}`] = typeof v === 'number' ? fontStep(v) : clean(v);
    }
    for (const [k, v] of Object.entries(fontWeight ?? {})) out[`--prismal-font-weight-${k}`] = clean(v);
    for (const [k, v] of Object.entries(elevation ?? {})) {
        out[k === 'overlay' ? '--prismal-shadow-overlay' : `--prismal-elevation-${k}`] = clean(v);
    }
    if (density !== undefined) {
        out['--prismal-density'] = clean(density);
        SPACE_STEPS.forEach((step, i) => {
            out[`--prismal-space-${i + 1}`] = `calc(${step} * var(--prismal-density))`;
        });
    }
    if (borderWidth) out['--prismal-border-width'] = clean(borderWidth);
    if (borderWidthThick) out['--prismal-border-width-thick'] = clean(borderWidthThick);
    for (const [k, v] of Object.entries(vars ?? {})) {
        if (k.startsWith('--')) out[k] = clean(v);
    }
    return out;
};

const rule = (selector: string, vars: Record<string, string>) => {
    const decls = Object.entries(vars).map(([k, v]) => `${k}: ${v};`).join(' ');
    return decls ? `${selector} { ${decls} }` : '';
};

/** The entries of `vars` that differ from `base`. */
const diff = (vars: Record<string, string>, base: Record<string, string>) =>
    Object.fromEntries(Object.entries(vars).filter(([k, v]) => base[k] !== v));

/**
 * Rules for one component's tree: the base on the root selector, then each
 * mode on its selector, then each depth on `root[data-depth="N"]`, each
 * holding only what differs from the base. A mode and a depth together
 * (`@collapsed: { level: ... }`) is not expressible this way and is skipped.
 */
const componentRules = (m: SlotManifest, tree: object, prefix: string): string[] => {
    const root = m.rootSelector;
    if (!root) return [];
    const base = compileStyles(m, tree as any, { modes: [] });
    const rules = [rule(`${prefix}${root}`, base)];
    for (const mode of m.modes) {
        const selector = m.modeSelectors?.[mode];
        if (!selector) continue;
        rules.push(rule(`${prefix}${selector}`, diff(compileStyles(m, tree as any, { modes: [mode] }), base)));
    }
    for (let d = 1; d <= (m.depth ?? 0); d++) {
        rules.push(rule(`${prefix}${root}[data-depth="${d}"]`, diff(compileStyles(m, tree as any, { modes: [], depth: d }), base)));
    }
    return rules.filter(Boolean);
};

/** Merges presets left to right, per key. */
export const mergePresets = (...presets: (ThemePreset | undefined)[]): ThemePreset =>
    mergeStyles<ThemePreset>(...presets) ?? {};

/**
 * @function getPresetCss
 * @description Renders a preset (or several, merged left to right) as CSS in
 * the `prismal-preset` layer. Use it to write a static stylesheet at build
 * time -- the way to apply a preset under a CSP that forbids inline
 * `<style>` -- or let `<Theme preset>` inject it.
 * @param {ThemePreset | ThemePreset[]} preset The preset(s).
 * @param {string} [scope] A selector for the subtree the preset applies to;
 * omitted, it applies page-wide.
 * @returns {string} CSS text.
 * @example
 * fs.writeFileSync('preset.css', getPresetCss([presets.soft, { accent: '#0f766e' }]));
 */
export const getPresetCss = (preset: ThemePreset | ThemePreset[], scope?: string): string => {
    const p = Array.isArray(preset) ? mergePresets(...preset) : preset;
    const parts: string[] = [];

    const both = tokenVars(p.tokens);
    setAccentStyle(both, { accent: p.accent, accentLight: p.accentLight, accentDark: p.accentDark });
    if (Object.keys(both).length) parts.push(getTokenCss(both, 'both', scope));
    const light = tokenVars(p.tokensLight);
    if (Object.keys(light).length) parts.push(getTokenCss(light, 'light', scope));
    const dark = tokenVars(p.tokensDark);
    if (Object.keys(dark).length) parts.push(getTokenCss(dark, 'dark', scope));

    const prefix = scope ? `${scope} ` : '';
    for (const [key, tree] of Object.entries(p.components ?? {})) {
        const m = MANIFESTS[key as keyof PresetComponents];
        if (m && tree) parts.push(...componentRules(m, tree, prefix));
    }

    if (!parts.length) return '';
    // The order statement makes the preset layer outrank Prismal's defaults
    // whichever stylesheet loads first.
    return `@layer prismal-tokens, prismal-preset;\n@layer prismal-preset {\n${parts.join('\n')}\n}`;
};

export { presets } from './builtin';
