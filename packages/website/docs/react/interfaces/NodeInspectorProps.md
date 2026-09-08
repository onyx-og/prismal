# Interface: NodeInspectorProps\<TNode, TCtx\>

Defined in: [packages/react/src/components/Canvas/core/NodeInspector.tsx:7](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeInspector.tsx#L7)

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](DiagramNode.md) = [`DiagramNode`](DiagramNode.md)

### TCtx

`TCtx` = `unknown`

## Properties

### className?

> `optional` **className?**: `string`

Defined in: [packages/react/src/components/Canvas/core/NodeInspector.tsx:12](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeInspector.tsx#L12)

***

### ctx

> **ctx**: `TCtx`

Defined in: [packages/react/src/components/Canvas/core/NodeInspector.tsx:10](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeInspector.tsx#L10)

***

### node

> **node**: `TNode`

Defined in: [packages/react/src/components/Canvas/core/NodeInspector.tsx:8](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeInspector.tsx#L8)

***

### onEdit?

> `optional` **onEdit?**: () => `void`

Defined in: [packages/react/src/components/Canvas/core/NodeInspector.tsx:11](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeInspector.tsx#L11)

#### Returns

`void`

***

### registry

> **registry**: [`NodeRegistry`](../type-aliases/NodeRegistry.md)\<`TNode`, `TCtx`\>

Defined in: [packages/react/src/components/Canvas/core/NodeInspector.tsx:9](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeInspector.tsx#L9)
