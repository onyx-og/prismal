import {
    CSSProperties, FC, useState, useCallback, useMemo, useRef,
    useEffect, ReactNode, forwardRef, useImperativeHandle
} from "react";
import ComponentProps from "../Component";
import "./index.scss";
import { setAccentStyle, setBorderRadius, setBoxElevation } from "utils/";
import { useElScrollThreshold, useScrollDirection } from "hooks/useScrollPosition";

/**
 * @typedef {object} HeaderProps
 * @description Props for the Header component.
 */
export interface HeaderProps extends ComponentProps {
    /** Additional CSS class for the navigation container. */
    navClass?: string;
    /** Additional CSS class for the placeholder element. */
    placeHolderClass?: string;
    /** The content to be displayed within the header. */
    children?: ReactNode;
    /** If true, the header becomes sticky on scroll. */
    sticky?: boolean;
    /** Additional CSS class to apply when the header is sticky. */
    stickyClass?: string;
    /**
     * Tucks the sticky header away instead of keeping it pinned: scrolling
     * down (away from it) slides it out of view, scrolling back up (towards
     * it) brings it back. Only meaningful together with `sticky`.
     */
    tuck?: boolean;
}

/**
 * @component Header
 * @description A header component that can be made sticky on scroll.
 * @aliases App header, Sticky header, Masthead, ~Navbar
 * @param {HeaderProps} props The component props.
 * @param {React.Ref<any>} ref The forwarded ref.
 * @returns {React.ReactElement} The rendered Header component.
 * @example
 * <Header sticky>
 *   <nav>...</nav>
 * </Header>
 */
const Header = forwardRef((props: HeaderProps, ref) => {
    const {
        "data-id": dataId, className, style,
        navClass,
        accent, accentLight, accentDark,
        borderRadius, elevation,
        children,
        sticky = true, stickyClass,
        tuck = false
    } = props;



    let style_: CSSProperties = {};
    setAccentStyle(style_, { accent, accentLight, accentDark });
    setBorderRadius(style_, borderRadius);
    setBoxElevation(style_, elevation);
    if (style) style_ = { ...style_, ...style };

    let className_ = "prismal-header";
    if (className) className_ = `${className_} ${className}`;

    const headerRef = useRef<HTMLDivElement>(null);
    const [headerRefSet, markHeaderRefSet] = useState<boolean>(false);
    /**
     * @function setHeaderRef
     * @description A callback ref to get a reference to the header element.
     * @param {HTMLDivElement} node The header DOM node.
     */
    const setHeaderRef = useCallback((node: HTMLDivElement) => {
        if (headerRef.current) {
            return;
        }
        if (node) {
            headerRef.current = node;
            markHeaderRefSet(true);
        }
    }, []);

    const lowNode = useRef<HTMLDivElement>(null);
    const [lowNodeSet, marklowNodeSet] = useState<boolean>(false);

    /**
     * @function setLowNodeRef
     * @description A callback ref to get a reference to the navigation container element.
     * @param {HTMLDivElement} node The navigation container DOM node.
     */
    const setLowNodeRef = useCallback((node: HTMLDivElement) => {
        if (lowNode.current) {
            return;
        }
        if (node) {
            lowNode.current = node;
            marklowNodeSet(true);
        }
    }, []);

    useImperativeHandle(ref, () => ({
        lowNode: lowNode.current, // lowest managed DOM node
        highNode: headerRef.current, // highest managed DOM node
    }), [headerRefSet, lowNodeSet]);

    const thresholdTrigger = useElScrollThreshold(
        headerRef, headerRefSet,
        (headerRef.current?.clientHeight || 0) / 2
    );

    // Direction of the last meaningful scroll. Until the user scrolls up, a
    // tucking header stays tucked -- including at the moment the flyout
    // activates, which only happens while scrolling *down* past the header, so
    // with `tuck` the flyout never pops in mid-scroll; it waits to be
    // scrolled towards.
    const scrollDirection = useScrollDirection();
    const tucked = tuck && sticky && thresholdTrigger && scrollDirection !== 'up';

    /**
     * @member nav
     * @description Memoized navigation container element with dynamic classes for sticky behavior.
     * @returns {JSX.Element}
     */
    const nav = useMemo(() => {
        let navClass_ = "prismal-header-nav";
        if (navClass) navClass_ = `${navClass_} ${navClass}`;
        if (thresholdTrigger && sticky) {
            navClass_ = `${navClass_} prismal-header-nav-flyout`;
            if (tucked) navClass_ = `${navClass_} prismal-header-nav-tucked`;
            if (stickyClass) {
                navClass_ = `${navClass_} ${stickyClass}`;
            }
        }

        return <div ref={setLowNodeRef} className={navClass_}>
            {children}
        </div>
    }, [thresholdTrigger, tucked, children, sticky, stickyClass, navClass, setLowNodeRef]);

    return <header data-id={dataId} style={style_} ref={setHeaderRef} className={className_}>
        {nav}
    </header>
});
Header.displayName = "Header";
export default Header;