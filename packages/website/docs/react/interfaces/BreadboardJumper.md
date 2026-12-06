# Interface: BreadboardJumper

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:57](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L57)

## Properties

### color

> **color**: `string`

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:62](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L62)

***

### from

> **from**: [`HoleRef`](HoleRef.md)

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:59](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L59)

***

### id

> **id**: `string`

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:58](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L58)

***

### label?

> `optional` **label?**: `string`

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:69](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L69)

***

### netId

> **netId**: `string`

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:61](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L61)

***

### reason

> **reason**: `"overflow"` \| `"rail"` \| `"bridge"`

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:68](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L68)

- `rail` — joins a pin to a bus strip
- `bridge` — joins a multi-pin part's own pin row to the row its net owns
- `overflow` — joins a net's two row-halves when more than five pins need it

***

### to

> **to**: [`HoleRef`](HoleRef.md)

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:60](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L60)
