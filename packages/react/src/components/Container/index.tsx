import {
    ReactNode, FC, useMemo, CSSProperties, useRef, createElement
} from "react";
import ComponentProps from "../Component";
import { setAccentStyle } from "utils/";
import "./index.scss";
import { useCursorPosition } from "hooks/useCursor";
import Cursor from "components/Cursor";

type Ratio = "5-2" | "9-2" | "5-4" | "16-9" | "16-3" | "18-9" | "20-6" | "20-8" | "8-5" | "4-3" | "4-5";

/**
 * @typedef {object} ContainerProps
 * @description Props for the Container component.
 */
export interface ContainerProps extends ComponentProps {
    /** The content to be rendered inside the container. */
    children?: ReactNode;
    /** The aspect ratio of the container, can be a single value or responsive object. */
    ratio?: {
        xs?: Ratio,
        sm?: Ratio,
        md?: Ratio,
        lg?: Ratio,
        xl?: Ratio,
    } | Ratio;
    /** The column span of the container in a grid layout. */
    span?: {
        xs?: number,
        sm?: number,
        md?: number,
        lg?: number,
        xl?: number,
    } | number;
    /** Controls the visibility of the container, can be responsive. */
    hide?: {
        xs?: boolean,
        sm?: boolean,
        md?: boolean,
        lg?: boolean,
        xl?: boolean,
    } | boolean;
    /** The type of custom cursor to display within the container. */
    cursor?: "circle",
    /** The HTML element the container renders as. */
    type?: "div" | "section",
}

/**
 * @component Container
 * @description A flexible container component with responsive properties for layout and visibility.
 * @aliases Box, Responsive container, ~Flex, ~Grid item
 * @param {ContainerProps} props The component props.
 * @returns {React.ReactElement} The rendered Container component.
 * @example
 * <Container span={6} ratio="16-9">
 *   <p>Content</p>
 * </Container>
 */
const Container: FC<ContainerProps> = (props) => {
    const {
        "data-id": dataId,
        className, style,
        accent, accentLight, accentDark,
        children, ratio, span, hide = false,
        type = "div"
    } = props;

    const Tag = type;

    /**
     * @member className_
     * @description Memoized CSS class string for the container, calculated from props.
     * @returns {string}
     */
    const className_ = useMemo(() => {
        let className_ = "prismal-container";
        if (className) className_ = `${className_} ${className}`;

        if (ratio) {
            if (typeof ratio == "string") {
                className_ = `${className_} prismal-ratio-${ratio}`;
            } else if (typeof ratio == "object") {
                if (ratio.xs) className_ = `${className_} prismal-ratio-xs-${ratio.xs}`;
                if (ratio.sm) className_ = `${className_} prismal-ratio-sm-${ratio.sm}`;
                if (ratio.md) className_ = `${className_} prismal-ratio-md-${ratio.md}`;
                if (ratio.lg) className_ = `${className_} prismal-ratio-lg-${ratio.lg}`;
                if (ratio.xl) className_ = `${className_} prismal-ratio-xl-${ratio.xl}`;
            }
        }

        if (span) {
            if (typeof span == "number") {
                className_ = `${className_} prismal-span-${span}`;
            } else if (typeof span == "object") {
                if (span.xs) className_ = `${className_} prismal-span-xs-${span.xs}`;
                if (span.sm) className_ = `${className_} prismal-span-sm-${span.sm}`;
                if (span.md) className_ = `${className_} prismal-span-md-${span.md}`;
                if (span.lg) className_ = `${className_} prismal-span-lg-${span.lg}`;
                if (span.xl) className_ = `${className_} prismal-span-xl-${span.xl}`;
            }
        }

        if (hide) {
            if (typeof hide == "boolean") {
                if (hide) className_ = `${className_} prismal-hide`;
                // else className_ = `${className_} prismal-show`;
            } else if (typeof hide == "object") {
                if (hide.xs) className_ = `${className_} prismal-hide-xs`;
                else if (hide.xs === false) className_ = `${className_} prismal-show-xs`;

                if (hide.sm) className_ = `${className_} prismal-hide-sm`;
                else if (hide.sm === false) className_ = `${className_} prismal-show-sm`;

                if (hide.md) className_ = `${className_} prismal-hide-md`;
                else if (hide.md === false) className_ = `${className_} prismal-show-md`;

                if (hide.lg) className_ = `${className_} prismal-hide-lg`;
                else if (hide.lg === false) className_ = `${className_} prismal-show-lg`;

                if (hide.xl) className_ = `${className_} prismal-hide-xl`;
                else if (hide.xl === false) className_ = `${className_} prismal-show-xl`;
            }
        }
        return className_;
    }, [className, ratio, span, hide]);

    let style_: CSSProperties = {};
    setAccentStyle(style_, { accent, accentLight, accentDark });

    if (style) style_ = { ...style_, ...style };

    const containerRef = useRef<HTMLElement>(null);

    const cursorPositionRef = useCursorPosition(containerRef);

    const memoizedChildren = useMemo(() => children, [children]);

    // Rendered via createElement rather than JSX: with a dynamic (div | section) tag, JSX's
    // per-intrinsic-element typing can't resolve a single `ref` type that fits both.
    return createElement(
        Tag,
        { ref: containerRef, "data-id": dataId, style: style_, className: className_ },
        memoizedChildren,
        <Cursor positionRef={cursorPositionRef} />
    );
};

export default Container;