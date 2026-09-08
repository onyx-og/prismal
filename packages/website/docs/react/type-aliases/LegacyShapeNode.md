# ~~Type Alias: LegacyShapeNode\<TNode\>~~

> **LegacyShapeNode**\<`TNode`\> = `TNode` *extends* [`DiagramNode`](../interfaces/DiagramNode.md) ? `Omit`\<`TNode`, `"kind"`\> & `object` : `never`

Defined in: packages/react/src/components/Canvas/core/types.ts:126

A node as authored before nodes discriminated on `kind`. Distributive, so each member of a preset's
union keeps its own extras (a Loop's `mode`, a Rectangle's `variant`) alongside the legacy `shape`.

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](../interfaces/DiagramNode.md)

## Deprecated

`shape` was renamed to `kind`. Accepted as Canvas input for one release — Canvas
normalizes it away at the prop boundary, so anything handed back through `onNodesChange` is
already `kind`-shaped.
