import {
    FC, ReactNode, KeyboardEvent, Children, isValidElement,
    useCallback, useMemo, useRef, useState
} from 'react';
import ComponentProps from '../Component';
import { setAccentStyle } from '../../utils/colors';
import { GroupContext, GroupContextValue, GroupSelection } from './context';
import './index.scss';

import { pickData } from '../../utils';
type GroupValue = string | string[] | null;

/**
 * @typedef {object} GroupProps
 * @description Props for the Group component.
 */
export interface GroupProps extends ComponentProps {
    /**
     * How the items are selected.
     * - `none` (default): a plain row; items keep their own behaviour.
     * - `single`: one item at a time, with radio semantics -- one tab stop,
     *   arrow keys move and select.
     * - `multiple`: any number; each item is a toggle (`aria-pressed`).
     */
    selection?: GroupSelection;
    /**
     * The selected value(s), controlled: a string (or null) for `single`, an
     * array for `multiple`. Items are matched by their `value` prop.
     */
    value?: GroupValue;
    /** Initial selection, when the group keeps its own (uncontrolled). */
    defaultValue?: GroupValue;
    /** Called with the new selection each time it changes. */
    onChange?: (value: any) => void;
    /** Lets the items wrap onto more lines instead of scrolling sideways. */
    wrap?: boolean;
    /** Accessible name of the group, e.g. "Inbox filter". */
    'aria-label'?: string;
    'aria-labelledby'?: string;
    /** The items: Chips with a `value`, as direct children. */
    children?: ReactNode;
}

const asArray = (v: GroupValue | undefined): string[] =>
    v == null ? [] : Array.isArray(v) ? v : [v];

/**
 * @component Group
 * @description A row of items -- Chips today -- that owns their selection:
 * single choice (radio semantics, arrow keys) or multiple (toggles), with the
 * value and its change callback in one place. The row stays on one line and
 * scrolls sideways unless `wrap` is set. Each item's look per state is its
 * own (`type` / `selectedType` on Chip).
 * @aliases Chip group, Chip set, Segmented control, Toggle group, Filter bar, ~Radio group
 * @param {GroupProps} props The component props.
 * @returns {React.ReactElement} The rendered Group component.
 * @example
 * <Group selection="single" value={view} onChange={setView} aria-label="Inbox">
 *   <Chip value="all" label="All" />
 *   <Chip value="requests" label="Requests" />
 * </Group>
 * @example
 * <Group selection="multiple" value={filters} onChange={setFilters} aria-label="Filters">
 *   <Chip value="unread" label="Unread" type="text" selectedType="text" selectedIconName="check" />
 *   <Chip value="starred" label="Starred" type="text" selectedType="text" selectedIconName="check" />
 * </Group>
 */
const Group: FC<GroupProps> = (props) => {
    const {
        "data-id": dataId,
        className, style,
        selection = 'none',
        value, defaultValue, onChange,
        wrap = false,
        accent, accentLight, accentDark,
        children
    } = props;

    const [own, setOwn] = useState<string[]>(asArray(defaultValue));
    const selected = value !== undefined ? asArray(value) : own;
    const rowRef = useRef<HTMLDivElement>(null);

    const commit = useCallback((next: string[]) => {
        if (value === undefined) setOwn(next);
        onChange?.(selection === 'single' ? (next[0] ?? null) : next);
    }, [value, onChange, selection]);

    const toggle = useCallback((v: string) => {
        if (selection === 'single') {
            // A radio: choosing the current one again leaves it chosen.
            if (selected[0] !== v) commit([v]);
        } else if (selection === 'multiple') {
            commit(selected.includes(v) ? selected.filter(x => x !== v) : [...selected, v]);
        }
    }, [selection, selected, commit]);

    // Values of the direct children, in order: the tab stop falls back to
    // the first when nothing is selected, so the group is always reachable.
    const values = useMemo(() => Children.toArray(children)
        .filter(isValidElement)
        .map(c => (c.props as { value?: unknown }).value)
        .filter((v): v is string => typeof v === 'string'),
    [children]);

    const tabStop = selection === 'single'
        ? (values.find(v => selected.includes(v)) ?? values[0])
        : undefined;

    const context = useMemo<GroupContextValue>(() => ({
        selection,
        isSelected: (v: string) => selected.includes(v),
        toggle,
        tabStop
    }), [selection, selected, toggle, tabStop]);

    /** Single choice: arrows (and Home/End) move to the next enabled item and select it. */
    const onKeyDown = useCallback((e: KeyboardEvent<HTMLDivElement>) => {
        if (selection !== 'single') return;
        const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
        if (step === undefined && e.key !== 'Home' && e.key !== 'End') return;
        const items = Array.from(rowRef.current?.querySelectorAll<HTMLButtonElement>(
            ':scope > [data-group-value]:not(:disabled)') ?? []);
        if (!items.length) return;
        const current = items.indexOf(document.activeElement as HTMLButtonElement);
        let next: number;
        if (e.key === 'Home') next = 0;
        else if (e.key === 'End') next = items.length - 1;
        else next = ((current < 0 ? 0 : current + step!) + items.length) % items.length;
        e.preventDefault();
        const target = items[next];
        target.focus();
        target.scrollIntoView({ block: 'nearest', inline: 'nearest' });
        const v = target.dataset.groupValue;
        if (v !== undefined) toggle(v);
    }, [selection, toggle]);

    let className_ = `prismal-group selection-${selection}`;
    if (wrap) className_ = `${className_} is-wrapping`;
    if (className) className_ = `${className_} ${className}`;

    const style_: { [key: string]: any } = {};
    setAccentStyle(style_, { accent, accentLight, accentDark });

    const role = selection === 'single' ? 'radiogroup' : 'group';

    return <div
        ref={rowRef}
        {...pickData(props)} data-id={dataId}
        className={className_}
        style={{ ...style_, ...style }}
        role={role}
        aria-label={props['aria-label']}
        aria-labelledby={props['aria-labelledby']}
        onKeyDown={onKeyDown}
    >
        <GroupContext.Provider value={context}>
            {children}
        </GroupContext.Provider>
    </div>;
};

export default Group;
export { Group, GroupContext };
export type { GroupSelection };
