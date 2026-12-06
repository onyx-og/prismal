import { ReactNode, FC, MouseEvent, AriaAttributes, useState, useCallback } from 'react';
import Icon from '../Icon';
import ComponentProps from '../Component';
import './index.scss';
import { setAccentStyle } from '../../utils/colors';
import { setBorderRadius, setBoxElevation } from '../../utils';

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
const Chip: FC<ChipProps> = (props) => {
    const {
        "data-id": dataId,
        iconName,
        children,
        label,
        type = 'default',
        size = 'sm',
        className,
        style,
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

    const selectable = selected !== undefined || defaultSelected !== undefined || onSelectedChange !== undefined;
    const interactive = selectable || onClick !== undefined;

    // Uncontrolled selection, used only while `selected` isn't passed.
    const [ownSelected, setOwnSelected] = useState(!!defaultSelected);
    const isSelected = selected ?? ownSelected;

    const doClick = useCallback((e: MouseEvent<HTMLButtonElement>) => {
        if (disabled) return;
        onClick?.(e);
        if (selectable) {
            const next = !isSelected;
            if (selected === undefined) setOwnSelected(next);
            onSelectedChange?.(next);
        }
    }, [disabled, onClick, selectable, isSelected, selected, onSelectedChange]);

    let chipClass = `prismal-chip chip-${type} chip-${size}`;
    if (className) chipClass = `${chipClass} ${className}`;
    if (elevation) chipClass = `${chipClass} chip-elevated`;
    if (interactive) chipClass = `${chipClass} chip-interactive`;
    if (selectable && isSelected) chipClass = `${chipClass} is-selected`;
    if (disabled) chipClass = `${chipClass} is-disabled`;

    let style_: { [key: string]: any } = {};
    setAccentStyle(style_, { accent, accentLight, accentDark });
    setBorderRadius(style_, borderRadius, true);
    setBoxElevation(style_, elevation);
    style_ = { ...style_, ...style };

    const content = <>
        {iconName && <Icon name={iconName} />}
        {children || label}
    </>;

    if (interactive) {
        return (
            <button
                {...rest}
                type="button"
                data-id={dataId}
                style={style_}
                className={chipClass}
                disabled={disabled}
                aria-pressed={selectable ? isSelected : undefined}
                onClick={doClick}
            >
                {content}
            </button>
        );
    }

    return (
        <span
            {...rest}
            data-id={dataId}
            style={style_}
            className={chipClass}
        >
            {content}
        </span>
    );
};

export default Chip;
export { Chip };
