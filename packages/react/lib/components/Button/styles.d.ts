import { SpaceValue, ColorValue, RadiusValue, ShadowValue, SizeValue } from 'utils/styles';
/**
 * Button's slots. Every variable is `--prismal-button-root[-<state>]-<prop>[-light|-dark]`,
 * read before the flat theme slots (`--prismal-button-padding-<size>`, ...).
 * Instance props (`borderRadius`, `elevation`) win over the tree.
 */
export declare const buttonSlots: {
    readonly component: "button";
    readonly parts: {
        readonly root: {
            readonly props: {
                readonly bg: "color";
                readonly color: "color";
                readonly border: "color";
                readonly padding: "space";
                readonly height: "space";
                readonly gap: "space";
                readonly radius: "radius";
                readonly shadow: "shadow";
                readonly size: "size";
            };
            readonly states: readonly ["hover", "active"];
        };
    };
    readonly modes: readonly ["xs", "sm", "md", "lg", "default", "primary", "text", "circle"];
    readonly modeSelectors: {
        readonly xs: ".prismal-btn.btn-xs";
        readonly sm: ".prismal-btn.btn-sm";
        readonly md: ".prismal-btn.btn-md";
        readonly lg: ".prismal-btn.btn-lg";
        readonly default: ".prismal-btn.btn-default";
        readonly primary: ".prismal-btn.btn-primary";
        readonly text: ".prismal-btn.btn-text";
        readonly circle: ".prismal-btn.btn-circle";
    };
    readonly rootSelector: ".prismal-btn";
};
type Scheme<T> = T & {
    '@dark'?: Scheme<T>;
    '@light'?: Scheme<T>;
};
interface Paint {
    bg?: ColorValue;
    color?: ColorValue;
    border?: ColorValue;
}
interface RootProps extends Paint {
    /** Both axes, or `[block, inline]`. Replaces the size's default padding. */
    padding?: SpaceValue | [SpaceValue, SpaceValue];
    /** Height, and the minimum width (a circle button's width). */
    height?: SpaceValue;
    /** Gap between icon and label. */
    gap?: SpaceValue;
    radius?: RadiusValue;
    shadow?: ShadowValue;
    /** Font size. Height and padding are in em, so they follow it. */
    size?: SizeValue;
}
type Root = Scheme<RootProps & {
    /** Hover and keyboard focus; `bg` also colours the ripple. */
    ':hover'?: Scheme<Paint>;
    ':active'?: Scheme<{
        shadow?: ShadowValue;
    }>;
}>;
type Branch = Scheme<{
    root?: Root;
}>;
/**
 * A Button's `styles` tree: one part, `root`, with `:hover` / `:active`;
 * modes per size (`@xs` ... `@lg`), per type (`@default`, `@primary`,
 * `@text`) and `@circle`; `@dark` / `@light` for colours.
 * @example
 * styles={{ root: { radius: 'full' }, '@sm': { root: { padding: ['xs', 'md'] } },
 *           '@primary': { root: { ':hover': { bg: 'primary/80' } } } }}
 */
export type ButtonStyles = Branch & {
    '@xs'?: Branch;
    '@sm'?: Branch;
    '@md'?: Branch;
    '@lg'?: Branch;
    '@default'?: Branch;
    '@primary'?: Branch;
    '@text'?: Branch;
    '@circle'?: Branch;
};
export {};
