import { InputProps, InputRefType } from "../types";
import {
    ReactNode, CSSProperties, useState, useEffect,
    useCallback, useMemo, useImperativeHandle,
    forwardRef, ForwardedRef, useRef, ChangeEvent
} from "react";
import { setBorderRadius, setAccentStyle } from 'utils/';
import useReportedValue from '../useReportedValue';

import "./index.scss";  

import { compileStyles } from '../../../utils/styles';
import { fieldSlots, FieldStyles } from '../styles';
import { pickData } from '../../../utils';
/**
 * @typedef {object} NumberInputProps
 * @description Props for the NumberInput component.
 * @property {(arg?: number) => void} [onChange] Callback for when the input value changes.
 * @property {string} [placeholder] Placeholder text for the input.
 * @property {ReactNode} [after] Element to display after the input.
 * @property {ReactNode} [before] Element to display before the input.
 * @property {'default' | 'primary'} [type] The visual style of the input.
 * @property {number} [step] The step value for the number input.
 * @property {number} [value] The initial value of the input.
 */
export interface NumberInputProps extends InputProps {
    onChange?: (arg?: number) => void;
    placeholder?: string;
    after?: ReactNode;
    before?: ReactNode;
    type?: 'default' | 'primary';
    step?: number;
    value?: number;
    /**
     * Styles tree for the field box (see {@link FieldStyles}): padding,
     * radius, resting fill and border. The `borderRadius` prop wins over it.
     */
    styles?: FieldStyles;
}

/**
 * @component NumberInput
 * @description A number input component for forms with validation and custom styling.
 * @aliases Numeric input, Number field, ~Spin button, ~Stepper input
 * @param {NumberInputProps} props The component props.
 * @param {ForwardedRef<InputRefType>} ref The forwarded ref to the input element.
 * @returns {React.ReactElement} The rendered NumberInput component.
 * @example
 * <NumberInput label="Quantity" name="quantity" min={0} step={1} />
 */
