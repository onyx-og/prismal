import { useState } from 'react';
import type { Meta } from '@storybook/react';
import { Diagram, flowchartPaletteEntries, Icon } from '@prismal/react';
import type { Connector, FlowchartNode, PaletteEntry } from '@prismal/react';
import './stories.scss';

type Payload = { note?: string; retries?: number };

const meta = {
    title: 'Commons/Diagram',
    component: Diagram,
} as Meta<typeof Diagram>;

export default meta;

/**
 * Nodes discriminate on `kind`. `Diagram` is `Canvas` bound to `flowchartPreset`, so a bare
 * `<Canvas>` renders the same thing — reach for `Diagram` when you mean a flowchart, and for
 * `Canvas` only when you are swapping the registry, router or layout.
 */
const baseNodes: FlowchartNode<Payload>[] = [
    { id: 'start', name: 'Start', kind: 'circle', position: { x: 260, y: 20 }, width: 70, height: 70, data: {} },
    { id: 'decision', name: 'Valid?', kind: 'control', position: { x: 235, y: 140 }, width: 120, height: 90, data: {} },
    { id: 'processA', name: 'Normalize', kind: 'rectangle', variant: 'rounded', position: { x: 30, y: 290 }, width: 150, height: 60, data: { note: 'Validates and normalizes input', retries: 2 } },
    { id: 'processB', name: 'Fallback', kind: 'rectangle', variant: 'pill', position: { x: 400, y: 290 }, width: 150, height: 60, data: { note: 'Handles the fallback path' } },
    { id: 'loop', name: 'Each item', kind: 'loop', mode: 'foreach', position: { x: 30, y: 410 }, width: 150, height: 60, data: {} },
    { id: 'union', name: 'Merge', kind: 'union', position: { x: 270, y: 415 }, width: 100, height: 70, data: {} },
    { id: 'end', name: 'End', kind: 'end', position: { x: 285, y: 540 }, width: 50, height: 50, data: {} },
];

const baseConnectors: Connector[] = [
    { id: 'c1', sourcePoint: { nodeId: 'start', pointId: 'bottom' }, destinationPoints: { nodeId: 'decision', pointId: 'in' } },
    { id: 'c2', sourcePoint: { nodeId: 'decision', pointId: 'false' }, destinationPoints: { nodeId: 'processA', pointId: 'top' } },
    { id: 'c3', sourcePoint: { nodeId: 'decision', pointId: 'true' }, destinationPoints: { nodeId: 'processB', pointId: 'top' } },
    { id: 'c4', sourcePoint: { nodeId: 'processA', pointId: 'bottom' }, destinationPoints: { nodeId: 'loop', pointId: 'in' } },
    { id: 'c5', sourcePoint: { nodeId: 'loop', pointId: 'out' }, destinationPoints: { nodeId: 'union', pointId: 'in-a' } },
    { id: 'c6', sourcePoint: { nodeId: 'processB', pointId: 'bottom' }, destinationPoints: { nodeId: 'union', pointId: 'in-b' } },
    { id: 'c7', sourcePoint: { nodeId: 'union', pointId: 'out' }, destinationPoints: { nodeId: 'end', pointId: 'in' } },
];

/**
 * The six built-in kinds. Drag nodes, click to select (shift-click to multi-select),
 * Delete/Backspace to remove. Selecting a single node reveals its `NodeInspector` in the top-right;
 * its Edit button opens `NodeEditor`.
 *
 * The Inspector's rows and the Editor's Basic-tab fields now come from the node's *kind definition*
 * rather than from `if (kind === 'loop')` branches in the generic components — so selecting the Loop
 * shows a Mode row and a Mode dropdown, and the Rectangle shows a Variant dropdown, without either
 * component knowing those kinds exist.
 */
export const Default = () => {
    const [nodes, setNodes] = useState<FlowchartNode<Payload>[]>(baseNodes);
    const [connectors, setConnectors] = useState<Connector[]>(baseConnectors);

    return (
        <div className="diagram-demo">
            <Diagram
                nodes={nodes}
                connectors={connectors}
                onNodesChange={setNodes}
                onConnectorsChange={setConnectors}
                height={620}
            />
        </div>
    );
};

/** Layered layout following the connectors, re-fitting on resize. Resize the window to watch it. */
export const AutoLayout = () => {
    const [nodes, setNodes] = useState<FlowchartNode<Payload>[]>(
        baseNodes.map((node) => ({ ...node, position: { x: 0, y: 0 } })),
    );
    const [connectors, setConnectors] = useState<Connector[]>(baseConnectors);

    return (
        <div className="diagram-demo">
            <Diagram
                nodes={nodes}
                connectors={connectors}
                onNodesChange={setNodes}
                onConnectorsChange={setConnectors}
                autoLayout
                height={620}
            />
        </div>
    );
};

/**
 * `orientation` belongs to `Diagram`, not to the engine — a flow direction means nothing to a
 * netlist, which is why `Canvas` marks the same prop deprecated.
 *
 * It picks each rotation-aware kind's default rotation, so Decision's `in` moves to the left,
 * Loop's ports follow, End's `in` moves to the left, and the Merge funnel narrows left-to-right —
 * none of it set per node. Only the plain rectangle and circle edges need rewiring to their short
 * sides, since those kinds always expose all four.
 */
