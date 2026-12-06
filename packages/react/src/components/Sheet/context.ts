import { createContext, useContext } from 'react';

/** The edge a Sheet is attached to; `center` is the modal dialog form. */
export type SheetSide = 'top' | 'right' | 'bottom' | 'left' | 'center';

/**
 * @typedef {object} SheetContextValue
 * @description Layout constraints published by a Sheet to everything rendered
 * inside it, so descendants (notably Menu items) can adapt their own rendering
 * without the consumer wiring up a provider.
 */
export interface SheetContextValue {
    /** True when the subtree is rendered inside a Sheet. */
    inSheet: boolean;
    /** True when the Sheet is in its collapsed form. */
    collapsed: boolean;
    /** Which edge the Sheet is attached to. */
    side: SheetSide;
    /**
     * Expands a collapsed Sheet, when it can be (it has `toggleCollapsed`).
     * Undefined while expanded, or when nothing would handle it. A collapsed
     * rail's Menu item with a submenu uses it to open the submenu inline.
     */
    expand?: () => void;
}

export const SheetContext = createContext<SheetContextValue>({
    inSheet: false,
    collapsed: false,
    side: 'center'
});

/**
 * @function useSheetContext
 * @description Reads the constraints of the nearest enclosing Sheet.
 * Returns `{ inSheet: false, collapsed: false, side: 'center' }` outside of one.
 * @returns {SheetContextValue} The current sheet layout constraints.
 */
export const useSheetContext = (): SheetContextValue => useContext(SheetContext);

/**
 * @function isVerticalSide
 * @description Whether a side stacks its content in a column (left/right rails)
 * as opposed to a row (top/bottom bars).
 * @param {SheetSide} side The side to test.
 * @returns {boolean} True for `left` and `right`.
 */
export const isVerticalSide = (side: SheetSide): boolean =>
    side === 'left' || side === 'right';
