import { FC, ReactNode, CSSProperties, useMemo } from 'react';
import ComponentProps from '../Component';
import Icon from '../Icon';
import { setAccentStyle } from '../../utils/colors';
import { compileStyles } from '../../utils/styles';
import { stepsSlots, StepsStyles } from './styles';
import './index.scss';

import { pickData } from '../../utils';
/**
 * @typedef {object} StepItem
 * @description One step of a Steps indicator.
 */
export interface StepItem {
    /** Stable key; defaults to the step's index. */
    key?: string;
    /** The step's name. */
    label: ReactNode;
    /** A line under the label. */
    description?: ReactNode;
}

/**
 * @typedef {object} StepsProps
 * @description Props for the Steps component.
 */
export interface StepsProps extends ComponentProps {
    /** The steps, in order. */
    steps: StepItem[];
    /**
     * Index of the step being shown. Steps before it are done, steps after it
     * are to come. Use `steps.length` once every step is done.
     */
    current: number;
    /**
     * - `bar` (default): a segment per step, labels underneath.
     * - `numbered`: a numbered marker per step, joined by a line; done steps
     *   show a check.
     */
    type?: 'bar' | 'numbered';
    /** Layout direction. Defaults to `horizontal`. */
    orientation?: 'horizontal' | 'vertical';
    /** Hides the labels (they stay available to assistive technology). */
    hideLabels?: boolean;
    /**
     * Makes done steps clickable, to go back to them. Called with the step's
     * index.
     */
    onStepClick?: (index: number) => void;
    /**
     * Accessible name for the list. Defaults to `Step 2 of 3`, with the
     * current step and the total.
     */
    'aria-label'?: string;
    /**
     * Styles for the markers, line, labels and descriptions, per state and
     * mode, compiled to `--prismal-steps-*` variables (see StepsStyles).
     */
    styles?: StepsStyles;
}

/**
 * @component Steps
 * @description Where the user is in a multi-step flow: each step with its
 * label, the current one marked, the done ones filled.
 * @aliases Stepper, Wizard steps, Progress steps, ~Progress, ~Timeline
 * @param {StepsProps} props The component props.
 * @returns {React.ReactElement} The rendered Steps component.
 * @example
 * <Steps current={1} steps={[{ label: 'Account' }, { label: 'Verify email' }, { label: 'Your handle' }]} />
 */
const Steps: FC<StepsProps> = (props) => {
    const {
        "data-id": dataId,
        steps,
        current,
        type = 'bar',
        orientation = 'horizontal',
        hideLabels = false,
        onStepClick,
        className, style,
        accent, accentLight, accentDark,
        styles,
    } = props;

    const slotVars = useMemo(
        () => compileStyles(stepsSlots, styles as any, { modes: [type, orientation] }),
        [styles, type, orientation]);

    let style_: { [key: string]: any } = { ...slotVars, '--prismal-steps-count': steps.length };
    setAccentStyle(style_, { accent, accentLight, accentDark });
    if (style) style_ = { ...style_, ...style };

    let className_ = `prismal-steps type-${type} is-${orientation}`;
    if (hideLabels) className_ = `${className_} hide-labels`;
    if (className) className_ = `${className_} ${className}`;

    const shown = Math.min(Math.max(current, 0), steps.length - 1) + 1;
    const label = props['aria-label']
        ?? (current >= steps.length ? `All ${steps.length} steps done` : `Step ${shown} of ${steps.length}`);

    return <ol {...pickData(props)} data-id={dataId} className={className_} style={style_} aria-label={label}>
        {steps.map((step, i) => {
            const state = i < current ? 'done' : i === current ? 'current' : 'todo';
            const clickable = state === 'done' && !!onStepClick;
            const marker = <span className="prismal-steps-marker" aria-hidden="true">
                {type === 'numbered' ? (state === 'done' ? <Icon name="check" /> : i + 1) : null}
            </span>;
            const text = <span className="prismal-steps-text">
                <span className="prismal-steps-label">{step.label}</span>
                {step.description != null
                    ? <span className="prismal-steps-description">{step.description}</span>
                    : null}
                {/* Spoken, not shown: the state is otherwise only a colour. */}
                <span className="prismal-steps-sr">
                    {state === 'done' ? ' (done)' : state === 'todo' ? ' (to do)' : ''}
                </span>
            </span>;
            return <li
                key={step.key ?? i}
                className={`prismal-steps-item is-${state}`}
                aria-current={state === 'current' ? 'step' : undefined}
            >
                {clickable
                    ? <button type="button" className="prismal-steps-button" onClick={() => onStepClick!(i)}>
                        {marker}{text}
                    </button>
                    : <>{marker}{text}</>}
            </li>;
        })}
    </ol>;
};

export default Steps;
export { Steps, stepsSlots };
export type { StepsStyles };
