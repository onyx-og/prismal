import {
    MouseEvent, ReactNode, FC, AriaAttributes, useCallback, HTMLAttributeAnchorTarget
} from 'react';
import Icon from 'components/Icon';
import ComponentProps from '../Component';
import './index.scss';
import { setAccentStyle } from 'utils/colors';
// FIX: Import missing utility functions `setBorderRadius` and `setBoxElevation`.
import { setBorderRadius, setBoxElevation, pickAria, pickData } from '../../utils';
import { compileStyles } from 'utils/styles';
import { buttonSlots, ButtonStyles } from './styles';

export type { ButtonStyles };
export { buttonSlots };

/**
 * @typedef {object} ButtonProps
 * @description Props for the Button component.
 */
export interface ButtonProps extends ComponentProps, AriaAttributes {
    /** The name attribute for the button element. */
    name?: string;
    /** The name of the icon to display. */
    iconName?: string;
    /**
     * Tooltip text (the native `title` attribute). It is never rendered as the
     * button's content -- pass the label as children. On an icon-only button
     * (no children) it also becomes the accessible name, unless `aria-label`
     * is given.
     */
    title?: string;
    /** Click event handler. */
    onClick?: (e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => void;
    /**
     * Renders the button as a link (`<a href>`) with the same look, so the
     * browser treats it as navigation (middle-click, prefetch, prerender).
     * A disabled link has no `href` and is `aria-disabled`.
     */
    href?: string;
    /** The link's target, when `href` is set. */
    target?: HTMLAttributeAnchorTarget;
    /** The link's rel, when `href` is set. Defaults to `noopener noreferrer` for `target="_blank"`. */
    rel?: string;
    /** Tab order, e.g. -1 for the inactive items of a roving-focus toolbar. */
    tabIndex?: number;
    /** If true, the button will be disabled. */
    disabled?: boolean;
    /** The visual style of the button. */
    type?: 'default' | 'primary' | 'text';
    /** The content of the button. */
    children?: ReactNode;
    /** The shape of the button. */
    shape?: 'default-shape' | 'circle';
    /** The size of the button. */
    size?: 'xs' | 'sm' | 'md' | 'lg';
    /** The type attribute for the button element. */
    htmlType?: 'submit' | 'button';
    /** If true, the button will be in a read-only state. */
    readOnly?: boolean;
    /** If true, the hover ripple grows past the button's own edges instead of being clipped to its shape. */
    hoverGrow?: boolean;
    /**
     * Styles tree for the button (see {@link ButtonStyles}): padding, height,
     * colours per state, per size or type mode. Instance props win over it.
     */
    styles?: ButtonStyles;
}

/**
 * @component Button
 * @description A customizable button component with different styles, shapes, and an optional icon.
 * @aliases Btn, IconButton, Icon button, ~Link button
 * @param {ButtonProps} props The component props.
 * @returns {React.ReactElement} The rendered Button component.
 * @example
 * <Button type="primary" iconName="check" onClick={() => alert('Clicked!')}>
 *   Confirm
 * </Button>
 */
const Button: FC<ButtonProps> = (props) => {
    const {
        "data-id": dataId,
        name,
        iconName,
        onClick,
        disabled = false,
        readOnly = false,
        children,
        type = 'default',
        shape = 'default-shape',
        size = 'md',
        title,
        className, style,
        accent, accentDark, accentLight,
        elevation, borderRadius,
        htmlType = 'button',
        href, target, rel, tabIndex,
        hoverGrow = false,
        styles
    } = props;

    let btnClass = `prismal-btn btn-${type} btn-${shape} btn-${size}`;
    if (className) btnClass = `${btnClass} ${className}`;
    if (disabled) btnClass = `${btnClass} btn-disabled`;
    if (readOnly) btnClass = `${btnClass} btn-readonly`;
    else if (elevation) btnClass = `${btnClass} btn-elevated`;
    else btnClass = `${btnClass} btn-anim`;
    if (hoverGrow || type == 'text') btnClass = `${btnClass} btn-hover-grow`;

    let style_: { [key: string]: any } = styles
        ? compileStyles(buttonSlots, styles as any, { modes: shape === 'circle' ? [size, type, 'circle'] : [size, type] })
        : {};
    setAccentStyle(style_, { accent, accentLight, accentDark });
    setBorderRadius(style_, borderRadius, true);
    setBoxElevation(style_, elevation, true);
    // Merge and override with provided style
    style_ = { ...style_, ...style };

    /**
     * @function onClick_
     * @description Memoized click handler that calls the provided onClick prop.
     * @param {MouseEvent<HTMLButtonElement>} e The mouse event.
     */
    const onClick_ = useCallback((e: MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
        if (onClick) onClick(e);
    }, [onClick]);

    const hasLabel = children != null && children !== false && children !== '';

    const common = {
        // An icon-only button would otherwise have no accessible name.
        'aria-label': !hasLabel ? title : undefined,
        'data-testid': name ? `button-${name}` : undefined,
        ...pickData(props),
        ...pickAria(props),
        'data-id': dataId,
        title,
        tabIndex,
        style: style_,
        className: btnClass,
        onClick: (disabled || readOnly) ? undefined : onClick_,
    };
    const content = <>
        {iconName && <Icon name={iconName} />}
        {children}
    </>;

    if (href !== undefined) {
        return <a
            {...common}
            // A disabled link can't navigate: no href, announced as disabled.
            href={disabled ? undefined : href}
            aria-disabled={disabled || undefined}
            role={disabled ? 'link' : undefined}
            target={target}
            rel={rel ?? (target === '_blank' ? 'noopener noreferrer' : undefined)}
        >{content}</a>;
    }

    return <button
        {...common}
        name={name}
        disabled={disabled}
        type={htmlType}
    >{content}</button>
}

export default Button;