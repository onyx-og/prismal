/**
 * @typedef {object} AccentConfig
 * @description Configuration for accent colors.
 * @property {string} [accent] The primary accent color.
 * @property {string} [accentLight] The light variant of the accent color.
 * @property {string} [accentDark] The dark variant of the accent color.
 */
export interface AccentConfig {
    accent?: string;
    accentLight?: string;
    accentDark?: string;
}
/**
 * @function setAccentStyle
 * @description Applies accent color CSS variables to a style object.
 * @param {{[key: string]: any}} style The style object to modify.
 * @param {AccentConfig} conf The accent color configuration.
 * @returns {{[key: string]: any}} The modified style object.
 */
declare const setAccentStyle: (style: {
    [key: string]: any;
}, conf: AccentConfig) => {
    [key: string]: any;
} & {
    [key: string]: any;
};
/**
 * @typedef {object} BgConfig
 * @description Per-scheme surface override, the ComponentProps counterpart of
 * ThemeConfig's `surface`.
 * @property {string} [bg] Surface for both schemes.
 * @property {string} [bgLight] Surface only while the light scheme is active.
 * @property {string} [bgDark] Surface only while the dark scheme is active.
 */
export interface BgConfig {
    bg?: string;
    bgLight?: string;
    bgDark?: string;
}
/**
 * @function setBgStyle
 * @description Applies the per-scheme surface override variables to a style
 * object. An inline custom property cannot see which scheme is active, so this
 * sets one variable per scheme (`--prismal-bg-light` / `--prismal-bg-dark`)
 * and the component stylesheets pick the right one inside the same
 * light/dark rules that swap the theme tokens.
 * @param {{[key: string]: any}} style The style object to modify.
 * @param {BgConfig} conf The surface override configuration.
 * @returns {{[key: string]: any}} The modified style object.
 */
export declare const setBgStyle: (style: {
    [key: string]: any;
}, conf: BgConfig) => {
    [key: string]: any;
} & {
    [key: string]: any;
};
/**
 * @typedef {object} ThemeConfig
 * @description Configuration for the theme surface/ink tokens. Any value left
 * out is derived automatically from the ones given.
 * @property {string} [surface] The base surface (page-level background).
 * @property {string} [surfaceRaised] Raised surfaces: Card, Sheet, menus.
 * @property {string} [text] The primary ink.
 * @property {string} [textMuted] Secondary ink.
 * @property {string} [border] Hairlines and input borders.
 */
export interface ThemeConfig {
    surface?: string;
    surfaceRaised?: string;
    text?: string;
    textMuted?: string;
    border?: string;
}
/**
 * @function setThemeStyle
 * @description Applies theme token CSS variables to a style object, the same
 * way setAccentStyle applies accent -- pass the result as `style` on any
 * element and the theme applies to that subtree only, since custom properties
 * cascade no further than the scope they are set on.
 *
 * Only `surface` is required to restyle everything: the raised surface, ink,
 * muted ink and border are derived from it (lightened on a dark surface,
 * darkened on a light one, always keeping the surface's own hue cast), and any
 * explicit value overrides its derived counterpart.
 * @param {{[key: string]: any}} style The style object to modify.
 * @param {ThemeConfig} conf The theme configuration.
 * @returns {{[key: string]: any}} The modified style object.
 * @example
 * // A blue-black host theme: one color in, the full token set out.
 * const style = setThemeStyle({}, { surface: '#12141c' });
 * <div style={style}>...Prismal components...</div>
 */
export declare const setThemeStyle: (style: {
    [key: string]: any;
}, conf: ThemeConfig) => {
    [key: string]: any;
} & {
    [key: string]: any;
};
/** Which scheme a theme retint applies to. */
export type ThemeScheme = 'both' | 'light' | 'dark';
/**
 * @function getThemeCss
 * @description Renders a ThemeConfig as a CSS string, scoped to a scheme.
 *
 * `setThemeStyle` emits *inline* custom properties, and an inline property
 * outranks every stylesheet rule -- applied to a root element it would force
 * its palette onto both schemes. When a retint should follow the theme
 * contract instead (apply only while dark, or only while light), it has to be
 * a stylesheet rule under the contract's own selectors. This produces that
 * rule, so hosts don't hand-copy the selectors -- the contract stays defined
 * in one place, here.
 * @param {ThemeConfig} conf The palette; derived exactly as in setThemeStyle.
 * @param {ThemeScheme} [scheme='both'] Which scheme the retint applies to.
 * @param {string} [scope] A selector for the subtree the retint applies to
 * (e.g. a class). Omitted, the retint is page-wide (scoped to `:root`).
 * @returns {string} CSS text, ready for a `<style>` tag (see Theme).
 * @example
 * ```ts
 * getThemeCss({ surface: '#12141c' }, 'dark')
 * // @media (prefers-color-scheme: dark) { :root:not([data-theme='light']) { ... } }
 * // :root[data-theme='dark'] { ... }
 * ```
 */
export declare const getThemeCss: (conf: ThemeConfig, scheme?: ThemeScheme, scope?: string) => string;
/**
 * @function getTokenCss
 * @description Renders an already-built token map (the output of
 * setThemeStyle / setAccentStyle / setBgStyle) as CSS text, scoped to a
 * scheme and optionally to a subtree selector. The scheme-conditional forms
 * use the theme contract's two-rule pattern: the media query rules the
 * `system` preference, the data-theme stamp on :root outranks it both ways.
 * @param {{[key: string]: any}} tokens Custom-property map to emit.
 * @param {ThemeScheme} [scheme='both'] Which scheme the rules apply to.
 * @param {string} [scope] Subtree selector; omitted means page-wide (`:root`).
 * @returns {string} CSS text.
 */
export declare const getTokenCss: (tokens: {
    [key: string]: any;
}, scheme?: ThemeScheme, scope?: string) => string;
/**
 * @function hex2rgba
 * @description Converts a 3 or 6-digit hex color code to an rgba or rgb string.
 * @param {string} hex The hex color code (e.g., '#fff' or '#ffffff').
 * @param {number} [alpha] An optional alpha value (0-1).
 * @returns {string | undefined} The rgba or rgb string, or undefined if the hex is invalid.
 * @example
 * hex2rgba('#fff', 0.5) // 'rgba(255, 255, 255, 0.5)'
*/
export declare const hex2rgba: (hex: string, alpha: number) => string | undefined;
export { setAccentStyle };
