# Type Alias: LayoutStrategy\<TNode\>

> **LayoutStrategy**\<`TNode`\> = (`request`) => `TNode`[]

Defined in: [packages/react/src/components/Canvas/core/layout.ts:15](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/layout.ts#L15)

Arranges nodes. Pure and total: a strategy that cannot lay a graph out returns `nodes` unchanged
rather than throwing, so a bad graph degrades to "not arranged" instead of an unmounted canvas.

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](../interfaces/DiagramNode.md) = [`DiagramNode`](../interfaces/DiagramNode.md)

## Parameters

### request

[`LayoutRequest`](../interfaces/LayoutRequest.md)\<`TNode`\>

## Returns

`TNode`[]
