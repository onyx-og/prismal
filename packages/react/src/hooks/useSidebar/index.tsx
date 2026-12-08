import { useState, useCallback, useMemo, useRef, FC, ReactElement } from 'react';
import Sidebar, { SidebarProps } from 'components/Sidebar';

/**
 * @typedef {object} UseSidebarReturn
 * @description The return object of the useSidebar hook.
 * @property {FC<SidebarProps>} Sidebar The Sidebar component, pre-configured with state management.
 * @property {boolean} state The current visibility state of the sidebar.
 * @property {() => void} open A function to open the sidebar.
 * @property {() => void} close A function to close the sidebar.
 * @property {boolean} collapsed Whether the sidebar is in its collapsed (icon rail) form.
 * @property {() => void} collapse A function to collapse the sidebar to its icon rail.
 * @property {() => void} expand A function to expand the sidebar back to full width.
 * @property {() => void} toggleCollapsed A function to flip the collapsed state.
 */
type UseSidebarReturn = {
    Sidebar: FC<SidebarProps>;
    state: boolean;
    open: () => void;
    close: () => void;
    collapsed: boolean;
    collapse: () => void;
    expand: () => void;
    toggleCollapsed: () => void;
}

/**
 * @function useSidebar
 * @description A custom hook to manage the state of a Sidebar component.
 * @param {object} [config] Configuration for the sidebar.
 * @param {string} [config.areaId] The ID of the DOM element to render the sidebar into.
 * @param {boolean} [config.collapsible] Shows the built-in collapse/expand toggle.
 * @param {boolean} [config.defaultCollapsed] Whether the sidebar starts collapsed.
 * @param {'overlay'|'static'} [config.mode] Whether the sidebar floats over the page or sits in the layout.
 * @returns {UseSidebarReturn} An object containing the Sidebar component and state management functions.
 * @example
 * const { Sidebar, open } = useSidebar();
 * <Button onClick={open}>Open Sidebar</Button>
 * <Sidebar>Content</Sidebar>
 * @example
 * // Collapsible sidebar: items inside it fall back to icons when collapsed
 * const { Sidebar, open } = useSidebar({ collapsible: true });
 * <Sidebar><Menu data={items} /></Sidebar>
 * @example
 * // Static sidebar: always on screen, `open`/`close` are unused
 * const { Sidebar, toggleCollapsed } = useSidebar({ mode: 'static', collapsible: true });
 * <Sidebar><Menu data={items} /></Sidebar>
 */
const useSidebar = (
    config?: {
        areaId?: string,
        collapsible?: boolean,
        defaultCollapsed?: boolean,
        mode?: 'overlay' | 'static'
    }
) : UseSidebarReturn => {
    const [ state, setState ] = useState(false);
    const [ collapsed, setCollapsed ] = useState(config?.defaultCollapsed ?? false);
    
    /**
     * @function close
     * @description Closes the sidebar.
     */
    const close = useCallback( () => {
        setState(false)
    }, []);

    /**
     * @function open
     * @description Opens the sidebar.
     */
    const open = useCallback( () => {
        setState(true)
    }, []);

    /**
     * @function collapse
     * @description Collapses the sidebar to its icon rail.
     */
    const collapse = useCallback( () => {
        setCollapsed(true)
    }, []);

    /**
     * @function expand
     * @description Expands the sidebar back to its full width.
     */
    const expand = useCallback( () => {
        setCollapsed(false)
    }, []);

    /**
     * @function toggleCollapsed
     * @description Flips the sidebar between its expanded and collapsed forms.
     */
    const toggleCollapsed = useCallback( () => {
        setCollapsed(c => !c)
    }, []);

    // `collapsed`/`collapsible`/`toggleCollapsed` are defaults: a caller can
    // still drive the collapsed form itself by passing them explicitly.
    const isStatic = config?.mode === 'static';

    // The values the wrapper injects, read through a ref so the wrapper's own
    // identity can stay fixed. Written during render: the consumer re-renders
    // whenever `state` or `collapsed` changes, so the wrapper re-renders with
    // it and reads the fresh values from here.
    const latest = useRef({ state, collapsed, open, close, toggleCollapsed, isStatic, config });
    latest.current = { state, collapsed, open, close, toggleCollapsed, isStatic, config };

    /**
     * Created once.
     *
     * Defining the wrapper inline gave it a new function identity on every
     * render, and React treats a new component type as a different component:
     * the whole sidebar subtree was torn down and remounted on every state
     * change. That remount is what broke the animation -- useTransitionState
     * re-initialised with `visible` already true, so the open state was painted
     * on the very first frame with no closed state to transition from, and on
     * close the tree unmounted instantly instead of playing the exit.
     */
    const _Sidebar = useMemo<FC<SidebarProps>>(() => (props): ReactElement => {
        const { state, collapsed, open, close, toggleCollapsed, isStatic, config } = latest.current;
        return <Sidebar
            areaId={config?.areaId}
            mode={config?.mode}
            collapsed={collapsed}
            collapsible={config?.collapsible}
            toggleCollapsed={toggleCollapsed}
            // Used only when the caller opts into swipeToOpen.
            openSidebar={isStatic ? undefined : open}
            {...props}
            // A static sidebar is always on screen and has nothing to close, so
            // the open/close state is not applied to it.
            visible={isStatic ? true : state}
            closeSidebar={isStatic ? undefined : close}
        />;
    }, []);

    return { Sidebar: _Sidebar, state, open, close, collapsed, collapse, expand, toggleCollapsed }
}

export default useSidebar;