import { TouchEvent as ReactTouchEvent } from 'react';
import { SheetSide } from './context';
/** Travel, in px, along the sheet's axis before a swipe commits. */
export declare const SWIPE_THRESHOLD = 40;
/** Width, in px, of the strip along the attached edge where an open swipe may start. */
export declare const SWIPE_EDGE_ZONE = 24;
export interface SwipeOptions {
    side: SheetSide;
    /** False for centred sheets, which have no edge to swipe from or to. */
    enabled: boolean;
    /** Static sheets never close or open; they only step between expanded and rail. */
    isStatic: boolean;
    visible: boolean;
    collapsed: boolean;
    swipeToClose: boolean;
    swipeToOpen: boolean;
    close?: () => void;
    open?: () => void;
    toggleCollapsed?: () => void;
    /**
     * The element whose edge an open swipe starts from: the SheetArea for a
     * contained sheet, else null for the window.
     */
    area: HTMLElement | null;
    threshold?: number;
}
/**
 * Swipe gestures for an edge sheet. Swipes step through the sheet's states,
 * one step per swipe: hidden <-> expanded when it cannot collapse, and
 * hidden <-> rail <-> expanded when it can (`toggleCollapsed` given).
 *
 * - On the sheet (panel or backdrop; gated by `swipeToClose`), returned as an
 *   onTouchStart handler for the sheet root:
 *   - inward: expanded -> rail when it can collapse, otherwise closes. A
 *     static sheet stops at the rail.
 *   - outward: rail -> expanded.
 * - From the edge (gated by `swipeToOpen`): a touch starting within
 *   SWIPE_EDGE_ZONE px of the attached edge (of the window, or of the
 *   SheetArea) travelling inward opens a hidden sheet, in whatever collapsed
 *   state it was left. Listened for on the window while the sheet is hidden,
 *   so nothing is laid over the page.
 *
 * Touch only: a mouse drag is text selection or the `dragEdge` collapse.
 */
export declare const useSheetSwipe: ({ side, enabled, isStatic, visible, collapsed, swipeToClose, swipeToOpen, close, open, toggleCollapsed, area, threshold }: SwipeOptions) => (e: ReactTouchEvent<HTMLElement>) => void;
