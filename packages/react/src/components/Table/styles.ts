import {
    defineSlots, SpaceValue, ColorValue, SizeValue, WeightValue, AlignValue
} from 'utils/styles';

/**
 * Table's slots. Every variable is
 * `--prismal-table-<part>[-<state>]-<prop>[-light|-dark]`.
 */
export const tableSlots = defineSlots({
    component: 'table',
    parts: {
        root: { props: { size: 'size', gap: 'space' } },
        head: { props: { bg: 'color', color: 'color', weight: 'weight', size: 'size' } },
        row: { props: { bg: 'color', color: 'color' }, states: ['even', 'hover'] },
        cell: { props: { padding: 'space', border: 'color', align: 'align' } },
        rowhead: { props: { color: 'color', weight: 'weight', align: 'align' } },
        caption: { props: { color: 'color', weight: 'weight', size: 'size', align: 'align' } },
    },
    modes: [],
} as const);

type Scheme<T> = T & { '@dark'?: T; '@light'?: T };

interface RootProps {
    /** Text size of the table. */
    size?: SizeValue;
    /** Gap between the table and its header/footer bars. */
    gap?: SpaceValue;
}
interface HeadProps { bg?: ColorValue; color?: ColorValue; weight?: WeightValue; size?: SizeValue }
interface RowProps { bg?: ColorValue; color?: ColorValue }
interface CellProps {
    padding?: SpaceValue | [SpaceValue, SpaceValue];
    /** Colour of the cell borders (none are drawn by default; set one to show them). */
    border?: ColorValue;
    align?: AlignValue;
}
interface RowheadProps { color?: ColorValue; weight?: WeightValue; align?: AlignValue }
interface CaptionProps { color?: ColorValue; weight?: WeightValue; size?: SizeValue; align?: AlignValue }

/**
 * A Table's `styles` tree: parts `root`, `head` (the column headers), `row`,
 * `cell`, `rowhead` (the first column's row headers), `caption`; states
 * `:even` (striping) and `:hover` on `row`; `@dark` / `@light` for colours.
 * @example
 * styles={{ row: { ':even': { bg: 'transparent' }, ':hover': { bg: 'primary/6' } },
 *           cell: { padding: ['sm', 'md'], border: 'border' } }}
 */
export type TableStyles = Scheme<{
    root?: Scheme<RootProps>;
    head?: Scheme<HeadProps>;
    row?: Scheme<RowProps> & { ':even'?: Scheme<RowProps>; ':hover'?: Scheme<RowProps> };
    cell?: Scheme<CellProps>;
    rowhead?: Scheme<RowheadProps>;
    caption?: Scheme<CaptionProps>;
}>;
