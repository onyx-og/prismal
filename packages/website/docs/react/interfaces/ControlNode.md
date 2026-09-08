# Interface: ControlNode\<TData\>

Defined in: packages/react/src/components/Canvas/flowchart/types.ts:33

A branching / decision node, e.g. an "if" — one input, two outputs.

## Extends

- `FlowchartBase`\<`TData`\>

## Type Parameters

### TData

`TData` = `unknown`

## Properties

### branches?

> `optional` **branches?**: \[`string`, `string`\]

Defined in: packages/react/src/components/Canvas/flowchart/types.ts:36

Labels for the two outputs, in [truthy, falsy] order. Defaults to ["Yes", "No"].

***

### connectable?

> `optional` **connectable?**: `boolean`

Defined in: packages/react/src/components/Canvas/core/types.ts:70

Whether this node's connection points are shown and usable.

#### Inherited from

`FlowchartBase.connectable`

***

### data

> **data**: `TData`

Defined in: packages/react/src/components/Canvas/core/types.ts:57

Arbitrary consumer-defined payload carried by the node.

#### Inherited from

`FlowchartBase.data`

***

### deletable?

> `optional` **deletable?**: `boolean`

Defined in: packages/react/src/components/Canvas/core/types.ts:71

#### Inherited from

`FlowchartBase.deletable`

***

### draggable?

> `optional` **draggable?**: `boolean`

Defined in: packages/react/src/components/Canvas/core/types.ts:66

#### Inherited from

`FlowchartBase.draggable`

***

### height

> **height**: `number`

Defined in: packages/react/src/components/Canvas/core/types.ts:59

#### Inherited from

`FlowchartBase.height`

***

### id

> **id**: `string`

Defined in: packages/react/src/components/Canvas/core/types.ts:51

#### Inherited from

`FlowchartBase.id`

***

### isDragging?

> `optional` **isDragging?**: `boolean`

Defined in: packages/react/src/components/Canvas/core/types.ts:65

#### Inherited from

`FlowchartBase.isDragging`

***

### isSelected?

> `optional` **isSelected?**: `boolean`

Defined in: packages/react/src/components/Canvas/core/types.ts:68

#### Inherited from

`FlowchartBase.isSelected`

***

### kind

> **kind**: `"control"`

Defined in: packages/react/src/components/Canvas/flowchart/types.ts:34

#### Overrides

`FlowchartBase.kind`

***

### name

> **name**: `string`

Defined in: packages/react/src/components/Canvas/core/types.ts:54

#### Inherited from

`FlowchartBase.name`

***

### ports?

> `optional` **ports?**: [`ConnectionPoint`](ConnectionPoint.md)[]

Defined in: packages/react/src/components/Canvas/core/types.ts:64

Per-instance connection points. When set, the kind's `ports()` is not called — the escape hatch
for a one-off pin arrangement that doesn't warrant its own kind.

#### Inherited from

`FlowchartBase.ports`

***

### position

> **position**: [`Point`](Point.md)

Defined in: packages/react/src/components/Canvas/core/types.ts:55

#### Inherited from

`FlowchartBase.position`

***

### rotation?

> `optional` **rotation?**: [`ShapeRotation`](../type-aliases/ShapeRotation.md)

Defined in: packages/react/src/components/Canvas/flowchart/types.ts:16

Rotates this node's ports (and, for the kinds that draw one, its glyph) from the kind's own
authored default. Left unset, the diagram picks it from its `orientation` — set it only to
override that per-node.

#### Inherited from

`FlowchartBase.rotation`

***

### selectable?

> `optional` **selectable?**: `boolean`

Defined in: packages/react/src/components/Canvas/core/types.ts:67

#### Inherited from

`FlowchartBase.selectable`

***

### width

> **width**: `number`

Defined in: packages/react/src/components/Canvas/core/types.ts:58

#### Inherited from

`FlowchartBase.width`

***

### zIndex?

> `optional` **zIndex?**: `number`

Defined in: packages/react/src/components/Canvas/core/types.ts:72

#### Inherited from

`FlowchartBase.zIndex`
