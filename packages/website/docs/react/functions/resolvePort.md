# Function: resolvePort()

> **resolvePort**\<`TNode`, `TCtx`\>(`registry`, `node`, `pointId`, `ctx`): [`ConnectionPoint`](../interfaces/ConnectionPoint.md) \| `undefined`

Defined in: packages/react/src/components/Canvas/core/registry.ts:93

One of a node's connection points by id, or undefined.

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

### pointId

`string`

### ctx

`TCtx`

## Returns

[`ConnectionPoint`](../interfaces/ConnectionPoint.md) \| `undefined`
