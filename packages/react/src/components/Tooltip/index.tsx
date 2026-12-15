import "./index.scss";
import ComponentProps from "../Component";
import { setBorderRadius, pickData } from 'utils/';
import {
    ReactNode, FC, ReactElement, isValidElement, cloneElement, useId, useState, useCallback,
    KeyboardEvent, FocusEvent
} from "react";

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
const Tooltip: FC<TooltipProps> = (props) => {
    const {
        "data-id": dataId,
        children, text,
        className, style,
        borderRadius,
        placement = 'top'
    } = props;

    const id = useId();
    // Escape hides the tooltip until the pointer or focus leaves the target.
    const [dismissed, setDismissed] = useState(false);
    const reset = useCallback(() => setDismissed(false), []);
    const onKeyDown = useCallback((e: KeyboardEvent) => {
        if (e.key === 'Escape' && !dismissed) setDismissed(true);
    }, [dismissed]);
    const onBlur = useCallback((e: FocusEvent<HTMLSpanElement>) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setDismissed(false);
    }, []);

    let style_: { [key: string]: any } = {};
    if (borderRadius) setBorderRadius(style_, borderRadius);
    if (style) style_ = { ...style_, ...style };

    let className_ = `prismal-tooltip is-${placement}`;
    if (dismissed) className_ = `${className_} is-dismissed`;
    if (className) className_ = `${className_} ${className}`;

    // The described element: a lone element gets aria-describedby (merged
    // with any it already has); anything else is described through the wrapper.
    const single = isValidElement(children);
    const target = single
        ? cloneElement(children as ReactElement<any>, {
            'aria-describedby': [(children as ReactElement<any>).props['aria-describedby'], id]
                .filter(Boolean).join(' ')
        })
        : children;

    return <span
        {...pickData(props)}
        data-id={dataId}
        className={className_}
        style={style_}
        aria-describedby={single ? undefined : id}
        onKeyDown={onKeyDown}
        onMouseLeave={reset}
        onBlur={onBlur}
    >
        {target}
        <span role="tooltip" id={id} className="prismal-tooltip-content">{text}</span>
    </span>
}

export default Tooltip;
