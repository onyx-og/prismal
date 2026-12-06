import { FC, useMemo } from 'react';
import { getThemeCss, ThemeConfig, ThemeScheme } from 'utils/colors';

/**
 * @typedef {object} ThemeRetintProps
 * @description Props for the ThemeRetint component.
 */
export interface ThemeRetintProps {
    /** The palette to apply; anything omitted is derived (see setThemeStyle). */
    theme: ThemeConfig;
    /**
     * Which scheme the retint applies to. `dark` and `light` follow the theme
     * contract -- active per the system preference unless the host's
     * data-theme stamp says otherwise. `both` (default) applies always.
     */
    scheme?: ThemeScheme;
}

/**
 * @component ThemeRetint
 * @description Retints Prismal's theme tokens for one scheme, page-wide.
 * Mount once at the app root. This is the stylesheet-level counterpart of
 * setThemeStyle: where that scopes a palette to a subtree in both schemes,
 * this scopes it to a *scheme* under the theme contract's own rules -- and
 * still never decides the scheme; the host's stamp does.
 * @aliases Theme override, Palette override
 * @param {ThemeRetintProps} props The component props.
 * @returns {React.ReactElement} A style element carrying the retint.
 * @example
 * // The suite's brand of dark; light stays untouched.
 * <ThemeRetint scheme="dark" theme={{ surface: '#12141c', surfaceRaised: '#181b26' }} />
 */
const ThemeRetint: FC<ThemeRetintProps> = ({ theme, scheme = 'both' }) => {
    const css = useMemo(() => getThemeCss(theme, scheme), [theme, scheme]);
    return <style>{css}</style>;
}

export default ThemeRetint;
