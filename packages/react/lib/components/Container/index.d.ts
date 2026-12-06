import { ReactNode, FC } from "react";
import ComponentProps from "../Component";
import "./index.scss";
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
        xs?: Ratio;
        sm?: Ratio;
        md?: Ratio;
        lg?: Ratio;
        xl?: Ratio;
    } | Ratio;
    /** The column span of the container in a grid layout. */
    span?: {
        xs?: number;
        sm?: number;
        md?: number;
        lg?: number;
        xl?: number;
    } | number;
    /** Controls the visibility of the container, can be responsive. */
    hide?: {
        xs?: boolean;
        sm?: boolean;
        md?: boolean;
        lg?: boolean;
        xl?: boolean;
    } | boolean;
    /** The type of custom cursor to display within the container. */
    cursor?: "circle";
    /** The HTML element the container renders as. */
    type?: "div" | "section";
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
declare const Container: FC<ContainerProps>;
export default Container;
