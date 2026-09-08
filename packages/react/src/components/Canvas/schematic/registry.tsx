import Icon from "components/Icon";
import { getRandId } from "utils/";
import { ConnectionPoint, ShapeRotation } from "../core/types";
import { NodeKindDefinition, NodeRegistry } from "../core/registry";
import { rotatePorts } from "../core/geometry";
import { ComponentPin, SchematicComponent, SchematicContext, SchematicKind } from "./types";
import { netAtPin } from "./netlist";
import { SchematicSymbol, ValueLabel } from "./symbols/common";
import ResistorSymbol from "./symbols/ResistorSymbol";
import CapacitorSymbol from "./symbols/CapacitorSymbol";
import DiodeSymbol from "./symbols/DiodeSymbol";
import IcSymbol from "./symbols/IcSymbol";
import RailSymbol from "./symbols/RailSymbol";
import TestPointSymbol from "./symbols/TestPointSymbol";

type Kind = NodeKindDefinition<SchematicComponent<any>, SchematicContext>;

/**
 * Derives the engine's connection points from a component's own pins. Pins that don't state an
 * `offset` are spread evenly along their side, so a 14-pin IC lays its pins out without anyone
 * having to write fourteen fractions by hand.
 *
 * This is the whole reason `ports` is a per-instance callback: the old per-*kind* port table could
 * not have expressed "this IC has 8 pins and that one has 14".
 */
export const pinsToPorts = (pins: ComponentPin[]): ConnectionPoint[] => {
    const bySide = new Map<string, ComponentPin[]>();
    pins.forEach((pin) => {
        if (!bySide.has(pin.side)) bySide.set(pin.side, []);
        bySide.get(pin.side)!.push(pin);
    });

    return pins.map((pin) => {
        const siblings = bySide.get(pin.side)!;
        const offset = pin.offset ?? (siblings.indexOf(pin) + 1) / (siblings.length + 1);
        return { id: pin.id, side: pin.side, offset, label: pin.label };
    });
};

/** A part's effective rotation. Per part, not per canvas — a circuit has no single flow direction. */
export const rotationOf = (node: SchematicComponent<any>): ShapeRotation => node.rotation ?? 0;

/**
 * A part's connection points: its pins, turned with the part. Rotating moves a pin's *side*, so a
 * vertical resistor's leads leave the top and bottom without the pins being redeclared.
 */
export const portsOf = (node: SchematicComponent<any>): ConnectionPoint[] =>
    rotatePorts(pinsToPorts(node.pins), rotationOf(node));

/** The designator sits above the symbol; the value and any net labels go below it. */
const labelAbove = (node: SchematicComponent<any>) => ({ x: node.width / 2, y: -8 });

/** Prints each pin's net name beside it, so a wire's identity is readable without tracing it. */
const NetLabels: SchematicSymbol = ({ node, ctx }) => {
    if (!ctx.showNetLabels) return null;
    return (
        <>
            {node.pins.map((pin) => {
                const net = netAtPin(ctx.nets, node.id, pin.id);
                if (!net) return null;
                const port = portsOf(node).find((p) => p.id === pin.id)!;
                const offset = port.offset ?? 0.5;
                const x = port.side === "left" ? -6 : port.side === "right" ? node.width + 6 : node.width * offset;
                const y = port.side === "top" ? -4 : port.side === "bottom" ? node.height + 12 : node.height * offset - 6;
                return (
                    <text
                        key={pin.id}
                        className="prismal-schematic-net-label"
                        x={x}
                        y={y}
                        textAnchor={port.side === "left" ? "end" : port.side === "right" ? "start" : "middle"}
                    >
                        {net.name}
                    </text>
                );
            })}
        </>
    );
};

const Decorate: SchematicSymbol = (props) => (
    <>
        <ValueLabel {...props} />
        <NetLabels {...props} />
    </>
);

/** Turns a part in place from NodeEditor, without the caller having to edit pin sides by hand. */
const rotationField: NonNullable<Kind["fields"]>[number] = {
    key: "rotation",
    label: "Rotation",
    valueType: "select",
    options: [
        { value: "0", label: "0 deg" },
        { value: "90", label: "90 deg" },
        { value: "180", label: "180 deg" },
        { value: "270", label: "270 deg" },
    ],
    get: (node) => String(rotationOf(node)),
    // The select hands back a string; a rotation is a number, so coerce rather than storing "90".
    set: (node, value) => ({ ...node, rotation: Number(value) as ShapeRotation }),
};

/** Fields every part shares on NodeEditor's Basic tab — `data` never sees these, so without them they'd be uneditable. */
const commonFields: Kind["fields"] = [
    { key: "designator", label: "Designator" },
    { key: "value", label: "Value" },
    rotationField,
];

const commonInspect = (node: SchematicComponent<any>) => [
    { label: "Designator", value: node.designator },
    ...(node.value ? [{ label: "Value", value: node.value }] : []),
    { label: "Pins", value: node.pins.length },
    ...(rotationOf(node) ? [{ label: "Rotation", value: `${rotationOf(node)} deg` }] : []),
];

