import ComponentProps from '../Component';
// FIX: Import `ReactNode` to resolve type error for `placeholder`.
import { InputHTMLAttributes, ReactNode } from 'react';

/**
 * @typedef {object} InputProps
 * @description Base props for form input components.
 */
export interface InputProps extends ComponentProps {
    /** The ID of the input element. */
    id?: string;
    /** The name of the input element. */
    name?: string;
    /** The label text for the input. */
    label?: string;
    /** Additional CSS class for the label. */
    labelClass?: string;
    /** Separator character to display after the label. */
    labelSeparator?: string | null;
    /** The position of the label relative to the input. */
    labelPosition?: "after" | "before";
    // FIX: Changed `JSX.Element` to `ReactNode` to resolve type error and be more idiomatic.
    /** Placeholder text or element. */
    placeholder?: string | ReactNode;
    /** The title attribute for the input. */
    title?: string;
    /** If true, the input is displayed inline. */
    inline?: boolean;
    /** If true, the input is disabled. */
    disabled?: boolean;
    /** If true, the input is required. */
    required?: boolean;
    /** If true, the input is read-only. */
    readOnly?: boolean;
    /**
     * The value of the input. Passed once, it's the initial value; when it
     * changes, the new value is written into the field without firing
     * onChange (the parent already has it), so it works as a controlled value
     * too. Inputs also report, through onChange, any value the field holds at
     * mount that differs from this prop, such as a value the browser restores
     * on back/forward navigation or autofill.
     */
    value?: string | number;
    /** Callback for when the input value changes. */
    onChange?: (arg?: any) => void;
    /** Callback for when the input loses focus. */
    onBlur?: (event: React.FocusEvent<HTMLInputElement>) => void;
    /** A function to validate the input's value. */
    validator?: (arg?: string | number | boolean) => boolean | string;
    /** Defines the grid placement for the input. */
    gridPlacement?: {
        column?: React.CSSProperties["gridColumn"];
        row?: React.CSSProperties["gridRow"]
    } | React.CSSProperties["gridArea"];
}

/**
 * @typedef {string} InputType
 * @description The allowed types for a text-based input.
 */
export type InputType = "text" | "email" | "password" | "file";

/**
 * @typedef {string} Accepted
 * @description The 'accept' attribute type for a file input.
 */
export type Accepted<T> = T extends "file" ? InputHTMLAttributes<HTMLInputElement>["accept"] : never;

/**
 * @typedef {object} InputRefType
 * @description The ref object exposed by form input components.
 */
export type InputRefType = {
    /** A flag to identify this as an input ref. */
    isInputRefType: boolean;
    /** The name of the input. */
    name?: string;
    /** The DOM element of the input. */
    element: HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement | null;
    /** A function to trigger validation. */
    checkValidity: () => (string | boolean)[];
    /** A function to get the current validation errors. */
    getValidity: () => (string | boolean)[];
    /** A function to get the current value of the input. */
    getValue: (args?: any) => any;
    /**
     * Sets the value programmatically, running the same path as user input:
     * resizing, validation and `onChange` all fire. The value takes the same
     * shape `getValue` returns (a string, a number for NumberInput/Range, a
     * boolean for Toggle, `{ from, to }` for DateInputCombo, an array for a
     * multiple Select). Not available on file inputs.
     */
    setValue?: (value: any) => void;
    /**
     * Empties the input (unchecks a Toggle, moves a Range to `min`) and fires
     * `onChange`. Clears any shown errors without re-validating, so a required
     * field doesn't flag itself as empty right after a submit.
     */
    clear?: () => void;
}