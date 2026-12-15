import { FC, ReactNode } from "react";
import ComponentProps from "../Component";
import "./index.scss";
/**
 * @typedef {object} HeadingTextProps
 * @description Props for a heading text element.
 */
export interface HeadingTextProps extends ComponentProps {
    /** The type of text. */
    type: "heading";
    /** The heading level. */
    level: 1 | 2 | 3 | 4 | 5 | 6;
}
/**
 * @typedef {object} BodyTextProps
 * @description Props for a body text element.
 */
export interface BodyTextProps extends ComponentProps {
    /** The type of text. */
    type: "body";
}
/**
 * @typedef {object} ListTextProps
 * @description Props for a list of sentences (prose, not data).
 */
export interface ListTextProps extends ComponentProps {
    /** The type of text. */
    type: "list";
    /** The items, one per bullet. `children` (`<li>` elements) is used when omitted. */
    items?: ReactNode[];
    /** Numbered (`<ol>`) rather than bulleted (`<ul>`). */
    ordered?: boolean;
}
type Size = "xs" | "sm" | "md" | "lg" | "xl" | "xxl";
/**
 * @typedef {object} TextProps
 * @description Props for the Text component.
 */
export type TextProps = (HeadingTextProps | BodyTextProps | ListTextProps) & {
    /** The content of the text element. */
    children?: ReactNode;
    /** The size of the text, can be a single value or a responsive object. */
    size?: {
        xs?: Size;
        sm?: Size;
        md?: Size;
        lg?: Size;
        xl?: Size;
    } | Size;
};
/**
 * @component Text
 * @description A component for rendering text elements like headings and body text with responsive sizing.
 * @aliases Typography, Heading, Title, Paragraph
 * @param {TextProps} props The component props.
 * @returns {React.ReactElement | null} The rendered text element.
 * @example
 * <Text type="heading" level={1} size="xl">My Title</Text>
 * <Text type="body" size="md">Some body text.</Text>
 * <Text type="list" items={['Your posts', 'Your messages']} />
 */
declare const Text: FC<TextProps>;
export default Text;
