import {
    forwardRef, ForwardedRef, useImperativeHandle,
    useState, useMemo, useCallback, useRef,
    useEffect, useId, ReactNode, KeyboardEvent, CSSProperties,
    AriaAttributes, InputHTMLAttributes
} from 'react';
import './index.scss';
import { setAccentStyle } from 'utils/colors';
import { Accepted, InputProps, InputRefType, InputType } from '../types';
import { setBorderRadius, pickAria, pickData } from 'utils/';
import Icon from '../../Icon';
import useReportedValue from '../useReportedValue';

import { compileStyles } from '../../../utils/styles';
import { fieldSlots, FieldStyles } from '../styles';
/**
 * @typedef {object} TextInputProps
 * @description Props for the TextInput component.
 */
export interface TextInputProps<T extends InputType> extends InputProps, AriaAttributes {
    /** The type of the input element. */
    htmlType?: T;
    /** The accept attribute for file inputs. */
    accept?: Accepted<T>;
    /** Callback for when the Enter key is pressed. */
    onPressEnter?: (arg?: string | null) => void;
    /** Callback for when the input value changes. */
    onChange?: (arg?: string | string[] | File | File[] | undefined) => void;
    /** The size of the input. */
    size?: 's' | 'm' | 'l';
    /**
     * Content shown inside the field after the text, such as a unit or a
     * suffix. Vertically centred, and flush with the text.
     */
    after?: ReactNode;
    /**
     * Content shown inside the field before the text, such as a prefix
     * (`example.com/`) or an icon. Vertically centred, and flush with the text.
     */
    before?: ReactNode;
    /**
     * The native `autocomplete` hint, so browsers and password managers know
     * what the field holds: `username`, `current-password`,
     * `new-password`, `one-time-code`, `email`...
     */
    autoComplete?: InputHTMLAttributes<HTMLInputElement>['autoComplete'];
    /** The virtual keyboard to show on touch devices (`numeric` for codes). */
    inputMode?: InputHTMLAttributes<HTMLInputElement>['inputMode'];
    /** Focuses the field on mount. */
    autoFocus?: boolean;
    /**
     * For `htmlType="password"`: shows a button that reveals and hides the
     * password. Defaults to true.
     */
    revealable?: boolean;
    /** The visual style of the input. */
    type?: 'default' | 'primary';
    /** Placeholder text for the input. */
    placeholder?: string;
    multiple?: boolean;
    /**
     * Styles tree for the field box (see {@link FieldStyles}): padding,
     * radius, resting fill and border. The `borderRadius` prop wins over it.
     */
    styles?: FieldStyles;
}

/**
 * @component TextInput
 * @description A versatile text input component with validation, custom styling, and support for various input types.
 * @aliases Input, Text field, TextField, Password input, Email input
 * @param {TextInputProps<InputType>} props The component props.
 * @param {ForwardedRef<InputRefType>} ref The forwarded ref to the input element.
 * @returns {React.ReactElement} The rendered TextInput component.
 * @example
 * <TextInput label="Name" name="name" placeholder="Enter your name" />
 */
