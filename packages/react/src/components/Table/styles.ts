import {
    defineSlots, SlotManifest, SpaceValue, ColorValue, SizeValue, WeightValue, AlignValue
} from 'utils/styles';

/**
 * Table's slots. Every variable is
 * `--prismal-table-<part>[-<state>]-<prop>[-light|-dark]`.
 */
export const tableSlots: SlotManifest = defineSlots({
    component: 'table',
    parts: {
        root: { props: { size: 'size', gap: 'space' } },
        head: { props: { bg: 'color', color: 'color', weight: 'weight', size: 'size' } },
        row: { props: { bg: 'color', color: 'color' }, states: ['even', 'hover'] },
        cell: { props: { padding: 'space', border: 'color', align: 'align' } },
        rowhead: { props: { color: 'color', weight: 'weight', align: 'align' } },
        caption: { props: { color: 'color', weight: 'weight', size: 'size', align: 'align', padding: 'space' } },
    },
    modes: [],
    rootSelector: '.prismal-table-container',
    // Cells have no border by default; giving them a colour turns them on at
    // the hairline width. Plain CSS sets --prismal-table-cell-border-width.
    derive: (vars: Record<string, string>): Record<string, string> =>
        Object.keys(vars).some(k => k.startsWith('--prismal-table-cell-border'))
            ? { '--prismal-table-cell-border-width': 'var(--prismal-border-width)' }
            : {},
});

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
interface CaptionProps {
    color?: ColorValue; weight?: WeightValue; size?: SizeValue; align?: AlignValue;
    padding?: SpaceValue | [SpaceValue, SpaceValue];
}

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
