/// <reference types="react" />
/**
 * @typedef {object} MenuContextValue
 * @description Context shared across Menu and its nested MenuItem and Menu descendants.
 */
export interface MenuContextValue {
    /** Whether the menu is laid out vertically (e.g. inside a Sidebar). */
    isVertical: boolean;
    /** Item spacing setting. */
    spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /** Nesting depth (0 for root, 1 for first submenu, etc.). */
    depth: number;
}
export declare const MenuContext: import("react").Context<MenuContextValue>;
/**
 * @function useMenuContext
 * @description Reads the current Menu context.
 */
export declare const useMenuContext: () => MenuContextValue;
