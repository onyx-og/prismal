# Function: gridLayout()

> **gridLayout**\<`TNode`\>(`options?`): [`LayoutStrategy`](../type-aliases/LayoutStrategy.md)\<`TNode`\>

Defined in: packages/react/src/components/Canvas/core/layout.ts:149

gridLayout

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](../interfaces/DiagramNode.md)\<`unknown`\>

## Parameters

### options?

`GridLayoutOptions` = `{}`

## Returns

[`LayoutStrategy`](../type-aliases/LayoutStrategy.md)\<`TNode`\>

## Description

Wraps nodes into a plain grid in id order. No edges are consulted, so it works on
graphs `layeredLayout` cannot reason about — an undirected netlist has no roots and no direction.
It will not produce a *meaningful* arrangement there, just a legible starting one.
