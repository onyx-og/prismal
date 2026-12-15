import { FC, ReactNode, MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from 'react';
import ComponentProps from '../Component';
import './index.scss';
/** One action in a context menu. */
export interface ContextMenuAction {
    key: string;
    label: ReactNode;
    iconName?: string;
    /** Destructive: drawn in the error colour. */
    danger?: boolean;
    disabled?: boolean;
    onSelect: () => void;
}
/** A point in the viewport, in CSS pixels. */
export type ContextMenuPoint = {
    x: number;
    y: number;
    /** `end` puts the menu's right edge at x (a ⋯ button's corner). Defaults to `start`. */
    align?: 'start' | 'end';
};
/** The handlers a target spreads to open its menu; compose them with its own. */
export interface ContextMenuBind {
    onContextMenu: (event: ReactMouseEvent<HTMLElement>) => void;
    onPointerDown: (event: ReactPointerEvent<HTMLElement>) => void;
    onPointerMove: (event: ReactPointerEvent<HTMLElement>) => void;
    onPointerUp: () => void;
    onPointerCancel: () => void;
    onClickCapture: (event: ReactMouseEvent<HTMLElement>) => void;
}
/**
 * @hook useContextMenu
 * @description One target's context menu. Spread `bind` on the target
 * (right-click, long-press on touch, the menu key / Shift+F10) and render
 * `element` anywhere; `openBelow(el)` opens it under a button, `openAt(point)`
 * anywhere. `top`, if given, is drawn above the actions (an emoji strip) and
 * gets the function that closes the menu.
 * @example
 * const menu = useContextMenu('Actions for this message', actions);
 * return <li {...menu.bind}>…{menu.element}</li>;
 */
export declare function useContextMenu(label: string, actions: ContextMenuAction[], top?: (close: () => void) => ReactNode): {
    bind: ContextMenuBind;
    openAt: import("react").Dispatch<import("react").SetStateAction<ContextMenuPoint | null>>;
    openBelow: (el: HTMLElement) => void;
    close: () => void;
    isOpen: boolean;
    element: import("react/jsx-runtime").JSX.Element | null;
};
/**
 * @typedef {object} ContextMenuProps
 * @description Props for the ContextMenu panel (usually rendered by useContextMenu).
 */
export interface ContextMenuProps extends ComponentProps {
    /** Where it opens, in viewport pixels. It is kept inside the viewport. */
    at: ContextMenuPoint;
    /** What the menu is about, e.g. "Actions for Pixel 9" (its accessible name). */
    label: string;
    actions: ContextMenuAction[];
    /** Drawn above the actions; gets the function that closes the menu. */
    top?: (close: () => void) => ReactNode;
    /** Called to close it: Escape, Tab, a press outside, scrolling, or an action run. */
    onClose: () => void;
}
/**
 * @component ContextMenu
 * @description A menu of actions opened at a point (right-click, long-press)
 * or under a ⋯ button: `role="menu"`, the first action focused, arrow keys,
 * Home / End and type-ahead between actions, Escape and Tab close it and give
 * focus back. Portaled to the body over a transparent layer that closes it.
 * @aliases Context menu, Right-click menu, Action menu, Kebab menu, ~Popup menu
 * @param {ContextMenuProps} props The component props.
 * @returns {React.ReactElement} The rendered menu.
 * @example
 * const menu = useContextMenu('Message actions', [
 *   { key: 'copy', label: 'Copy', iconName: 'copy', onSelect: copy },
 *   { key: 'delete', label: 'Delete', iconName: 'trash', danger: true, onSelect: remove },
 * ]);
 * <div {...menu.bind}>…{menu.element}</div>
 */
declare const ContextMenu: FC<ContextMenuProps>;
/**
 * @component ContextMenuButton
 * @description A ⋯ button that opens actions under it.
 * @aliases Kebab button, More button, Overflow menu
 * @example
 * <ContextMenuButton label="Actions for Pixel 9" actions={actions} />
 */
export declare const ContextMenuButton: FC<{
    /** What the menu is about; also the button's accessible name. */
    label: string;
    actions: ContextMenuAction[];
    iconName?: string;
    className?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg';
}>;
export default ContextMenu;
