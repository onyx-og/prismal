import { useState } from 'react';
import type { Meta } from '@storybook/react';
import { Schematic, connectorsToNets, validateNetlist } from '@prismal/react';
import type { Net, SchematicComponent } from '@prismal/react';
import { components as regulatorParts, nets as regulatorNets } from './netlist';
import './stories.scss';

const meta = {
    title: 'Commons/Schematic',
    component: Schematic,
} as Meta<typeof Schematic>;

export default meta;

// Laid out by hand so the story shows a readable circuit rather than the grid fallback.
const positioned = (parts: SchematicComponent[], at: Record<string, [number, number]>) =>
    parts
        .filter((part) => at[part.id])
        .map((part) => ({ ...part, position: { x: at[part.id][0], y: at[part.id][1] } }));

/**
 * The 3.3V branch of the dual-LM317 supply.
 *
 * Note what the engine could not do before this refactor: U1 declares *three* pins while R1 declares
 * two, from the same registry. Ports are resolved per node, not per kind.
 */
export const Basic = () => {
    const [parts, setParts] = useState<SchematicComponent[]>(
        positioned(regulatorParts, {
            U1: [260, 60], R1: [300, 220], R2: [300, 330], C2: [480, 220], C3: [120, 330],
        }),
    );
    const [nets, setNets] = useState<Net[]>(
        regulatorNets.filter((net) => ['n-vin', 'n-3v3', 'n-adj1', 'n-gnd'].includes(net.id)),
    );

    return (
        <div className="schematic-demo">
            <Schematic
                nodes={parts}
                nets={nets}
                onNodesChange={setParts}
                onNetsChange={setNets}
            />
        </div>
    );
};

/**
 * Wires are drawn on the canvas, but the netlist is what is stored. Drag between two pins and watch
 * the net list below regroup: joining two pins that are already on separate nets *merges* them into
 * one, because a net is a transitive closure over shared pins rather than a list of wires.
 */
export const FromConnectors = () => {
    const [parts, setParts] = useState<SchematicComponent[]>(
        positioned(regulatorParts, { U1: [240, 60], R1: [280, 240], R2: [280, 360] }),
    );
    const [nets, setNets] = useState<Net[]>([]);

    const issues = validateNetlist(parts, nets);

    return (
        <div className="schematic-demo">
            <Schematic
                nodes={parts}
                nets={nets}
                onNodesChange={setParts}
                onNetsChange={setNets}
            />
            <div className="schematic-nets">
                {nets.length === 0 ? 'No nets yet — drag from one pin to another.' : null}
                {nets.map((net) => (
                    <div key={net.id}>
                        {net.name}: {net.pins.map((pin) => `${pin.nodeId}.${pin.pointId}`).join(' — ')}
                    </div>
                ))}
                {issues.length ? <div>{issues.length} issue(s): {issues[0].message}</div> : null}
            </div>
        </div>
    );
};

/** `connectorsToNets` on its own, so the grouping rule is visible without the canvas in the way. */
export const NetGrouping = () => {
    const parts = positioned(regulatorParts, { U1: [0, 0], R1: [0, 0], R2: [0, 0] });
    const grouped = connectorsToNets(
        [
            { id: 'w1', sourcePoint: { nodeId: 'U1', pointId: 'ADJ' }, destinationPoints: { nodeId: 'R1', pointId: 'b' } },
            // Chains onto the same net: R1.b and R2.a are now one node with U1.ADJ.
            { id: 'w2', sourcePoint: { nodeId: 'R1', pointId: 'b' }, destinationPoints: { nodeId: 'R2', pointId: 'a' } },
            { id: 'w3', sourcePoint: { nodeId: 'U1', pointId: 'OUT' }, destinationPoints: { nodeId: 'R1', pointId: 'a' } },
        ],
        parts,
    );

    return (
        <div className="bb-demo">
            <h3>Three wires, two nets</h3>
            <div className="schematic-nets">
                {grouped.map((net) => (
                    <div key={net.id}>
                        {net.name}: {net.pins.map((pin) => `${pin.nodeId}.${pin.pointId}`).join(' — ')}
                    </div>
                ))}
            </div>
        </div>
    );
};
