import type { Net, SchematicComponent } from '@prismal/react';

/**
 * The dual-LM317 supply the R3F breadboard prototype in `spike/` draws by hand: a 2S battery behind
 * a fuse feeding two independent regulators (3.3V and 5V), each with its own bypass caps, feedback
 * divider and bulk electrolytic, plus a reverse-protection Schottky on the 5V branch.
 *
 * This is the fixture the breadboard stories solve, so the solver's output can be read against a
 * layout that was worked out by hand.
 */

const ic = (id: string, designator: string, value: string): SchematicComponent => ({
    id, kind: 'ic', name: designator, designator, value,
    position: { x: 0, y: 0 }, width: 110, height: 70, data: {},
    pins: [
        { id: 'ADJ', label: 'ADJ', side: 'left', seat: 0, role: 'input' },
        { id: 'OUT', label: 'OUT', side: 'right', seat: 1, role: 'output' },
        { id: 'IN', label: 'IN', side: 'left', seat: 2, role: 'power' },
    ],
    footprint: { leadSpan: 2, mount: 'inline', bank: 'right' },
    color: '#3498DB',
});

const axial = (
    id: string, designator: string, value: string,
    kind: SchematicComponent['kind'], color: string,
    leadSpan = 2, polarised = false,
    labels: [string, string] = ['A', 'B'],
): SchematicComponent => ({
    id, kind, name: designator, designator, value,
    position: { x: 0, y: 0 }, width: 80, height: 40, data: {},
    pins: [
        { id: 'a', label: labels[0], side: 'left', seat: 0, role: 'passive' },
        { id: 'b', label: labels[1], side: 'right', seat: 1, role: 'passive' },
    ],
    footprint: { leadSpan, mount: 'axial', bank: 'right', polarised },
    color,
});

const testPoint = (id: string, designator: string): SchematicComponent => ({
    id, kind: 'test-point', name: designator, designator,
    position: { x: 0, y: 0 }, width: 30, height: 30, data: {},
    pins: [{ id: 'p', label: '', side: 'left', seat: 0, role: 'passive' }],
    footprint: { leadSpan: 0, mount: 'axial', bank: 'right' },
    color: '#1ABC9C',
});

export const components: SchematicComponent[] = [
    ic('U1', 'U1', 'LM317'),
    ic('U2', 'U2', 'LM317'),
    axial('R1', 'R1', '240R', 'resistor', '#E67E22'),
    axial('R2', 'R2', '390R', 'resistor', '#D35400'),
    axial('R3', 'R3', '240R', 'resistor', '#E67E22'),
    axial('R4', 'R4', '680R', 'resistor', '#D35400'),
    axial('C1', 'C1', '100nF', 'capacitor', '#F1C40F', 1),
    axial('C2', 'C2', '220uF', 'capacitor', '#9B59B6', 2, true, ['+', '-']),
    axial('C3', 'C3', '100nF', 'capacitor', '#F1C40F', 1),
    axial('C4', 'C4', '100nF', 'capacitor', '#F1C40F', 1),
    axial('C5', 'C5', '220uF', 'capacitor', '#9B59B6', 2, true, ['+', '-']),
    axial('C6', 'C6', '100nF', 'capacitor', '#F1C40F', 1),
    axial('D1', 'D1', '1N5819', 'diode', '#2ECC71', 2, true, ['A', 'K']),
    testPoint('OUT3V3', 'TP1'),
    testPoint('OUT5V', 'TP2'),
];

const p = (nodeId: string, pointId: string) => ({ nodeId, pointId });

export const nets: Net[] = [
    {
        id: 'n-gnd', name: 'GND', rail: 'negative', color: '#2a2f36',
        pins: [
            p('C1', 'b'), p('C3', 'b'), p('R2', 'b'), p('C2', 'b'),
            p('C4', 'b'), p('C6', 'b'), p('R4', 'b'), p('C5', 'b'),
        ],
    },
    {
        id: 'n-vin', name: 'VIN', rail: 'positive', color: '#FF4D4D',
        pins: [p('U1', 'IN'), p('U2', 'IN'), p('C1', 'a'), p('C4', 'a'), p('D1', 'b')],
    },
    {
        id: 'n-3v3', name: 'U1_OUT', color: '#1ABC9C',
        pins: [p('U1', 'OUT'), p('R1', 'a'), p('C2', 'a'), p('OUT3V3', 'p')],
    },
    {
        id: 'n-adj1', name: 'U1_ADJ', color: '#3498DB',
        pins: [p('U1', 'ADJ'), p('R1', 'b'), p('R2', 'a'), p('C3', 'a')],
    },
    {
        id: 'n-5v', name: 'U2_OUT', color: '#1ABC9C',
        pins: [p('U2', 'OUT'), p('R3', 'a'), p('C5', 'a'), p('D1', 'a'), p('OUT5V', 'p')],
    },
    {
        id: 'n-adj2', name: 'U2_ADJ', color: '#3498DB',
        pins: [p('U2', 'ADJ'), p('R3', 'b'), p('R4', 'a'), p('C6', 'a')],
    },
];
