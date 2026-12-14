import { defineSlots, SpaceValue, ColorValue, SizeValue, WeightValue, RadiusValue } from 'utils/styles';

/**
 * Breadcrumb's slots. Every variable is
 * `--prismal-breadcrumb-<part>[-<state>]-<prop>[-light|-dark]`.
 * An instance prop (`padding`, `borderRadius`, `size`) wins over the tree.
 */
export const breadcrumbSlots = defineSlots({
    component: 'breadcrumb',
    parts: {
        root: { props: { bg: 'color', padding: 'space', radius: 'radius', gap: 'space' } },
        item: {
            props: { color: 'color', size: 'size', weight: 'weight' },
            states: ['current', 'hover'],
        },
        separator: { props: { color: 'color', size: 'size', hidden: 'hidden' } },
    },
    modes: [],
    rootSelector: '.prismal-breadcrumb',
} as const);

type Scheme<T> = T & { '@dark'?: T; '@light'?: T };

interface RootProps {
    /** Background of the trail. None by default: a trail is text, not a box. */
    bg?: ColorValue;
    padding?: SpaceValue | [SpaceValue, SpaceValue];
    radius?: RadiusValue;
    /** Gap between items and separators. */
    gap?: SpaceValue;
}
interface ItemProps { color?: ColorValue; size?: SizeValue; weight?: WeightValue }
interface SeparatorProps { color?: ColorValue; size?: SizeValue; hidden?: boolean }

/**
 * A Breadcrumb's `styles` tree: parts `root`, `item`, `separator`; states
 * `:current` (the last item) and `:hover` on `item`; `@dark` / `@light` for
 * colours.
 * @example
 * styles={{ root: { padding: 'none' }, item: { size: 'xl', ':current': { color: 'text' } } }}
 */
export type BreadcrumbStyles = Scheme<{
    root?: Scheme<RootProps>;
    item?: Scheme<ItemProps & { ':current'?: Scheme<ItemProps>; ':hover'?: Scheme<Omit<ItemProps, 'size'>> }>;
    separator?: Scheme<SeparatorProps>;
}>;
