export * from "./colors";
export type Elevation = 0 | 1 | 2 | 3 | 4;
export declare const setElevation: (className: string, elevation?: Elevation) => string;
export declare const setPadding: (style: {
    [key: string]: any;
}, padding?: "none" | "xs" | "s" | "m" | "l" | "xl", deferToTheme?: boolean) => {
    [key: string]: any;
};
export declare const setBoxElevation: (style: {
    [key: string]: any;
}, elevation?: Elevation, deferToTheme?: boolean) => {
    [key: string]: any;
};
export type BorderRadius = "none" | "xs" | "sm" | "md" | "lg" | "xl" | "full";
export declare const setBorderRadius: (style: {
    [key: string]: any;
}, borderRadius?: BorderRadius, deferToTheme?: boolean) => {
    [key: string]: any;
};
export declare const getRandId: () => string;
/**
 * Recursively traverses a component's children, finds elements of a specific type,
 * and clones them with new props.
 * @param {React.ReactNode} children The children to traverse.
 * @param {React.ElementType} targetType The component type to target.
 * @param {object} newProps The props to apply to the target components.
 * @returns {React.ReactNode} The updated children tree.
 */
export declare const reCloneChildren: (children: React.ReactNode, targetType: React.ElementType, newProps: {
    [key: string]: any;
}) => React.ReactNode;
/**
 * @function textFromNode
 * @description Recursively extracts the plain text content of a ReactNode.
 * Used where a node has to be reduced to a string (labels -> initials,
 * tooltips, `title` attributes).
 * @param {any} node The node to flatten.
 * @returns {string} The concatenated text, trimmed.
 */
export declare const textFromNode: (node: any) => string;
/**
 * @function getInitials
 * @description Derives up to `max` uppercase initials from a piece of text, used
 * as the icon-only fallback when no icon is available.
 * @param {string} text The source text.
 * @param {number} [max=2] Maximum number of initials to return.
 * @returns {string} The initials, e.g. "User Settings" -> "US".
 */
export declare const getInitials: (text: string, max?: number) => string;
/**
 * @function pickAria
 * @description Collects the `aria-*` attributes from a props object, so a
 * component can forward them to the element that carries its semantics.
 * @param {object} props The component props.
 * @returns {object} Only the `aria-*` entries.
 */
/**
 * The `data-*` attributes among props, to pass through to the rendered
 * element (`data-id` is set by each component itself).
 */
export declare const pickData: (props: {
    [key: string]: any;
}) => {
    [key: string]: any;
};
export declare const pickAria: (props: {
    [key: string]: any;
}) => {
    [key: string]: any;
};
