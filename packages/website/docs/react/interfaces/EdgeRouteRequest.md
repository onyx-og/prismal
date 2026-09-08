# Interface: EdgeRouteRequest\<TNode\>

Defined in: packages/react/src/components/Canvas/core/routing.ts:12

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](DiagramNode.md) = [`DiagramNode`](DiagramNode.md)

## Properties

### connector?

> `optional` **connector?**: [`Connector`](Connector.md)

Defined in: packages/react/src/components/Canvas/core/routing.ts:16

Absent while a connection is still being dragged.

***

### from

> **from**: `RoutedEndpoint`\<`TNode`\>

Defined in: packages/react/src/components/Canvas/core/routing.ts:13

***

### nodes

> **nodes**: readonly `TNode`[]

Defined in: packages/react/src/components/Canvas/core/routing.ts:18

Every node on the canvas, for routers that avoid obstacles. Treat as read-only.

***

### to

> **to**: `RoutedEndpoint`\<`TNode`\>

Defined in: packages/react/src/components/Canvas/core/routing.ts:14
