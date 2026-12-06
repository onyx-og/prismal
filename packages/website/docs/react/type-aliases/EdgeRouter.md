# Type Alias: EdgeRouter\<TNode\>

> **EdgeRouter**\<`TNode`\> = (`request`) => [`EdgeRoute`](../interfaces/EdgeRoute.md)

Defined in: [packages/react/src/components/Canvas/core/routing.ts:32](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/routing.ts#L32)

Turns a pair of endpoints into a drawable path. Swapping one of these is how a preset changes the
look of every edge at once — the flowchart curves, the schematic turns square corners.

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](../interfaces/DiagramNode.md) = [`DiagramNode`](../interfaces/DiagramNode.md)

## Parameters

### request

[`EdgeRouteRequest`](../interfaces/EdgeRouteRequest.md)\<`TNode`\>

## Returns

[`EdgeRoute`](../interfaces/EdgeRoute.md)
