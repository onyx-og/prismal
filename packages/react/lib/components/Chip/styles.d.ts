import { SpaceValue, ColorValue, RadiusValue, SizeValue, WeightValue } from 'utils/styles';
/**
 * Chip's slots. Every variable is `--prismal-chip-root[-<state>]-<prop>[-light|-dark]`,
 * read before the flat theme slots (`--prismal-chip-padding-<size>`, ...).
 * The `borderRadius` prop wins over the tree.
 */
export declare const chipSlots: {
    readonly component: "chip";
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
                readonly size: "size";
                readonly weight: "weight";
            };
            readonly states: readonly ["hover", "selected"];
        };
    };
    readonly modes: readonly ["sm", "md", "lg", "default", "primary", "text"];
    readonly modeSelectors: {
        readonly sm: ".prismal-chip.chip-sm";
        readonly md: ".prismal-chip.chip-md";
        readonly lg: ".prismal-chip.chip-lg";
        readonly default: ".prismal-chip.chip-default";
        readonly primary: ".prismal-chip.chip-primary";
        readonly text: ".prismal-chip.chip-text";
    };
    readonly rootSelector: ".prismal-chip";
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
    padding?: SpaceValue | [SpaceValue, SpaceValue];
    height?: SpaceValue;
    gap?: SpaceValue;
    radius?: RadiusValue;
    /** Font size of the label. */
    size?: SizeValue;
    weight?: WeightValue;
}
type Root = Scheme<RootProps & {
    /** Hover on an interactive chip. */
    ':hover'?: Scheme<Paint>;
    /** A selected chip (on top of its `selectedType` look). */
    ':selected'?: Scheme<Paint>;
}>;
type Branch = Scheme<{
    root?: Root;
}>;
/**
 * A Chip's `styles` tree: one part, `root`, with `:hover` / `:selected`;
 * modes per size (`@sm`, `@md`, `@lg`) and per shown type (`@default`,
 * `@primary`, `@text`); `@dark` / `@light` for colours.
 * @example
 * styles={{ root: { radius: 'full', weight: 'medium' }, '@text': { root: { ':selected': { bg: 'primary/10' } } } }}
 */
export type ChipStyles = Branch & {
    '@sm'?: Branch;
    '@md'?: Branch;
    '@lg'?: Branch;
    '@default'?: Branch;
    '@primary'?: Branch;
    '@text'?: Branch;
};
export {};
