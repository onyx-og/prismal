import { JSX, FC, ReactNode } from 'react';
import './index.scss';
import ComponentProps from '../Component';
import { BgConfig } from 'utils/colors';
import { SheetContext, SheetContextValue, SheetSide } from './context';
import SheetArea, { SheetAreaProps, useSheetArea } from './area';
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
declare const Sheet: FC<SheetProps>;
export { SheetContext, SheetArea, useSheetArea };
export type { SheetContextValue, SheetSide, SheetAreaProps };
export default Sheet;
