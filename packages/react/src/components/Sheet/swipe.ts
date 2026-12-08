import { useCallback, useEffect, useRef, TouchEvent as ReactTouchEvent } from 'react';
import { SheetSide } from './context';

type SheetEdge = Exclude<SheetSide, 'center'>;

/** Travel, in px, along the sheet's axis before a swipe commits. */
export const SWIPE_THRESHOLD = 40;
/** Width, in px, of the strip along the attached edge where an open swipe may start. */
export const SWIPE_EDGE_ZONE = 24;

/** Outward direction per side: the way a swipe travels to *open* the sheet. */
const AXIS: Record<SheetEdge, { axis: 'x' | 'y', sign: 1 | -1 }> = {
    left:   { axis: 'x', sign:  1 },
    right:  { axis: 'x', sign: -1 },
    top:    { axis: 'y', sign:  1 },
    bottom: { axis: 'y', sign: -1 }
};

type Point = { x: number, y: number };
const pointOf = (t: { clientX: number, clientY: number }): Point => ({ x: t.clientX, y: t.clientY });

/** 1 = outward (away from the attached edge: open/expand), -1 = inward (collapse/close). */
type Direction = 1 | -1;

/**
 * Tracks one touch from `start` on the window and calls `commit` once it has
 * travelled `threshold` px along the sheet's axis in one of `directions`. The
 * travel must dominate the cross axis, so scrolling the sheet's content (or
 * the page) never reads as a swipe, and a gesture commits at most once.
 *
 * Touch events rather than pointer events: the browser takes over a pointer
 * with pointercancel as soon as it starts panning, while touchmove keeps
 * arriving, so a swipe over scrollable content is still seen. All listeners
 * are passive; nothing here prevents scrolling.
 */
const trackTouch = (
    start: Point, side: SheetEdge, directions: Direction[],
    threshold: number, commit: (direction: Direction) => void
) => {
    const { axis, sign } = AXIS[side];
    const cross = axis === 'x' ? 'y' : 'x';
    let active = true;

    const onMove = (ev: TouchEvent) => {
        const t = ev.touches[0];
        if (!t) return;
        const p = pointOf(t);
        const along = (p[axis] - start[axis]) * sign;
        const across = Math.abs(p[cross] - start[cross]);
        // Mostly sideways (for a top/bottom sheet, mostly vertical) is a
        // scroll in the other direction: give up on this touch.
        if (across > threshold && across > Math.abs(along)) return stop();
        if (Math.abs(along) < threshold || Math.abs(along) <= across) return;
        const direction: Direction = along > 0 ? 1 : -1;
        stop();
        if (directions.includes(direction)) commit(direction);
    };
    const stop = () => {
        window.removeEventListener('touchmove', onMove);
        window.removeEventListener('touchend', stop);
        window.removeEventListener('touchcancel', stop);
        active = false;
    };
    window.addEventListener('touchmove', onMove, { passive: true });
    window.addEventListener('touchend', stop);
    window.addEventListener('touchcancel', stop);
    return () => { if (active) stop(); };
};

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
export const useSheetSwipe = ({
    side, enabled, isStatic, visible, collapsed, swipeToClose, swipeToOpen,
    close, open, toggleCollapsed, area, threshold = SWIPE_THRESHOLD
}: SwipeOptions) => {
    const edge = side as SheetEdge;
    const cleanupRef = useRef<(() => void) | null>(null);
    const reset = useCallback(() => {
        cleanupRef.current?.();
        cleanupRef.current = null;
    }, []);
    useEffect(() => reset, [reset]);

    const onTouchStart = useCallback((e: ReactTouchEvent<HTMLElement>) => {
        if (!enabled || !swipeToClose || !(isStatic || visible)) return;
        // What one step does each way from the current state; undefined is
        // no step (fully expanded can't go further out, a static rail
        // can't go further in).
        const inward = toggleCollapsed && !collapsed
            ? toggleCollapsed
            : isStatic ? undefined : close;
        const outward = toggleCollapsed && collapsed ? toggleCollapsed : undefined;
        const directions = [
            ...(inward ? [-1 as const] : []),
            ...(outward ? [1 as const] : [])
        ];
        if (!directions.length) return;
        const t = e.touches[0];
        if (!t || e.touches.length > 1) return;
        // The inner edge belongs to the dragEdge collapse gesture.
        if ((e.target as Element).closest?.('.sheet-edge')) return;
        reset();
        cleanupRef.current = trackTouch(pointOf(t), edge, directions, threshold,
            (direction) => (direction < 0 ? inward : outward)?.());
    }, [enabled, swipeToClose, isStatic, visible, collapsed, toggleCollapsed, close, edge, threshold, reset]);

    useEffect(() => {
        if (!enabled || isStatic || !swipeToOpen || visible || !open) return;
        const onStart = (e: TouchEvent) => {
            const t = e.touches[0];
            if (!t || e.touches.length > 1) return;
            const r = area
                ? area.getBoundingClientRect()
                : { left: 0, top: 0, right: window.innerWidth, bottom: window.innerHeight };
            const p = pointOf(t);
            if (p.x < r.left || p.x > r.right || p.y < r.top || p.y > r.bottom) return;
            const distance = {
                left: p.x - r.left, right: r.right - p.x,
                top: p.y - r.top, bottom: r.bottom - p.y
            }[edge];
            if (distance > SWIPE_EDGE_ZONE) return;
            reset();
            cleanupRef.current = trackTouch(p, edge, [1], threshold, open);
        };
        window.addEventListener('touchstart', onStart, { passive: true });
        return () => {
            window.removeEventListener('touchstart', onStart);
            reset();
        };
    }, [enabled, isStatic, swipeToOpen, visible, open, area, edge, threshold, reset]);

    return onTouchStart;
};
