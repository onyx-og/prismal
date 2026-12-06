# Function: resolvePorts()

> **resolvePorts**\<`TNode`, `TCtx`\>(`registry`, `node`, `ctx`): [`ConnectionPoint`](../interfaces/ConnectionPoint.md)[]

Defined in: [packages/react/src/components/Canvas/core/registry.ts:83](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L83)

A node's connection points: its own `ports` override if it has one, else its kind's. Empty when the node isn't `connectable`.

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

[`ConnectionPoint`](../interfaces/ConnectionPoint.md)[]
