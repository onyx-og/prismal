import { CSSProperties, ReactNode, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { stylesToVars, slotNames as listSlotNames } from 'utils/styles';
import { menuSlots, MenuStyles } from './styles';
import ComponentProps from "../Component";
import { setAccentStyle } from 'utils/colors';
import { setBorderRadius } from 'utils/';
import "./index.scss";

import MenuItem, { MenuItemProps } from "./menu-item";
import Button from "components/Button";
import { useSidebar } from "hooks/";
import { useSheetContext, isVerticalSide } from "components/Sheet/context";
import { MenuContext, useMenuContext } from "./context";

export interface MenuItemData {
    label: ReactNode;
    onClick?: () => void;
    items?: MenuItemData[];
    /** An explicit icon element, taking precedence over `iconName`. */
    icon?: ReactNode;
    /** Name of an icon from the icon font, used when `icon` is not given. */
    iconName?: string;
    /** Hover hint / initials source, defaulting to the label's plain text. */
    title?: string;
    className?: string;
    /** Initial open state if rendered as an inline collapsible submenu in a sidebar. */
    defaultOpen?: boolean;
    /** Controlled open state for this submenu. */
    isOpen?: boolean;
    /** Callback when this submenu is toggled. */
    onToggle?: (open: boolean) => void;
    /** URL this item links to. */
    href?: string;
    /** Marks this item as linking to the current page. Sets aria-current="page". */
    isCurrent?: boolean;
    /** Explicit aria-current value ('page' | 'step' | 'location' | 'date' | 'time' | 'true' | 'false' | boolean). */
    ariaCurrent?: 'page' | 'step' | 'location' | 'date' | 'time' | 'true' | 'false' | boolean;
}

export interface MenuProps extends ComponentProps {
    className?: string;
    style?: CSSProperties;
    spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    children?: ReactNode;
    data?: MenuItemData[];
    /**
     * Display mode of the menu:
     * - 'horizontal': standard horizontal bar (default outside sidebars).
     * - 'vertical': vertical list with inline collapsible submenus (default inside sidebars).
     */
    mode?: 'horizontal' | 'vertical';
    /**
     * Styles for the menu's parts, states, modes and depths, compiled to
     * `--prismal-menu-*` variables (see MenuStyles). Nested menus inherit it.
     * Plain CSS can set the same variables.
     */
    styles?: MenuStyles;
}

const spacingMap = {
    xs: '0.25rem',
    sm: '0.5rem',
    md: '1rem',
    lg: '1.5rem',
    xl: '2rem',
};

/**
 * @component Menu
 * @description A list of navigation items: a horizontal bar that folds into a sidebar
 * when it runs out of room, or a vertical list (the default inside a Sidebar)
 * with inline collapsible submenus.
 * @aliases Navigation, Nav, Navigation menu, Navbar menu, Side nav, ~Menubar
 */
const Menu: React.FC<MenuProps> = (props) => {
    const { className, style, 
        accent, accentDark, accentLight,
        spacing = 'md', children, data,
        mode, styles
    } = props;

    const parentContext = useMenuContext();

    // A Menu inside a left/right Sheet is laid out as a vertical list, so the
    // horizontal overflow-into-a-sidebar behaviour below does not apply --
    // there items adapt to the panel's width instead (ellipsis truncation, or
    // icon-only when the panel is collapsed). A top/bottom sheet is a bar and
    // stays a row, so it keeps the overflow behaviour.
    const { inSheet, side, collapsed: sheetCollapsed } = useSheetContext();
    const inSidebar = inSheet && isVerticalSide(side);
    const isVertical = mode ? mode === 'vertical' : (inSidebar || parentContext.isVertical);

    // The tree: this Menu's own, else the one an enclosing Menu hands down.
    const tree = styles ?? parentContext.styles;
    const depth = parentContext.depth + 1;
    const ownSlotNames = useMemo(() => listSlotNames(menuSlots, tree as any), [tree]);
    const slotVars = useMemo(() => stylesToVars(menuSlots, tree as any, {
        modes: [isVertical ? 'vertical' : 'horizontal', ...(sheetCollapsed ? ['collapsed'] : [])],
        depth
    }, parentContext.slotNames), [tree, isVertical, sheetCollapsed, depth, parentContext.slotNames]);

    const style_ = {
        ...slotVars,
        ...style,
        '--menu-item-padding': spacingMap[spacing]
    } as CSSProperties;

    const renderItems = useCallback((items: MenuItemData[]) => {
        return items.map((item, index) => (
            <MenuItem
                key={index}
                label={item.label}
                href={item.href}
                isCurrent={item.isCurrent}
                ariaCurrent={item.ariaCurrent}
                onClick={item.onClick}
                icon={item.icon}
                iconName={item.iconName}
                title={item.title}
                className={item.className}
                defaultOpen={item.defaultOpen}
                isOpen={item.isOpen}
                onToggle={item.onToggle}
            >
                {item.items && (
                    <Menu
                        spacing={spacing}
                        data={item.items}
                        mode={isVertical ? 'vertical' : 'horizontal'}
                    />
                )}
            </MenuItem>
        ));
    }, [spacing, isVertical]);

    const items = data ? renderItems(data) : children;

    // Detects when the Menu no longer has room to lay its items out in a row:
    // `measureRef` always renders the items unwrapped/off-flow so its natural
    // width can be compared against the space `wrapperRef` is actually given.
    const wrapperRef = useRef<HTMLDivElement>(null);
    const measureRef = useRef<HTMLDivElement>(null);
    const [collapsed, setCollapsed] = useState(false);

    useEffect(() => {
        if (isVertical) {
            setCollapsed(false);
            return;
        }
        const wrapper = wrapperRef.current;
        const measure = measureRef.current;
        if (!wrapper || !measure) return;

        const checkOverflow = () => {
            setCollapsed(measure.scrollWidth > wrapper.clientWidth);
        };
        checkOverflow();

        if (!('ResizeObserver' in window)) return;
        const observer = new ResizeObserver(checkOverflow);
        observer.observe(wrapper);
        observer.observe(measure);
        return () => observer.disconnect();
    }, [items, isVertical]);

    const { Sidebar, open } = useSidebar();

    let menuClass = `prismal-menu ${className || ''}`;
    if (collapsed) menuClass = `${menuClass} is-collapsed`;
    if (isVertical) menuClass = `${menuClass} is-vertical`;
    if (inSidebar) menuClass = `${menuClass} is-in-sidebar`;

    setAccentStyle(style_, { accent, accentLight, accentDark });

    const contextValue = useMemo(() => ({
        isVertical,
        spacing,
        depth,
        styles: tree,
        slotNames: ownSlotNames
    }), [isVertical, spacing, depth, tree, ownSlotNames]);

    if (isVertical) {
        return (
            <MenuContext.Provider value={contextValue}>
                <div className={menuClass} style={style_} ref={wrapperRef} data-depth={depth}>
                    <div className="prismal-menu-items">{items}</div>
                </div>
            </MenuContext.Provider>
        );
    }

    return (
        <MenuContext.Provider value={contextValue}>
            <div className={menuClass} style={style_} ref={wrapperRef} data-depth={depth}>
                <div className="prismal-menu-measure" aria-hidden="true" ref={measureRef}>
                    {items}
                </div>
                {collapsed
                    ? <Button shape="circle" type="text" iconName="navicon" onClick={open} />
                    : <div className="prismal-menu-items">{items}</div>
                }
                <Sidebar>
                    <div className="prismal-menu-sidebar-items">
                        {items}
                    </div>
                </Sidebar>
            </div>
        </MenuContext.Provider>
    );
}

export { MenuItem, MenuContext, useMenuContext, menuSlots };
export type { MenuItemProps, MenuStyles };
export default Menu;
