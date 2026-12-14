import { defineSlots, SpaceValue, ColorValue, RadiusValue } from 'utils/styles';

/**
 * The form fields' shared slots (TextInput, Textarea, Select, NumberInput,
 * DateInput, DateInputCombo). Every variable is
 * `--prismal-field-root-<prop>[-light|-dark]`, read before the flat theme
 * slots (`--prismal-field-padding`, `-radius`, `-bg`, `-border-color`).
 * The `borderRadius` prop wins over the tree.
 */
export const fieldSlots = defineSlots({
    component: 'field',
    parts: {
        root: {
            props: {
                padding: 'space', paddingBlock: 'space', paddingInline: 'space',
                radius: 'radius', bg: 'color', border: 'color',
            },
        },
    },
    modes: [],
    rootSelector: ':is(.prismal-input-text, .prismal-input-textarea, .prismal-input-select, .prismal-input-number, .prismal-input-date, .prismal-input-date-combo)',
} as const);

type Scheme<T> = T & { '@dark'?: Scheme<T>; '@light'?: Scheme<T> };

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
export type FieldStyles = Scheme<{ root?: Scheme<RootProps> }>;
