# Function: connectorsToNets()

> **connectorsToNets**(`connectors`, `components`, `previous?`): [`Net`](../interfaces/Net.md)[]

Defined in: [packages/react/src/components/Canvas/schematic/netlist.ts:70](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/netlist.ts#L70)

Groups connectors into nets by transitive closure over shared pins: anything reachable through a
chain of connectors is one electrical node, which is what makes drawing a wire between two
already-connected parts merge their nets rather than create a parallel one.

`previous` is used to keep a net's identity (its id, name, rail and colour) when its pin set is
unchanged. Without it every redraw would renumber the netlist, and since the breadboard solver
orders by net name, a renumber would silently reshuffle a solved board.

## Parameters

### connectors

readonly [`Connector`](../interfaces/Connector.md)[]

### components

readonly [`SchematicComponent`](../interfaces/SchematicComponent.md)\<`any`\>[]

### previous?

readonly [`Net`](../interfaces/Net.md)[] = `[]`

## Returns

[`Net`](../interfaces/Net.md)[]
