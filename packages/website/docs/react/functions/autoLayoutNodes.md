# ~~Function: autoLayoutNodes()~~

> **autoLayoutNodes**\<`TNode`\>(`nodes`, `connectors`, `size`, `options?`): `TNode`[]

Defined in: [packages/react/src/components/Canvas/core/layout.ts:177](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/layout.ts#L177)

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](../interfaces/DiagramNode.md)\<`unknown`\>

## Parameters

### nodes

`TNode`[]

### connectors

[`Connector`](../interfaces/Connector.md)[]

### size

#### height

`number`

#### width

`number`

### options?

[`AutoLayoutOptions`](../interfaces/AutoLayoutOptions.md) = `{}`

## Returns

`TNode`[]

## Deprecated

Use `layeredLayout(options)({ nodes, connectors, size })`. Kept so existing callers of
the standalone function keep working now that layout is selected by strategy instead.
