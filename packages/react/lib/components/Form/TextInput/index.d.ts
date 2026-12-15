import { ReactNode, AriaAttributes, InputHTMLAttributes } from 'react';
import './index.scss';
import { Accepted, InputProps, InputRefType, InputType } from '../types';
import { FieldStyles } from '../styles';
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
declare const TextInput: import("react").ForwardRefExoticComponent<TextInputProps<InputType> & import("react").RefAttributes<InputRefType>>;
export default TextInput;
