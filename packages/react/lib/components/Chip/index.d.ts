import { ReactNode, FC, MouseEvent, AriaAttributes } from 'react';
import ComponentProps from '../Component';
import './index.scss';
import { chipSlots, ChipStyles } from './styles';
export type { ChipStyles };
export { chipSlots };
/**
 * @typedef {object} ChipProps
 * @description Props for the Chip component.
 */
export type ChipType = 'default' | 'primary' | 'text';
export interface ChipProps extends ComponentProps, AriaAttributes {
    /**
     * The look of the chip. For a selectable chip, the look while *not*
     * selected; `selectedType` sets the selected look. Defaults to 'default'.
     */
    type?: ChipType;
    /**
     * The look of a selectable chip while selected. Selection only sets the
     * state (`aria-pressed`, or `aria-checked` in a single-choice Group);
     * the look per state is the app's choice -- e.g. `primary` (filled) for a
     * single choice, or `text` with `selectedIconName="check"` for a
     * combinable filter. Defaults to 'primary'.
     */
    selectedType?: ChipType;
    /** Icon shown in place of `iconName` while selected, such as `check`. */
    selectedIconName?: string;
    /**
     * Identifies the chip inside a selecting {@link Group}, which then owns
     * its selected state: `selected`/`defaultSelected` are ignored there.
     */
    value?: string;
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
     * chip a button with `aria-pressed`. Its look while selected is
     * `selectedType`.
     */
    selected?: boolean;
    /** Initial selected state, when the chip keeps its own (uncontrolled). */
    defaultSelected?: boolean;
    /** Called with the new state each time a selectable chip is toggled. */
    onSelectedChange?: (selected: boolean) => void;
    /** Disables an interactive chip. */
    disabled?: boolean;
    /**
     * Styles tree for the chip (see {@link ChipStyles}): padding, height,
     * font, colours per state, per size or shown-type mode. The
     * `borderRadius` prop wins over it.
     */
    styles?: ChipStyles;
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
 * @example
 * // A combinable filter: outlined, with a check while selected
 * <Chip label="Unread" type="text" selectedType="text" selectedIconName="check"
 *   selected={unread} onSelectedChange={setUnread} />
 */
declare const Chip: FC<ChipProps>;
export default Chip;
export { Chip };
