import { ReactNode, FC, MouseEvent, AriaAttributes, useState, useCallback, useContext } from 'react';
import { GroupContext } from '../Group/context';
import Icon from '../Icon';
import ComponentProps from '../Component';
import './index.scss';
import { setAccentStyle } from '../../utils/colors';
import { setBorderRadius, setBoxElevation } from '../../utils';
import { compileStyles } from '../../utils/styles';
import { chipSlots, ChipStyles } from './styles';

import { pickData } from '../../utils';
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
const Chip: FC<ChipProps> = (props) => {
    const {
        "data-id": dataId,
        iconName,
        children,
        label,
        type = 'default',
        selectedType = 'primary',
        selectedIconName,
        value,
        size = 'sm',
        className,
        style,
        styles,
        accent,
        accentDark,
        accentLight,
        elevation = 0,
        borderRadius,
        onClick,
        selected,
        defaultSelected,
        onSelectedChange,
        disabled = false,
        ...rest
    } = props;

    // Inside a selecting Group, the group owns the state.
    const group = useContext(GroupContext);
    const grouped = !!group && group.selection !== 'none' && value !== undefined;

    const selectable = grouped || selected !== undefined || defaultSelected !== undefined || onSelectedChange !== undefined;
    const interactive = selectable || onClick !== undefined;

    // Uncontrolled selection, used only while `selected` isn't passed.
    const [ownSelected, setOwnSelected] = useState(!!defaultSelected);
    const isSelected = grouped ? group.isSelected(value) : (selected ?? ownSelected);

    const doClick = useCallback((e: MouseEvent<HTMLButtonElement>) => {
        if (disabled) return;
        onClick?.(e);
        if (grouped) {
            group.toggle(value);
            return;
        }
        if (selectable) {
            const next = !isSelected;
            if (selected === undefined) setOwnSelected(next);
            onSelectedChange?.(next);
        }
    }, [disabled, onClick, grouped, group, value, selectable, isSelected, selected, onSelectedChange]);

    const shownType = selectable && isSelected ? selectedType : type;
    const shownIcon = selectable && isSelected && selectedIconName ? selectedIconName : iconName;

    let chipClass = `prismal-chip chip-${shownType} chip-${size}`;
    if (className) chipClass = `${chipClass} ${className}`;
    if (elevation) chipClass = `${chipClass} chip-elevated`;
    if (interactive) chipClass = `${chipClass} chip-interactive`;
    if (selectable && isSelected) chipClass = `${chipClass} is-selected`;
    if (disabled) chipClass = `${chipClass} is-disabled`;

    let style_: { [key: string]: any } = styles
        ? compileStyles(chipSlots, styles as any, { modes: [size, shownType] })
        : {};
    setAccentStyle(style_, { accent, accentLight, accentDark });
    setBorderRadius(style_, borderRadius, true);
    setBoxElevation(style_, elevation);
    style_ = { ...style_, ...style };

    const content = <>
        {shownIcon && <Icon name={shownIcon} />}
        {children || label}
    </>;

    if (interactive) {
        return (
            <button
                {...rest}
                type="button"
                {...pickData(props)} data-id={dataId}
                style={style_}
                className={chipClass}
                disabled={disabled}
                {...(grouped && group.selection === 'single'
                    // Radio semantics: one tab stop for the whole group (the
                    // selected chip, else the first), arrows move within it.
                    ? {
                        role: 'radio',
                        'aria-checked': isSelected,
                        tabIndex: group.tabStop === value ? 0 : -1
                    }
                    : { 'aria-pressed': selectable ? isSelected : undefined })}
                data-group-value={grouped ? value : undefined}
                onClick={doClick}
            >
                {content}
            </button>
        );
    }

    return (
        <span
            {...rest}
            {...pickData(props)} data-id={dataId}
            style={style_}
            className={chipClass}
        >
            {content}
        </span>
    );
};

export default Chip;
export { Chip };
