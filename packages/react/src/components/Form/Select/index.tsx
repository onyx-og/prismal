import {
    ReactNode, forwardRef, ForwardedRef, CSSProperties,
    useState, useEffect, useMemo, useCallback, useRef,
    useImperativeHandle, JSX
} from "react";
import { InputProps, InputRefType } from "../types";
import { setAccentStyle } from 'utils/colors';
import "./index.scss";
import { setBorderRadius } from "utils/";

import { compileStyles } from '../../../utils/styles';
import { fieldSlots, FieldStyles } from '../styles';
import { pickData } from '../../../utils';
/**
 * @typedef {object} SelectOption
 * @description Represents an option in the Select component.
 */
export interface SelectOption {
    /** The value of the option. */
    value: string;
    /** The renderable content of the option. */
    element: ReactNode;
    /** If true, the option is selected by default. */
    selected?: boolean;
}

/**
 * @function sameSelection
 * @description Compares two selections, order-sensitively for arrays.
 */
const sameSelection = (a?: string | string[], b?: string | string[]) => {
    if (Array.isArray(a) && Array.isArray(b)) {
        return a.length === b.length && a.every((v, i) => v === b[i]);
    }
    return a === b;
}

/**
 * @typedef {object} SelectProps
 * @description Props for the Select component.
 */
export interface SelectProps extends Omit<InputProps, 'value'> {
    /** If true, allows multiple options to be selected. */
    multiple?: boolean;
    /**
     * The selection (an array when `multiple`). Overrides the options'
     * `selected` flags. When it changes, the select follows without firing
     * onChange, so it works controlled too.
     */
    value?: string | string[];
    /** The array of options to display. */
    options: SelectOption[];
    /** The placeholder text or element. */
    placeholder?: string | JSX.Element;
    /** Callback for when the selection changes. */
    onChange?: ((arg: string) => void) & ((arg: string[]) => void);
    isFiltered?: boolean;
    /** Function to fetch options asynchronously based on filter */
    fetchOptions?: (filter?: string) => Promise<SelectOption[]>;
    /** Compare function for sorting options */
    orderOptions?: (a: SelectOption, b: SelectOption) => number;
    /**
     * Styles tree for the field box (see {@link FieldStyles}): padding,
     * radius, resting fill and border. The `borderRadius` prop wins over it.
     */
    styles?: FieldStyles;
}

/**
 * @component Select
 * @description A select input component for forms with single or multiple selection.
 * @aliases Picker, Dropdown select, Listbox, Multiselect, ~Combobox, ~Autocomplete
 * @param {SelectProps} props The component props.
 * @param {ForwardedRef<InputRefType>} ref The forwarded ref to the select element.
 * @returns {React.ReactElement} The rendered Select component.
 * @example
 * <Select name="colors" label="Colors" options={[{ value: 'red', element: 'Red' }]} />
 */
