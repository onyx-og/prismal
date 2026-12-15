/// <reference types="react" />
import type { MenuStyles } from './styles';
/**
 * @typedef {object} MenuContextValue
 * @description Context shared across Menu and its nested MenuItem and Menu descendants.
 */
export interface MenuContextValue {
    /** Whether the menu is laid out vertically (e.g. inside a Sidebar). */
    isVertical: boolean;
    /** Item spacing setting. */
    spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** Nesting depth (0 outside any Menu, 1 inside the outermost, etc.). */
    depth: number;
    /** The styles tree, handed down to nested Menus (submenus, dropdowns). */
    styles?: MenuStyles;
    /**
     * Slot variables the enclosing Menu wrote; a nested Menu resets the ones
     * it doesn't set itself, so level-specific values don't leak down.
     */
    slotNames?: string[];
}
export declare const MenuContext: import("react").Context<MenuContextValue>;
/**
 * @function useMenuContext
 * @description Reads the current Menu context.
 */
export declare const useMenuContext: () => MenuContextValue;
