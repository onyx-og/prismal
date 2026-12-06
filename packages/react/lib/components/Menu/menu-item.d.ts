import React, { ReactNode } from "react";
import "./index.scss";
export interface MenuItemProps {
    /** The item's label. Truncated with an ellipsis when space runs out. */
    label?: ReactNode;
    onClick?: () => void;
    children?: ReactNode;
    className?: string;
    /** An explicit icon element, taking precedence over `iconName`. */
    icon?: ReactNode;
    /** Name of an icon from the icon font, used when `icon` is not given. */
    iconName?: string;
    /**
     * Text used for the hover hint and for the initials fallback. Defaults to
     * the plain text of `label`; provide it when the label is not plain text.
     */
    title?: string;
    /**
     * Forces icon-only rendering. When omitted, the item renders icon-only if
     * it sits inside a collapsed Sheet (Sidebar).
     */
    iconOnly?: boolean;
    /**
     * Initial open state when rendered as an inline collapsible submenu in a sidebar.
     * Defaults to false.
     */
    defaultOpen?: boolean;
    /**
     * Controlled open state for the submenu.
     */
    isOpen?: boolean;
    /**
     * Callback invoked when the submenu open state changes.
     */
    onToggle?: (isOpen: boolean) => void;
    /** URL this item links to. */
    href?: string;
    /** Marks this item as linking to the current page/location. Sets aria-current="page". */
    isCurrent?: boolean;
    /** Explicit aria-current value ('page' | 'step' | 'location' | 'date' | 'time' | 'true' | 'false' | boolean). */
    ariaCurrent?: 'page' | 'step' | 'location' | 'date' | 'time' | 'true' | 'false' | boolean;
}
/**
 * @component MenuItem
 * @description A single menu entry. It adapts to the width it is given: the
 * label truncates with an ellipsis, and inside a collapsed Sidebar (or with
 * `iconOnly`) it renders as an icon alone -- `icon`, else `iconName`, else the
 * label's initials -- keeping the full label as a hover hint.
 *
 * In vertical/sidebar menus (when not collapsed), an item with children renders
 * as an inline collapsible accordion section with an expandable chevron.
 * @aliases Nav item, Menu entry, ~List item
 * @param {MenuItemProps} props The component props.
 * @returns {React.ReactElement} The rendered MenuItem component.
 * @example
 * <MenuItem iconName="cog" label="User Settings" onClick={open} />
 */
declare const MenuItem: React.FC<MenuItemProps>;
export default MenuItem;
