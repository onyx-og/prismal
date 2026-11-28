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

    const { collapsed, inSheet, side } = useSheetContext();
    const isIconOnly = iconOnly ?? collapsed;

    const { isVertical: menuIsVertical } = useMenuContext();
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

    const handleToggle = (e: React.MouseEvent) => {
        if (children) {
            e.stopPropagation();
            const next = !isExpanded;
            if (isOpen === undefined) {
                setUncontrolledOpen(next);
            }
            onToggle?.(next);
        }
        if (onClick) {
            onClick();
        }
    };

    const currentVal = ariaCurrent
        ? (typeof ariaCurrent === 'string' ? ariaCurrent : 'page')
        : (isCurrent ? 'page' : undefined);

    const resolvedLabel = useMemo(() => {
        if (!label) return label;
        if (currentVal && React.isValidElement(label)) {
            return React.cloneElement(label as React.ReactElement<any>, {
                'aria-current': currentVal,
            });
        }
        if (href && typeof label === 'string') {
            return <a href={href} aria-current={currentVal}>{label}</a>;
        }
        return label;
    }, [label, href, currentVal]);

    let itemClass = `prismal-menu-item ${className || ''}`;
    if (isIconOnly) itemClass = `${itemClass} is-icon-only`;
    if (children) itemClass = `${itemClass} has-submenu`;
    if (isExpanded) itemClass = `${itemClass} is-expanded`;
    if (currentVal) itemClass = `${itemClass} is-current`;

    const isInlineAccordion = Boolean(children) && isVertical && !isIconOnly;

    const content = (
        <div
            className={itemClass}
            onClick={isInlineAccordion ? handleToggle : onClick}
            title={hint || undefined}
            role={onClick || isInlineAccordion ? "button" : (href ? "link" : undefined)}
            tabIndex={onClick || isInlineAccordion ? 0 : undefined}
            onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    if (isInlineAccordion) {
                        handleToggle(e as any);
                    } else if (onClick) {
                        onClick();
                    }
                }
            }}
            aria-expanded={isInlineAccordion ? isExpanded : undefined}
            aria-label={isIconOnly ? (hint || undefined) : undefined}
            aria-current={currentVal}
        >
            {iconNode && <span
                className="prismal-menu-item-icon"
                title={hint || undefined}
            >{iconNode}</span>}
            {!isIconOnly && <span className="prismal-menu-item-label">{resolvedLabel}</span>}
            {Boolean(children) && (
                <span className={`prismal-menu-item-chevron ${isExpanded ? 'is-open' : ''}`} aria-hidden="true">
                    <Icon name="chevron-down" />
                </span>
            )}
        </div>
    );

    if (children) {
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
                <MenuContext.Provider value={{ isVertical: true, spacing: 'xs', depth: 1 }}>
                    {children}
                </MenuContext.Provider>
            </Dropdown>
        );
    }

    return content;
}

export default MenuItem;
