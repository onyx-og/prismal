# Interface: DiagramNode\<TData\>

Defined in: [packages/react/src/components/Canvas/core/types.ts:50](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L50)

## Description

A node as the engine sees it. Everything kind-specific — a Loop's `mode`, a
resistor's `pins` — lives on the preset's own node type and reaches the engine only through that
kind's registry callbacks, so this stays closed over exactly the fields Canvas itself reads.

## Extended by

- [`SchematicComponent`](SchematicComponent.md)

## Type Parameters

### TData

`TData` = `unknown`

## Properties

### connectable?

> `optional` **connectable?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/types.ts:70](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L70)

Whether this node's connection points are shown and usable.

***

### data

> **data**: `TData`

Defined in: [packages/react/src/components/Canvas/core/types.ts:57](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L57)

Arbitrary consumer-defined payload carried by the node.

***

### deletable?

> `optional` **deletable?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/types.ts:71](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L71)

***

### draggable?

> `optional` **draggable?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/types.ts:66](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L66)

***

### height

> **height**: `number`

Defined in: [packages/react/src/components/Canvas/core/types.ts:59](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L59)

***

### id

> **id**: `string`

Defined in: [packages/react/src/components/Canvas/core/types.ts:51](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L51)

***

### isDragging?

> `optional` **isDragging?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/types.ts:65](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L65)

***

### isSelected?

> `optional` **isSelected?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/types.ts:68](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L68)

***

### kind

> **kind**: `string`

Defined in: [packages/react/src/components/Canvas/core/types.ts:53](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L53)

Selects this node's `NodeKindDefinition` from the registry.

***

### name

> **name**: `string`

Defined in: [packages/react/src/components/Canvas/core/types.ts:54](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L54)

***

### ports?

> `optional` **ports?**: [`ConnectionPoint`](ConnectionPoint.md)[]

Defined in: [packages/react/src/components/Canvas/core/types.ts:64](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L64)

Per-instance connection points. When set, the kind's `ports()` is not called — the escape hatch
for a one-off pin arrangement that doesn't warrant its own kind.

***

### position

> **position**: [`Point`](Point.md)

Defined in: [packages/react/src/components/Canvas/core/types.ts:55](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L55)

***

### selectable?

> `optional` **selectable?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/types.ts:67](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L67)

***

### width

> **width**: `number`

Defined in: [packages/react/src/components/Canvas/core/types.ts:58](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L58)

***

### zIndex?

> `optional` **zIndex?**: `number`

Defined in: [packages/react/src/components/Canvas/core/types.ts:72](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L72)
