# Function: indexNetsByPin()

> **indexNetsByPin**(`nets`): `Map`\<`string`, `string`\>

Defined in: [packages/react/src/components/Canvas/schematic/netlist.ts:27](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/netlist.ts#L27)

Maps `"<nodeId>.<pointId>"` to the id of the net that pin belongs to. Built fresh; never stored on the pin.

## Parameters

### nets

[`Net`](../interfaces/Net.md)[]

## Returns

`Map`\<`string`, `string`\>
