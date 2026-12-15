import {
    JSX, FC, ReactNode, useMemo, useCallback, useEffect, useLayoutEffect, useRef, useState, useId,
    CSSProperties, PointerEvent as ReactPointerEvent, KeyboardEvent as ReactKeyboardEvent
} from 'react';
import './index.scss';
import { createPortal } from 'react-dom';
import Card from 'components/Card';
import Button from 'components/Button';
import ActionBar, { ActionBarItemConfig } from 'components/ActionBar';
import ComponentProps from '../Component';
import { setBgStyle, BgConfig } from 'utils/colors';
import { useTransitionState } from 'hooks/';
import { SheetContext, SheetContextValue, SheetSide } from './context';
import SheetArea, { SHEET_AREA_CLASS, SheetAreaProps, useSheetArea } from './area';
import { useSheetSwipe } from './swipe';
import { pickAria } from '../../utils';

const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), '
    + 'select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"]), [contenteditable="true"]';

const focusables = (root: HTMLElement) => Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE))
    .filter(el => el.offsetParent !== null || el === document.activeElement);

// useLayoutEffect warns when rendered on the server, where there is no DOM to look up anyway.
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

// Matches --motion-duration-slow in styles/animations.scss, and gates when the
// sheet unmounts so the exit animation is not cut short. Keep in sync.
const TRANSITION_DURATION = 400;

// Travel, in px, before an edge drag counts as a deliberate collapse/expand
// rather than a stray click or a tremor. Small on purpose: the drag commits as
// soon as this is crossed, so it is the point at which the gesture is
// recognised, not a distance to cover before anything happens.
const DRAG_THRESHOLD = 12;

type SheetEdge = Exclude<SheetSide, 'center'>;

/**
 * Which way the pointer has to travel, per side, to *expand* the sheet: away
 * from the edge it is attached to. `axis` picks the coordinate to measure and
 * `sign` orients it, so one piece of drag logic serves all four sides.
 */
const DRAG_AXIS: Record<SheetEdge, { axis: 'x' | 'y', sign: 1 | -1 }> = {
    left:   { axis: 'x', sign:  1 },
    right:  { axis: 'x', sign: -1 },
    top:    { axis: 'y', sign:  1 },
    bottom: { axis: 'y', sign: -1 }
};

/** Chevron for the toggle and default handle, pointing the way it will move the sheet. */
const CHEVRON: Record<SheetEdge, { collapsed: string, expanded: string }> = {
    left:   { collapsed: 'chevron-right', expanded: 'chevron-left' },
    right:  { collapsed: 'chevron-left',  expanded: 'chevron-right' },
    top:    { collapsed: 'chevron-down',  expanded: 'chevron-up' },
    bottom: { collapsed: 'chevron-up',    expanded: 'chevron-down' }
};

/**
 * @typedef {object} SheetProps
 * @description Props for the Sheet component.
 */
