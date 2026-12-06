# Interface: NodeFieldDefinition\<TNode\>

Defined in: [packages/react/src/components/Canvas/core/registry.ts:24](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L24)

One extra control on `NodeEditor`'s Basic tab, beyond the `name` field every node has.

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](DiagramNode.md) = [`DiagramNode`](DiagramNode.md)

## Properties

### get?

> `optional` **get?**: (`node`) => `string` \| `number` \| `undefined`

Defined in: [packages/react/src/components/Canvas/core/registry.ts:31](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L31)

Reads the current value off the node. Defaults to `node[key]`.

#### Parameters

##### node

`TNode`

#### Returns

`string` \| `number` \| `undefined`

***

### key

> **key**: `string`

Defined in: [packages/react/src/components/Canvas/core/registry.ts:25](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L25)

***

### label

> **label**: `string`

Defined in: [packages/react/src/components/Canvas/core/registry.ts:26](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L26)

***

### options?

> `optional` **options?**: `object`[]

Defined in: [packages/react/src/components/Canvas/core/registry.ts:29](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L29)

Choices for `valueType: "select"`.

#### label

> **label**: `string`

#### value

> **value**: `string`

***

### set?

> `optional` **set?**: (`node`, `value`) => `TNode`

Defined in: [packages/react/src/components/Canvas/core/registry.ts:33](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L33)

Returns the patched node. Defaults to `{ ...node, [key]: value }`.

#### Parameters

##### node

`TNode`

##### value

`string`

#### Returns

`TNode`

***

### valueType?

> `optional` **valueType?**: `"string"` \| `"number"` \| `"select"`

Defined in: [packages/react/src/components/Canvas/core/registry.ts:27](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L27)
