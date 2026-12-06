import { FC, ReactNode, CSSProperties, useEffect, useId, useRef, useState } from 'react';
import ComponentProps from '../Component';
import Icon from '../Icon';
import { setAccentStyle } from '../../utils/colors';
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
const FloatingActionMenu: FC<FloatingActionMenuProps> = (props) => {
    const {
        "data-id": dataId,
        actions,
        onSelect,
        label = 'Actions',
        triggerIconName = 'ellipsis-h',
        triggerIcon,
        side = 'left',
        fixed = false,
        longPressMs = 350,
        dragStep = 44,
        className, style,
        accent, accentLight, accentDark,
    } = props;

    const [open, setOpen] = useState(false);
    const [active, setActive] = useState(0);
    const press = useRef<{ timer: ReturnType<typeof setTimeout>; y: number; long: boolean } | null>(null);
    const root = useRef<HTMLDivElement>(null);
    const baseId = useId();
    const menuId = `${baseId}-menu`;
    const itemId = (i: number) => `${baseId}-item-${i}`;

    // Closes on a press outside.
    useEffect(() => {
        if (!open) return;
        const close = (event: PointerEvent) => {
            if (!root.current?.contains(event.target as Node)) setOpen(false);
        };
        document.addEventListener('pointerdown', close);
        return () => document.removeEventListener('pointerdown', close);
    }, [open]);

    // Clears a pending long press on unmount.
    useEffect(() => () => {
        if (press.current) clearTimeout(press.current.timer);
    }, []);

    const clamp = (i: number) => Math.max(0, Math.min(actions.length - 1, i));

    const pick = (i: number) => {
        const action = actions[i];
        setOpen(false);
        if (action && !action.disabled) onSelect(action.key);
    };

    const openAt = (i: number) => {
        setActive(i);
        setOpen(true);
    };

    let style_: CSSProperties = {};
    setAccentStyle(style_, { accent, accentLight, accentDark });
    if (style) style_ = { ...style_, ...style };

    let className_ = `prismal-fab side-${side}`;
    if (open) className_ = `${className_} is-open`;
    if (fixed) className_ = `${className_} is-fixed`;
    if (className) className_ = `${className_} ${className}`;

    const menu = <ul
        id={menuId}
        className="prismal-fab-menu"
        role="menu"
        aria-label={label}
        hidden={!open}
        // The highlighted action stays level with the trigger: the list slides around it.
        style={{ transform: `translateY(calc(${-active} * var(--prismal-fab-item-size, 2.75rem)))` }}
    >
        {actions.map((action, i) => (
            <li key={action.key} role="none">
                <button
                    type="button"
                    id={itemId(i)}
                    role="menuitem"
                    className={i === active ? 'is-active' : undefined}
                    tabIndex={-1}
                    disabled={action.disabled}
                    aria-disabled={action.disabled || undefined}
                    onPointerEnter={() => setActive(i)}
                    onClick={() => pick(i)}
                >
                    {action.icon ?? (action.iconName ? <Icon name={action.iconName} /> : null)}
                    <span>{action.label}</span>
                </button>
            </li>
        ))}
    </ul>;

    const trigger = <button
        type="button"
        className="prismal-fab-trigger"
        aria-label={label}
        title={label}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={menuId}
        aria-activedescendant={open ? itemId(active) : undefined}
        onPointerDown={(event) => {
            if (event.button !== 0) return;
            event.currentTarget.setPointerCapture(event.pointerId);
            press.current = {
                y: event.clientY,
                long: false,
                timer: setTimeout(() => {
                    if (!press.current) return;
                    press.current.long = true;
                    openAt(0);
                }, longPressMs),
            };
        }}
        onPointerMove={(event) => {
            const current = press.current;
            if (!current?.long) return;
            setActive(clamp(Math.round((event.clientY - current.y) / dragStep)));
        }}
        onPointerUp={() => {
            const current = press.current;
            press.current = null;
            if (!current) return;
            clearTimeout(current.timer);
            if (current.long) pick(active);
            else if (open) setOpen(false);
            else openAt(0);
        }}
        onPointerCancel={() => {
            if (press.current) clearTimeout(press.current.timer);
            press.current = null;
        }}
        onClick={(event) => {
            // Pointer handlers do the work; keyboard clicks (detail 0) toggle.
            if (event.detail === 0) {
                if (open) setOpen(false);
                else openAt(0);
            }
        }}
        onKeyDown={(event) => {
            if (!open) {
                if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
                    openAt(event.key === 'ArrowUp' ? actions.length - 1 : 0);
                    event.preventDefault();
                }
                return;
            }
            if (event.key === 'ArrowDown') setActive((i) => clamp(i + 1));
            else if (event.key === 'ArrowUp') setActive((i) => clamp(i - 1));
            else if (event.key === 'Home') setActive(0);
            else if (event.key === 'End') setActive(actions.length - 1);
            else if (event.key === 'Escape') setOpen(false);
            else if (event.key === 'Enter' || event.key === ' ') pick(active);
            else if (event.key === 'Tab') { setOpen(false); return; }
            else return;
            event.preventDefault();
        }}
    >
        {triggerIcon ?? <Icon name={triggerIconName} />}
    </button>;

    return <div data-id={dataId} className={className_} style={style_} ref={root}>
        {side === 'left' ? <>{menu}{trigger}</> : <>{trigger}{menu}</>}
    </div>;
};

export default FloatingActionMenu;
export { FloatingActionMenu };