export const Landscape = () => {
    const [nodes, setNodes] = useState<FlowchartNode<Payload>[]>(
        baseNodes.map((node) => ({ ...node, position: { x: 0, y: 0 } })),
    );
    const [connectors, setConnectors] = useState<Connector[]>([
        { id: 'c1', sourcePoint: { nodeId: 'start', pointId: 'right' }, destinationPoints: { nodeId: 'decision', pointId: 'in' } },
        { id: 'c2', sourcePoint: { nodeId: 'decision', pointId: 'false' }, destinationPoints: { nodeId: 'processA', pointId: 'left' } },
        { id: 'c3', sourcePoint: { nodeId: 'decision', pointId: 'true' }, destinationPoints: { nodeId: 'processB', pointId: 'left' } },
        { id: 'c4', sourcePoint: { nodeId: 'processA', pointId: 'right' }, destinationPoints: { nodeId: 'loop', pointId: 'in' } },
        { id: 'c5', sourcePoint: { nodeId: 'loop', pointId: 'out' }, destinationPoints: { nodeId: 'union', pointId: 'in-a' } },
        { id: 'c6', sourcePoint: { nodeId: 'processB', pointId: 'right' }, destinationPoints: { nodeId: 'union', pointId: 'in-b' } },
        { id: 'c7', sourcePoint: { nodeId: 'union', pointId: 'out' }, destinationPoints: { nodeId: 'end', pointId: 'in' } },
    ]);

    return (
        <div className="diagram-demo">
            <Diagram
                nodes={nodes}
                connectors={connectors}
                onNodesChange={setNodes}
                onConnectorsChange={setConnectors}
                orientation="landscape"
                autoLayout
                height={520}
            />
        </div>
    );
};

/**
 * `ControlNode.branches` and `UnionNode.inputs` were declared on the node types but never read —
 * every Decision said Yes/No and every Merge had exactly two inputs.
 *
 * They work now, because a kind's `ports()` is called per *node* rather than looked up per kind. The
 * two Decisions below carry different branch labels, and the Merge takes four inputs, from one
 * registry entry each. Drag the slider to add and remove Merge inputs live.
 */
export const PerNodePorts = () => {
    const [inputs, setInputs] = useState(4);

    const nodes: FlowchartNode<Payload>[] = [
        { id: 'd1', name: 'Cache hit?', kind: 'control', branches: ['Hit', 'Miss'], position: { x: 40, y: 30 }, width: 130, height: 90, data: {} },
        { id: 'd2', name: 'Retry?', kind: 'control', branches: ['Again', 'Give up'], position: { x: 40, y: 190 }, width: 130, height: 90, data: {} },
        { id: 'm', name: `Merge ${inputs}`, kind: 'union', inputs, position: { x: 330, y: 90 }, width: 110, height: 150, data: {} },
        { id: 'end', name: 'End', kind: 'end', position: { x: 500, y: 140 }, width: 50, height: 50, data: {} },
    ];

    const connectors: Connector[] = [
        { id: 'x1', sourcePoint: { nodeId: 'd1', pointId: 'true' }, destinationPoints: { nodeId: 'm', pointId: 'in-a' } },
        { id: 'x2', sourcePoint: { nodeId: 'd2', pointId: 'true' }, destinationPoints: { nodeId: 'm', pointId: 'in-b' } },
        { id: 'x3', sourcePoint: { nodeId: 'm', pointId: 'out' }, destinationPoints: { nodeId: 'end', pointId: 'in' } },
    ];

    return (
        <div className="diagram-demo">
            <label className="diagram-control">
                Merge inputs:{' '}
                <input
                    type="range" min={2} max={6} value={inputs}
                    onChange={(event) => setInputs(Number(event.target.value))}
                />{' '}
                {inputs}
            </label>
            <p className="diagram-note">
                Ports named <code>in-a</code>, <code>in-b</code>, <code>in-c</code> … are generated
                from the node itself, spread evenly along the funnel's wide edge.
            </p>
            <Diagram
                nodes={nodes}
                connectors={connectors}
                editable={false}
                height={340}
            />
        </div>
    );
};

/**
 * The palette is derived from the registry, so any kind that declares a `palette` block appears
 * automatically. Customizing it stays plain array composition: filter to drop a built-in, concat to
 * add one — there is no separate "disabled kinds" prop to learn.
 */
export const CustomPalette = () => {
    const [nodes, setNodes] = useState<FlowchartNode<Payload>[]>([]);
    const [connectors, setConnectors] = useState<Connector[]>([]);

    const entries = [
        ...flowchartPaletteEntries.filter((entry) => entry.id !== 'loop'),
        {
            id: 'comment',
            label: 'Comment',
            icon: <Icon name="comment-o" />,
            createNode: (position) => ({
                id: `comment-${Math.random().toString(36).slice(2)}`,
                kind: 'rectangle' as const,
                name: 'Comment',
                variant: 'sharp' as const,
                connectable: false,
                position,
                width: 160,
                height: 50,
                data: { note: 'Add context here' },
            }),
        },
    ] as PaletteEntry<Payload>[];

    return (
        <div className="diagram-demo">
            <p className="diagram-note">
                "Loop" is filtered out of the six built-ins and an unconnectable "Comment" preset is
                appended. Click a palette entry to drop one on the canvas.
            </p>
            <Diagram
                nodes={nodes}
                connectors={connectors}
                onNodesChange={setNodes}
                onConnectorsChange={setConnectors}
                paletteEntries={entries}
                height={520}
            />
        </div>
    );
};
