import { SpaceValue, ColorValue, SizeValue, WeightValue, RadiusValue } from 'utils/styles';
/**
 * Steps' slots. Every variable is
 * `--prismal-steps-<part>[-<state>]-<prop>[-light|-dark]`. The older
 * `--prismal-steps-gap`, `-bar-thickness` and `-marker-size` still work, as
 * fallbacks after the tree.
 */
export declare const stepsSlots: {
    readonly component: "steps";
    readonly parts: {
        readonly root: {
            readonly props: {
                readonly gap: "space";
                readonly size: "size";
            };
        };
        readonly marker: {
            readonly props: {
                readonly bg: "color";
                readonly color: "color";
                readonly border: "color";
                readonly size: "space";
                readonly radius: "radius";
            };
            readonly states: readonly ["done", "current", "todo"];
        };
        readonly line: {
            readonly props: {
                readonly color: "color";
                readonly size: "space";
            };
            readonly states: readonly ["done"];
        };
        readonly label: {
            readonly props: {
                readonly color: "color";
                readonly size: "size";
                readonly weight: "weight";
            };
            readonly states: readonly ["done", "current", "todo"];
        };
        readonly description: {
            readonly props: {
                readonly color: "color";
                readonly size: "size";
            };
        };
    };
    readonly modes: readonly ["bar", "numbered", "horizontal", "vertical"];
    readonly modeSelectors: {
        readonly bar: ".prismal-steps.type-bar";
        readonly numbered: ".prismal-steps.type-numbered";
        readonly horizontal: ".prismal-steps.is-horizontal";
        readonly vertical: ".prismal-steps.is-vertical";
    };
    readonly rootSelector: ".prismal-steps";
};
type Scheme<T> = T & {
    '@dark'?: T;
    '@light'?: T;
};
type States<T> = Scheme<T> & {
    ':done'?: Scheme<T>;
    ':current'?: Scheme<T>;
    ':todo'?: Scheme<T>;
};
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
interface LabelProps {
    color?: ColorValue;
    size?: SizeValue;
    weight?: WeightValue;
}
interface DescriptionProps {
    color?: ColorValue;
    size?: SizeValue;
}
type Parts = {
    root?: Scheme<RootProps>;
    marker?: States<MarkerProps>;
    line?: Scheme<LineProps> & {
        ':done'?: Scheme<LineProps>;
    };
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
export {};
