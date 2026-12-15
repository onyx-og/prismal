import {isValidElement, cloneElement, Children } from "react";

export * from "./colors";
export type Elevation = 0 | 1 | 2 | 3 | 4 // | 5
export const setElevation = (className: string, elevation: Elevation = 0 ) => {
    let _className = `${className}  elevation-${
        elevation < 6 ? elevation : 5
    }`
    return _className;
}
// Component slots. A component that exposes theme slots (--prismal-card-*,
// --prismal-button-*, ...) passes `deferToTheme`: with no prop given, the
// helper sets its inline variable to `initial` -- the guaranteed-invalid
// value -- so the stylesheet falls through its chain: slot, then global
// token, then built-in default. `initial` also stops an ancestor's value
// from inheriting in, which a plain unset variable would let through.
// Without `deferToTheme` the helpers behave as before.
const DEFER = "initial";

// Padding steps map onto the spacing scale (--prismal-space-N), so they
// follow a theme's spacing and the host's density. An unrecognised step
// (including "xl", which this scale has never had) falls back to xs, as before.
export const setPadding = (
    style: {[key: string]: any},
    padding?: "none" | "xs" | "s" | "m" | "l" | "xl",
    deferToTheme = false
) => {
    const steps: {[key: string]: string} = {
        none: "0",
        xs: "var(--prismal-space-1)",
        s: "var(--prismal-space-2)",
        m: "var(--prismal-space-3)",
        l: "var(--prismal-space-4)",
    };
    style["--box-padding"] = padding === undefined && deferToTheme
        ? DEFER
        : steps[padding as string] ?? steps.xs;
    return style;
}

// Elevation N paints --prismal-elevation-N at rest and the next step up as
// its raised state, so a theme retints both by retinting the scale.
export const setBoxElevation = (
    style: {[key: string]: any},
    elevation?: Elevation,
    deferToTheme = false
) => {
    if (elevation === undefined && deferToTheme) {
        style["--box-elevation-primary"] = DEFER;
        style["--box-elevation-secondary"] = DEFER;
        return style;
    }
    const level = elevation !== undefined && elevation >= 1 && elevation <= 4 ? elevation : 0;
    style["--box-elevation-primary"] = `var(--prismal-elevation-${level})`;
    style["--box-elevation-secondary"] = `var(--prismal-elevation-${level ? level + 1 : 0})`;
    return style;
}
export type BorderRadius = "none" | "xs" | "sm" | "md" 
    | "lg" | "xl" | "full";

// Each step reads its --prismal-radius-* token. With no prop, the component
// takes the host's --prismal-radius if one is set, else the xs step (or, with
// deferToTheme, leaves it to the component's slot chain).
export const setBorderRadius = (
    style: {[key: string]: any},
    borderRadius?: BorderRadius,
    deferToTheme = false
) => {
    style["--border-radius"] = borderRadius
        ? `var(--prismal-radius-${borderRadius})`
        : deferToTheme
            ? DEFER
            : "var(--prismal-radius, var(--prismal-radius-xs))";
    return style;
}

export const getRandId = () => {
    return Math.random().toString(36).substring(2);
}

/**
 * Recursively traverses a component's children, finds elements of a specific type,
 * and clones them with new props.
 * @param {React.ReactNode} children The children to traverse.
 * @param {React.ElementType} targetType The component type to target.
 * @param {object} newProps The props to apply to the target components.
 * @returns {React.ReactNode} The updated children tree.
 */
export const reCloneChildren = (
    children: React.ReactNode, targetType: React.ElementType,
    newProps: {[key: string]: any}
): React.ReactNode => {
  // Normalize children into an array to handle different input types (single, array, etc.)
  return Children.map(children, (child) => {
    // Check if the child is a valid React element and not a string, number, etc.
    if (!isValidElement(child)) {
      return child; // Return non-elements as they are
    }

    // Is this the component we're looking for?
    if (child.type === targetType) {
      return cloneElement(child, newProps);
    }

    // Does this child have its own nested children?
    const props = (child.props as {[key: string]: any});
    if (props.children) {
      // Recursively call the function on the nested children
      const newNestedChildren = reCloneChildren(
        props.children,
        targetType,
        newProps
      );

      // Clone the current element, passing the newly processed children
      return cloneElement(child, {}, newNestedChildren);
    }

    // If no match and no nested children to process, return the child as is
    return child;
  });
}
/**
 * @function textFromNode
 * @description Recursively extracts the plain text content of a ReactNode.
 * Used where a node has to be reduced to a string (labels -> initials,
 * tooltips, `title` attributes).
 * @param {any} node The node to flatten.
 * @returns {string} The concatenated text, trimmed.
 */
export const textFromNode = (node: any): string => {
    if (node === null || node === undefined || typeof node === 'boolean') return '';
    if (typeof node === 'string' || typeof node === 'number') return String(node);
    if (Array.isArray(node)) return node.map(textFromNode).join(' ');
    if (typeof node === 'object' && node.props) return textFromNode(node.props.children);
    return '';
}

/**
 * @function getInitials
 * @description Derives up to `max` uppercase initials from a piece of text, used
 * as the icon-only fallback when no icon is available.
 * @param {string} text The source text.
 * @param {number} [max=2] Maximum number of initials to return.
 * @returns {string} The initials, e.g. "User Settings" -> "US".
 */
export const getInitials = (text: string, max: number = 2): string => {
    const words = (text || '').trim().split(/[\s\-_/]+/).filter(Boolean);
    if (!words.length) return '';
    if (words.length === 1) return words[0].slice(0, max).toUpperCase();
    return words.slice(0, max).map(w => w[0]).join('').toUpperCase();
}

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
export const pickData = (props: { [key: string]: any }) => {
    const data: { [key: string]: any } = {};
    for (const key in props) {
        if (key.startsWith("data-") && key !== "data-id") data[key] = props[key];
    }
    return data;
}

export const pickAria = (props: { [key: string]: any }) => {
    const aria: { [key: string]: any } = {};
    for (const key in props) {
        if (key.startsWith("aria-")) aria[key] = props[key];
    }
    return aria;
}
