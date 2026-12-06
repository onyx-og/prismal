# Function: validateNetlist()

> **validateNetlist**(`components`, `nets`): [`NetlistIssue`](../interfaces/NetlistIssue.md)[]

Defined in: [packages/react/src/components/Canvas/schematic/netlist.ts:137](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/netlist.ts#L137)

Structural checks over a netlist — not electrical rules. Reports rather than throws, so a
half-drawn schematic still renders while it is being worked on.

## Parameters

### components

readonly [`SchematicComponent`](../interfaces/SchematicComponent.md)\<`any`\>[]

### nets

readonly [`Net`](../interfaces/Net.md)[]

## Returns

[`NetlistIssue`](../interfaces/NetlistIssue.md)[]
