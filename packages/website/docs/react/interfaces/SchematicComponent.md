# Interface: SchematicComponent\<TData\>

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:79](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L79)

## Description

A part on a schematic. `pins` is the domain model; the engine's `ports` are derived
from it by the kind's `ports()` callback — never set `ports` on a schematic component directly, or
the two will fork.

## Extends

- [`DiagramNode`](DiagramNode.md)\<`TData`\>

## Type Parameters

### TData

`TData` = `unknown`

## Properties

### color?

> `optional` **color?**: `string`

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:99](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L99)

Symbol tint, and the colour this part gets in the breadboard table.

***

### connectable?

> `optional` **connectable?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/types.ts:70](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L70)

Whether this node's connection points are shown and usable.

#### Inherited from

[`DiagramNode`](DiagramNode.md).[`connectable`](DiagramNode.md#connectable)

***

### data

> **data**: `TData`

Defined in: [packages/react/src/components/Canvas/core/types.ts:57](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L57)

Arbitrary consumer-defined payload carried by the node.

#### Inherited from

[`DiagramNode`](DiagramNode.md).[`data`](DiagramNode.md#data)

***

### deletable?

> `optional` **deletable?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/types.ts:71](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L71)

#### Inherited from

[`DiagramNode`](DiagramNode.md).[`deletable`](DiagramNode.md#deletable)

***

### designator

> **designator**: `string`

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:82](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L82)

Reference designator: R1, C3, U1. Unique within a schematic.

***

### draggable?

> `optional` **draggable?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/types.ts:66](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L66)

#### Inherited from

[`DiagramNode`](DiagramNode.md).[`draggable`](DiagramNode.md#draggable)

***

### footprint?

> `optional` **footprint?**: [`BreadboardFootprint`](BreadboardFootprint.md)

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:86](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L86)

***

### height

> **height**: `number`

Defined in: [packages/react/src/components/Canvas/core/types.ts:59](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L59)

#### Inherited from

[`DiagramNode`](DiagramNode.md).[`height`](DiagramNode.md#height)

***

### id

> **id**: `string`

Defined in: [packages/react/src/components/Canvas/core/types.ts:51](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L51)

#### Inherited from

[`DiagramNode`](DiagramNode.md).[`id`](DiagramNode.md#id)

***

### isDragging?

> `optional` **isDragging?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/types.ts:65](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L65)

#### Inherited from

[`DiagramNode`](DiagramNode.md).[`isDragging`](DiagramNode.md#isdragging)

***

### isSelected?

> `optional` **isSelected?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/types.ts:68](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L68)

#### Inherited from

[`DiagramNode`](DiagramNode.md).[`isSelected`](DiagramNode.md#isselected)

***

### kind

> **kind**: [`SchematicKind`](../type-aliases/SchematicKind.md)

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:80](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L80)

Selects this node's `NodeKindDefinition` from the registry.

#### Overrides

[`DiagramNode`](DiagramNode.md).[`kind`](DiagramNode.md#kind)

***

### name

> **name**: `string`

Defined in: [packages/react/src/components/Canvas/core/types.ts:54](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L54)

#### Inherited from

[`DiagramNode`](DiagramNode.md).[`name`](DiagramNode.md#name)

***

### pins

> **pins**: [`ComponentPin`](ComponentPin.md)[]

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:85](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L85)

***

### ports?

> `optional` **ports?**: [`ConnectionPoint`](ConnectionPoint.md)[]

Defined in: [packages/react/src/components/Canvas/core/types.ts:64](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L64)

Per-instance connection points. When set, the kind's `ports()` is not called — the escape hatch
for a one-off pin arrangement that doesn't warrant its own kind.

#### Inherited from

[`DiagramNode`](DiagramNode.md).[`ports`](DiagramNode.md#ports)

***

### position

> **position**: [`Point`](Point.md)

Defined in: [packages/react/src/components/Canvas/core/types.ts:55](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L55)

#### Inherited from

[`DiagramNode`](DiagramNode.md).[`position`](DiagramNode.md#position)

***

### rotation?

> `optional` **rotation?**: [`ShapeRotation`](../type-aliases/ShapeRotation.md)

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:97](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L97)

Quarter-turns clockwise applied to both the symbol and its pins, so a two-terminal part can
stand vertically without redeclaring which side each pin is on.

A schematic rotates per *part* — unlike a flowchart, where one `orientation` turns every
rotation-aware node at once, because a circuit has no single direction of flow.

Rotating swaps the part's effective footprint: give a vertical part a tall `width`/`height`
box, since the box is not rotated with it.

***

### selectable?

> `optional` **selectable?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/types.ts:67](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L67)

#### Inherited from

[`DiagramNode`](DiagramNode.md).[`selectable`](DiagramNode.md#selectable)

***

### value?

> `optional` **value?**: `string`

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:84](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L84)

Printed value: "240R", "100nF", "LM317".

***

### width

> **width**: `number`

Defined in: [packages/react/src/components/Canvas/core/types.ts:58](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L58)

#### Inherited from

[`DiagramNode`](DiagramNode.md).[`width`](DiagramNode.md#width)

***

### zIndex?

> `optional` **zIndex?**: `number`

Defined in: [packages/react/src/components/Canvas/core/types.ts:72](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L72)

#### Inherited from

[`DiagramNode`](DiagramNode.md).[`zIndex`](DiagramNode.md#zindex)
