import { defineSlots, SpaceValue, ColorValue, RadiusValue, ShadowValue, SizeValue } from 'utils/styles';

/**
 * Button's slots. Every variable is `--prismal-button-root[-<state>]-<prop>[-light|-dark]`,
 * read before the flat theme slots (`--prismal-button-padding-<size>`, ...).
 * Instance props (`borderRadius`, `elevation`) win over the tree.
 */
export const buttonSlots = defineSlots({
    component: 'button',
    parts: {
        root: {
            props: {
                bg: 'color', color: 'color', border: 'color',
                padding: 'space', height: 'space', gap: 'space',
                radius: 'radius', shadow: 'shadow', size: 'size',
            },
            states: ['hover', 'active'],
        },
    },
    modes: ['xs', 'sm', 'md', 'lg', 'default', 'primary', 'text', 'circle'],
    modeSelectors: {
        xs: '.prismal-btn.btn-xs', sm: '.prismal-btn.btn-sm', md: '.prismal-btn.btn-md', lg: '.prismal-btn.btn-lg',
        default: '.prismal-btn.btn-default', primary: '.prismal-btn.btn-primary', text: '.prismal-btn.btn-text',
        circle: '.prismal-btn.btn-circle',
    },
    rootSelector: '.prismal-btn',
} as const);

type Scheme<T> = T & { '@dark'?: Scheme<T>; '@light'?: Scheme<T> };

interface Paint { bg?: ColorValue; color?: ColorValue; border?: ColorValue }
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
    ':active'?: Scheme<{ shadow?: ShadowValue }>;
}>;
type Branch = Scheme<{ root?: Root }>;

/**
 * A Button's `styles` tree: one part, `root`, with `:hover` / `:active`;
 * modes per size (`@xs` ... `@lg`), per type (`@default`, `@primary`,
 * `@text`) and `@circle`; `@dark` / `@light` for colours.
 * @example
 * styles={{ root: { radius: 'full' }, '@sm': { root: { padding: ['xs', 'md'] } },
 *           '@primary': { root: { ':hover': { bg: 'primary/80' } } } }}
 */
export type ButtonStyles = Branch & {
    '@xs'?: Branch; '@sm'?: Branch; '@md'?: Branch; '@lg'?: Branch;
    '@default'?: Branch; '@primary'?: Branch; '@text'?: Branch; '@circle'?: Branch;
};
