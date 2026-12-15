import { MouseEvent, ReactNode, FC, AriaAttributes, HTMLAttributeAnchorTarget } from 'react';
import ComponentProps from '../Component';
import './index.scss';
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
declare const Button: FC<ButtonProps>;
export default Button;
