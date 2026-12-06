# Function: resolvePort()

> **resolvePort**\<`TNode`, `TCtx`\>(`registry`, `node`, `pointId`, `ctx`): [`ConnectionPoint`](../interfaces/ConnectionPoint.md) \| `undefined`

Defined in: [packages/react/src/components/Canvas/core/registry.ts:93](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L93)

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
