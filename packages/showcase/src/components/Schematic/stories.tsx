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

/** Placement for one part: x, y, and an optional quarter-turn. */
type Placement = [number, number] | [number, number, 0 | 90 | 180 | 270];

/**
 * Takes a self-contained slice of the regulator: the named parts, placed (and optionally turned) by
 * hand, plus every net restricted to pins those parts actually have.
 *
 * Projecting the nets matters — a net keeps its pins even when a part is absent, and the connectors
 * drawn for it are a star from its first pin, so leaving a pin on a missing part behind would drop
 * the whole net's wires rather than just that one leg.
 *
 * A quarter-turn also swaps the part's box, since `rotation` turns the artwork and the pins but not
 * the node's width and height.
 */
const slice = (at: Record<string, Placement>) => {
    const ids = new Set(Object.keys(at));
    const parts = regulatorParts
        .filter((part) => ids.has(part.id))
        .map((part) => {
            const [x, y, rotation = 0] = at[part.id];
            const turned = rotation === 90 || rotation === 270;
            return {
                ...part,
                position: { x, y },
                rotation,
                width: turned ? part.height : part.width,
                height: turned ? part.width : part.height,
            };
        });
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
        U1: [300, 60],
        R1: [470, 190, 90], R2: [470, 330, 90],
        C2: [610, 190, 90], C3: [340, 330, 90], C1: [140, 60, 90],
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
    const initial = slice({ U1: [280, 60], R1: [470, 200, 90], R2: [470, 340, 90] });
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
        U1: [300, 40],
        R1: [470, 170, 90], R2: [470, 310, 90], C2: [610, 170, 90], C3: [340, 310, 90], C1: [140, 40, 90],
        U2: [300, 470],
        R3: [470, 600, 90], R4: [470, 740, 90], C5: [610, 600, 90], C6: [340, 740, 90], C4: [140, 470, 90],
        D1: [760, 470, 270], OUT3V3: [760, 190], OUT5V: [760, 620],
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

/**
 * A schematic turns parts individually, unlike a flowchart's single `orientation` — a circuit has no
 * one direction of flow, so a feedback divider stands vertically while the regulator it hangs off
 * stays horizontal.
 *
 * `rotation` moves the pins with the artwork: a resistor's A/B pins are declared `left`/`right`
 * once, and at 90 degrees they resolve to `top`/`bottom`. Nothing about the part is redeclared.
 * Rotating does *not* turn the node's box, so a vertical part wants a tall one — the slider below
 * swaps width and height with the rotation.
 *
 * Rotation is display only. The breadboard solver reads `footprint`, never `rotation`, so turning a
 * part on the canvas cannot change where it lands on the board.
 */
export const Rotation = () => {
    const [rotation, setRotation] = useState<0 | 90 | 180 | 270>(90);
    const turned = rotation === 90 || rotation === 270;

    const parts: SchematicComponent[] = [
        {
            ...regulatorParts.find((part) => part.id === 'R1')!,
            position: { x: 220, y: 120 },
            rotation,
            width: turned ? 40 : 80,
            height: turned ? 80 : 40,
        },
        {
            ...regulatorParts.find((part) => part.id === 'C2')!,
            position: { x: 400, y: 120 },
            rotation,
            width: turned ? 40 : 80,
            height: turned ? 80 : 40,
        },
    ];

    const nets: Net[] = [
        { id: 'n', name: 'OUT', color: '#1ABC9C', pins: [{ nodeId: 'R1', pointId: 'a' }, { nodeId: 'C2', pointId: 'a' }] },
    ];

    return (
        <div className="schematic-demo">
            <label className="schematic-control">
                Rotation:{' '}
                <input
                    type="range" min={0} max={270} step={90} value={rotation}
                    onChange={(event) => setRotation(Number(event.target.value) as 0 | 90 | 180 | 270)}
                />{' '}
                {rotation} deg
            </label>
            <p className="schematic-note">
                Both parts are wired A-to-A. Whatever the rotation, the wire leaves each A terminal
                and reaches the other without passing over the body — so you can always see which
                terminal it lands on.
            </p>
            <Schematic nodes={parts} nets={nets} height={320} editable={false} />
        </div>
    );
};

/**
 * The routing fix, side by side. Both wires join A to A, and the parts sit in a row.
 *
 * A wire leaving a left-hand terminal but needing to travel *right* used to run straight along the
 * pin's own y — through the body and out over the opposite terminal, so there was no way to tell
 * which end it connected to. The router now knows each endpoint's box and escapes perpendicular
 * before doubling back. A wire that already leaves in the direction it needs to go, such as B to A
 * along the row, still runs perfectly straight with no gratuitous jog.
 */
export const TerminalClarity = () => {
    const at = (id: string, x: number): SchematicComponent => ({
        ...regulatorParts.find((part) => part.id === id)!,
        position: { x, y: 140 }, width: 80, height: 40,
    });
    const parts = [at('R1', 120), at('R2', 300), at('C2', 480)];

    const nets: Net[] = [
        // R1.a is on the left of R1, but C2.a is away to the right: this is the wire that used to
        // cut through both resistors.
        { id: 'n1', name: 'A-to-A', color: '#E67E22', pins: [{ nodeId: 'R1', pointId: 'a' }, { nodeId: 'C2', pointId: 'a' }] },
        // Already pointing the right way, so it stays straight.
        { id: 'n2', name: 'B-to-A', color: '#1ABC9C', pins: [{ nodeId: 'R1', pointId: 'b' }, { nodeId: 'R2', pointId: 'a' }] },
    ];

    return (
        <div className="schematic-demo">
            <p className="schematic-note">
                Orange escapes above the bodies; teal runs straight because it never has to double back.
            </p>
            <Schematic nodes={parts} nets={nets} height={320} editable={false} />
        </div>
    );
};
