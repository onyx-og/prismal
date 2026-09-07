import { useMemo, useState } from 'react';
import type { Meta } from '@storybook/react';
import {
    BreadboardTable, solveBreadboard, isSolved,
    breadboardLayoutToMarkdown, breadboardLayoutToJSON,
    SPIKE_BREADBOARD, HALF_BREADBOARD,
} from '@prismal/react';
import type { Net, SchematicComponent } from '@prismal/react';
import { components, nets } from './netlist';
import './stories.scss';

const meta = {
    title: 'Commons/Breadboard',
    component: BreadboardTable,
} as Meta<typeof BreadboardTable>;

export default meta;

/**
 * A deterministic solve is what makes a layout safe to commit and diff, so the check is run here in
 * the open rather than hidden in a test: the same netlist is solved twice and the two JSON documents
 * compared byte for byte.
 */
const DeterminismCheck = ({ components: parts, nets: netlist, spec }: {
    components: SchematicComponent[]; nets: Net[]; spec: typeof SPIKE_BREADBOARD;
}) => {
    const same = useMemo(() => {
        const a = breadboardLayoutToJSON(solveBreadboard(parts, netlist, { spec }));
        const b = breadboardLayoutToJSON(solveBreadboard(parts, netlist, { spec }));
        return a === b;
    }, [parts, netlist, spec]);

    return (
        <p className={same ? 'bb-ok' : 'bb-bad'}>
            {same ? '✅ deterministic — two solves produced identical JSON' : '❌ NOT deterministic'}
        </p>
    );
};

/**
 * The dual-LM317 supply from `spike/`, solved onto its 40-row board.
 *
 * Read the table against the hand-built layout: each LM317 takes three consecutive rows in the f–j
 * bank (ADJ/OUT/IN in seat order), its feedback divider and bulk cap hang off *bridged* rows further
 * down rather than crowding the rows beside the package body, and every GND/VIN pin jumpers straight
 * across to its bus strip instead of consuming a terminal row.
 */
export const DualRegulator = () => {
    const layout = useMemo(
        () => solveBreadboard(components, nets, { spec: SPIKE_BREADBOARD }),
        [],
    );

    return (
        <div className="bb-demo">
            <h3>Dual LM317 — 3.3V and 5.0V</h3>
            <p>
                {layout.placements.length} parts placed · {layout.jumpers.length} jumpers ·{' '}
                {isSolved(layout) ? 'solved' : 'incomplete'}
            </p>
            <DeterminismCheck components={components} nets={nets} spec={SPIKE_BREADBOARD} />
            <BreadboardTable layout={layout} />
        </div>
    );
};

/** The same solve rendered as the markdown table, which is what gets pasted into build notes. */
export const AsMarkdown = () => {
    const markdown = useMemo(
        () => breadboardLayoutToMarkdown(solveBreadboard(components, nets, { spec: SPIKE_BREADBOARD })),
        [],
    );

    return (
        <div className="bb-demo">
            <h3>Markdown export</h3>
            <pre className="bb-pre">{markdown}</pre>
        </div>
    );
};

/**
 * A row-half is five holes and no more, so a net with more pins than that physically has to span two
 * rows. A signal net gets stitched together with an explicit `overflow` jumper; a rail net needs none,
 * because its bus strip already makes every row it touches common.
 */
export const Overflow = () => {
    const [pinCount, setPinCount] = useState(7);

    const { parts, netlist } = useMemo(() => {
        const parts: SchematicComponent[] = Array.from({ length: pinCount }, (_, i) => ({
            id: `R${i + 1}`, kind: 'resistor', name: `R${i + 1}`, designator: `R${i + 1}`, value: '1k',
            position: { x: 0, y: 0 }, width: 80, height: 40, data: {},
            pins: [
                { id: 'a', label: 'A', side: 'left', seat: 0 },
                { id: 'b', label: 'B', side: 'right', seat: 1 },
            ],
            footprint: { leadSpan: 2, mount: 'axial', bank: 'right' },
            color: '#E67E22',
        }));
        const netlist: Net[] = [
            {
                id: 'n-bus', name: 'HUB', color: '#9B59B6',
                pins: parts.map((r) => ({ nodeId: r.id, pointId: 'a' })),
            },
            {
                id: 'n-gnd', name: 'GND', rail: 'negative',
                pins: parts.map((r) => ({ nodeId: r.id, pointId: 'b' })),
            },
        ];
        return { parts, netlist };
    }, [pinCount]);

    const layout = useMemo(
        () => solveBreadboard(parts, netlist, { spec: SPIKE_BREADBOARD }),
        [parts, netlist],
    );
    const overflow = layout.jumpers.filter((j) => j.reason === 'overflow');

    return (
        <div className="bb-demo">
            <h3>One net, {pinCount} pins</h3>
            <label className="bb-control">
                Pins on the HUB net:{' '}
                <input
                    type="range" min={2} max={14} value={pinCount}
                    onChange={(event) => setPinCount(Number(event.target.value))}
                />{' '}
                {pinCount}
            </label>
            <p>
                {overflow.length} overflow jumper{overflow.length === 1 ? '' : 's'} —
                one appears each time the net outgrows another five-hole row.
            </p>
            <BreadboardTable layout={layout} />
        </div>
    );
};

/**
 * A board too small for the circuit. The solver does not throw: it returns everything it *could*
 * place plus `no-space` diagnostics naming what it could not, because a partly-populated board with
 * an explanation is renderable and an exception is not.
 */
export const OutOfSpace = () => {
    const layout = useMemo(
        // Ten three-pin ICs need 30 rows of runs plus a bridged row each; a 30-row board cannot hold them.
        () => {
            const parts: SchematicComponent[] = Array.from({ length: 10 }, (_, i) => ({
                id: `U${i + 1}`, kind: 'ic', name: `U${i + 1}`, designator: `U${i + 1}`, value: 'LM317',
                position: { x: 0, y: 0 }, width: 110, height: 70, data: {},
                pins: [
                    { id: 'ADJ', label: 'ADJ', side: 'left', seat: 0 },
                    { id: 'OUT', label: 'OUT', side: 'right', seat: 1 },
                    { id: 'IN', label: 'IN', side: 'left', seat: 2 },
                ],
                footprint: { leadSpan: 2, mount: 'inline', bank: 'right' },
                color: '#3498DB',
            }));
            const netlist: Net[] = parts.flatMap((u, i) => ([
                { id: `n-out-${i}`, name: `U${i + 1}_OUT`, pins: [{ nodeId: u.id, pointId: 'OUT' }] },
                { id: `n-adj-${i}`, name: `U${i + 1}_ADJ`, pins: [{ nodeId: u.id, pointId: 'ADJ' }] },
            ]));
            return solveBreadboard(parts, netlist, { spec: HALF_BREADBOARD });
        },
        [],
    );

    return (
        <div className="bb-demo">
            <h3>A board too small for the circuit</h3>
            <p className={isSolved(layout) ? 'bb-ok' : 'bb-bad'}>
                {layout.placements.length} of 10 parts placed ·{' '}
                {layout.diagnostics.filter((d) => d.severity === 'error').length} errors ·{' '}
                {isSolved(layout) ? 'solved' : 'incomplete — see diagnostics below'}
            </p>
            <BreadboardTable layout={layout} />
        </div>
    );
};
