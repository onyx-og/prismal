import { ReactNode, JSX } from "react";
import ComponentProps from "../Component";
import "./index.scss";
import { tableSlots, TableStyles } from "./styles";
/**
 * @typedef {ReactNode} CellData
 * @description The data type for a single cell in the table.
 */
export type CellData = ReactNode;
/**
 * @typedef {object} TableProps
 * @description Props for the Table component.
 */
export interface TableProps extends ComponentProps {
    /** The data for the table, either as an object of objects or an array of objects. */
    data: {
        [keyX: string]: {
            [keyY: string]: CellData;
        };
    } | {
        [keyX: string]: any;
    }[];
    /** The caption for the table. */
    caption?: ReactNode;
    /** A function to custom render table cells. */
    cellRenderer?: (props: {
        data: CellData;
        coords?: [string, string];
        mode?: string;
    }) => JSX.Element;
    /** Enables pagination. Automatically enabled when `pageSize` or `infiniteScroll` is provided. */
    pagination?: boolean;
    /** The maximum number of rows displayed per page. Defaults to 10 when pagination is enabled. */
    pageSize?: number;
    /** The current (1-based) page. Updating it moves the table to that page, enabling external pagination control. */
    page?: number;
    /** Fired when the displayed page changes. Receives the target page and the count of currently
     * loaded pages; a target beyond the page count signals demand for data not yet fetched. */
    onPageMove?: (page: number, pageCount: number) => void;
    /** Content displayed above the table. */
    header?: ReactNode;
    /** Content displayed below the table. */
    footer?: ReactNode;
    /** Embeds the pager in the footer. Defaults to true when pagination is enabled (unless `infiniteScroll` is on). */
    pagerInFooter?: boolean;
    /** Embeds the pager in the header. Defaults to false. */
    pagerInHeader?: boolean;
    /** When true, injects a Refresh button in the table header bar. */
    refresh?: boolean;
    /** Called when the Refresh button is pressed. */
    onRefresh?: () => void;
    /** [DRAFT] Appends the next page when the bottom of the table becomes visible,
     * instead of pager navigation. Fires `onPageMove` on each advance. */
    infiniteScroll?: boolean;
    /**
     * Styles for the head, rows (with striping and hover), cells, row
     * headers and caption, compiled to `--prismal-table-*` variables (see
     * TableStyles).
     */
    styles?: TableStyles;
}
/**
 * @typedef {object} TableRefType
 * @description The ref object exposed by the Table component, allowing external
 * control of pagination and sorting (mirrors the InputRefType strategy).
 */
export type TableRefType = {
    /** A flag to identify this as a table ref. */
    isTableRefType: boolean;
    /** The root DOM element of the table container. */
    element: HTMLDivElement | null;
    /** Returns the current (1-based) page. */
    getPage: () => number;
    /** Returns the count of currently loaded pages. */
    getPageCount: () => number;
    /** Moves the table to the given page (clamped to bounds). Fires `onPageMove`. */
    setPage: (page: number) => void;
    /** Moves the table to the next page. Fires `onPageMove`. */
    nextPage: () => void;
    /** Moves the table to the previous page. Fires `onPageMove`. */
    previousPage: () => void;
    /** Returns the active sort as [columnKey, order], or null when unsorted. */
    getOrder: () => [string, 'asc' | 'desc'] | null;
    /** Sorts the table by the given column key and order. */
    setOrder: (keyX: string, order?: 'asc' | 'desc') => void;
};
/**
 * @component Table
 * @description A component to display data in a sortable, optionally paginated table.
 * @aliases Data table, Datatable, Data grid, ~Grid
 * @param {TableProps} props The component props.
 * @param {ForwardedRef<TableRefType>} ref Exposes pagination and sorting control (see TableRefType).
 * @returns {React.ReactElement} The rendered Table component.
 * @example
 * <Table data={[{ id: 1, name: 'Item 1' }]} caption="My Table"
 *     pageSize={10} refresh onRefresh={reload}
 *     onPageMove={(page, pageCount) => { if (page >= pageCount) fetchMore(); }}
 * />
 */
declare const Table: import("react").ForwardRefExoticComponent<TableProps & import("react").RefAttributes<TableRefType>>;
export default Table;
export { tableSlots };
export type { TableStyles };
