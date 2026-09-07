import { FC } from "react";
import Icon from "components/Icon";
import { getRandId } from "utils/";
import { ConnectionPoint, ShapeRotation } from "../core/types";
import { NodeKindDefinition, NodeRegistry, NodeShapeProps } from "../core/registry";
import { rotatePorts } from "../core/geometry";
import {
    CircleNode, ControlNode, EndNode, FlowchartNode, LoopNode, RectangleNode, UnionNode,
} from "./types";
import { FlowchartContext, flowRotation } from "./orientation";
import CircleShape from "./shapes/CircleShape";
import RectangleShape from "./shapes/RectangleShape";
import ControlShape from "./shapes/ControlShape";
import UnionShape from "./shapes/UnionShape";
import LoopShape from "./shapes/LoopShape";
import EndShape from "./shapes/EndShape";

type Kind<TNode extends FlowchartNode> = NodeKindDefinition<TNode, FlowchartContext>;

/** Every side, for the kinds that don't rotate — there's no "which side is the input" question to answer. */
const ALL_SIDES: ConnectionPoint[] = [
    { id: "top", side: "top" },
    { id: "right", side: "right" },
    { id: "bottom", side: "bottom" },
    { id: "left", side: "left" },
];

/** Spreads `count` ports evenly along one side, leaving equal margins at both corners. */
const distribute = (count: number, side: ConnectionPoint["side"], id: (i: number) => string): ConnectionPoint[] =>
    Array.from({ length: count }, (_, i) => ({ id: id(i), side, offset: (i + 1) / (count + 1) }));

/** The loop's `mode`, rendered under its name — the one detail NodeView used to special-case. */
const LoopModeSublabel: FC<NodeShapeProps<LoopNode, FlowchartContext>> = ({ node }) => (
    <text
        className="prismal-canvas-node-sublabel"
        x={node.width / 2}
        y={node.height / 2 + 11}
        textAnchor="middle"
        dominantBaseline="middle"
    >
        {node.mode}
    </text>
);

const circle: Kind<CircleNode> = {
    kind: "circle",
    label: "Circle",
    render: CircleShape,
    ports: () => ALL_SIDES,
    palette: {
        label: "Circle",
        icon: <Icon name="circle-o" />,
        createNode: (position) => ({
            id: getRandId(), kind: "circle", name: "Circle", position,
            width: 70, height: 70, data: {},
        }),
    },
};

const rectangle: Kind<RectangleNode> = {
    kind: "rectangle",
    label: "Rectangle",
    render: RectangleShape,
    ports: () => ALL_SIDES,
    fields: [{
        key: "variant",
        label: "Variant",
        valueType: "select",
        options: [
            { value: "sharp", label: "Sharp" },
            { value: "rounded", label: "Rounded" },
            { value: "pill", label: "Pill" },
        ],
    }],
    palette: {
        label: "Rectangle",
        icon: <Icon name="square-o" />,
        createNode: (position) => ({
            id: getRandId(), kind: "rectangle", name: "Rectangle", variant: "rounded", position,
            width: 150, height: 60, data: {},
        }),
    },
};

const control: Kind<ControlNode> = {
    kind: "control",
    label: "Control",
    render: ControlShape,
    rotation: flowRotation("control"),
    // `branches` names the two outputs — [truthy, falsy].
    ports: (node, ctx) => {
        const [truthy, falsy] = node.branches ?? ["Yes", "No"];
        return rotatePorts([
            { id: "in", side: "top" },
            { id: "true", side: "right", label: truthy },
            { id: "false", side: "bottom", label: falsy },
        ], flowRotation("control")(node, ctx));
    },
    palette: {
        label: "Decision",
        icon: <Icon name="code-fork" />,
        createNode: (position) => ({
            id: getRandId(), kind: "control", name: "Decision", position,
            width: 120, height: 90, data: {},
        }),
    },
};

const union: Kind<UnionNode> = {
    kind: "union",
    label: "Union",
    render: UnionShape,
    rotation: flowRotation("union"),
    // `inputs` many ports along the wide edge, named in-a, in-b, in-c … plus the single output.
    ports: (node, ctx) => rotatePorts([
        ...distribute(node.inputs ?? 2, "left", (i) => `in-${String.fromCharCode(97 + i)}`),
        { id: "out", side: "right" },
    ], flowRotation("union")(node, ctx)),
    palette: {
        label: "Merge",
        icon: <Icon name="compress" />,
        createNode: (position) => ({
            id: getRandId(), kind: "union", name: "Merge", position,
            width: 100, height: 70, data: {},
        }),
    },
};

const loop: Kind<LoopNode> = {
    kind: "loop",
    label: "Loop",
    render: LoopShape,
    rotation: flowRotation("loop"),
    ports: (node, ctx) => rotatePorts([
        { id: "in", side: "top" },
        { id: "out", side: "bottom" },
        { id: "loop-back", side: "left", label: "repeat" },
    ], flowRotation("loop")(node, ctx)),
    // Lifted to make room for the mode sublabel below it.
    labelPosition: (node) => ({ x: node.width / 2, y: node.height / 2 - 7 }),
    decorate: LoopModeSublabel,
    inspect: (node) => [{ label: "Mode", value: node.mode }],
    fields: [{
        key: "mode",
        label: "Mode",
        valueType: "select",
        options: [
            { value: "foreach", label: "foreach" },
            { value: "do-while", label: "do-while" },
        ],
    }],
    palette: {
        label: "Loop",
        icon: <Icon name="repeat" />,
        createNode: (position) => ({
            id: getRandId(), kind: "loop", name: "Loop", mode: "foreach", position,
            width: 150, height: 60, data: {},
        }),
    },
};

const end: Kind<EndNode> = {
    kind: "end",
    label: "End",
    render: EndShape,
    rotation: flowRotation("end"),
    ports: (node, ctx) => rotatePorts(
        [{ id: "in", side: "top" }],
        flowRotation("end")(node, ctx),
    ),
    palette: {
        label: "End",
        icon: <Icon name="stop-circle-o" />,
        createNode: (position) => ({
            id: getRandId(), kind: "end", name: "End", position,
            width: 50, height: 50, data: {},
        }),
    },
};

/**
 * The six built-in flowchart kinds. Compose off this rather than forking it —
 * `mergeRegistry(flowchartRegistry, { note: myNoteKind })` to add one, or pass a filtered
 * `paletteEntries` to hide one from the palette while keeping it renderable.
 */
export const flowchartRegistry = {
    circle, rectangle, control, union, loop, end,
} as unknown as NodeRegistry<FlowchartNode<any>, FlowchartContext>;

export type { ShapeRotation };
