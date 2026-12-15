import { CSSProperties, ReactNode } from "react";
import { menuSlots, MenuStyles } from './styles';
import ComponentProps from "../Component";
import "./index.scss";
import MenuItem, { MenuItemProps } from "./menu-item";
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
/**
 * @component Menu
 * @description A list of navigation items: a horizontal bar that folds into a sidebar
 * when it runs out of room, or a vertical list (the default inside a Sidebar)
 * with inline collapsible submenus.
 * @aliases Navigation, Nav, Navigation menu, Navbar menu, Side nav, ~Menubar
 */
declare const Menu: React.FC<MenuProps>;
export { MenuItem, MenuContext, useMenuContext, menuSlots };
export type { MenuItemProps, MenuStyles };
export default Menu;
