import {
    FC, ReactNode, useCallback, useEffect, useLayoutEffect, useRef, useState, MouseEvent as ReactMouseEvent,
    PointerEvent as ReactPointerEvent, KeyboardEvent as ReactKeyboardEvent
} from 'react';
import { createPortal } from 'react-dom';
import Icon from '../Icon';
import Button from '../Button';
import ComponentProps from '../Component';
import { setAccentStyle } from '../../utils/colors';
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
    x: number, y: number,
    /** `end` puts the menu's right edge at x (a ⋯ button's corner). Defaults to `start`. */
    align?: 'start' | 'end'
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

/** How long a touch is held to open the menu, and how far it may drift meanwhile. */
const LONG_PRESS_MS = 500;
const LONG_PRESS_SLOP_PX = 10;

/** Fields keep the browser's menu (paste, spelling), and Shift+right-click does anywhere. */
const keepsNativeMenu = (event: { shiftKey: boolean, target: EventTarget | null }) => {
    if (event.shiftKey) return true;
    const el = event.target instanceof Element ? event.target : null;
    return !!el?.closest('input, textarea, select, [contenteditable=""], [contenteditable="true"]');
};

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
export function useContextMenu(
    label: string,
    actions: ContextMenuAction[],
    top?: (close: () => void) => ReactNode,
) {
    const [at, setAt] = useState<ContextMenuPoint | null>(null);
    const press = useRef<{ x: number, y: number, id: number, timer: number } | null>(null);
    // A long-press opened the menu: the click its release makes is not a tap.
    const longPressed = useRef(false);

    const cancelPress = useCallback(() => {
        if (press.current) window.clearTimeout(press.current.timer);
        press.current = null;
    }, []);
    useEffect(() => cancelPress, [cancelPress]);

    const bind: ContextMenuBind = {
        onContextMenu: (event) => {
            if (actions.length === 0 || keepsNativeMenu(event)) return;
            event.preventDefault();
            event.stopPropagation();
            // Chrome on Android sends its own after a long-press: already open.
            if (longPressed.current) return;
            // From the keyboard there is no pointer: open under the target's corner.
            if (event.clientX === 0 && event.clientY === 0) {
                const r = event.currentTarget.getBoundingClientRect();
                setAt({ x: r.left + 16, y: r.top + Math.min(r.height, 32) });
            } else {
                setAt({ x: event.clientX, y: event.clientY });
            }
        },
        onPointerDown: (event) => {
            longPressed.current = false;
            if (event.pointerType === 'mouse' || actions.length === 0 || keepsNativeMenu(event)) return;
            cancelPress();
            const { clientX: x, clientY: y, pointerId: id } = event;
            const timer = window.setTimeout(() => {
                press.current = null;
                longPressed.current = true;
                navigator.vibrate?.(10);
                setAt({ x, y });
            }, LONG_PRESS_MS);
            press.current = { x, y, id, timer };
        },
        onPointerMove: (event) => {
            const from = press.current;
            if (!from || from.id !== event.pointerId) return;
            if (Math.hypot(event.clientX - from.x, event.clientY - from.y) > LONG_PRESS_SLOP_PX) cancelPress();
        },
        onPointerUp: cancelPress,
        onPointerCancel: cancelPress,
        onClickCapture: (event) => {
            if (!longPressed.current) return;
            longPressed.current = false;
            event.preventDefault();
            event.stopPropagation();
        },
    };

    const openBelow = useCallback((el: HTMLElement) => {
        const r = el.getBoundingClientRect();
        setAt({ x: r.right, y: r.bottom, align: 'end' });
    }, []);

    const close = useCallback(() => {
        setAt(null);
        longPressed.current = false;
    }, []);

    const element = at && actions.length > 0
        ? <ContextMenu key={`${at.x}:${at.y}`} at={at} label={label} actions={actions} top={top} onClose={close} />
        : null;

    return { bind, openAt: setAt, openBelow, close, isOpen: at !== null, element };
}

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

