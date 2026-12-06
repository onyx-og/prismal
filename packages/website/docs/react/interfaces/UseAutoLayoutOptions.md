# Interface: UseAutoLayoutOptions\<TNode\>

Defined in: [packages/react/src/components/Canvas/core/layout.ts:184](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/layout.ts#L184)

## Extends

- [`AutoLayoutOptions`](AutoLayoutOptions.md)

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](DiagramNode.md) = [`DiagramNode`](DiagramNode.md)

## Properties

### direction?

> `optional` **direction?**: `"horizontal"` \| `"vertical"`

Defined in: [packages/react/src/components/Canvas/core/layout.ts:19](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/layout.ts#L19)

Axis the graph flows along. Perpendicular siblings are centered on the cross axis. Defaults to "vertical".

#### Inherited from

[`AutoLayoutOptions`](AutoLayoutOptions.md).[`direction`](AutoLayoutOptions.md#direction)

***

### enabled?

> `optional` **enabled?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/layout.ts:186](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/layout.ts#L186)

Set false to disable without unmounting the hook. Defaults to true.

***

### layerSpacing?

> `optional` **layerSpacing?**: `number`

Defined in: [packages/react/src/components/Canvas/core/layout.ts:23](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/layout.ts#L23)

Minimum gap between layers along the flow axis, in px — layers spread further apart on a larger canvas.

#### Inherited from

[`AutoLayoutOptions`](AutoLayoutOptions.md).[`layerSpacing`](AutoLayoutOptions.md#layerspacing)

***

### nodeSpacing?

> `optional` **nodeSpacing?**: `number`

Defined in: [packages/react/src/components/Canvas/core/layout.ts:21](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/layout.ts#L21)

Minimum gap between sibling nodes on the cross axis, in px.

#### Inherited from

[`AutoLayoutOptions`](AutoLayoutOptions.md).[`nodeSpacing`](AutoLayoutOptions.md#nodespacing)

***

### padding?

> `optional` **padding?**: `number`

Defined in: [packages/react/src/components/Canvas/core/layout.ts:25](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/layout.ts#L25)

Outer margin kept clear around the canvas edges, in px.

#### Inherited from

[`AutoLayoutOptions`](AutoLayoutOptions.md).[`padding`](AutoLayoutOptions.md#padding)

***

### signature?

> `optional` **signature?**: `string`

Defined in: [packages/react/src/components/Canvas/core/layout.ts:193](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/layout.ts#L193)

Anything else that should force a re-layout when it changes — a preset folds its registry
identity in here, so swapping registries (and therefore port topology) re-runs the layout.

***

### strategy?

> `optional` **strategy?**: [`LayoutStrategy`](../type-aliases/LayoutStrategy.md)\<`TNode`\>

Defined in: [packages/react/src/components/Canvas/core/layout.ts:188](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/layout.ts#L188)

The arrangement to apply. Defaults to `layeredLayout` with the options given alongside.
