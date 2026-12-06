import { FC, ReactNode } from 'react';
import ComponentProps from '../Component';
import './index.scss';
/**
 * @typedef {object} FloatingAction
 * @description One action of a FloatingActionMenu.
 */
export interface FloatingAction {
    /** Identifies the action in `onSelect`. */
    key: string;
    /** The action's name, shown beside its icon. */
    label: string;
    /** Name of an icon from the icon font. */
    iconName?: string;
    /** An explicit icon element, taking precedence over `iconName`. */
    icon?: ReactNode;
    /** Shown but not pickable. */
    disabled?: boolean;
}
/**
 * @typedef {object} FloatingActionMenuProps
 * @description Props for the FloatingActionMenu component.
 */
export interface FloatingActionMenuProps extends ComponentProps {
    /** The actions, first one nearest the trigger. */
    actions: FloatingAction[];
    /** Called with the picked action's key. */
    onSelect: (key: string) => void;
    /** Accessible name of the trigger and the menu. Defaults to "Actions". */
    label?: string;
    /** Icon of the trigger, from the icon font. Defaults to `ellipsis-h`. */
    triggerIconName?: string;
    /** An explicit trigger icon element, taking precedence over `triggerIconName`. */
    triggerIcon?: ReactNode;
    /**
     * Which side of the trigger the actions open on. Defaults to `left`, for
     * a trigger in a bottom-right corner.
     */
    side?: 'left' | 'right';
    /**
     * Pins the menu to the viewport's bottom corner (right, or left when
     * `side` is `right`). Otherwise it sits where it's rendered -- for
     * instance in a sticky dock at the bottom of a scrolling pane.
     */
    fixed?: boolean;
    /** How long, in ms, a press must last to start a drag-to-pick. Defaults to 350. */
    longPressMs?: number;
    /** Pointer travel, in px, that moves the highlight by one action. Defaults to 44. */
    dragStep?: number;
}
/**
 * @component FloatingActionMenu
 * @description A floating trigger that opens a short list of actions, keeping
 * them out of the permanent layout.
 *
 * - Tap (or Enter/Space): the menu opens; tap an action.
 * - Long press, then drag up or down: the highlight follows the pointer and
 *   stays level with the trigger, the list sliding around it; releasing picks.
 * - Keyboard: arrows (and Home/End) move, Enter picks, Escape or Tab closes.
 * @aliases FAB, Floating action button, Speed dial, ~Action sheet, ~Context menu
 * @param {FloatingActionMenuProps} props The component props.
 * @returns {React.ReactElement} The rendered FloatingActionMenu component.
 * @example
 * <FloatingActionMenu
 *   actions={[{ key: 'new', label: 'New chat', iconName: 'plus' }, { key: 'search', label: 'Search', iconName: 'search' }]}
 *   onSelect={run}
 * />
 */
declare const FloatingActionMenu: FC<FloatingActionMenuProps>;
export default FloatingActionMenu;
export { FloatingActionMenu };
