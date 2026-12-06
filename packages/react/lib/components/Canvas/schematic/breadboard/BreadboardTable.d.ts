import { FC } from "react";
import ComponentProps from "../../../Component";
import { BreadboardLayout } from "./types";
export interface BreadboardTableProps extends ComponentProps {
    layout: BreadboardLayout;
    /** Rows to render. Defaults to the span the layout actually uses. */
    rows?: {
        from: number;
        to: number;
    };
    /** Render the jumper list under the board. Defaults to true. */
    showJumpers?: boolean;
    /** Render the solver's warnings and errors. Defaults to true. */
    showDiagnostics?: boolean;
}
/**
 * @component BreadboardTable
 * @description Renders a solved `BreadboardLayout` as the table people actually build from: one row
 * per breadboard row, the two five-hole banks either side of the centre trough, and the bus strips
 * at the outer edges. Each hole carries its component-pin token, tinted by the part's colour.
 *
 * Deliberately a plain table rather than the `Table` component — that one is a sortable data grid,
 * and none of what it offers applies to a fixed physical grid.
 * @aliases Breadboard layout, Wiring table
 * @example
 * <BreadboardTable layout={solveBreadboard(components, nets)} />
 */
declare const BreadboardTable: FC<BreadboardTableProps>;
export default BreadboardTable;
