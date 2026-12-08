/// <reference types="react" />
export type GroupSelection = 'none' | 'single' | 'multiple';
export interface GroupContextValue {
    selection: GroupSelection;
    isSelected: (value: string) => boolean;
    /** Single: selects `value`. Multiple: flips it. */
    toggle: (value: string) => void;
    /** Single only: the item that holds the group's one tab stop. */
    tabStop?: string;
}
export declare const GroupContext: import("react").Context<GroupContextValue | null>;
