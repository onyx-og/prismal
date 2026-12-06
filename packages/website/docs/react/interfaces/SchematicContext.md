# Interface: SchematicContext

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:103](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L103)

The context every schematic kind is rendered and ported against.

## Properties

### nets

> **nets**: [`Net`](Net.md)[]

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:105](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L105)

The current netlist, so a symbol can label the net at each of its pins.

***

### showNetLabels?

> `optional` **showNetLabels?**: `boolean`

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:107](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L107)

Whether to draw each pin's net name beside it.
