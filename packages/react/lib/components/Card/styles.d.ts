import { SpaceValue, ColorValue, RadiusValue, ShadowValue } from 'utils/styles';
/**
 * Card's slots. Every variable is `--prismal-card-<part>-<prop>[-light|-dark]`,
 * read before the flat theme slots (`--prismal-card-padding`, ...). Instance
 * props (`padding`, `borderRadius`, `elevation`, `bg*`) win over the tree.
 */
export declare const cardSlots: {
    readonly component: "card";
    readonly parts: {
        readonly root: {
            readonly props: {
                readonly bg: "color";
                readonly color: "color";
                readonly radius: "radius";
                readonly shadow: "shadow";
                readonly padding: "space";
            };
        };
        readonly header: {
            readonly props: {
                readonly padding: "space";
                readonly bg: "color";
                readonly color: "color";
            };
        };
        readonly body: {
            readonly props: {
                readonly padding: "space";
            };
        };
        readonly footer: {
            readonly props: {
                readonly padding: "space";
                readonly bg: "color";
                readonly color: "color";
            };
        };
    };
    readonly modes: readonly ["vertical", "horizontal"];
    readonly modeSelectors: {
        readonly vertical: ".prismal-card.prismal-card-v";
        readonly horizontal: ".prismal-card.prismal-card-h";
    };
    readonly rootSelector: ".prismal-card";
};
type Scheme<T> = T & {
    '@dark'?: Scheme<T>;
    '@light'?: Scheme<T>;
};
type Padding = SpaceValue | [SpaceValue, SpaceValue] | [SpaceValue, SpaceValue, SpaceValue, SpaceValue];
interface RootProps {
    bg?: ColorValue;
    color?: ColorValue;
    radius?: RadiusValue;
    shadow?: ShadowValue;
    /** Padding of every section; a section's own `padding` wins. */
    padding?: Padding;
}
interface SectionProps {
    padding?: Padding;
    bg?: ColorValue;
    color?: ColorValue;
}
type Branch = Scheme<{
    root?: Scheme<RootProps>;
    header?: Scheme<SectionProps>;
    body?: Scheme<{
        padding?: Padding;
    }>;
    footer?: Scheme<SectionProps>;
}>;
/**
 * A Card's `styles` tree: parts `root`, `header`, `body`, `footer`; modes
 * `@vertical` / `@horizontal` (the orientation); `@dark` / `@light` for colours.
 * @example
 * styles={{ root: { padding: 'lg' }, header: { bg: 'primary/8', padding: ['sm', 'lg'] } }}
 */
export type CardStyles = Branch & {
    '@vertical'?: Branch;
    '@horizontal'?: Branch;
};
export {};