const stop = (event: { stopPropagation: () => void }) => event.stopPropagation();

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
const ContextMenu: FC<ContextMenuProps> = (props) => {
    const {
        "data-id": dataId,
        at, label, actions, top, onClose,
        className, style, accent, accentLight, accentDark
    } = props;
    const own = useRef<HTMLDivElement>(null);
    // Where focus was when it opened, to give it back: read once, on first render.
    const [opener] = useState(() => typeof document !== 'undefined' ? document.activeElement : null);
    const pressedBackdrop = useRef(false);
    const [pos, setPos] = useState<{ left: number, top: number } | null>(null);

    const items = () => Array.from(own.current?.querySelectorAll<HTMLElement>('[role="menuitem"]:not([aria-disabled="true"])') ?? []);

    // Measured, then kept in the viewport: flipped left / up past an edge.
    useLayoutEffect(() => {
        const el = own.current;
        if (!el) return;
        const { width, height } = el.getBoundingClientRect();
        const vw = window.innerWidth, vh = window.innerHeight, m = 8;
        let left = at.align === 'end' ? at.x - width : at.x;
        let top_ = at.y;
        if (left + width > vw - m) left = Math.max(m, at.x - width);
        if (top_ + height > vh - m) top_ = Math.max(m, at.y - height);
        setPos({ left: Math.max(m, left), top: top_ });
    }, [at]);

    useEffect(() => {
        items()[0]?.focus({ preventScroll: true });
        // Scrolling under it would leave it pointing at the wrong place.
        const onScroll = (event: Event) => {
            if (!own.current?.contains(event.target as Node)) onClose();
        };
        window.addEventListener('scroll', onScroll, true);
        window.addEventListener('resize', onClose);
        return () => {
            window.removeEventListener('scroll', onScroll, true);
            window.removeEventListener('resize', onClose);
        };
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const dismiss = useCallback(() => {
        onClose();
        if (opener instanceof HTMLElement) opener.focus({ preventScroll: true });
    }, [onClose, opener]);

    const onKeyDown = (event: ReactKeyboardEvent) => {
        const list = items();
        const index = list.indexOf(document.activeElement as HTMLElement);
        const move = (to: number) => {
            event.preventDefault();
            list[(to + list.length) % list.length]?.focus();
        };
        if (event.key === 'ArrowDown') move(index + 1);
        else if (event.key === 'ArrowUp') move(index - 1);
        else if (event.key === 'Home') move(0);
        else if (event.key === 'End') move(list.length - 1);
        else if (event.key === 'Escape') {
            event.preventDefault();
            dismiss();
        } else if (event.key === 'Tab') {
            event.preventDefault();
            dismiss();
        } else if (event.key.length === 1 && /\S/.test(event.key)) {
            // Type-ahead: the next action starting with the letter.
            const k = event.key.toLowerCase();
            const order = [...list.slice(index + 1), ...list.slice(0, index + 1)];
            const hit = order.find(el => el.textContent?.trim().toLowerCase().startsWith(k));
            if (hit) { event.preventDefault(); hit.focus(); }
        }
    };

    const style_: { [key: string]: any } = { ...style };
    setAccentStyle(style_, { accent, accentLight, accentDark });
    style_.left = pos?.left ?? at.x;
    style_.top = pos?.top ?? at.y;
    if (!pos) style_.visibility = 'hidden';

    if (typeof document === 'undefined') return null;
    return createPortal(
        // React events bubble out of a portal to the component that owns it:
        // what happens in the menu stays in the menu.
        <div
            className="prismal-context-menu-layer"
            onClick={stop} onDoubleClick={stop} onContextMenu={stop}
            onPointerDown={stop} onPointerMove={stop} onPointerUp={stop} onPointerCancel={stop}
            onKeyDown={stop}
        >
            <div
                className="prismal-context-menu-backdrop"
                onPointerDown={() => { pressedBackdrop.current = true; }}
                // Only a press that began here closes it: lifting the finger
                // that long-pressed to open it lands here too.
                onClick={() => pressedBackdrop.current && dismiss()}
                onContextMenu={(event) => {
                    event.preventDefault();
                    // Right-clicking elsewhere opens the menu of what is there.
                    event.currentTarget.style.pointerEvents = 'none';
                    onClose();
                    const under = document.elementFromPoint(event.clientX, event.clientY);
                    under?.dispatchEvent(new MouseEvent('contextmenu', {
                        bubbles: true, cancelable: true, clientX: event.clientX, clientY: event.clientY,
                    }));
                }}
            />
            <div
                ref={own}
                data-id={dataId}
                className={className ? `prismal-context-menu ${className}` : 'prismal-context-menu'}
                style={style_}
                onKeyDown={onKeyDown}
            >
                {top?.(dismiss)}
                <div role="menu" aria-label={label} className="prismal-context-menu-items">
                    {actions.map(action => {
                        let cls = 'prismal-context-menu-item';
                        if (action.danger) cls = `${cls} is-danger`;
                        return <button
                            key={action.key}
                            type="button"
                            role="menuitem"
                            tabIndex={-1}
                            className={cls}
                            aria-disabled={action.disabled || undefined}
                            onClick={() => {
                                if (action.disabled) return;
                                dismiss();
                                action.onSelect();
                            }}
                        >
                            {action.iconName && <Icon name={action.iconName} />}
                            <span className="prismal-context-menu-label">{action.label}</span>
                        </button>;
                    })}
                </div>
            </div>
        </div>,
        document.body,
    );
};

/**
 * @component ContextMenuButton
 * @description A ⋯ button that opens actions under it.
 * @aliases Kebab button, More button, Overflow menu
 * @example
 * <ContextMenuButton label="Actions for Pixel 9" actions={actions} />
 */
export const ContextMenuButton: FC<{
    /** What the menu is about; also the button's accessible name. */
    label: string;
    actions: ContextMenuAction[];
    iconName?: string;
    className?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg';
}> = ({ label, actions, iconName = 'ellipsis-v', className, size = 'sm' }) => {
    const menu = useContextMenu(label, actions);
    return <>
        <Button
            type="text" shape="circle" size={size}
            iconName={iconName}
            className={className}
            aria-label={label}
            aria-haspopup="menu"
            aria-expanded={menu.isOpen}
            onClick={(event) => menu.openBelow(event.currentTarget as HTMLElement)}
        />
        {menu.element}
    </>;
};

export default ContextMenu;
