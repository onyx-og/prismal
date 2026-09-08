# Interface: NodeEditorProps\<TNode, TCtx\>

Defined in: [packages/react/src/components/Canvas/core/NodeEditor.tsx:38](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeEditor.tsx#L38)

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](DiagramNode.md) = [`DiagramNode`](DiagramNode.md)

### TCtx

`TCtx` = `unknown`

## Properties

### connectors?

> `optional` **connectors?**: [`Connector`](Connector.md)[]

Defined in: [packages/react/src/components/Canvas/core/NodeEditor.tsx:55](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeEditor.tsx#L55)

All connectors, used to list the ones touching this node on the "Connections" tab.

***

### ctx

> **ctx**: `TCtx`

Defined in: [packages/react/src/components/Canvas/core/NodeEditor.tsx:42](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeEditor.tsx#L42)

***

### dataFields?

> `optional` **dataFields?**: [`NodeDataField`](NodeDataField.md)[]

Defined in: [packages/react/src/components/Canvas/core/NodeEditor.tsx:44](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeEditor.tsx#L44)

Fields rendered as TextInputs on the "Data" tab. Inferred from `node.data`'s primitive fields when omitted.

***

### node

> **node**: `TNode` \| `null`

Defined in: [packages/react/src/components/Canvas/core/NodeEditor.tsx:39](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeEditor.tsx#L39)

***

### nodes?

> `optional` **nodes?**: readonly `TNode`[]

Defined in: [packages/react/src/components/Canvas/core/NodeEditor.tsx:53](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeEditor.tsx#L53)

All nodes in the graph, used to populate the "Connections" tab's target-node picker.
That tab only renders when `nodes`, `connectors`, `onAddConnector`, and `onRemoveConnector`
are all provided — omit any of them to keep NodeEditor to just Basic/Data.

***

### onAddConnector?

> `optional` **onAddConnector?**: (`connector`) => `void`

Defined in: [packages/react/src/components/Canvas/core/NodeEditor.tsx:57](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeEditor.tsx#L57)

Called with a fully-formed connector when "Add connector" is submitted.

#### Parameters

##### connector

[`Connector`](Connector.md)

#### Returns

`void`

***

### onClose?

> `optional` **onClose?**: () => `void`

Defined in: [packages/react/src/components/Canvas/core/NodeEditor.tsx:45](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeEditor.tsx#L45)

#### Returns

`void`

***

### onRemoveConnector?

> `optional` **onRemoveConnector?**: (`connectorId`) => `void`

Defined in: [packages/react/src/components/Canvas/core/NodeEditor.tsx:58](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeEditor.tsx#L58)

#### Parameters

##### connectorId

`string`

#### Returns

`void`

***

### onSubmit

> **onSubmit**: (`node`) => `void`

Defined in: [packages/react/src/components/Canvas/core/NodeEditor.tsx:47](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeEditor.tsx#L47)

Called with the updated node whenever the Basic or Data tab is submitted.

#### Parameters

##### node

`TNode`

#### Returns

`void`

***

### registry

> **registry**: [`NodeRegistry`](../type-aliases/NodeRegistry.md)\<`TNode`, `TCtx`\>

Defined in: [packages/react/src/components/Canvas/core/NodeEditor.tsx:41](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeEditor.tsx#L41)

***

### visible

> **visible**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/NodeEditor.tsx:40](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeEditor.tsx#L40)