const TextInput = forwardRef((props: TextInputProps<InputType>, ref: ForwardedRef<InputRefType>) => {
    const {
        name, id,
        size = 'm',
        htmlType = 'text',
        onChange,
        onBlur,
        onPressEnter,
        validator, accept,
        required = false,
        placeholder,
        label,
        inline = false,
        labelSeparator = ':',
        value,
        className, style, styles,
        disabled = false,
        after, before,
        accent, accentDark, accentLight,
        borderRadius,
        type = 'default', gridPlacement,
        multiple = false,
        readOnly = false, title,
        autoComplete, inputMode, autoFocus,
        revealable = true
    } = props;

    // The label needs an id to point at; one is made when none is given.
    const autoId = useId();
    const inputId = id ?? autoId;

    const isPassword = htmlType === 'password';
    const [revealed, setRevealed] = useState(false);

    const inputRef = useRef<HTMLInputElement>(null);

    const [isInvalid_, markInvalid] = useState<(string | boolean)[]>([]);
    const isInvalid = useRef<(string | boolean)[]>([]);

    useEffect(() => {
        isInvalid.current = isInvalid_;
    }, [isInvalid_]);

    /**
     * @function checkValidity
     * @description Checks the validity of the input based on the validator and required props.
     * @returns {(string | boolean)[]} An array of error messages, or an empty array if valid.
     */
    const checkValidity = useCallback(() => {
        const value = inputRef?.current?.value;
        let errorMessages = [];
        // If provided, perform validator method
        if (validator) {
            let result = validator(value!);
            // When the validator returns true or message
            // is invalid
            if (typeof result == "string" || result == false) errorMessages.push(result);
        }
        // When field is required and is missing value, add the error
        if (required && !value && htmlType !== 'file') errorMessages.push('This field is mandatory');
        markInvalid(errorMessages);
        return errorMessages;
    }, [validator, required, htmlType]);


    /**
     * @function applyText
     * @description The single path a text value takes into the component,
     * whether from typing, the ref's `setValue`/`clear`, the `value` prop, or
     * text the browser restored before mount.
     * @param {string} value The new value (already in the DOM).
     * @param {object} opts `validate`: true re-runs validation, false drops shown
     * errors, 'if-shown' re-runs it only while errors are displayed. `report`:
     * whether to call onChange.
     */
    const applyText = useCallback((value: string, opts: {
        validate?: boolean | 'if-shown', report?: boolean
    } = {}) => {
        const { validate = true, report = true } = opts;
        if (report && onChange) onChange(value);
        if (validate === true || (validate === 'if-shown' && isInvalid.current.length)) checkValidity();
        else if (validate === false) markInvalid([]);
    }, [onChange, checkValidity]);

    useReportedValue(inputRef, value, (domValue, report) =>
        applyText(domValue, { validate: 'if-shown', report }), { enabled: htmlType !== 'file' });

    /* Adds new properties to the returned ref:
     * a method to know whether the component is valid or not.
     * a method to trigger the field validation
     */
    useImperativeHandle(ref, () => ({
        isInputRefType: true,
        name: name,
        checkValidity,
        getValidity: () => isInvalid.current,
        getValue: () => {
            if (htmlType === 'file') {
                return multiple && inputRef.current?.files ? Array.from(inputRef.current.files) : inputRef.current?.files?.[0];
            }
            return inputRef.current?.value
        },
        // File inputs can't be assigned a value, so these stay text-only.
        setValue: htmlType === 'file' ? undefined : (value: string) => {
            if (!inputRef.current) return;
            inputRef.current.value = value;
            applyText(value);
        },
        clear: () => {
            if (!inputRef.current) return;
            inputRef.current.value = '';
            if (htmlType === 'file') {
                onChange && onChange(undefined);
                markInvalid([]);
            } else applyText('', { validate: false });
        },
        element: inputRef.current
    }), [name, checkValidity, htmlType, multiple, onChange, applyText]);

    let className_ = useMemo(() => {
        let className_ = 'prismal-input-text';

        if (className) className_ = `${className_} ${className}`;
        if (required) className_ = `${className_} input-required`;
        className_ = `${className_} size-${size}`;
        if (isInvalid_.length) className_ = `${className_} input-invalid`;
        if (inline) className_ = `${className_} inline`;

        return className_
    }, [className, required, isInvalid_, inline, size]);

    let inputClass = "prismal-input";
    inputClass = `${inputClass} prismal-input-${type}`;

    /**
     * @function onValueChange
     * @description Handles the input's change event, triggers validation, and calls the onChange prop.
     */
    const onValueChange = useCallback(() => {
        if (disabled) return;
        if (htmlType !== 'file') {
            applyText(inputRef.current?.value ?? '');
            return;
        }
        // FIX: Convert FileList to File[] for multiple file inputs to match onChange type.
        const files = multiple && inputRef.current?.files
            ? Array.from(inputRef.current.files)
            : inputRef.current?.files?.[0];
        onChange && onChange(files);
        checkValidity();
    }, [onChange, disabled, checkValidity, htmlType, multiple, applyText]);

    /**
     * @function onKeyUp
     * @description Handles the key up event, specifically for the Enter key.
     * @param {KeyboardEvent<HTMLInputElement>} e The keyboard event.
     */
    const onKeyUp = useCallback((e: KeyboardEvent<HTMLInputElement>) => {
        if (disabled) {
            // avoid
        } else if (e.key == 'Enter' && onPressEnter) {
            const value = inputRef?.current?.value;
            onPressEnter(value);
        }
    }, [onPressEnter, disabled])

    /** 
     * @member renderedErrors
     * @description Transforms 'isNotvalid' array of errors into a list of error messages.
     * @returns {JSX.Element[]}
     */
    const renderedErrors = useMemo(() => isInvalid_.map((err, i) =>
        <li key={i}>{typeof err === 'string' ? err : 'Check this field'}</li>
    ), [isInvalid_]);

    let style_: CSSProperties = { ...(styles ? compileStyles(fieldSlots, styles as any) : {}), ...style };
    setAccentStyle(style_, { accent, accentLight, accentDark });
    setBorderRadius(style_, borderRadius, true);

    if (gridPlacement) {
        if (typeof gridPlacement == "string") {
            style_["gridArea"] = gridPlacement;
        } else if (typeof gridPlacement == "object") {
            if (gridPlacement.column) style_["gridColumn"] = gridPlacement.column;
            if (gridPlacement.row) style_["gridRow"] = gridPlacement.row;
        }
    }

    // [TODO] Separate distinct blocks
    return <div
        {...pickData(props)}
        className={className_}
        style={style_}
    >
        {label ?
            <label className='input-text-label' htmlFor={inputId}>{`${label}${labelSeparator}`}</label>
            : <></>
        }
        <div className={inputClass}>
            {before != null && before !== false ? <span className='prismal-input-before'>{before}</span> : null}
            <input ref={inputRef}
                {...pickAria(props)}
                id={inputId}
                name={name}
                type={isPassword && revealed ? 'text' : htmlType}
                disabled={disabled}
                readOnly={readOnly}
                title={title}
                autoComplete={autoComplete}
                inputMode={inputMode}
                autoFocus={autoFocus}
                onChange={onValueChange}
                onKeyUp={onKeyUp}
                onBlur={onBlur}
                accept={accept}
                placeholder={placeholder}
                defaultValue={value as string}
                multiple={multiple}
                required={required}
                aria-required={required}
                aria-invalid={isInvalid_.length ? true : undefined}
            />
            {isPassword && revealable ? <button type='button'
                className='prismal-input-reveal'
                aria-label={revealed ? 'Hide password' : 'Show password'}
                aria-pressed={revealed}
                aria-controls={inputId}
                title={revealed ? 'Hide password' : 'Show password'}
                disabled={disabled}
                onClick={() => setRevealed(r => !r)}
            >
                <Icon name={revealed ? 'eye-slash' : 'eye'} />
            </button> : null}
            {after != null && after !== false ? <span className='prismal-input-after'>{after}</span> : null}
        </div>
        {renderedErrors.length ? <ul className='input-errors'>
            {renderedErrors}
        </ul> : <></>}
    </div>;
});
TextInput.displayName = "TextInput";
export default TextInput;