export interface SheetProps extends ComponentProps, BgConfig {
    /**
     * Which edge the sheet is attached to. `center` is the dialog form: it
     * floats in the middle, scales in rather than sliding, and has no collapsed
     * state, since there is no edge for it to collapse toward.
     */
    side?: SheetSide;
    /**
     * How the sheet occupies the page.
     * - `overlay` (default): portaled, floats over the page behind a backdrop
     *   and slides in and out with `visible`.
     * - `static`: rendered inline as part of the layout, always on screen, with
     *   no backdrop, no portal and no close affordance. Not available for
     *   `center`, which is a dialog by definition.
     */
    mode?: 'overlay' | 'static';
    /**
     * The ID of the DOM element to portal into. Overlay mode only. Without it,
     * an overlay inside a SheetArea portals into that area, and anywhere else
     * renders in place. Either way, a target that is a SheetArea (or carries
     * its `prismal-sheet-area` class) contains the sheet; any other target
     * leaves it covering the window.
     */
    areaId?: string;
    /** Custom header content. */
    header?: JSX.Element;
    /** Custom footer content. */
    footer?: JSX.Element;
    /** The main content. */
    children?: ReactNode;
    /** Controls visibility. Ignored in `static` mode, which is always visible. */
    visible?: boolean;
    /** Callback to close the sheet. */
    close?: () => void;
    /** Side-effect to run on close, in addition to `close`. */
    onClose?: () => void;
    /** Shows the close button in the default header. */
    showClose?: boolean;
    /** Title rendered in the default header. */
    title?: string;
    /** Additional CSS class for the backdrop. */
    bgClassName?: string;
    /** Additional CSS class for the panel itself. */
    fgClassName?: string;
    /**
     * Renders the sheet collapsed: a rail (left/right) or a bar (top/bottom)
     * that stays on screen but only has room for icons. Published on the sheet
     * context, so Menu items switch to icon-only rendering. Ignored for `center`.
     */
    collapsed?: boolean;
    /**
     * Shows the built-in collapse/expand toggle. Not shown when `handle` is
     * set: the handle does the same job.
     */
    collapsible?: boolean;
    /** Callback invoked by the toggle, the handle and the edge drag. */
    toggleCollapsed?: () => void;
    /** Size of the collapsed rail/bar along the sheet's axis. Defaults to `3.5rem`. */
    collapsedSize?: string;
    /** Size of the expanded panel along the sheet's axis. */
    size?: string;
    /** Lets the collapsed state be driven by dragging the sheet's inner edge. */
    dragEdge?: boolean;
    /** Travel, in px, at which an edge drag is recognised and committed. Defaults to 12. */
    dragThreshold?: number;
    /**
     * The handle on the sheet's inner edge, centred along it. Clicking it
     * toggles the collapsed state. Independent of `dragEdge`.
     *
     * - `false` / omitted: no handle.
     * - `true`: the default handle, a `<Button size="xs">` with a chevron
     *   pointing the way it will move the sheet.
     * - an element: used as the handle as-is.
     */
    handle?: boolean | JSX.Element;
    /**
     * Swipes on the sheet (panel or backdrop) step through its states, one
     * step per swipe. Toward the attached edge: expanded -> rail when
     * `toggleCollapsed` is given, otherwise closes (needs `close`; a static
     * sheet stops at the rail). Away from it: rail -> expanded. Edge sheets only.
     */
    swipeToClose?: boolean;
    /**
     * Opens the sheet when a touch starting at its edge -- of the window, or
     * of the enclosing SheetArea -- swipes inward. Edge overlays only; needs
     * `open`. Off by default: an edge swipe can compete with the browser's
     * own (iOS Safari's back gesture starts at the left edge).
     */
    swipeToOpen?: boolean;
    /** Callback to open the sheet, invoked by `swipeToOpen`. */
    open?: () => void;
}

/**
 * @component Sheet
 * @description A panel anchored to an edge of the screen, or centred as a dialog.
 * It is the shared implementation behind Modal (`side="center"`) and Sidebar
 * (`side="left"`).
 *
 * Every edge form supports an expanded and a collapsed state, and can be either an
 * overlay or a static part of the layout. The current state is published on an
 * internal context so nested content adapts without the consumer wiring anything up.
 * @aliases Drawer, Bottom sheet, Side sheet, Offcanvas, ~Dialog, ~Panel
 * @param {SheetProps} props The component props.
 * @returns {React.ReactElement} The rendered Sheet component.
 * @example
 * <Sheet side="right" visible={open} close={() => setOpen(false)}>Details</Sheet>
 * @example
 * // Static bottom bar that collapses to a row of icons
 * <Sheet side="bottom" mode="static" collapsible collapsed={c} toggleCollapsed={t}>
 *   <Menu data={items} />
 * </Sheet>
 */
