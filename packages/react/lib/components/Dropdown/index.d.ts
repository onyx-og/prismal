import { FC, ReactNode } from 'react';
import ComponentProps from '../Component';
import './index.scss';
/**
 * @typedef {object} SelectOption
 * @description Represents an option in a select-like component.
 */
export type SelectOption = {
    /** The display label for the option. */
    label: string;
    /** The value of the option. */
    value: string;
    /** Whether the option is selected. */
    selected?: boolean;
};
/**
 * @typedef {object} DropdownProps
 * @description Props for the Dropdown component.
 */
export interface DropdownProps extends ComponentProps {
    /** The content to display within the dropdown. */
    children: ReactNode;
    /** The element that toggles the dropdown's visibility. */
    toggleElement?: ReactNode;
    /** Defines the visual style of the dropdown. */
    type?: 'primary' | 'default';
    /** Manually toggles visibility */
    isOpen?: boolean;
    /** Opens the dropdown on hover in addition to click/focus */
    hover?: boolean;
    /** Close delay grace period in milliseconds when hover=true. Defaults to 200ms. */
    closeDelayMs?: number;
}
/**
 * @component Dropdown
 * @description A component that displays content in a dropdown, toggleable by a specified element.
 * @aliases Popover, Popup, Flyout, Menu button, ~Select
 * @param {DropdownProps} props The component props.
 * @returns {React.ReactElement} The rendered Dropdown component.
 * @example
 * <Dropdown toggleElement={<Button>Open</Button>}>
 *   <p>Dropdown content.</p>
 * </Dropdown>
 */
declare const Dropdown: FC<DropdownProps>;
export default Dropdown;
