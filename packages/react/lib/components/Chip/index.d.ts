import { ReactNode, FC, MouseEvent, AriaAttributes } from 'react';
import ComponentProps from '../Component';
import './index.scss';
/**
 * @typedef {object} ChipProps
 * @description Props for the Chip component.
 */
export interface ChipProps extends ComponentProps, AriaAttributes {
    /** The visual style/type of the chip. Defaults to 'default'. */
    type?: 'default' | 'primary' | 'text';
    /** The size of the chip. Defaults to 'sm'. */
    size?: 'sm' | 'md' | 'lg';
    /** Optional icon name to display inside the chip. */
    iconName?: string;
    /** The content of the chip. */
    children?: ReactNode;
    /** Optional text label to display. */
    label?: string;
    /** Tooltip text (the native `title` attribute). */
    title?: string;
    /**
     * Click handler. Makes the chip a button: focusable, and operable with
     * Enter and Space.
     */
    onClick?: (e: MouseEvent<HTMLButtonElement>) => void;
    /**
     * Selected state, for a toggleable (filter) chip; controlled. Makes the
     * chip a button with `aria-pressed`. A selected chip is filled with the
     * primary colour (its `accent`, when given).
     */
    selected?: boolean;
    /** Initial selected state, when the chip keeps its own (uncontrolled). */
    defaultSelected?: boolean;
    /** Called with the new state each time a selectable chip is toggled. */
    onSelectedChange?: (selected: boolean) => void;
    /** Disables an interactive chip. */
    disabled?: boolean;
}
/**
 * @component Chip
 * @description A compact label. Static by default; with `onClick` it becomes
 * a button, and with `selected`/`defaultSelected`/`onSelectedChange` a
 * toggle (a filter chip).
 * @aliases Tag, Pill, Token, Filter chip, Toggle chip, ~Badge, ~Label
 * @param {ChipProps} props The component props.
 * @returns {React.ReactElement} The rendered Chip component.
 * @example
 * <Chip label="New" type="primary" />
 * <Chip label="Vegan" selected={vegan} onSelectedChange={setVegan} />
 */
declare const Chip: FC<ChipProps>;
export default Chip;
export { Chip };