const twoPin = (a: string, b: string): ComponentPin[] => [
    { id: a, label: a, side: "left", seat: 0, role: "passive" },
    { id: b, label: b, side: "right", seat: 1, role: "passive" },
];

const passive = (
    kind: SchematicKind,
    label: string,
    render: SchematicSymbol,
    iconName: string,
    defaults: Partial<SchematicComponent<any>> = {},
): Kind => ({
    kind,
    label,
    render,
    ports: portsOf,
    rotation: rotationOf,
    labelPosition: labelAbove,
    decorate: Decorate,
    inspect: commonInspect,
    fields: commonFields,
    palette: {
        label,
        icon: <Icon name={iconName} />,
        createNode: (position) => ({
            id: getRandId(), kind, name: label, position,
            width: 80, height: 40, data: {},
            designator: label[0].toUpperCase(),
            pins: twoPin("a", "b"),
            footprint: { leadSpan: 2, mount: "axial" },
            ...defaults,
        }) as SchematicComponent<any>,
    },
});

const resistor = passive("resistor", "Resistor", ResistorSymbol, "minus", {
    designator: "R", value: "1k",
});

const capacitor = passive("capacitor", "Capacitor", CapacitorSymbol, "pause", {
    designator: "C", value: "100nF", footprint: { leadSpan: 1, mount: "axial" },
});

const diode: Kind = {
    ...passive("diode", "Diode", DiodeSymbol, "caret-right", {}),
    kind: "diode",
    palette: {
        label: "Diode",
        icon: <Icon name="caret-right" />,
        createNode: (position) => ({
            id: getRandId(), kind: "diode", name: "Diode", position,
            width: 80, height: 40, data: {},
            designator: "D", value: "1N4148",
            pins: [
                { id: "A", label: "A", side: "left", seat: 0, role: "passive" },
                { id: "K", label: "K", side: "right", seat: 1, role: "passive" },
            ],
            footprint: { leadSpan: 2, mount: "axial", polarised: true },
        }) as SchematicComponent<any>,
    },
};

const ic: Kind = {
    kind: "ic",
    label: "IC",
    render: IcSymbol,
    ports: portsOf,
    rotation: rotationOf,
    labelPosition: (node) => ({ x: node.width / 2, y: node.height / 2 }),
    decorate: Decorate,
    inspect: commonInspect,
    fields: commonFields,
    palette: {
        label: "IC",
        icon: <Icon name="square-o" />,
        // A TO-220 regulator: three pins in a line, which is the case a per-kind port table could not express.
        createNode: (position) => ({
            id: getRandId(), kind: "ic", name: "U1", position,
            width: 110, height: 70, data: {},
            designator: "U", value: "LM317",
            pins: [
                { id: "ADJ", label: "ADJ", side: "left", seat: 0, role: "input" },
                { id: "OUT", label: "OUT", side: "right", seat: 1, role: "output" },
                { id: "IN", label: "IN", side: "left", seat: 2, role: "power" },
            ],
            footprint: { leadSpan: 2, mount: "inline", bank: "right" },
        }) as SchematicComponent<any>,
    },
};

const rail: Kind = {
    kind: "rail",
    label: "Rail",
    render: RailSymbol,
    ports: portsOf,
    rotation: rotationOf,
    labelPosition: (node) => ({ x: node.width / 2, y: node.height + 14 }),
    inspect: (node) => [
        { label: "Designator", value: node.designator },
        { label: "Polarity", value: (node.data as { polarity?: string })?.polarity ?? "positive" },
    ],
    fields: [
        { key: "designator", label: "Name" },
    ],
    palette: {
        label: "Rail",
        icon: <Icon name="bolt" />,
        createNode: (position) => ({
            id: getRandId(), kind: "rail", name: "VIN", position,
            width: 40, height: 34, data: { polarity: "positive" },
            designator: "VIN",
            pins: [{ id: "p", label: "", side: "bottom", seat: 0, role: "power" }],
        }) as SchematicComponent<any>,
    },
};

const testPoint: Kind = {
    kind: "test-point",
    label: "Test point",
    render: TestPointSymbol,
    ports: portsOf,
    rotation: rotationOf,
    labelPosition: (node) => ({ x: node.width / 2, y: -8 }),
    decorate: Decorate,
    inspect: commonInspect,
    fields: commonFields,
    palette: {
        label: "Test point",
        icon: <Icon name="circle-o" />,
        createNode: (position) => ({
            id: getRandId(), kind: "test-point", name: "TP", position,
            width: 30, height: 30, data: {},
            designator: "TP",
            pins: [{ id: "p", label: "", side: "left", seat: 0, role: "passive" }],
        }) as SchematicComponent<any>,
    },
};

/** The built-in schematic parts. Extend with `mergeRegistry(schematicRegistry, { transistor: ... })`. */
export const schematicRegistry = {
    resistor, capacitor, diode, ic, rail, "test-point": testPoint,
} as unknown as NodeRegistry<SchematicComponent<any>, SchematicContext>;
