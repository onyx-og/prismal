# Type Alias: EdgeRouter\<TNode\>

> **EdgeRouter**\<`TNode`\> = (`request`) => [`EdgeRoute`](../interfaces/EdgeRoute.md)

Defined in: packages/react/src/components/Canvas/core/routing.ts:32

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
