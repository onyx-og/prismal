import {
    CSSProperties, ReactNode, ChangeEvent, AriaAttributes,
    KeyboardEventHandler, FocusEventHandler,
    forwardRef, ForwardedRef, useImperativeHandle,
    useState, useEffect, useCallback, useMemo, useRef
} from "react";
import { InputProps, InputRefType } from "../types";
import useReportedValue from "../useReportedValue";
import { setBorderRadius, setAccentStyle, setBoxElevation, pickAria } from "utils/";
import "./index.scss";

import { compileStyles } from '../../../utils/styles';
import { fieldSlots, FieldStyles } from '../styles';
import { pickData } from '../../../utils';
/**
 * @typedef {object} TextareaProps
 * @description Props for the Textarea component.
 */
export interface TextareaProps extends Omit<InputProps, 'onBlur'>, AriaAttributes {
    /** The number of visible text lines. */
    rows?: number;
    /** The visible width, in average character widths. */
    cols?: number;
    /** The maximum number of characters allowed. */
    maxLength?: number;
    /** If true, shows a live character counter (paired with `maxLength` when set). Defaults to false. */
    showLength?: boolean;
    /** Controls whether/how the textarea can be resized by the user. */
    resize?: 'none' | 'both' | 'horizontal' | 'vertical';
    /** If true, the textarea automatically grows its height to fit its content. Defaults to true. */
    autogrow?: boolean;
    /** The visual style of the input. */
    type?: 'default' | 'primary';
    /** Placeholder text for the textarea. */
    placeholder?: string;
    /** Content rendered above the textarea. */
    header?: ReactNode;
    /**
     * Content inside the field before the text, such as an attach button.
     * Centred on the last line, so it stays by the caret as the field grows.
     */
    before?: ReactNode;
    /** Content inside the field after the text, such as a send button. Centred on the last line. */
    after?: ReactNode;
    /** Additional CSS class for the header. */
    headerClass?: string;
    /** Content rendered below the textarea. */
    footer?: ReactNode;
    /** Additional CSS class for the footer. */
    footerClass?: string;
    /** The legend content. When provided, the component renders as a `<fieldset>`. */
    legend?: ReactNode;
    /** Callback for when the textarea value changes. */
    onChange?: (arg?: string) => void;
    /** Key down handler on the textarea itself (e.g. Enter-to-send). */
    onKeyDown?: KeyboardEventHandler<HTMLTextAreaElement>;
    /** Key up handler on the textarea itself. */
    onKeyUp?: KeyboardEventHandler<HTMLTextAreaElement>;
    /** Focus handler on the textarea itself. */
    onFocus?: FocusEventHandler<HTMLTextAreaElement>;
    /** Blur handler on the textarea itself. */
    onBlur?: FocusEventHandler<HTMLTextAreaElement>;
    /** Focuses the textarea on mount. */
    autoFocus?: boolean;
    /** The native autocomplete hint. */
    autoComplete?: string;
    /** Whether the browser spellchecks the content. */
    spellCheck?: boolean;
    /**
     * Styles tree for the field box (see {@link FieldStyles}): padding,
     * radius, resting fill and border. The `borderRadius` prop wins over it.
     */
    styles?: FieldStyles;
}

/**
 * @component Textarea
 * @description A multi-line text input component for forms, with optional header, footer, and legend sections.
 * Grows automatically to fit its content unless `autogrow` is set to false.
 * @aliases Text area, Multiline input, Multiline text field, Composer
 * @param {TextareaProps} props The component props.
 * @param {ForwardedRef<InputRefType>} ref The forwarded ref to the textarea element.
 * @returns {React.ReactElement} The rendered Textarea component.
 * @example
 * <Textarea label="Bio" name="bio" rows={4} legend="About you" />
 */
