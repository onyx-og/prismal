# Function: layeredLayout()

> **layeredLayout**\<`TNode`\>(`options?`): [`LayoutStrategy`](../type-aliases/LayoutStrategy.md)\<`TNode`\>

Defined in: packages/react/src/components/Canvas/core/layout.ts:93

layeredLayout

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](../interfaces/DiagramNode.md)\<`unknown`\>

## Parameters

### options?

[`AutoLayoutOptions`](../interfaces/AutoLayoutOptions.md) = `{}`

## Returns

[`LayoutStrategy`](../type-aliases/LayoutStrategy.md)\<`TNode`\>

## Description

Arranges nodes into layers that follow their connectors (roots first), spreading
layers to fill the canvas and centering each layer's siblings on the cross axis. Assumes a rooted,
broadly acyclic graph — it seeds from nodes with no incoming edge, so it suits a flowchart and not
an undirected netlist.
