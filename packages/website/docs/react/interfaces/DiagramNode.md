# Interface: DiagramNode\<TData\>

Defined in: packages/react/src/components/Canvas/core/types.ts:50

## Description

A node as the engine sees it. Everything kind-specific — a Loop's `mode`, a
resistor's `pins` — lives on the preset's own node type and reaches the engine only through that
kind's registry callbacks, so this stays closed over exactly the fields Canvas itself reads.

## Type Parameters

### TData

`TData` = `unknown`

## Properties

### connectable?

> `optional` **connectable?**: `boolean`

Defined in: packages/react/src/components/Canvas/core/types.ts:70

Whether this node's connection points are shown and usable.

***

### data

> **data**: `TData`

Defined in: packages/react/src/components/Canvas/core/types.ts:57

Arbitrary consumer-defined payload carried by the node.

***

### deletable?

> `optional` **deletable?**: `boolean`

Defined in: packages/react/src/components/Canvas/core/types.ts:71

***

### draggable?

> `optional` **draggable?**: `boolean`

Defined in: packages/react/src/components/Canvas/core/types.ts:66

***

### height

> **height**: `number`

Defined in: packages/react/src/components/Canvas/core/types.ts:59

***

### id

> **id**: `string`

Defined in: packages/react/src/components/Canvas/core/types.ts:51

***

### isDragging?

> `optional` **isDragging?**: `boolean`

Defined in: packages/react/src/components/Canvas/core/types.ts:65

***

### isSelected?

> `optional` **isSelected?**: `boolean`

Defined in: packages/react/src/components/Canvas/core/types.ts:68

***

### kind

> **kind**: `string`

Defined in: packages/react/src/components/Canvas/core/types.ts:53

Selects this node's `NodeKindDefinition` from the registry.

***

### name

> **name**: `string`

Defined in: packages/react/src/components/Canvas/core/types.ts:54

***

### ports?

> `optional` **ports?**: [`ConnectionPoint`](ConnectionPoint.md)[]

Defined in: packages/react/src/components/Canvas/core/types.ts:64

Per-instance connection points. When set, the kind's `ports()` is not called — the escape hatch
for a one-off pin arrangement that doesn't warrant its own kind.

***

### position

> **position**: [`Point`](Point.md)

Defined in: packages/react/src/components/Canvas/core/types.ts:55

***

### selectable?

> `optional` **selectable?**: `boolean`

Defined in: packages/react/src/components/Canvas/core/types.ts:67

***

### width

> **width**: `number`

Defined in: packages/react/src/components/Canvas/core/types.ts:58

***

### zIndex?

> `optional` **zIndex?**: `number`

Defined in: packages/react/src/components/Canvas/core/types.ts:72
