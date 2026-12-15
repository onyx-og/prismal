import { FC, ReactNode } from 'react';
import ComponentProps from '../Component';
import { stepsSlots, StepsStyles } from './styles';
import './index.scss';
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
declare const Steps: FC<StepsProps>;
export default Steps;
export { Steps, stepsSlots };
export type { StepsStyles };
