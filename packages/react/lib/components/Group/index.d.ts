import { FC, ReactNode } from 'react';
import ComponentProps from '../Component';
import { GroupContext, GroupSelection } from './context';
import './index.scss';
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
declare const Group: FC<GroupProps>;
export default Group;
export { Group, GroupContext };
export type { GroupSelection };