const Sheet: FC<SheetProps> = (props) => {
    const {
        "data-id": dataId,
        className, style,
        side = 'center',
        mode = 'overlay',
        areaId,
        children,
        footer,
        visible = false,
        close, onClose,
        showClose = true,
        title,
        bgClassName, fgClassName,
        accent, accentDark, accentLight,
        bg, bgLight, bgDark,
        borderRadius = 'none',
        elevation,
        collapsed: collapsedProp = false,
        collapsible = false,
        toggleCollapsed,
        collapsedSize = '3.5rem',
        size,
        dragEdge = false,
        dragThreshold = DRAG_THRESHOLD,
        handle = false,
        swipeToClose = false,
        swipeToOpen = false,
        open
    } = props;

    // A centred sheet is a dialog: it has no edge to collapse toward and no
    // layout slot to sit in, so those forms are ignored rather than rendered
    // into something incoherent.
    const isCentered = side === 'center';
    const isStatic = mode === 'static' && !isCentered;
    const collapsed = collapsedProp && !isCentered;
    const edgeSide = (isCentered ? 'left' : side) as SheetEdge;

    const { shouldRender, phase } = useTransitionState(isStatic || visible, TRANSITION_DURATION);

    // --- Portal target -----------------------------------------------------
    // Looked up after render rather than during it: rendering must not touch
    // the DOM (it isn't there on the server), and a target that mounts after
    // the sheet is still found. Looked up again on each open, which is when
    // a late target matters; a closed sheet renders nothing anyway.
    const enclosingArea = useSheetArea();
    const [areaById, setAreaById] = useState<HTMLElement | null>(null);
    useIsomorphicLayoutEffect(() => {
        setAreaById(areaId ? document.getElementById(areaId) : null);
    }, [areaId, shouldRender]);
    const target = areaId ? areaById : enclosingArea;
    const contained = !!target?.classList.contains(SHEET_AREA_CLASS);

    const doClose = useCallback(() => {
        close?.();
        onClose?.();
    }, [close, onClose]);

    // --- Dialog behaviour ----------------------------------------------------
    // An open overlay sheet is a modal dialog: focus moves into it, stays in it
    // (Tab wraps), Escape closes it, and focus goes back where it was on close.
    // A collapsed rail is not modal (it neither dims nor blocks the page).
    const isModal = !isStatic && !collapsed;
    const panelRef = useRef<HTMLDivElement>(null);
    const titleId = useId();
    useEffect(() => {
        if (!visible || !isModal || typeof document === 'undefined') return;
        const previous = document.activeElement as HTMLElement | null;
        // After the panel mounts (it may portal in on this same commit).
        const frame = requestAnimationFrame(() => {
            const panel = panelRef.current;
            if (!panel || panel.contains(document.activeElement)) return;
            const content = panel.querySelector<HTMLElement>('.sheet-content');
            const first = (content && focusables(content)[0]) || focusables(panel)[0];
            (first ?? panel).focus({ preventScroll: true });
        });
        return () => {
            cancelAnimationFrame(frame);
            if (previous && previous.isConnected && panelRef.current?.contains(document.activeElement) !== false) {
                previous.focus({ preventScroll: true });
            }
        };
    }, [visible, isModal]);

    const onPanelKeyDown = useCallback((e: ReactKeyboardEvent<HTMLDivElement>) => {
        if (!isModal) return;
        if (e.key === 'Escape' && (close || onClose)) {
            e.stopPropagation();
            doClose();
            return;
        }
        if (e.key !== 'Tab' || !panelRef.current) return;
        const items = focusables(panelRef.current);
        if (!items.length) {
            e.preventDefault();
            return;
        }
        const first = items[0], last = items[items.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === panelRef.current)) {
            e.preventDefault();
            last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
            e.preventDefault();
            first.focus();
        }
    }, [isModal, close, onClose, doClose]);

    const onSwipeStart = useSheetSwipe({
        side, enabled: !isCentered, isStatic, visible, collapsed,
        swipeToClose, swipeToOpen,
        close: close || onClose ? doClose : undefined,
        open,
        // Only a sheet that offers a collapsed form steps through the rail:
        // useSidebar hands every sidebar a toggleCollapsed, collapsible or not.
        toggleCollapsed: (collapsible || !!handle || dragEdge || collapsed) ? toggleCollapsed : undefined,
        area: contained ? target : null
    });

    // --- Edge drag ---------------------------------------------------------
    const dragRef = useRef<{ start: number, wasCollapsed: boolean } | null>(null);
    // Set once a drag commits, and cleared on the next press. Suppresses the
    // click the browser fires at the end of a drag, which would otherwise
    // toggle the sheet straight back.
    const draggedRef = useRef(false);
    const dragCleanupRef = useRef<(() => void) | null>(null);

    const endDrag = useCallback(() => {
        dragRef.current = null;
        dragCleanupRef.current?.();
        dragCleanupRef.current = null;
    }, []);

    /**
     * Starts an edge drag, tracking it on the window rather than on the edge
     * element.
     *
     * The edge is only ~1.5rem thick, so any real drag leaves it within a few
     * pixels and element-level pointermove would stop firing before the
     * threshold was reached. Pointer capture would also solve that, but
     * capturing on press retargets the gesture and destroys the handle's click,
     * so the listeners go on the window instead.
     */
    const onEdgePointerDown = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
        if (!dragEdge || isCentered) return;
        endDrag();
        draggedRef.current = false;

        const { axis, sign } = DRAG_AXIS[edgeSide];
        const coord = (ev: { clientX: number, clientY: number }) =>
            axis === 'x' ? ev.clientX : ev.clientY;

        dragRef.current = { start: coord(e), wasCollapsed: collapsed };

        const onMove = (ev: PointerEvent) => {
            const drag = dragRef.current;
            if (!drag) return;
            // Measured along the sheet's own axis and oriented outward, so one
            // comparison reads correctly on all four sides. Distance rather
            // than resulting size keeps this independent of how the panel is
            // sized (a `size` prop, the default, or a CSS override).
            const delta = (coord(ev) - drag.start) * sign;
            if (Math.abs(delta) < dragThreshold) return;
            // One commit per gesture: dropping the state here stops a drag that
            // wanders back and forth from flapping the sheet open and shut.
            dragRef.current = null;
            draggedRef.current = true;
            const shouldCollapse = delta < 0;
            if (shouldCollapse !== drag.wasCollapsed) toggleCollapsed?.();
        };
        const onUp = () => endDrag();

        window.addEventListener('pointermove', onMove);
        window.addEventListener('pointerup', onUp);
        window.addEventListener('pointercancel', onUp);
        dragCleanupRef.current = () => {
            window.removeEventListener('pointermove', onMove);
            window.removeEventListener('pointerup', onUp);
            window.removeEventListener('pointercancel', onUp);
        };
    }, [dragEdge, isCentered, edgeSide, collapsed, dragThreshold, toggleCollapsed, endDrag]);

    // A pointer released outside the window, or an unmount mid-gesture, would
    // otherwise leave the move listener attached.
    useEffect(() => endDrag, [endDrag]);

    /**
     * Toggles the sheet, unless this click is the tail of a drag that has
     * already committed -- a drag started on the handle would otherwise toggle
     * twice and end up back where it began.
     */
    const onHandleClick = useCallback(() => {
        if (draggedRef.current) {
            draggedRef.current = false;
            return;
        }
        toggleCollapsed?.();
    }, [toggleCollapsed]);

    // --- Class names and custom properties ---------------------------------
    let sheetClass = `prismal-sheet is-side-${side}`;
    if (phase === 'entered') sheetClass = `${sheetClass} visible`;
    if (collapsed) sheetClass = `${sheetClass} is-collapsed`;
    if (isStatic) sheetClass = `${sheetClass} is-static`;
    else if (contained) sheetClass = `${sheetClass} is-contained`;
    if (className) sheetClass = `${sheetClass} ${className}`;

    let bgClass = 'sheet-bg';
    if (bgClassName) bgClass = `${bgClass} ${bgClassName}`;
    let fgClass = 'sheet-fg';
    if (fgClassName) fgClass = `${fgClass} ${fgClassName}`;

    const style_ = {
        ...style,
        '--sheet-collapsed-size': collapsedSize,
        ...(size ? { '--sheet-size': size } : {})
    } as CSSProperties;
    // On the sheet root, not the Card: the variables inherit, so header,
    // footer and content all sit on the overridden surface.
    setBgStyle(style_, { bg, bgLight, bgDark });

    // --- Content -----------------------------------------------------------
    const context = useMemo<SheetContextValue>(
        () => ({
            inSheet: true, collapsed, side,
            expand: collapsed && toggleCollapsed ? toggleCollapsed : undefined
        }), [collapsed, side, toggleCollapsed]);

    /**
     * Puts a slot inside the sheet context.
     *
     * `header` and `footer` are handed to Card as props, so they render as
     * siblings of the content rather than within it -- which would leave them
     * outside the provider, unable to see the collapsed state and morph with
     * the rest of the panel. Each slot is wrapped on its own so all three sit
     * under the same context wherever Card places them.
     */
    const inContext = useCallback((node: ReactNode) => node == null
        ? node
        : <SheetContext.Provider value={context}>{node}</SheetContext.Provider>,
    [context]);

    const headerActionBarItems = useMemo(() => {
        let items: ActionBarItemConfig[] = [];
        if (title) items.push({ item: <span id={titleId}>{title}</span>, position: 'center', key: 'sheet-title', scale: false });
        if (showClose && !isStatic) items.push({
            item: <Button
                shape='circle' type="text"
                title="Close"
                onClick={doClose} iconName='close'
                accent={accent} accentDark={accentDark} accentLight={accentLight}
            />,
            position: 'right',
            title: 'Close',
            key: 'close-sheet'
        });
        return items;
    }, [title, titleId, showClose, isStatic, doClose, accent, accentLight, accentDark]);

    // Only defaulted when there is actually something to put in it. A static
    // sheet has no close button and often no title, and defaulting
    // unconditionally gave it an empty header bar it never had before.
    const {
        header = headerActionBarItems.length
            ? <ActionBar items={headerActionBarItems} />
            : undefined
    } = props;

    // `handle` carries both "is there one" and "which one": anything truthy
    // shows a handle, and `true` specifically means the default one.
    const showHandle = !!handle && !isCentered;

    // The toggle lives in the content flow rather than the header so it
    // survives a caller-provided `header` and stays put once collapsed. The
    // edge handle does the same job, so with a handle there is no toggle:
    // one control, not two.
    const toggle = (collapsible && !isCentered && !showHandle)
        ? <div className="sheet-collapse-toggle">
            <Button
                shape="circle" type="text"
                title={collapsed ? 'Expand' : 'Collapse'}
                onClick={toggleCollapsed}
                iconName={CHEVRON[edgeSide][collapsed ? 'collapsed' : 'expanded']}
            />
        </div>
        : null;

    const draggable = dragEdge && !isCentered;

    // The edge sits on the panel's inner face and carries both affordances. It
    // is rendered whenever either is asked for, so `handle` works without
    // `dragEdge` and vice versa.
    const edge = (draggable || showHandle)
        ? <div
            className={`sheet-edge${draggable ? ' is-draggable' : ''}`}
            onPointerDown={onEdgePointerDown}
        >
            {showHandle && <div
                className="sheet-edge-handle"
                title={collapsed ? 'Expand' : 'Collapse'}
                onClick={onHandleClick}
            >
                {/* The default handle points the way it will move the sheet; a
                    caller-supplied element is rendered untouched. */}
                {handle === true
                    ? <Button
                        type="primary"
                        size="xs" shape="circle"
                        iconName={CHEVRON[edgeSide][collapsed ? 'collapsed' : 'expanded']}
                    />
                    : handle}
            </div>}
        </div>
        : null;

    // The edge is a sibling of the Card rather than content inside it. It
    // straddles the panel's outer border -- half in, half out -- so the handle
    // reads as sitting *on* the edge, and anything inside the Card would be
    // clipped in half by the Card's own overflow. The wrapper carries the
    // geometry and the enter/collapse animation; the Card just fills it.
    const panel = <div
        className="sheet-panel"
        ref={panelRef}
        {...(isModal ? {
            role: 'dialog',
            'aria-modal': true,
            // Named by the title when the default header shows it; an
            // aria-label / aria-labelledby passed to the sheet wins.
            'aria-labelledby': title && !props.header ? titleId : undefined,
            ...pickAria(props),
            tabIndex: -1,
            onKeyDown: onPanelKeyDown,
        } : {})}
    >
        <Card
            className={fgClass}
            borderRadius={borderRadius}
            elevation={elevation}
            accent={accent} accentDark={accentDark} accentLight={accentLight}
            header={header ? <div className="sheet-header">{inContext(header)}</div> : undefined}
            footer={footer ? <div className="sheet-footer">{inContext(footer)}</div> : undefined}
        >
            <div className="sheet-content">
                {inContext(<>
                    {toggle}
                    {children}
                </>)}
            </div>
        </Card>
        {edge}
    </div>;

    // Static mode is not an overlay: no portal, no backdrop, no visibility
    // transition and no close affordance -- the panel is just a Card in the
    // layout, which only animates when it collapses.
    if (isStatic) {
        return <div data-id={dataId} className={sheetClass} style={style_} onTouchStart={onSwipeStart}>
            {panel}
        </div>
    }

    if (!shouldRender) return <></>;

    const component = <div data-id={dataId} className={sheetClass} style={style_} onTouchStart={onSwipeStart}>
        <div className={bgClass} onClick={doClose}></div>
        {panel}
    </div>;

    return target ? createPortal(component, target) : component;
}

export { SheetContext, SheetArea, useSheetArea };
export type { SheetContextValue, SheetSide, SheetAreaProps };
export default Sheet;
