import { defineSlots, SpaceValue, ColorValue, SizeValue, WeightValue, RadiusValue } from 'utils/styles';

/**
 * Steps' slots. Every variable is
 * `--prismal-steps-<part>[-<state>]-<prop>[-light|-dark]`. The older
 * `--prismal-steps-gap`, `-bar-thickness` and `-marker-size` still work, as
 * fallbacks after the tree.
 */
export const stepsSlots = defineSlots({
    component: 'steps',
    parts: {
        root: { props: { gap: 'space', size: 'size' } },
        marker: {
            props: { bg: 'color', color: 'color', border: 'color', size: 'space', radius: 'radius' },
            states: ['done', 'current', 'todo'],
        },
        line: { props: { color: 'color', size: 'space' }, states: ['done'] },
        label: { props: { color: 'color', size: 'size', weight: 'weight' }, states: ['done', 'current', 'todo'] },
        description: { props: { color: 'color', size: 'size' } },
    },
    modes: ['bar', 'numbered', 'horizontal', 'vertical'],
    modeSelectors: {
        bar: '.prismal-steps.type-bar',
        numbered: '.prismal-steps.type-numbered',
        horizontal: '.prismal-steps.is-horizontal',
        vertical: '.prismal-steps.is-vertical',
    },
    rootSelector: '.prismal-steps',
} as const);

type Scheme<T> = T & { '@dark'?: T; '@light'?: T };
type States<T> = Scheme<T> & { ':done'?: Scheme<T>; ':current'?: Scheme<T>; ':todo'?: Scheme<T> };

interface RootProps {
    /** Gap between steps. */
    gap?: SpaceValue;
    /** Text size of the labels; descriptions sit a step below. */
    size?: SizeValue;
}
interface MarkerProps {
    /** Fill: the segment of a bar, the disc of a numbered marker. */
    bg?: ColorValue;
    /** Ink of a numbered marker (its number or check). */
    color?: ColorValue;
    /** Ring of a numbered marker. */
    border?: ColorValue;
    /** Thickness of a bar segment; diameter of a numbered marker. */
    size?: SpaceValue;
    radius?: RadiusValue;
}
interface LineProps {
    /** Colour of the line joining numbered markers. */
    color?: ColorValue;
    /** Its thickness. */
    size?: SpaceValue;
}
interface LabelProps { color?: ColorValue; size?: SizeValue; weight?: WeightValue }
interface DescriptionProps { color?: ColorValue; size?: SizeValue }

type Parts = {
    root?: Scheme<RootProps>;
    marker?: States<MarkerProps>;
    line?: Scheme<LineProps> & { ':done'?: Scheme<LineProps> };
    label?: States<LabelProps>;
    description?: Scheme<DescriptionProps>;
};

/**
 * A Steps `styles` tree: parts `root`, `marker`, `line`, `label`,
 * `description`; states `:done`, `:current`, `:todo` (`:done` only on
 * `line`); modes `@bar`, `@numbered`, `@horizontal`, `@vertical`; `@dark` /
 * `@light` for colours.
 *
 * A state's colours stand on their own: `marker.bg` styles the steps to do,
 * `marker[':done'].bg` the done ones, so a base colour never hides which
 * steps are done.
 * @example
 * styles={{ marker: { size: 'xs', ':done': { bg: 'success' } }, label: { ':current': { color: 'primary' } } }}
 */
export type StepsStyles = Scheme<Parts> & {
    '@bar'?: StepsStyles;
    '@numbered'?: StepsStyles;
    '@horizontal'?: StepsStyles;
    '@vertical'?: StepsStyles;
};
