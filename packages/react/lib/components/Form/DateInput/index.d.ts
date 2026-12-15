import { ReactNode } from "react";
import { InputProps, InputRefType } from "../types";
import "./index.scss";
import { FieldStyles } from '../styles';
/**
 * @typedef {object} DateInputProps
 * @description Props for the DateInput component.
 */
export interface DateInputProps extends InputProps {
    /** The earliest selectable date, in YYYY-MM-DD format. */
    min?: string;
    /** The latest selectable date, in YYYY-MM-DD format. */
    max?: string;
    /** The initial value of the input, in YYYY-MM-DD format. */
    value?: string;
    /** Callback for when the date value changes. */
    onChange?: (arg?: string) => void;
    /** Element to display after the input. */
    after?: ReactNode;
    /** Element to display before the input. */
    before?: ReactNode;
    /** The visual style of the input. */
    type?: 'default' | 'primary';
    /**
     * Styles tree for the field box (see {@link FieldStyles}): padding,
     * radius, resting fill and border. The `borderRadius` prop wins over it.
     */
    styles?: FieldStyles;
}
/**
 * @component DateInput
 * @description A date input component for forms, with min/max bounds and validation.
 * @aliases Date picker, Datepicker, Calendar input, Date field
 * @param {DateInputProps} props The component props.
 * @param {ForwardedRef<InputRefType>} ref The forwarded ref to the input element.
 * @returns {React.ReactElement} The rendered DateInput component.
 * @example
 * <DateInput label="Event date" name="event-date" min="2026-01-01" />
 */
declare const DateInput: import("react").ForwardRefExoticComponent<DateInputProps & import("react").RefAttributes<InputRefType>>;
export default DateInput;
