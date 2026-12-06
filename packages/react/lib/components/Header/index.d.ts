import { ReactNode } from "react";
import ComponentProps from "../Component";
import "./index.scss";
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
declare const Header: import("react").ForwardRefExoticComponent<HeaderProps & import("react").RefAttributes<unknown>>;
export default Header;
