# Interface: RectangleNode\<TData\>

Defined in: [packages/react/src/components/Canvas/flowchart/types.ts:25](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/flowchart/types.ts#L25)

## Extends

- `FlowchartBase`\<`TData`\>

## Type Parameters

### TData

`TData` = `unknown`

## Properties

### borderRadius?

> `optional` **borderRadius?**: `number`

Defined in: [packages/react/src/components/Canvas/flowchart/types.ts:29](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/flowchart/types.ts#L29)

Overrides the corner radius implied by `variant`, in px.

***

### connectable?

> `optional` **connectable?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/types.ts:70](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L70)

Whether this node's connection points are shown and usable.

#### Inherited from

`FlowchartBase.connectable`

***

### data

> **data**: `TData`

Defined in: [packages/react/src/components/Canvas/core/types.ts:57](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L57)

Arbitrary consumer-defined payload carried by the node.

#### Inherited from

`FlowchartBase.data`

***

### deletable?

> `optional` **deletable?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/types.ts:71](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L71)

#### Inherited from

`FlowchartBase.deletable`

***

### draggable?

> `optional` **draggable?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/types.ts:66](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L66)

#### Inherited from

`FlowchartBase.draggable`

***

### height

> **height**: `number`

Defined in: [packages/react/src/components/Canvas/core/types.ts:59](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L59)

#### Inherited from

`FlowchartBase.height`

***

### id

> **id**: `string`

Defined in: [packages/react/src/components/Canvas/core/types.ts:51](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L51)

#### Inherited from

`FlowchartBase.id`

***

### isDragging?

> `optional` **isDragging?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/types.ts:65](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L65)

#### Inherited from

`FlowchartBase.isDragging`

***

### isSelected?

> `optional` **isSelected?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/types.ts:68](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L68)

#### Inherited from

`FlowchartBase.isSelected`

***

### kind

> **kind**: `"rectangle"`

Defined in: [packages/react/src/components/Canvas/flowchart/types.ts:26](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/flowchart/types.ts#L26)

#### Overrides

`FlowchartBase.kind`

***

### name

> **name**: `string`

Defined in: [packages/react/src/components/Canvas/core/types.ts:54](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L54)

#### Inherited from

`FlowchartBase.name`

***

### ports?

> `optional` **ports?**: [`ConnectionPoint`](ConnectionPoint.md)[]

Defined in: [packages/react/src/components/Canvas/core/types.ts:64](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L64)

Per-instance connection points. When set, the kind's `ports()` is not called — the escape hatch
for a one-off pin arrangement that doesn't warrant its own kind.

#### Inherited from

`FlowchartBase.ports`

***

### position

> **position**: [`Point`](Point.md)

Defined in: [packages/react/src/components/Canvas/core/types.ts:55](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L55)

#### Inherited from

`FlowchartBase.position`

***

### rotation?

> `optional` **rotation?**: [`ShapeRotation`](../type-aliases/ShapeRotation.md)

Defined in: [packages/react/src/components/Canvas/flowchart/types.ts:16](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/flowchart/types.ts#L16)

Rotates this node's ports (and, for the kinds that draw one, its glyph) from the kind's own
authored default. Left unset, the diagram picks it from its `orientation` — set it only to
override that per-node.

#### Inherited from

`FlowchartBase.rotation`

***

### selectable?

> `optional` **selectable?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/types.ts:67](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L67)

#### Inherited from

`FlowchartBase.selectable`

***

### variant?

> `optional` **variant?**: [`RectangleVariant`](../type-aliases/RectangleVariant.md)

Defined in: [packages/react/src/components/Canvas/flowchart/types.ts:27](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/flowchart/types.ts#L27)

***

### width

> **width**: `number`

Defined in: [packages/react/src/components/Canvas/core/types.ts:58](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L58)

#### Inherited from

`FlowchartBase.width`

***

### zIndex?

> `optional` **zIndex?**: `number`

Defined in: [packages/react/src/components/Canvas/core/types.ts:72](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L72)

#### Inherited from

`FlowchartBase.zIndex`
