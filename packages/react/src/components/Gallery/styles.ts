import { defineSlots, SpaceValue, ColorValue, SizeValue, RadiusValue, ShadowValue } from 'utils/styles';

/**
 * Gallery's slots. Every variable is
 * `--prismal-gallery-<part>-<prop>[-light|-dark]`.
 */
export const gallerySlots = defineSlots({
    component: 'gallery',
    parts: {
        root: { props: { gap: 'space', column: 'space', width: 'space' } },
        item: { props: { radius: 'radius', shadow: 'shadow', bg: 'color' } },
        image: { props: { fit: 'keyword' } },
        legend: { props: { bg: 'color', color: 'color', padding: 'space', size: 'size', hidden: 'hidden' } },
    },
    modes: [],
    rootSelector: '.prismal-gallery',
} as const);

type Scheme<T> = T & { '@dark'?: T; '@light'?: T };

interface RootProps {
    /** Gap between items, on every screen size. */
    gap?: SpaceValue;
    /** Narrowest a column may get before the grid drops one (e.g. '220px'). */
    column?: SpaceValue;
    /** Widest the gallery grows. */
    width?: SpaceValue;
}
interface ItemProps { radius?: RadiusValue; shadow?: ShadowValue; bg?: ColorValue }
interface ImageProps { fit?: 'cover' | 'contain' | 'fill' | 'none' | 'scale-down' }
interface LegendProps {
    /** Background of the legend; a dark fade over the image by default. */
    bg?: ColorValue;
    color?: ColorValue;
    padding?: SpaceValue | [SpaceValue, SpaceValue];
    size?: SizeValue;
    hidden?: boolean;
}

/**
 * A Gallery's `styles` tree: parts `root`, `item`, `image`, `legend`;
 * `@dark` / `@light` for colours.
 * @example
 * styles={{ root: { gap: 'sm', column: '180px' }, item: { radius: 'md' }, legend: { hidden: true } }}
 */
export type GalleryStyles = Scheme<{
    root?: Scheme<RootProps>;
    item?: Scheme<ItemProps>;
    image?: ImageProps;
    legend?: Scheme<LegendProps>;
}>;
