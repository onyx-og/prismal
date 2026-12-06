# Interface: SolveOptions

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:116](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L116)

## Properties

### bridgeIcPins?

> `optional` **bridgeIcPins?**: `boolean`

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:127](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L127)

Give each net its own row and join a multi-pin part's pin rows to them with jumpers, instead
of letting the net share the pin's own row. Defaults to true — it costs jumpers but keeps the
rows around an IC free, which is what a hand-built board does.

***

### gapRows?

> `optional` **gapRows?**: `number`

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:119](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L119)

Blank rows left between placement groups. Defaults to 1.

***

### railColors?

> `optional` **railColors?**: `Record`\<[`RailPolarity`](../type-aliases/RailPolarity.md), `string`\>

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:128](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L128)

***

### spec?

> `optional` **spec?**: [`BreadboardSpec`](BreadboardSpec.md)

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:117](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L117)

***

### startRow?

> `optional` **startRow?**: `number`

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:121](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L121)

First row to place into. Defaults to 1.
