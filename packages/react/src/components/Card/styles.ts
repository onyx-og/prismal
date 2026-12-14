import { defineSlots, SpaceValue, ColorValue, RadiusValue, ShadowValue } from 'utils/styles';

/**
 * Card's slots. Every variable is `--prismal-card-<part>-<prop>[-light|-dark]`,
 * read before the flat theme slots (`--prismal-card-padding`, ...). Instance
 * props (`padding`, `borderRadius`, `elevation`, `bg*`) win over the tree.
 */
export const cardSlots = defineSlots({
    component: 'card',
    parts: {
        root: { props: { bg: 'color', color: 'color', radius: 'radius', shadow: 'shadow', padding: 'space' } },
        header: { props: { padding: 'space', bg: 'color', color: 'color' } },
        body: { props: { padding: 'space' } },
        footer: { props: { padding: 'space', bg: 'color', color: 'color' } },
    },
    modes: ['vertical', 'horizontal'],
    modeSelectors: { vertical: '.prismal-card.prismal-card-v', horizontal: '.prismal-card.prismal-card-h' },
    rootSelector: '.prismal-card',
} as const);

type Scheme<T> = T & { '@dark'?: Scheme<T>; '@light'?: Scheme<T> };
type Padding = SpaceValue | [SpaceValue, SpaceValue] | [SpaceValue, SpaceValue, SpaceValue, SpaceValue];

interface RootProps {
    bg?: ColorValue;
    color?: ColorValue;
    radius?: RadiusValue;
    shadow?: ShadowValue;
    /** Padding of every section; a section's own `padding` wins. */
    padding?: Padding;
}
interface SectionProps { padding?: Padding; bg?: ColorValue; color?: ColorValue }

type Branch = Scheme<{
    root?: Scheme<RootProps>;
    header?: Scheme<SectionProps>;
    body?: Scheme<{ padding?: Padding }>;
    footer?: Scheme<SectionProps>;
}>;

/**
 * A Card's `styles` tree: parts `root`, `header`, `body`, `footer`; modes
 * `@vertical` / `@horizontal` (the orientation); `@dark` / `@light` for colours.
 * @example
 * styles={{ root: { padding: 'lg' }, header: { bg: 'primary/8', padding: ['sm', 'lg'] } }}
 */
export type CardStyles = Branch & { '@vertical'?: Branch; '@horizontal'?: Branch };
