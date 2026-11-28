import { ReactNode } from "react";
import { InputProps, InputRefType } from "../types";
import "./index.scss";
/**
 * @typedef {object} TextareaProps
 * @description Props for the Textarea component.
 */
export interface TextareaProps extends InputProps {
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
}
/**
 * @component Textarea
 * @description A multi-line text input component for forms, with optional header, footer, and legend sections.
 * Grows automatically to fit its content unless `autogrow` is set to false.
 * @param {TextareaProps} props The component props.
 * @param {ForwardedRef<InputRefType>} ref The forwarded ref to the textarea element.
 * @returns {React.ReactElement} The rendered Textarea component.
 * @example
 * <Textarea label="Bio" name="bio" rows={4} legend="About you" />
 */
declare const Textarea: import("react").ForwardRefExoticComponent<TextareaProps & import("react").RefAttributes<InputRefType>>;
export default Textarea;
