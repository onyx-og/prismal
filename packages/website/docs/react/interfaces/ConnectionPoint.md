# Interface: ConnectionPoint

Defined in: packages/react/src/components/Canvas/core/types.ts:22

A fixed connection point rendered on a node's boundary.

## Properties

### id

> **id**: `string`

Defined in: packages/react/src/components/Canvas/core/types.ts:23

***

### label?

> `optional` **label?**: `string`

Defined in: packages/react/src/components/Canvas/core/types.ts:28

Optional label rendered next to the point, e.g. "Yes" / "No" on a Control node.

***

### offset?

> `optional` **offset?**: `number`

Defined in: packages/react/src/components/Canvas/core/types.ts:26

Position along the side, 0-1 (0 = start/left/top corner, 1 = end/right/bottom corner). Defaults to 0.5 (centered).

***

### side

> **side**: [`ConnectionPointSide`](../type-aliases/ConnectionPointSide.md)

Defined in: packages/react/src/components/Canvas/core/types.ts:24
