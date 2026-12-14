import React, { ReactNode, useMemo, useState } from "react";
import Dropdown from "../Dropdown";
import Icon from "components/Icon";
import { useSheetContext, isVerticalSide } from "components/Sheet/context";
import { MenuContext, useMenuContext } from "./context";
import { getInitials, textFromNode } from "utils/";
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
const MenuItem: React.FC<MenuItemProps> = (props) => {
    const {
        label, onClick, children, className,
        icon, iconName, title, iconOnly,
        defaultOpen = false, isOpen, onToggle,
        href, isCurrent, ariaCurrent
    } = props;

    const { collapsed, inSheet, side, expand } = useSheetContext();
    const isIconOnly = iconOnly ?? collapsed;

    const menuContext = useMenuContext();
    const { isVertical: menuIsVertical } = menuContext;
    const inSidebar = inSheet && isVerticalSide(side);
    const isVertical = menuIsVertical || inSidebar;

    const [uncontrolledOpen, setUncontrolledOpen] = useState(defaultOpen);
    const isExpanded = isOpen !== undefined ? isOpen : uncontrolledOpen;

    const hint = useMemo(
        () => title ?? textFromNode(label), [title, label]
    );

    // Icon resolution order: explicit element > named font icon > initials of
    // the label, so an item is never reduced to a blank square when collapsed.
    const iconNode = useMemo(() => {
        if (icon) return icon;
        if (iconName) return <Icon name={iconName} />;
        if (!isIconOnly) return null;
        const initials = getInitials(hint);
        return initials
            ? <span className="prismal-menu-item-initials">{initials}</span>
            : null;
    }, [icon, iconName, isIconOnly, hint]);

    const setExpanded = (next: boolean) => {
        if (isOpen === undefined) setUncontrolledOpen(next);
        onToggle?.(next);
    };

    const handleToggle = (e: React.SyntheticEvent) => {
        if (children) {
            e.stopPropagation();
            setExpanded(!isExpanded);
        }
        onClick?.();
    };

    // In a collapsed rail there is no room for a submenu, and a flyout would
    // be clipped by the rail (and scroll it sideways). The item expands the
    // rail instead, with its submenu open.
    const expandsRail = Boolean(children) && isIconOnly && isVertical && !!expand;
    const handleExpandRail = (e: React.SyntheticEvent) => {
        e.stopPropagation();
        expand?.();
        if (!isExpanded) setExpanded(true);
        onClick?.();
    };

    const currentVal = ariaCurrent
        ? (typeof ariaCurrent === 'string' ? ariaCurrent : 'page')
        : (isCurrent ? 'page' : undefined);

    const isInlineAccordion = Boolean(children) && isVertical && !isIconOnly;

    // An item with `href` is itself the link -- the whole row, so it works
    // the same icon-only in a collapsed rail, where no label is rendered. A
    // label that is already an element (a router Link) stays the link, and an
    // item that toggles a submenu keeps the row as its button, linking only
    // through the label.
    const labelIsElement = React.isValidElement(label);
    const rowIsLink = !!href && !labelIsElement && !children;

    const resolvedLabel = useMemo(() => {
        if (!label) return label;
        if (currentVal && labelIsElement) {
            return React.cloneElement(label as React.ReactElement<any>, {
                'aria-current': currentVal,
            });
        }
        if (href && !rowIsLink && typeof label === 'string') {
            return <a href={href} aria-current={currentVal}>{label}</a>;
        }
        return label;
    }, [label, href, currentVal, labelIsElement, rowIsLink]);

    let itemClass = `prismal-menu-item ${className || ''}`;
    if (isIconOnly) itemClass = `${itemClass} is-icon-only`;
    if (children) itemClass = `${itemClass} has-submenu`;
    if (isExpanded) itemClass = `${itemClass} is-expanded`;
    if (currentVal) itemClass = `${itemClass} is-current`;

    if (rowIsLink) itemClass = `${itemClass} is-link`;

    const inner = <>
        {iconNode && <span className="prismal-menu-item-icon">{iconNode}</span>}
        {!isIconOnly && <span className="prismal-menu-item-label">{resolvedLabel}</span>}
        {/* Icon-only, the chevron would sit on top of the icon. */}
        {Boolean(children) && !isIconOnly && (
            <span className={`prismal-menu-item-chevron ${isExpanded ? 'is-open' : ''}`} aria-hidden="true">
                <Icon name="chevron-down" />
            </span>
        )}
    </>;

    const common = {
        className: itemClass,
        title: hint || undefined,
        'aria-label': isIconOnly ? (hint || undefined) : undefined,
        'aria-current': currentVal,
    };

    let content: React.ReactElement;
    if (rowIsLink) {
        // A real link: focusable, Enter follows it, middle-click opens a tab.
        content = <a {...common} href={href} onClick={onClick ? () => onClick() : undefined}>{inner}</a>;
    } else {
        const activate = expandsRail ? handleExpandRail
            : isInlineAccordion ? handleToggle
                : onClick ? () => onClick() : undefined;
        content = <div
            {...common}
            onClick={activate}
            role={activate ? "button" : undefined}
            tabIndex={activate ? 0 : undefined}
            onKeyDown={activate ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    activate(e);
                }
            } : undefined}
            aria-expanded={isInlineAccordion || expandsRail ? isExpanded && !expandsRail : undefined}
        >{inner}</div>;
    }

    if (children) {
        if (expandsRail) return content;
        if (isInlineAccordion) {
            return (
                <div className="prismal-menu-group">
                    {content}
                    <div
                        className={`prismal-menu-submenu ${isExpanded ? 'is-open' : ''}`}
                        role="region"
                        aria-label={hint || undefined}
                    >
                        <div className="prismal-menu-submenu-inner">
                            {children}
                        </div>
                    </div>
                </div>
            );
        }

        return (
            <Dropdown type="default" hover toggleElement={content}>
                {/* Keeps the styles tree and depth: the dropdown is portaled,
                    so the nested Menu writes its own variables. */}
                <MenuContext.Provider value={{ ...menuContext, isVertical: true, spacing: 'xs' }}>
                    {children}
                </MenuContext.Provider>
            </Dropdown>
        );
    }

    return content;
}

export default MenuItem;
