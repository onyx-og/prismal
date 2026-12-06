# Interface: Net

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:12](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L12)

## Description

A set of pins that are electrically one node. A net has no direction — there is no
source and no destination, only pins that are joined — which is why it is its own entity rather
than a `Connector`. Connectors are a *rendering projection* of a net (see `netToConnectors`).

## Properties

### color?

> `optional` **color?**: `string`

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:21](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L21)

Rendering hint only — wire colour on the canvas and in the breadboard table.

***

### id

> **id**: `string`

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:13](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L13)

***

### name

> **name**: `string`

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:15](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L15)

Display name — GND, VIN, U1_OUT. This is the token the breadboard table prints.

***

### pins

> **pins**: [`ConnectorEndpoint`](ConnectorEndpoint.md)[]

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:17](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L17)

Every pin joined by this net. Order carries no meaning.

***

### rail?

> `optional` **rail?**: [`RailPolarity`](../type-aliases/RailPolarity.md)

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:19](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L19)

Set on nets that must land on a bus strip instead of a terminal row.