const NumberInput = forwardRef((props: NumberInputProps, ref: ForwardedRef<InputRefType>) => {
    const {
        "data-id": dataId,
        name, id,
        onChange,
        validator,
        required = false,
        readOnly = false,
        disabled = false,
        inline = false,
        type = "default",
        placeholder, before, after,
        label, labelPosition = "before",
        labelSeparator = ':',
        value, step =  1,
        className, style, styles,
        accent, accentDark, accentLight,
        borderRadius, gridPlacement
    } = props;

    let style_: CSSProperties = (styles ? compileStyles(fieldSlots, styles as any) : {}) as CSSProperties;
    setAccentStyle(style_, {accent, accentLight, accentDark});
    setBorderRadius(style_, borderRadius, true);

    if (style) style_ = {...style_, ...style};

    if (gridPlacement) {
        if (typeof gridPlacement == "string") {
            style_["gridArea"] = gridPlacement;
        } else if (typeof gridPlacement == "object") {
            if (gridPlacement.column) style_["gridColumn"] = gridPlacement.column;
            if (gridPlacement.row) style_["gridRow"] = gridPlacement.row;
        }
    }

    const inputRef = useRef<HTMLInputElement>(null);

    const [ isNotValid_, markNotValid ] = useState<(string | boolean)[]>([]);
    const isNotValid = useRef<(string | boolean)[]>([]);

    useEffect(() => {
        isNotValid.current = isNotValid_;
    }, [isNotValid_]);

    /**
     * @function checkValidity
     * @description Checks the validity of the input based on the validator and required props.
     * @returns {(string | boolean)[]} An array of error messages, or an empty array if valid.
     */
    const checkValidity = useCallback( () => {
        const value = inputRef?.current?.value;
        let errorMessages = [];

        // If provided, perform validator method
        if (validator) {
            let result = validator(value!);
            // When the validator returns true or message
            // is invalid
            if (result) errorMessages.push(result);
        }
        // When field is required and is missing value, add the error
        if (required && !value) errorMessages.push('This field is mandatory');
        markNotValid(errorMessages);
        return errorMessages;
    }, [validator, required]);
    
    /**
     * @function applyNumber
     * @description The single path a value takes into the component, whether
     * from typing, the ref's `setValue`/`clear`, the `value` prop, or a value
     * the browser restored before mount. An empty field reports `undefined`.
     * @param {string} raw The input's new value (already in the DOM).
     * @param {object} opts `validate`: true re-runs validation, false drops shown
     * errors, 'if-shown' re-runs it only while errors are displayed. `report`:
     * whether to call onChange.
     */
    const applyNumber = useCallback((raw: string, opts: {
        validate?: boolean | 'if-shown', report?: boolean
    } = {}) => {
        const { validate = true, report = true } = opts;
        if (validate === true || (validate === 'if-shown' && isNotValid.current.length)) checkValidity();
        else if (validate === false) markNotValid([]);
        if (report && onChange) onChange(raw === '' ? undefined : Number(raw));
    }, [onChange, checkValidity]);

    useReportedValue(inputRef, value, (domValue, report) =>
        applyNumber(domValue, { validate: 'if-shown', report }));

    useImperativeHandle(ref, () => ({
        isInputRefType: true,
        name: name,
        checkValidity,
        getValidity: () => isNotValid.current,
        getValue: () => inputRef.current?.value,
        setValue: (value: string | number) => {
            if (!inputRef.current) return;
            inputRef.current.value = String(value);
            applyNumber(inputRef.current.value);
        },
        clear: () => {
            if (!inputRef.current) return;
            inputRef.current.value = '';
            applyNumber('', { validate: false });
        },
        element: inputRef.current
    }), [name, checkValidity, applyNumber]);

    const className_ = useMemo(() => {
        let className_ = "prismal-input-number";
        if (className) className_ = `${className_} ${className}`;
        if ( inline ) className_ = `${className_} inline`;
        if ( isNotValid_.length ) className_ = `${className_} prismal-input-not-valid`;
        return className_;
    }, [className, inline, isNotValid_]);

    /** 
     * @member renderedErrors
     * @description Transforms 'isNotValid_' array of errors into a list of error messages.
     * @returns {JSX.Element[]}
     */
    const renderedErrors = useMemo( () => isNotValid_.map( (err, i) => 
        <li key={i}>{ typeof err === 'string' ? err : 'Check this field' }</li>
    ), [isNotValid_]);

    let inputClass = "prismal-input";
    inputClass = `${inputClass} prismal-input-${type}`;

    /**
     * @function doOnChange
     * @description Handles the input's change event, triggers validation, and calls the onChange prop.
     * @param {ChangeEvent<HTMLInputElement>} event The input change event.
     */
    const doOnChange = useCallback((event: ChangeEvent<HTMLInputElement>) => {
        applyNumber(event.currentTarget.value);
    }, [applyNumber]);

    /**
     * @member label_
     * @description Memoized label element for the input.
     * @returns {JSX.Element | null}
     */
    const label_ = useMemo(() => {
        if (label) {
            if (labelPosition == "before") {
                return <label htmlFor={id}>{label}{labelSeparator}</label>
            } else {
                return <label>{labelSeparator}{label}</label>
            }
        } else return null;
    }, [id, label, labelSeparator, labelPosition]);

    return <div style={style_} {...pickData(props)} data-id={dataId} className={className_}>
        { labelPosition == "before" ? <>{label_}</> : <></> }
        <div className={inputClass}>
            {before}
            <input ref={inputRef} onChange={doOnChange}
                type="number" id={id} name={name}
                placeholder={placeholder}
                readOnly={readOnly}
                disabled={disabled}
                required={required}
                defaultValue={value}
                step={step}
            />
            {after}
        </div>
        { labelPosition == "after" ? <>{label_}</> : <></> }
        {renderedErrors.length ? <ul className='input-errors'>
            { renderedErrors }
        </ul> : <></>}
    </div>
});

export default NumberInput;