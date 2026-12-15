import "./index.scss";
import ComponentProps from "../Component";
import { ReactNode, FC } from "react";
/**
 * @typedef {object} TooltipProps
 * @description Props for the Tooltip component.
 */
export interface TooltipProps extends ComponentProps {
    /**
     * The element the tooltip describes. A single element gets
     * `aria-describedby` pointing at the tooltip; give it a focusable element
     * (a Button), since the tooltip adds no tab stop of its own.
     */
    children?: ReactNode;
    /** The tooltip's content: text, or short rich content (a shortcut key, a count). */
    text: ReactNode;
    /** Side of the target the tooltip shows on. Defaults to `top`. */
    placement?: 'top' | 'bottom' | 'left' | 'right';
}
/**
 * @component Tooltip
 * @description A short description shown while its target is hovered or has
 * keyboard focus. It adds no wrapper chrome or tab stop: the target keeps its
 * own size and place in the tab order, and is described by the tooltip
 * (`aria-describedby`). Escape hides it.
 * @aliases Hint, Tip, ~Popover
 * @param {TooltipProps} props The component props.
 * @returns {React.ReactElement} The rendered Tooltip component.
 * @example
 * <Tooltip text="Reply">
 *   <Button iconName="reply" shape="circle" title="Reply" />
 * </Tooltip>
 */
declare const Tooltip: FC<TooltipProps>;
export default Tooltip;
