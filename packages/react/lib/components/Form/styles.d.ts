import { SpaceValue, ColorValue, RadiusValue } from 'utils/styles';
/**
 * The form fields' shared slots (TextInput, Textarea, Select, NumberInput,
 * DateInput, DateInputCombo). Every variable is
 * `--prismal-field-root-<prop>[-light|-dark]`, read before the flat theme
 * slots (`--prismal-field-padding`, `-radius`, `-bg`, `-border-color`).
 * The `borderRadius` prop wins over the tree.
 */
export declare const fieldSlots: {
    readonly component: "field";
    readonly parts: {
        readonly root: {
            readonly props: {
                readonly padding: "space";
                readonly paddingBlock: "space";
                readonly paddingInline: "space";
                readonly radius: "radius";
                readonly bg: "color";
                readonly border: "color";
            };
        };
    };
    readonly modes: readonly [];
    readonly rootSelector: ":is(.prismal-input-text, .prismal-input-textarea, .prismal-input-select, .prismal-input-number, .prismal-input-date, .prismal-input-date-combo)";
};
type Scheme<T> = T & {
    '@dark'?: Scheme<T>;
    '@light'?: Scheme<T>;
};
interface RootProps {
    /** The box padding, both axes. Wins over `paddingBlock` / `paddingInline`. */
    padding?: SpaceValue | [SpaceValue, SpaceValue];
    /** Vertical padding (also of Textarea's header and footer). */
    paddingBlock?: SpaceValue;
    /** Side padding (also of TextInput's before / after slots). */
    paddingInline?: SpaceValue;
    radius?: RadiusValue;
    /** Resting fill. Focus and hover keep their accent tint. */
    bg?: ColorValue;
    /** Resting border colour. */
    border?: ColorValue;
}
/**
 * A field's `styles` tree: one part, `root`; `@dark` / `@light` for colours.
 * @example
 * styles={{ root: { paddingInline: 'sm', radius: 'full', border: 'text-muted' } }}
 */
export type FieldStyles = Scheme<{
    root?: Scheme<RootProps>;
}>;
export {};
