# Interface: EdgeRouteRequest\<TNode\>

Defined in: [packages/react/src/components/Canvas/core/routing.ts:12](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/routing.ts#L12)

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](DiagramNode.md) = [`DiagramNode`](DiagramNode.md)

## Properties

### connector?

> `optional` **connector?**: [`Connector`](Connector.md)

Defined in: [packages/react/src/components/Canvas/core/routing.ts:16](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/routing.ts#L16)

Absent while a connection is still being dragged.

***

### from

> **from**: `RoutedEndpoint`\<`TNode`\>

Defined in: [packages/react/src/components/Canvas/core/routing.ts:13](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/routing.ts#L13)

***

### nodes

> **nodes**: readonly `TNode`[]

Defined in: [packages/react/src/components/Canvas/core/routing.ts:18](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/routing.ts#L18)

Every node on the canvas, for routers that avoid obstacles. Treat as read-only.

***

### to

> **to**: `RoutedEndpoint`\<`TNode`\>

Defined in: [packages/react/src/components/Canvas/core/routing.ts:14](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/routing.ts#L14)
