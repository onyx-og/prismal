import { SpaceValue, ColorValue, SizeValue, WeightValue, RadiusValue } from 'utils/styles';
/**
 * Breadcrumb's slots. Every variable is
 * `--prismal-breadcrumb-<part>[-<state>]-<prop>[-light|-dark]`.
 * An instance prop (`padding`, `borderRadius`, `size`) wins over the tree.
 */
export declare const breadcrumbSlots: {
    readonly component: "breadcrumb";
    readonly parts: {
        readonly root: {
            readonly props: {
                readonly bg: "color";
                readonly padding: "space";
                readonly radius: "radius";
                readonly gap: "space";
            };
        };
        readonly item: {
            readonly props: {
                readonly color: "color";
                readonly size: "size";
                readonly weight: "weight";
            };
            readonly states: readonly ["current", "hover"];
        };
        readonly separator: {
            readonly props: {
                readonly color: "color";
                readonly size: "size";
                readonly hidden: "hidden";
            };
        };
    };
    readonly modes: readonly [];
    readonly rootSelector: ".prismal-breadcrumb";
};
type Scheme<T> = T & {
    '@dark'?: T;
    '@light'?: T;
};
interface RootProps {
    /** Background of the trail. None by default: a trail is text, not a box. */
    bg?: ColorValue;
    padding?: SpaceValue | [SpaceValue, SpaceValue];
    radius?: RadiusValue;
    /** Gap between items and separators. */
    gap?: SpaceValue;
}
interface ItemProps {
    color?: ColorValue;
    size?: SizeValue;
    weight?: WeightValue;
}
interface SeparatorProps {
    color?: ColorValue;
    size?: SizeValue;
    hidden?: boolean;
}
/**
 * A Breadcrumb's `styles` tree: parts `root`, `item`, `separator`; states
 * `:current` (the last item) and `:hover` on `item`; `@dark` / `@light` for
 * colours.
 * @example
 * styles={{ root: { padding: 'none' }, item: { size: 'xl', ':current': { color: 'text' } } }}
 */
export type BreadcrumbStyles = Scheme<{
    root?: Scheme<RootProps>;
    item?: Scheme<ItemProps & {
        ':current'?: Scheme<ItemProps>;
        ':hover'?: Scheme<Omit<ItemProps, 'size'>>;
    }>;
    separator?: Scheme<SeparatorProps>;
}>;
export {};