const Textarea = forwardRef((props: TextareaProps, ref: ForwardedRef<InputRefType>) => {
    const {
        "data-id": dataId,
        id, name,
        rows, cols, maxLength,
        showLength = false,
        resize,
        autogrow = true,
        onChange, validator,
        onKeyDown, onKeyUp, onFocus, onBlur,
        autoFocus, autoComplete, spellCheck,
        required = false,
        readOnly = false,
        disabled = false,
        inline = false,
        type = "default",
        label, labelPosition = "before",
        labelSeparator = ":",
        labelClass,
        header, headerClass,
        before, after,
        footer, footerClass,
        legend,
        placeholder,
        value,
        className, style, styles,
        accent, accentDark, accentLight,
        borderRadius, elevation = 0, gridPlacement
    } = props;

    let style_: CSSProperties = (styles ? compileStyles(fieldSlots, styles as any) : {}) as CSSProperties;
    setAccentStyle(style_, { accent, accentLight, accentDark });
    setBorderRadius(style_, borderRadius, true);
    setBoxElevation(style_, elevation);

    if (style) style_ = { ...style_, ...style };

    if (gridPlacement) {
        if (typeof gridPlacement == "string") {
            style_["gridArea"] = gridPlacement;
        } else if (typeof gridPlacement == "object") {
            if (gridPlacement.column) style_["gridColumn"] = gridPlacement.column;
            if (gridPlacement.row) style_["gridRow"] = gridPlacement.row;
        }
    }

    const textareaRef = useRef<HTMLTextAreaElement>(null);

    /**
     * @function resizeToFit
     * @description Grows the textarea's height to fit its content, when `autogrow` is enabled.
     */
    const resizeToFit = useCallback(() => {
        const el = textareaRef.current;
        if (!el || !autogrow) return;
        // Collapse first so `scrollHeight` reflects the content's actual height
        // (including when text was removed), not the previously grown height.
        el.style.height = 'auto';
        el.style.height = `${el.scrollHeight}px`;
    }, [autogrow]);

    // Sizes the textarea to its initial content on mount, and whenever autogrow
    // is toggled on.
    useEffect(() => {
        resizeToFit();
    }, [resizeToFit]);

    // Tracks the current character count for the `showLength` counter. Only read when
    // `showLength` is on, but kept in sync unconditionally so toggling it on later is accurate.
    const [length, setLength] = useState(() => (value as string)?.length ?? 0);

    const [isNotValid_, markNotValid] = useState<(string | boolean)[]>([]);
    const isNotValid = useRef<(string | boolean)[]>([]);

    useEffect(() => {
        isNotValid.current = isNotValid_;
    }, [isNotValid_]);

    /**
     * @function checkValidity
     * @description Checks the validity of the textarea based on the validator and required props.
     * @returns {(string | boolean)[]} An array of error messages, or an empty array if valid.
     */
    const checkValidity = useCallback(() => {
        const value = textareaRef?.current?.value;
        let errorMessages = [];

        if (required && !value) errorMessages.push('This field is mandatory');
        // If provided, perform validator method
        if (validator) {
            let result = validator(value!);
            // When the validator returns a message or false
            // is invalid
            if (result) errorMessages.push(result);
        }
        markNotValid(errorMessages);
        return errorMessages;
    }, [validator, required]);

    /**
     * @function applyValue
     * @description The single path every value change runs through, whether it
     * came from typing, the ref's `setValue`/`clear`, the `value` prop, or text
     * the browser restored before mount.
     * @param {string} value The textarea's new value (already in the DOM).
     * @param {object} opts `validate`: true re-runs validation, false drops shown
     * errors, 'if-shown' re-runs it only while errors are displayed. `report`:
     * whether to call onChange.
     */
    const applyValue = useCallback((value: string, opts: {
        validate?: boolean | 'if-shown', report?: boolean
    } = {}) => {
        const { validate = true, report = true } = opts;
        setLength(value.length);
        resizeToFit();
        if (validate === true || (validate === 'if-shown' && isNotValid.current.length)) checkValidity();
        else if (validate === false) markNotValid([]);
        if (report && onChange) onChange(value);
    }, [onChange, checkValidity, resizeToFit]);

    useReportedValue(textareaRef, value, (domValue, report) =>
        applyValue(domValue, { validate: 'if-shown', report }));

    useImperativeHandle(ref, () => ({
        isInputRefType: true,
        name: name,
        checkValidity,
        getValidity: () => isNotValid.current,
        getValue: () => textareaRef.current?.value,
        setValue: (value: string) => {
            if (!textareaRef.current) return;
            textareaRef.current.value = value;
            applyValue(value);
        },
        clear: () => {
            if (!textareaRef.current) return;
            textareaRef.current.value = "";
            applyValue("", { validate: false });
        },
        element: textareaRef.current
    }), [name, checkValidity, applyValue]);

    const className_ = useMemo(() => {
        let className_ = "prismal-input-textarea";
        if (className) className_ = `${className_} ${className}`;
        if (inline) className_ = `${className_} inline`;
        if (required) className_ = `${className_} input-required`;
        if (isNotValid_.length) className_ = `${className_} prismal-input-not-valid`;
        return className_;
    }, [className, inline, required, isNotValid_]);

    /**
     * @function doOnChange
     * @description Handles the textarea's change event, triggers validation, and calls the onChange prop.
     * @param {ChangeEvent<HTMLTextAreaElement>} event The change event.
     */
    const doOnChange = useCallback((event: ChangeEvent<HTMLTextAreaElement>) => {
        if (disabled) return;
        applyValue(event.currentTarget.value);
    }, [disabled, applyValue]);

    /**
     * @member label_
     * @description Memoized label element for the textarea.
     * @returns {JSX.Element | null}
     */
    const label_ = useMemo(() => {
        if (label) {
            let labelClass_ = "prismal-input-textarea-label";
            if (labelClass) labelClass_ = `${labelClass_} ${labelClass}`;
            if (labelPosition == "before") {
                return <label htmlFor={id} className={labelClass_}>{label}{labelSeparator}</label>
            }
            return <label htmlFor={id} className={labelClass_}>{labelSeparator}{label}</label>
        }
        return null;
    }, [id, label, labelClass, labelSeparator, labelPosition]);

    /**
     * @member header_
     * @description Memoized header element, rendered inside the input box, above the textarea.
     * @returns {JSX.Element | null}
     */
    const header_ = useMemo(() => {
        if (!header) return null;
        let headerClass_ = "prismal-input-textarea-header";
        if (headerClass) headerClass_ = `${headerClass_} ${headerClass}`;
        return <div className={headerClass_}>{header}</div>;
    }, [header, headerClass]);

    /**
     * @member counter_
     * @description Memoized character counter, shown when `showLength` is enabled.
     * @returns {JSX.Element | null}
     */
    const counter_ = useMemo(() => {
        if (!showLength) return null;
        let counterClass = "prismal-input-textarea-counter";
        if (maxLength != null && length >= maxLength) counterClass = `${counterClass} at-limit`;
        return <span className={counterClass}>
            {maxLength != null ? `${length}/${maxLength}` : length}
        </span>;
    }, [showLength, length, maxLength]);

    /**
     * @member footer_
     * @description Memoized footer element, rendered inside the input box, below the textarea.
     * Combines the `footer` prop's content with the `showLength` counter, when either is present.
     * @returns {JSX.Element | null}
     */
    const footer_ = useMemo(() => {
        if (!footer && !counter_) return null;
        let footerClass_ = "prismal-input-textarea-footer";
        if (footerClass) footerClass_ = `${footerClass_} ${footerClass}`;
        return <div className={footerClass_}>
            {footer}
            {counter_}
        </div>;
    }, [footer, footerClass, counter_]);

    let inputClass = "prismal-input";
    inputClass = `${inputClass} prismal-input-${type}`;
    // When a header/footer is present, the border moves from the textarea to the
    // container that holds header + textarea + footer, so the whole group reads as
    // a single element rather than a boxed textarea with separate sections around it.
    if (header || footer_) inputClass = `${inputClass} prismal-input-has-sections`;
    const hasBefore = before != null && before !== false;
    const hasAfter = after != null && after !== false;
    if (hasBefore || hasAfter) inputClass = `${inputClass} prismal-input-has-affixes`;

    // Autogrow drives the height via JS, so the drag handle is dropped unless the
    // caller explicitly asks for one.
    const resize_ = resize ?? (autogrow ? 'none' : undefined);
    const textareaClass = autogrow ? "prismal-textarea-autogrow" : undefined;

    /**
     * @member renderedErrors
     * @description Transforms 'isNotValid_' array of errors into a list of error messages.
     * @returns {JSX.Element[]}
     */
    const renderedErrors = useMemo(() => isNotValid_.map((err, i) =>
        <li key={i}>{typeof err === 'string' ? err : 'Check this field'}</li>
    ), [isNotValid_]);

    // Renders as a <fieldset> when a legend is provided, since <legend> is only
    // valid as a <fieldset>'s first child.
    const Tag = legend ? "fieldset" : "div";

    return <Tag style={style_} {...pickData(props)} data-id={dataId} className={className_}>
        {legend ? <legend className="prismal-input-textarea-legend">{legend}</legend> : null}
        {labelPosition == "before" ? label_ : null}
        <div className={inputClass}>
            {header_}
            {hasBefore ? <span className='prismal-input-before'>{before}</span> : null}
            <textarea ref={textareaRef} onChange={doOnChange}
                {...pickAria(props)}
                onKeyDown={onKeyDown}
                onKeyUp={onKeyUp}
                onFocus={onFocus}
                onBlur={onBlur}
                autoFocus={autoFocus}
                autoComplete={autoComplete}
                spellCheck={spellCheck}
                className={textareaClass}
                id={id} name={name}
                rows={rows} cols={cols}
                maxLength={maxLength}
                placeholder={placeholder}
                readOnly={readOnly}
                aria-readonly={readOnly}
                disabled={disabled}
                required={required}
                aria-required={required}
                defaultValue={value as string}
                style={resize_ ? { resize: resize_ } : undefined}
            />
            {hasAfter ? <span className='prismal-input-after'>{after}</span> : null}
            {footer_}
        </div>
        {labelPosition == "after" ? label_ : null}
        {renderedErrors.length ? <ul className='input-errors'>
            {renderedErrors}
        </ul> : null}
    </Tag>
});
Textarea.displayName = "Textarea";
export default Textarea;
