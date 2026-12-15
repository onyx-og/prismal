import { SpaceValue, ColorValue, SizeValue, WeightValue, RadiusValue, JustifyValue } from 'utils/styles';
/**
 * Menu's slots: the single source for the `styles` types below, the read
 * chains in index.scss, and the documented variable list. Every variable is
 * `--prismal-menu-<part>[-<state>]-<prop>[-light|-dark]`.
 */
export declare const menuSlots: {
    readonly component: "menu";
    readonly parts: {
        readonly item: {
            readonly props: {
                readonly bg: "color";
                readonly color: "color";
                readonly padding: "space";
                readonly gap: "space";
                readonly radius: "radius";
                readonly size: "size";
                readonly weight: "weight";
                readonly justify: "justify";
            };
            readonly states: readonly ["current", "hover", "open"];
        };
        readonly icon: {
            readonly props: {
                readonly size: "size";
                readonly color: "color";
                readonly hidden: "hidden";
            };
            readonly states: readonly ["current"];
        };
        readonly label: {
            readonly props: {
                readonly size: "size";
                readonly weight: "weight";
                readonly color: "color";
                readonly hidden: "hidden";
            };
            readonly states: readonly ["current"];
        };
        readonly chevron: {
            readonly props: {
                readonly color: "color";
                readonly hidden: "hidden";
            };
        };
        readonly submenu: {
            readonly props: {
                readonly indent: "space";
                readonly gap: "space";
                readonly rail: "color";
            };
        };
    };
    readonly modes: readonly ["collapsed", "vertical", "horizontal"];
    readonly modeSelectors: {
        readonly collapsed: ".prismal-sheet.is-collapsed .prismal-menu";
        readonly vertical: ".prismal-menu.is-vertical";
        readonly horizontal: ".prismal-menu:not(.is-vertical)";
    };
    readonly depth: 3;
    readonly rootSelector: ".prismal-menu";
};
interface ItemProps {
    /** Row background. */
    bg?: ColorValue;
    /** Ink of the row (icon and label inherit it). */
    color?: ColorValue;
    /** Padding: one step, or `[block, inline]`. */
    padding?: SpaceValue | [SpaceValue, SpaceValue];
    /** Gap between icon, label and chevron. */
    gap?: SpaceValue;
    radius?: RadiusValue;
    /** Font size of the row. */
    size?: SizeValue;
    weight?: WeightValue;
    /** How icon and label sit along the row (`center` for a rail). */
    justify?: JustifyValue;
}
interface IconProps {
    size?: SizeValue;
    color?: ColorValue;
    hidden?: boolean;
}
interface LabelProps {
    size?: SizeValue;
    weight?: WeightValue;
    color?: ColorValue;
    hidden?: boolean;
}
interface ChevronProps {
    color?: ColorValue;
    hidden?: boolean;
}
interface SubmenuProps {
    /** Indent of a submenu's items from their parent. */
    indent?: SpaceValue;
    /** Gap between a submenu's items. */
    gap?: SpaceValue;
    /** Colour of the line along an inline submenu. */
    rail?: ColorValue;
}
type Scheme<T> = T & {
    '@dark'?: T;
    '@light'?: T;
};
type IconNode = Scheme<IconProps & {
    ':current'?: Scheme<IconProps>;
}>;
type LabelNode = Scheme<LabelProps & {
    ':current'?: Scheme<LabelProps>;
}>;
type ChevronNode = Scheme<ChevronProps>;
/** An item's own state: its props, plus its inner parts in that state. */
type ItemState = Scheme<ItemProps & {
    icon?: Scheme<IconProps>;
    label?: Scheme<LabelProps>;
}>;
type ItemNode = Scheme<ItemProps & {
    ':current'?: ItemState;
    ':hover'?: Omit<ItemState, 'icon' | 'label'>;
    ':open'?: Omit<ItemState, 'icon' | 'label'>;
    icon?: IconNode;
    label?: LabelNode;
    chevron?: ChevronNode;
}>;
type Parts = {
    item?: ItemNode;
    icon?: IconNode;
    label?: LabelNode;
    chevron?: ChevronNode;
    submenu?: Scheme<SubmenuProps> & {
        level?: Levels;
    };
};
type Levels = {
    1?: MenuStyles;
    2?: MenuStyles;
    3?: MenuStyles;
};
/**
 * A Menu's `styles` tree.
 *
 * - parts: `item`, `icon`, `label`, `chevron`, `submenu`;
 * - states: `:current`, `:hover`, `:open` on `item` (and `:current` on its
 *   icon and label);
 * - modes: `@collapsed` (in a collapsed rail), `@vertical`, `@horizontal`;
 * - schemes: `@dark`, `@light` (colour properties only);
 * - depth: `level: { 2: {...} }` for the items of a first-level submenu.
 *
 * @example
 * styles={{
 *   item: { padding: 'sm', ':current': { bg: 'primary/12', color: 'primary' } },
 *   '@collapsed': { item: { justify: 'center' }, label: { hidden: true } },
 *   '@dark': { item: { ':current': { bg: 'primary/20' } } },
 * }}
 */
export type MenuStyles = Scheme<Parts> & {
    '@collapsed'?: MenuStyles;
    '@vertical'?: MenuStyles;
    '@horizontal'?: MenuStyles;
    level?: Levels;
};
export {};
