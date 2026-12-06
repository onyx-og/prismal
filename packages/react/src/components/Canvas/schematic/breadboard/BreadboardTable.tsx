import { FC, useMemo } from "react";
import ComponentProps from "../../../Component";
import { BreadboardLayout } from "./types";
import { columnsOf } from "./spec";
import { indexTokens, usedRowRange } from "./table";

export interface BreadboardTableProps extends ComponentProps {
    layout: BreadboardLayout;
    /** Rows to render. Defaults to the span the layout actually uses. */
    rows?: { from: number; to: number };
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
const BreadboardTable: FC<BreadboardTableProps> = ({
    layout, rows, showJumpers = true, showDiagnostics = true,
    className, style, "data-id": dataId,
}) => {
    const tokens = useMemo(() => indexTokens(layout), [layout]);
    const range = rows ?? usedRowRange(layout);

    const left = columnsOf(layout.spec, "left");
    const right = columnsOf(layout.spec, "right");
    const negative = layout.spec.buses.filter((b) => b.polarity === "negative");
    const positive = layout.spec.buses.filter((b) => b.polarity === "positive");

    const visibleRows = [];
    for (let row = range.from; row <= range.to; row++) {
        const holes = [...left, ...right].map((col) => tokens.get(`${col}${row}`));
        const onBus = [...negative, ...positive].some((bus) => tokens.has(`${bus.id}${row}`));
        if (holes.some(Boolean) || onBus) visibleRows.push({ row, holes, onBus });
    }

    let className_ = "prismal-breadboard-table";
    if (className) className_ = `${className_} ${className}`;

    const renderHole = (col: string, row: number) => {
        const token = tokens.get(`${col}${row}`);
        return (
            <td key={col} className="prismal-breadboard-hole" title={`${col}${row}`}>
                {token ? (
                    <span className="prismal-breadboard-token" style={{ color: token.color }}>
                        {token.text}
                    </span>
                ) : <span className="prismal-breadboard-empty">·</span>}
            </td>
        );
    };

    const busCell = (buses: typeof negative, row: number, key: string) => {
        const hit = buses.find((bus) => tokens.get(`${bus.id}${row}`));
        const token = hit && tokens.get(`${hit.id}${row}`);
        return (
            <td key={key} className="prismal-breadboard-bus">
                {token ? <span style={{ color: token.color }}>●</span> : null}
            </td>
        );
    };

    return (
        <div className={className_} style={style} data-id={dataId}>
            <table className="prismal-breadboard-grid">
                <thead>
                    <tr>
                        <th scope="col">Row</th>
                        <th scope="col">−</th>
                        {left.map((col) => <th key={col} scope="col">{col}</th>)}
                        <th scope="col" className="prismal-breadboard-trough" aria-label="centre trough" />
                        {right.map((col) => <th key={col} scope="col">{col}</th>)}
                        <th scope="col">+</th>
                    </tr>
                </thead>
                <tbody>
                    {visibleRows.map(({ row }) => (
                        <tr key={row}>
                            <th scope="row">{row}</th>
                            {busCell(negative, row, "neg")}
                            {left.map((col) => renderHole(col, row))}
                            <td className="prismal-breadboard-trough" />
                            {right.map((col) => renderHole(col, row))}
                            {busCell(positive, row, "pos")}
                        </tr>
                    ))}
                </tbody>
            </table>

            {showJumpers && layout.jumpers.length ? (
                <table className="prismal-breadboard-jumpers">
                    <caption>Jumpers</caption>
                    <thead>
                        <tr>
                            <th scope="col">#</th><th scope="col">From</th><th scope="col">To</th>
                            <th scope="col">Net</th><th scope="col">Reason</th>
                        </tr>
                    </thead>
                    <tbody>
                        {layout.jumpers.map((jumper) => (
                            <tr key={jumper.id}>
                                <th scope="row">
                                    <span className="prismal-breadboard-swatch" style={{ background: jumper.color }} />
                                    {jumper.id}
                                </th>
                                <td>{jumper.from.col}{jumper.from.row}</td>
                                <td>{jumper.to.col}{jumper.to.row}</td>
                                <td>{jumper.label ?? jumper.netId}</td>
                                <td>{jumper.reason}</td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            ) : null}

            {showDiagnostics && layout.diagnostics.length ? (
                <ul className="prismal-breadboard-diagnostics">
                    {layout.diagnostics.map((diagnostic, i) => (
                        <li key={i} className={`prismal-breadboard-diagnostic-${diagnostic.severity}`}>
                            <code>{diagnostic.code}</code> {diagnostic.message}
                        </li>
                    ))}
                </ul>
            ) : null}
        </div>
    );
};

export default BreadboardTable;
