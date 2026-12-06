# Function: useAutoLayout()

> **useAutoLayout**\<`TNode`\>(`containerRef`, `nodes`, `connectors`, `onNodesChange`, `options?`): `void`

Defined in: [packages/react/src/components/Canvas/core/layout.ts:202](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/layout.ts#L202)

useAutoLayout

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](../interfaces/DiagramNode.md)\<`unknown`\>

## Parameters

### containerRef

`RefObject`\<`Element` \| `null`\>

### nodes

`TNode`[]

### connectors

[`Connector`](../interfaces/Connector.md)[]

### onNodesChange

(`nodes`) => `void`

### options?

[`UseAutoLayoutOptions`](../interfaces/UseAutoLayoutOptions.md)\<`TNode`\> = `{}`

## Returns

`void`

## Description

Keeps a node graph auto-arranged and responsive: it re-runs the layout strategy
whenever the container resizes or the graph's structure changes (nodes/connectors added or
removed), but not on every position tweak from a manual drag — so it does not fight the user.
