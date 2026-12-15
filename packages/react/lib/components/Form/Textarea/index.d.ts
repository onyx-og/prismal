import { ReactNode, AriaAttributes, KeyboardEventHandler, FocusEventHandler } from "react";
import { InputProps, InputRefType } from "../types";
import "./index.scss";
import { FieldStyles } from '../styles';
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
declare const Textarea: import("react").ForwardRefExoticComponent<TextareaProps & import("react").RefAttributes<InputRefType>>;
export default Textarea;
