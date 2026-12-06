# Interface: NodeKindDefinition\<TNode, TCtx\>

Defined in: [packages/react/src/components/Canvas/core/registry.ts:42](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L42)

## Description

Everything the engine needs to know about one kind of node, in one place. This
replaces the four parallel `Record<NodeShape, …>` tables the flowchart used to keep in sync
(renderers, ports, rotation defaults, inspector labels) — adding a kind is now adding one entry.

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](DiagramNode.md) = [`DiagramNode`](DiagramNode.md)

### TCtx

`TCtx` = `unknown`

## Properties

### decorate?

> `optional` **decorate?**: `FC`\<[`NodeShapeProps`](NodeShapeProps.md)\<`TNode`, `TCtx`\>\>

Defined in: [packages/react/src/components/Canvas/core/registry.ts:59](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L59)

Extra SVG drawn after the label — a sublabel, a badge, a polarity mark.

***

### fields?

> `optional` **fields?**: [`NodeFieldDefinition`](NodeFieldDefinition.md)\<`TNode`\>[]

Defined in: [packages/react/src/components/Canvas/core/registry.ts:63](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L63)

Extra fields for `NodeEditor`'s Basic tab.

***

### inspect?

> `optional` **inspect?**: (`node`, `ctx`) => [`InspectorRow`](InspectorRow.md)[]

Defined in: [packages/react/src/components/Canvas/core/registry.ts:61](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L61)

Extra rows for `NodeInspector`, after the built-in Kind row and before Position.

#### Parameters

##### node

`TNode`

##### ctx

`TCtx`

#### Returns

[`InspectorRow`](InspectorRow.md)[]

***

### kind

> **kind**: `string`

Defined in: [packages/react/src/components/Canvas/core/registry.ts:44](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L44)

Must equal this entry's key in the registry.

***

### label

> **label**: `string`

Defined in: [packages/react/src/components/Canvas/core/registry.ts:46](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L46)

Human-readable name, shown as `NodeInspector`'s "Kind" row.

***

### labelPosition?

> `optional` **labelPosition?**: (`node`, `ctx`) => [`Point`](Point.md) \| `null`

Defined in: [packages/react/src/components/Canvas/core/registry.ts:57](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L57)

Where the node's name label sits, node-local. Return `null` to suppress the label. Defaults to the node's centre.

#### Parameters

##### node

`TNode`

##### ctx

`TCtx`

#### Returns

[`Point`](Point.md) \| `null`

***

### palette?

> `optional` **palette?**: `Omit`\<`PaletteEntry`\<`unknown`, `TNode`\>, `"id"`\>

Defined in: [packages/react/src/components/Canvas/core/registry.ts:65](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L65)

This kind's entry in the node palette. Omit to keep the kind out of the palette.

***

### ports

> **ports**: (`node`, `ctx`) => [`ConnectionPoint`](ConnectionPoint.md)[]

Defined in: [packages/react/src/components/Canvas/core/registry.ts:53](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L53)

This node's connection points. Called per *instance*, not per kind — so an IC can return 14
points and a resistor 2, which a static per-kind table could never express.

#### Parameters

##### node

`TNode`

##### ctx

`TCtx`

#### Returns

[`ConnectionPoint`](ConnectionPoint.md)[]

***

### render

> **render**: `FC`\<[`NodeShapeProps`](NodeShapeProps.md)\<`TNode`, `TCtx`\>\>

Defined in: [packages/react/src/components/Canvas/core/registry.ts:48](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L48)

The node's SVG body.

***

### rotation?

> `optional` **rotation?**: (`node`, `ctx`) => [`ShapeRotation`](../type-aliases/ShapeRotation.md)

Defined in: [packages/react/src/components/Canvas/core/registry.ts:55](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L55)

This node's effective rotation. Defaults to 0 (no rotation).

#### Parameters

##### node

`TNode`

##### ctx

`TCtx`

#### Returns

[`ShapeRotation`](../type-aliases/ShapeRotation.md)
