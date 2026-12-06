# Function: resolveRotation()

> **resolveRotation**\<`TNode`, `TCtx`\>(`registry`, `node`, `ctx`): [`ShapeRotation`](../type-aliases/ShapeRotation.md)

Defined in: [packages/react/src/components/Canvas/core/registry.ts:102](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L102)

A node's effective rotation, or 0 for kinds that don't rotate.

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](../interfaces/DiagramNode.md)\<`unknown`\>

### TCtx

`TCtx`

## Parameters

### registry

[`NodeRegistry`](../type-aliases/NodeRegistry.md)\<`TNode`, `TCtx`\>

### node

`TNode`

### ctx

`TCtx`

## Returns

[`ShapeRotation`](../type-aliases/ShapeRotation.md)
