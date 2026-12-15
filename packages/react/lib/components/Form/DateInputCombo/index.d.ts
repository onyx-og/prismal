import { ReactNode } from "react";
import { InputProps, InputRefType } from "../types";
import "./index.scss";
import { FieldStyles } from '../styles';
/**
 * @typedef {object} DateRange
 * @description A pair of dates, in YYYY-MM-DD format, describing an interval.
 */
export interface DateRange {
    /** The start date of the interval, in YYYY-MM-DD format. */
    from?: string;
    /** The end date of the interval, in YYYY-MM-DD format. */
    to?: string;
}
/**
 * @typedef {object} DateInputComboProps
 * @description Props for the DateInputCombo component.
 */
export interface DateInputComboProps extends Omit<InputProps, "value" | "onChange" | "validator" | "placeholder"> {
    /** The earliest selectable date, in YYYY-MM-DD format. */
    min?: string;
    /** The latest selectable date, in YYYY-MM-DD format. */
    max?: string;
    /** The initial value of the interval. */
    value?: DateRange;
    /** The accessible label for the start date field. */
    fromLabel?: string;
    /** The accessible label for the end date field. */
    toLabel?: string;
    /** Element displayed between the two date fields. */
    separator?: ReactNode;
    /** Callback for when either date of the interval changes. */
    onChange?: (arg?: DateRange) => void;
    /** A function to validate the interval's value. */
    validator?: (arg?: DateRange) => boolean | string;
    /** The visual style of the inputs. */
    type?: 'default' | 'primary';
    /**
     * Styles tree for the field box (see {@link FieldStyles}): padding,
     * radius, resting fill and border. The `borderRadius` prop wins over it.
     */
    styles?: FieldStyles;
}
/**
 * @component DateInputCombo
 * @description A pair of date inputs for forms, used to select a date interval (a "from" and "to" date).
 * @aliases Date range picker, Date range input, Range picker
 * @param {DateInputComboProps} props The component props.
 * @param {ForwardedRef<InputRefType>} ref The forwarded ref to the combo.
 * @returns {React.ReactElement} The rendered DateInputCombo component.
 * @example
 * <DateInputCombo label="Stay dates" name="stay" min="2026-01-01" />
 */
declare const DateInputCombo: import("react").ForwardRefExoticComponent<DateInputComboProps & import("react").RefAttributes<InputRefType>>;
export default DateInputCombo;
