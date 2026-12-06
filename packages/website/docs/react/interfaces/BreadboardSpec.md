# Interface: BreadboardSpec

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:19](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L19)

## Properties

### buses

> **buses**: [`BreadboardBus`](BreadboardBus.md)[]

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:26](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L26)

***

### leftColumns

> **leftColumns**: `string`[]

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:23](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L23)

Column keys of the left bank, e.g. ["a","b","c","d","e"].

***

### reservedRows?

> `optional` **reservedRows?**: `number`[]

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:28](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L28)

Rows the solver must leave empty — a mounting hole, a pre-wired area.

***

### rightColumns

> **rightColumns**: `string`[]

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:25](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L25)

Column keys of the right bank, e.g. ["f","g","h","i","j"].

***

### rows

> **rows**: `number`

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:21](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L21)

Terminal rows, 1-based. Half-size boards have 30, full-size 63.
