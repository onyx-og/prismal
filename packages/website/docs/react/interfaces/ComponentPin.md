# Interface: ComponentPin

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:32](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L32)

## Description

One terminal of a component. Note there is no `netId` here: `Net.pins` is the single
source of truth for connectivity, and the reverse index is derived on demand by `indexNetsByPin`.
Storing it on both sides would let them disagree after any edit.

## Properties

### id

> **id**: `string`

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:34](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L34)

Stable within its component — this is the `pointId` a `ConnectorEndpoint` refers to.

***

### label

> **label**: `string`

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:36](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L36)

Silkscreen name: "1".."14", "A"/"K", "ADJ"/"OUT"/"IN".

***

### offset?

> `optional` **offset?**: `number`

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:41](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L41)

Position along that side, 0-1. Auto-distributed among same-side pins when omitted.

***

### role?

> `optional` **role?**: [`PinRole`](../type-aliases/PinRole.md)

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:37](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L37)

***

### seat?

> `optional` **seat?**: `number`

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:46](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L46)

Physical seat on the package, 0-based, counted along the footprint's `leadSpan`. Defaults to
the pin's index in `pins`. This — not `id` — is what the breadboard solver places on a row.

***

### side

> **side**: [`ConnectionPointSide`](../type-aliases/ConnectionPointSide.md)

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:39](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L39)

Which side of the symbol the pin's stub leaves from.
