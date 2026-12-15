import { FC, ReactNode } from 'react';
import { ThemeConfig, AccentConfig } from 'utils/colors';
import { ThemePreset } from 'utils/presets';
/**
 * @typedef {object} ThemeProps
 * @description Props for the Theme component.
 */
export interface ThemeProps extends AccentConfig {
    /**
     * The palette, applied in both schemes. Anything omitted is derived from
     * `surface` (see setThemeStyle).
     */
    theme?: ThemeConfig;
    /** Palette overrides applied only while the light scheme is active. */
    themeLight?: ThemeConfig;
    /** Palette overrides applied only while the dark scheme is active. */
    themeDark?: ThemeConfig;
    /**
     * A theme preset (or several, merged left to right): token values and a
     * styles tree per component, for every instance under this Theme. The
     * Theme's own props win over its preset; host CSS wins over both.
     * @example
     * <Theme preset={[presets.soft, presets.compact]} accent="#0f766e" />
     */
    preset?: ThemePreset | ThemePreset[];
    /**
     * Nonce for the injected `<style>`, for a Content Security Policy that
     * only allows nonced styles. Alternatively, write the CSS out at build
     * time with getPresetCss / getThemeCss and skip injection.
     */
    nonce?: string;
    /**
     * Without children, the theme applies page-wide. With children, it scopes
     * to that subtree alone -- including the per-scheme overrides. Themes
     * nest: tokens resolve from the nearest enclosing Theme, and an inner
     * Theme that only sets `themeDark` lets the outer palette show through
     * while light is active.
     *
     * Note that custom properties follow the DOM, not the React tree: content
     * portaled elsewhere (a Modal/Sheet with `areaId`) escapes the scope
     * unless the portal target is itself inside the wrapper.
     */
    children?: ReactNode;
}
/**
 * @component Theme
 * @description The front door for theming: accent and palette, page-wide or
 * scoped to a subtree, uniform or per scheme. Everything it does lands as
 * token custom properties, so it composes with CSS overrides and never
 * decides light vs dark itself -- the host's `data-theme` stamp (or the
 * system preference) keeps that role, exactly per the theme contract.
 *
 * Mount once at the app root for a brand:
 * @aliases ThemeProvider, Theme provider, ~Color mode
 * @example
 * <Theme accent="#6200EE" themeDark={{ surface: '#12141c' }} />
 *
 * Or wrap a subtree to retheme just that region:
 * @example
 * <Theme theme={{ surface: '#fdf6ec' }} themeDark={{ surface: '#1c1633' }}>
 *   <Card>…</Card>
 * </Theme>
 * @param {ThemeProps} props The component props.
 * @returns {React.ReactElement} A style element, plus a layout-neutral
 * wrapper when children are given.
 */
declare const Theme: FC<ThemeProps>;
export default Theme;
