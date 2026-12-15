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
import { ThemeConfig } from 'utils/colors';
import { RadiusToken, SizeToken, WeightToken } from 'utils/styles';
import type { MenuStyles } from 'components/Menu/styles';
import type { BreadcrumbStyles } from 'components/Breadcrumb/styles';
import type { StepsStyles } from 'components/Steps/styles';
import type { TableStyles } from 'components/Table/styles';
import type { GalleryStyles } from 'components/Gallery/styles';
import type { ButtonStyles } from 'components/Button/styles';
import type { ChipStyles } from 'components/Chip/styles';
import type { CardStyles } from 'components/Card/styles';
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
/** Merges presets left to right, per key. */
export declare const mergePresets: (...presets: (ThemePreset | undefined)[]) => ThemePreset;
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
export declare const getPresetCss: (preset: ThemePreset | ThemePreset[], scope?: string) => string;
export { presets } from './builtin';