const Select = forwardRef((props: SelectProps, ref: ForwardedRef<InputRefType>) => {
    const {
        className, style, styles,
        accent, accentLight, accentDark,
        borderRadius,
        id, name, title,
        label, placeholder = "Select..",
        required = false,
        disabled = false,
        multiple = false,
        onChange, validator,
        options, gridPlacement,
        fetchOptions, orderOptions,
        value
    } = props;

    const inputRef = useRef<HTMLSelectElement>(null);
    const [isNotValid_, markNotValid] = useState<(string | boolean)[]>([]);
    const isNotValid = useRef<(string | boolean)[]>([]);

    useEffect(() => {
        isNotValid.current = isNotValid_;
    }, [isNotValid_]);

    /**
     * @function checkValidity
     * @description Checks the validity of the select input.
     * @param {string | string[]} [current] The selection to check; defaults to
     * the DOM's, which lags a state update by one render.
     * @returns {(string|boolean)[]} An array of error messages, or an empty array if valid.
     */
    const checkValidity = useCallback((current?: string | string[]) => {
        const value = current ?? inputRef?.current?.value;
        const empty = Array.isArray(value) ? !value.length : !value;
        let errorMessages = [];
        // If provided, perform validator method
        if (validator) {
            let result = validator(Array.isArray(value) ? value.join(',') : value!);
            // When the validator returns true or message
            // is invalid
            if (result) errorMessages.push(result);
        }
        // When field is required and is missing value, add the error
        if (required && empty) errorMessages.push('This field is mandatory');
        markNotValid(errorMessages);
        return errorMessages;
    }, [validator, required]);

    const [selected, setSelected] = useState<string | string[]>();
    // Mirrors `selected` for callbacks that must see the latest value.
    const selectedRef = useRef<string | string[]>(undefined);

    /**
     * @function select
     * @description The single path a selection takes into the component,
     * whether from the user, the ref's `setValue`/`clear`, the `value` prop,
     * the options, or a selection the browser restored before mount.
     * @param {string | string[]} next The new selection.
     * @param {object} opts `validate`: true re-runs validation, false drops shown
     * errors, 'if-shown' re-runs it only while errors are displayed. `report`:
     * whether to call onChange.
     */
    const select = useCallback((next: string | string[] | undefined, opts: {
        validate?: boolean | 'if-shown', report?: boolean
    } = {}) => {
        const { validate = true, report = true } = opts;
        if (next === undefined) return;
        if (sameSelection(selectedRef.current, next)) return;
        selectedRef.current = next;
        setSelected(next);
        if (validate === true || (validate === 'if-shown' && isNotValid.current.length)) checkValidity(next);
        else if (validate === false) markNotValid([]);
        if (report && onChange) (onChange as (arg: string | string[]) => void)(next);
    }, [onChange, checkValidity]);

    /**
     * @function readDom
     * @description The selection currently shown by the DOM, if any.
     * @returns {string | string[] | undefined}
     */
    const readDom = useCallback(() => {
        const el = inputRef.current;
        if (!el) return undefined;
        if (multiple) {
            const values = Array.from(el.selectedOptions, o => o.value).filter(Boolean);
            return values.length ? values : undefined;
        }
        return el.value || undefined;
    }, [multiple]);

    // Initial selection, recomputed when the options change. The `value` prop
    // wins over the options' `selected` flags. On mount, a different selection
    // already in the DOM (restored by the browser) wins over both.
    const mounted = useRef(false);
    useEffect(() => {
        let initial: string | string[] | undefined;
        if (value !== undefined) {
            initial = value;
        } else {
            const flagged = options.filter((i) => i.selected).map((i) => i.value);
            if (multiple) initial = flagged;
            else if (flagged.length) initial = flagged[0];
            // If no initial selection and no placeholder, select the first option
            else if (!placeholder && options.length) initial = options[0].value;
        }
        if (!mounted.current) {
            mounted.current = true;
            const restored = readDom();
            if (restored !== undefined && !sameSelection(restored, initial)) initial = restored;
        }
        select(initial, { validate: 'if-shown' });
        // `value` is handled by its own effect below; `select` changes with onChange.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [options, multiple, placeholder]);

    // Controlled use: a new `value` is shown without firing onChange.
    const valueMounted = useRef(false);
    useEffect(() => {
        if (!valueMounted.current) {
            valueMounted.current = true;
            return;
        }
        if (value !== undefined) select(value, { validate: 'if-shown', report: false });
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [Array.isArray(value) ? value.join('\u0000') : value]);

    // Some browsers restore form state late, on `load`.
    useEffect(() => {
        if (document.readyState === "complete") return;
        const check = () => {
            const restored = readDom();
            if (restored !== undefined) select(restored, { validate: 'if-shown' });
        };
        window.addEventListener("load", check, { once: true });
        return () => window.removeEventListener("load", check);
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    /**
     * @function setSelection
     * @description Updates the selected state based on user interaction.
     * @param {string} value The value of the option to select or deselect.
     */
    const setSelection = useCallback((value: string) => {
        const current = selectedRef.current;
        if (!multiple) select(value);
        else if (Array.isArray(current) && current.includes(value)) {
            select(current.filter(v => v !== value));
        } else if (Array.isArray(current)) {
            select([...current, value]);
        }
    }, [select, multiple])

    /**
     * @member options_
     * @description Memoized array of option elements.
     * @returns {JSX.Element[]}
     */
    const options_ = useMemo(() => {
        if (orderOptions) {
            options.sort(orderOptions)
        }
        let result = options.map((e, i) => {
            return <option key={i}
                value={e.value}
                onClick={() => setSelection(e.value)}
            // selected={selected?.includes(e.value)} // `selected` on <option> is not recommended
            >
                {e.element}
            </option>
        })
        return result;
    }, [options, setSelection, fetchOptions, orderOptions]);

    let style_: CSSProperties = (styles ? compileStyles(fieldSlots, styles as any) : {}) as CSSProperties;
    setAccentStyle(style_, { accent, accentLight, accentDark });
    setBorderRadius(style_, borderRadius, true);

    if (style) style_ = { ...style_, ...style };

    if (gridPlacement) {
        if (typeof gridPlacement == "string") {
            style_["gridArea"] = gridPlacement;
        } else if (typeof gridPlacement == "object") {
            if (gridPlacement.column) style_["gridColumn"] = gridPlacement.column;
            if (gridPlacement.row) style_["gridRow"] = gridPlacement.row;
        }
    }

    useImperativeHandle(ref, () => ({
        isInputRefType: true,
        name,
        checkValidity: () => checkValidity(selectedRef.current),
        getValidity: () => isNotValid.current,
        getValue: () => multiple ? selectedRef.current : inputRef.current?.value,
        setValue: (value: string | string[]) => select(value),
        clear: () => select(multiple ? [] : '', { validate: false }),
        element: inputRef.current
    }), [name, checkValidity, select, multiple]);

    const className_ = useMemo(() => {
        let className_ = "prismal-input-select";
        if (className) className_ = `${className_} ${className}`;
        if (isNotValid_.length) className_ = `${className_} prismal-input-not-valid`;
        return className_;
    }, [className, isNotValid_]);

    return <div {...pickData(props)} className={className_} style={style_}>
        <label htmlFor={id}>{label}</label>
        <select name={name} ref={inputRef} id={id} title={title}
            multiple={multiple}
            required={required}
            disabled={disabled}
            value={selected}
            onChange={(e) => select(multiple ? Array.from(e.target.selectedOptions, option => option.value) : e.target.value)}
        >
            <option value="">{placeholder}</option>
            {options_}
        </select>
    </div>
});

export default Select;