import { JSX, FC, ReactNode } from 'react';
import './index.scss';
import Sheet from 'components/Sheet';
import { SheetSide } from 'components/Sheet/context';
import ComponentProps from '../Component';
import { BgConfig } from 'utils/colors';

/** The edges a Sidebar can attach to. Excludes `center`, which is a Modal. */
export type SidebarSide = Exclude<SheetSide, 'center'>;

/**
 * @typedef {object} SidebarProps
 * @description Props for the Sidebar component.
 */
export interface SidebarProps extends ComponentProps, BgConfig {
    /** Which edge the sidebar is attached to. Defaults to `left`. */
    side?: SidebarSide;
    /**
     * How the sidebar occupies the page.
     * - `overlay` (default): floats over the page behind a backdrop, sliding in
     *   and out with `visible`.
     * - `static`: rendered inline as part of the layout, always on screen.
     */
    mode?: 'overlay' | 'static';
    /** The ID of the DOM element where the sidebar should be rendered. */
    areaId?: string;
    /** Callback function to close the sidebar. */
    closeSidebar?: () => void;
    /** Custom header content for the sidebar. */
    header?: JSX.Element;
    /** Custom footer content for the sidebar. */
    footer?: JSX.Element;
    /** The main content of the sidebar. */
    children?: ReactNode;
    /** Controls the visibility of the sidebar. Ignored in `static` mode. */
    visible?: boolean;
    /**
     * Renders the sidebar collapsed: a rail (left/right) or bar (top/bottom)
     * that stays on screen but only has room for icons. Content is told about
     * this through the sheet context, so Menu items switch to icon-only.
     */
    collapsed?: boolean;
    /**
     * Shows the built-in collapse/expand toggle. Not shown when `handle` is
     * set: the handle does the same job.
     */
    collapsible?: boolean;
    /** Callback invoked by the toggle, the handle and the edge drag. */
    toggleCollapsed?: () => void;
    /** Size of the collapsed rail/bar. Defaults to `3.5rem`. */
    collapsedWidth?: string;
    /** Size of the expanded panel along its axis. */
    width?: string;
    /** Lets the collapsed state be driven by dragging the panel's inner edge. */
    dragEdge?: boolean;
    /** Travel, in px, at which an edge drag is recognised. Defaults to 12. */
    dragThreshold?: number;
    /**
     * The handle on the panel's inner edge. `false`/omitted for none, `true`
     * for the default chevron button, or an element to use as-is. Replaces
     * the `collapsible` toggle.
     */
    handle?: boolean | JSX.Element;
    /**
     * Swipes on the sidebar step through its states, one step per swipe. On
     * by default. Toward its edge: expanded -> rail when `toggleCollapsed` is
     * given, otherwise closes; a static sidebar stops at the rail. Away from
     * it: rail -> expanded.
     */
    swipeToClose?: boolean;
    /**
     * Opens the sidebar when a touch starting at the screen's edge (or the
     * enclosing SheetArea's) swipes inward. Off by default -- an edge swipe can
     * compete with the browser's own back gesture. Needs `openSidebar`.
     */
    swipeToOpen?: boolean;
    /** Callback to open the sidebar, invoked by `swipeToOpen`. */
    openSidebar?: () => void;
}

/**
 * @component Sidebar
 * @description A panel attached to an edge of the screen, as an overlay or as a
 * static part of the layout, with an expanded and a collapsed (icon rail) form.
 *
 * Sidebar is the edge-attached form of {@link Sheet} -- kept as its own component
 * because `closeSidebar`/`width`/`collapsedWidth` are the established API, but the
 * behaviour all lives in Sheet.
 * @aliases Drawer, Navigation drawer, Side nav, Side panel, Rail, Offcanvas
 * @param {SidebarProps} props The component props.
 * @returns {React.ReactElement} The rendered Sidebar component.
 * @example
 * <Sidebar visible={true} closeSidebar={() => {}}>
 *   <p>Sidebar content.</p>
 * </Sidebar>
 * @example
 * // Static rail on the right, collapsible by dragging its edge
 * <Sidebar mode="static" side="right" dragEdge handle collapsed={c} toggleCollapsed={t}>
 *   <Menu data={items} />
 * </Sidebar>
 */
const Sidebar: FC<SidebarProps> = (props) => {
    const {
        "data-id": dataId,
        className, style,
        side = 'left',
        mode,
        areaId,
        header, footer, children,
        visible,
        closeSidebar,
        collapsed, collapsible, toggleCollapsed,
        collapsedWidth, width,
        dragEdge, dragThreshold, handle,
        swipeToClose = true, swipeToOpen = false, openSidebar,
        accent, accentDark, accentLight,
        borderRadius, elevation,
        bg, bgLight, bgDark
    } = props;

    return <Sheet
        data-id={dataId}
        side={side}
        mode={mode}
        areaId={areaId}
        header={header}
        footer={footer}
        visible={visible}
        close={closeSidebar}
        collapsed={collapsed}
        collapsible={collapsible}
        toggleCollapsed={toggleCollapsed}
        // Sidebar names these after the horizontal case it started as; Sheet
        // generalises them to whichever axis the side actually runs along.
        collapsedSize={collapsedWidth}
        size={width}
        dragEdge={dragEdge}
        dragThreshold={dragThreshold}
        handle={handle}
        swipeToClose={swipeToClose}
        swipeToOpen={swipeToOpen}
        open={openSidebar}
        className={className ? `sidebar ${className}` : 'sidebar'}
        style={style}
        accent={accent} accentDark={accentDark} accentLight={accentLight}
        borderRadius={borderRadius}
        elevation={elevation}
        bg={bg} bgLight={bgLight} bgDark={bgDark}
        bgClassName="sidebar-bg"
        fgClassName="sidebar-fg"
    >
        {children}
    </Sheet>
}

export default Sidebar;
