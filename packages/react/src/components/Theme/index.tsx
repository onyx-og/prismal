import { FC, ReactNode, useId, useMemo } from 'react';
import {
    setThemeStyle, setAccentStyle, getTokenCss,
    ThemeConfig, AccentConfig
} from 'utils/colors';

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
const Theme: FC<ThemeProps> = (props) => {
    const {
        theme, themeLight, themeDark,
        accent, accentLight, accentDark,
        children
    } = props;

    // useId's delimiters aren't valid in a class name.
    const id = useId().replace(/[^a-zA-Z0-9-]/g, '');
    // Scoping rides a class selector rather than inline variables so that the
    // per-scheme overrides work on a subtree too: an inline custom property
    // cannot see which scheme is active, but a class-scoped rule under the
    // contract's selectors can.
    const scope = children != null ? `.prismal-theme-${id}` : undefined;

    const css = useMemo(() => {
        const parts: string[] = [];

        const base: { [key: string]: any } = {};
        if (theme) setThemeStyle(base, theme);
        setAccentStyle(base, { accent, accentLight, accentDark });
        if (Object.keys(base).length) parts.push(getTokenCss(base, 'both', scope));

        if (themeLight) parts.push(getTokenCss(setThemeStyle({}, themeLight), 'light', scope));
        if (themeDark) parts.push(getTokenCss(setThemeStyle({}, themeDark), 'dark', scope));

        return parts.join('\n');
    }, [theme, themeLight, themeDark, accent, accentLight, accentDark, scope]);

    const style = css ? <style>{css}</style> : null;

    if (children == null) return <>{style}</>;

    // `display: contents` keeps the wrapper out of layout entirely -- it
    // exists only to carry the scope class the rules above select on.
    return <div className={`prismal-theme-${id}`} style={{ display: 'contents' }}>
        {style}
        {children}
    </div>;
}

export default Theme;
