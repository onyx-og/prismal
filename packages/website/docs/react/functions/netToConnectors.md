# Function: netToConnectors()

> **netToConnectors**(`net`): [`Connector`](../interfaces/Connector.md)[]

Defined in: [packages/react/src/components/Canvas/schematic/netlist.ts:12](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/netlist.ts#L12)

Renders a net as connectors so the existing edge machinery can draw it: a star from `pins[0]` out
to every other pin. The centre carries no electrical meaning — it is picked only because a
`Connector` needs a source — so never read direction back off these.

Ids are `${net.id}:${i}`, which keeps them stable across redraws and lets `connectorsToNets`
recognise its own output.

## Parameters

### net

[`Net`](../interfaces/Net.md)

## Returns

[`Connector`](../interfaces/Connector.md)[]
