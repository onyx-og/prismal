# Interface: CanvasPreset\<TNode, TCtx\>

Defined in: [packages/react/src/components/Canvas/core/preset.ts:12](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/preset.ts#L12)

## Description

Everything that makes `Canvas` behave as one particular kind of diagram, in a single
object. `Diagram` and `Schematic` are each just `Canvas` bound to one of these — and `Canvas`'s own
defaults come from the same object, so a preset and its named component cannot drift apart.

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](DiagramNode.md) = [`DiagramNode`](DiagramNode.md)

### TCtx

`TCtx` = `unknown`

## Properties

### contextFor?

> `optional` **contextFor?**: (`orientation`) => `TCtx`

Defined in: [packages/react/src/components/Canvas/core/preset.ts:25](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/preset.ts#L25)

Derives the render context from Canvas's `orientation` prop, for presets that care about it.
Falls back to `defaultContext`.

#### Parameters

##### orientation

`string` \| `undefined`

#### Returns

`TCtx`

***

### defaultContext

> **defaultContext**: `TCtx`

Defined in: [packages/react/src/components/Canvas/core/preset.ts:20](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/preset.ts#L20)

The render context handed to every kind callback when the caller doesn't supply one.

***

### defaultLayout?

> `optional` **defaultLayout?**: (`options`) => [`LayoutStrategy`](../type-aliases/LayoutStrategy.md)\<`TNode`\>

Defined in: [packages/react/src/components/Canvas/core/preset.ts:17](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/preset.ts#L17)

Builds this preset's arrangement when `autoLayout` is `true` or an options object. Omit for presets with no sensible automatic layout.

#### Parameters

##### options

[`AutoLayoutOptions`](AutoLayoutOptions.md)

#### Returns

[`LayoutStrategy`](../type-aliases/LayoutStrategy.md)\<`TNode`\>

***

### paletteEntries

> **paletteEntries**: `PaletteEntry`\<`unknown`, `TNode`\>[]

Defined in: [packages/react/src/components/Canvas/core/preset.ts:18](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/preset.ts#L18)

***

### registry

> **registry**: [`NodeRegistry`](../type-aliases/NodeRegistry.md)\<`TNode`, `TCtx`\>

Defined in: [packages/react/src/components/Canvas/core/preset.ts:13](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/preset.ts#L13)

***

### router

> **router**: [`EdgeRouter`](../type-aliases/EdgeRouter.md)\<`TNode`\>

Defined in: [packages/react/src/components/Canvas/core/preset.ts:15](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/preset.ts#L15)

How every edge is drawn.

***

### variant

> **variant**: `string`

Defined in: [packages/react/src/components/Canvas/core/preset.ts:27](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/preset.ts#L27)

CSS modifier suffix — `prismal-canvas-<variant>`.
