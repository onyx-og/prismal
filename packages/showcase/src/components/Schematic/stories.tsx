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

/**
 * Takes a self-contained slice of the regulator: the named parts, laid out by hand, plus every net
 * restricted to pins those parts actually have.
 *
 * Projecting the nets matters — a net keeps its pins even when a part is absent, and the connectors
 * drawn for it are a star from its first pin, so leaving a pin on a missing part behind would drop
 * the whole net's wires rather than just that one leg.
 */
const slice = (at: Record<string, [number, number]>) => {
    const ids = new Set(Object.keys(at));
    const parts = regulatorParts
        .filter((part) => ids.has(part.id))
        .map((part) => ({ ...part, position: { x: at[part.id][0], y: at[part.id][1] } }));
    const nets = regulatorNets
        .map((net) => ({ ...net, pins: net.pins.filter((pin) => ids.has(pin.nodeId)) }))
        .filter((net) => net.pins.length >= 2 || (net.rail && net.pins.length >= 1));
    return { parts, nets };
};

/**
 * The 3.3V branch of a dual-LM317 supply: the regulator, its feedback divider, the ADJ bypass and
 * the output bulk cap.
 *
 * Note what the engine could not do before this refactor — U1 declares *three* pins while R1
 * declares two, out of the same registry. A kind's ports are resolved per node, so the pin count is
 * a property of the part rather than of its type. Drag a pin to another pin to wire them.
 */
export const Basic = () => {
    const initial = slice({
        U1: [280, 60], R1: [330, 230], R2: [330, 340], C2: [520, 230], C3: [120, 340],
    });
    const [parts, setParts] = useState<SchematicComponent[]>(initial.parts);
    const [nets, setNets] = useState<Net[]>(initial.nets);

    return (
        <div className="schematic-demo">
            <p className="schematic-note">
                Right-angled wires and no arrowheads: a net is undirected, so there is no end to point at.
            </p>
            <Schematic
                nodes={parts}
                nets={nets}
                onNodesChange={setParts}
                onNetsChange={setNets}
                height={460}
            />
        </div>
    );
};

/**
 * Wires are what you draw; nets are what get stored.
 *
 * Drag between two pins and watch the list below regroup. Joining a pin to one that is already on a
 * net *merges* them into a single net rather than adding a second wire alongside — a net is the
 * transitive closure over shared pins, not a list of the wires you happened to draw.
 */
export const FromConnectors = () => {
    const initial = slice({ U1: [260, 60], R1: [300, 250], R2: [300, 370] });
    const [parts, setParts] = useState<SchematicComponent[]>(initial.parts);
    const [nets, setNets] = useState<Net[]>([]);

    const issues = validateNetlist(parts, nets);

    return (
        <div className="schematic-demo">
            <Schematic
                nodes={parts}
                nets={nets}
                onNodesChange={setParts}
                onNetsChange={setNets}
                height={460}
            />
            <div className="schematic-nets">
                {nets.length === 0 ? 'No nets yet — drag from one pin to another.' : null}
                {nets.map((net) => (
                    <div key={net.id}>
                        <strong>{net.name}</strong>{' '}
                        {net.pins.map((pin) => `${pin.nodeId}.${pin.pointId}`).join('  —  ')}
                    </div>
                ))}
                {issues.length ? (
                    <div className="schematic-issue">
                        {issues.length} open issue(s) · {issues[0].message}
                    </div>
                ) : null}
            </div>
        </div>
    );
};

/**
 * The whole regulator — both branches, fourteen parts — with net labels showing which node each pin
 * sits on. This is the netlist the Breadboard stories solve onto a physical board.
 */
export const FullSupply = () => {
    const initial = slice({
        U1: [300, 40], R1: [350, 200], R2: [350, 310], C2: [540, 200], C3: [140, 310], C1: [120, 60],
        U2: [300, 460], R3: [350, 620], R4: [350, 730], C5: [540, 620], C6: [140, 730], C4: [120, 480],
        D1: [540, 460], OUT3V3: [700, 210], OUT5V: [700, 630],
    });
    const [parts, setParts] = useState<SchematicComponent[]>(initial.parts);
    const [nets, setNets] = useState<Net[]>(initial.nets);
    const [labels, setLabels] = useState(true);

    return (
        <div className="schematic-demo schematic-demo-tall">
            <label className="schematic-control">
                <input type="checkbox" checked={labels} onChange={() => setLabels((v) => !v)} />{' '}
                Show net labels
            </label>
            <Schematic
                nodes={parts}
                nets={nets}
                onNodesChange={setParts}
                onNetsChange={setNets}
                showNetLabels={labels}
                height={820}
            />
        </div>
    );
};

/** `connectorsToNets` on its own, so the grouping rule is legible without the canvas in the way. */
export const NetGrouping = () => {
    const { parts } = slice({ U1: [0, 0], R1: [0, 0], R2: [0, 0] });
    const grouped = connectorsToNets(
        [
            { id: 'w1', sourcePoint: { nodeId: 'U1', pointId: 'ADJ' }, destinationPoints: { nodeId: 'R1', pointId: 'b' } },
            // Chains onto the first wire: R2.a joins U1.ADJ and R1.b in one node, not a second net.
            { id: 'w2', sourcePoint: { nodeId: 'R1', pointId: 'b' }, destinationPoints: { nodeId: 'R2', pointId: 'a' } },
            { id: 'w3', sourcePoint: { nodeId: 'U1', pointId: 'OUT' }, destinationPoints: { nodeId: 'R1', pointId: 'a' } },
        ],
        parts,
    );

    return (
        <div className="schematic-demo">
            <p className="schematic-note">
                Three wires, two nets — the first two chain into one node, the third stays separate.
            </p>
            <div className="schematic-nets">
                {grouped.map((net) => (
                    <div key={net.id}>
                        <strong>{net.name}</strong>{' '}
                        {net.pins.map((pin) => `${pin.nodeId}.${pin.pointId}`).join('  —  ')}
                    </div>
                ))}
            </div>
        </div>
    );
};
