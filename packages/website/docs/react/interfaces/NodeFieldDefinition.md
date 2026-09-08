# Interface: NodeFieldDefinition\<TNode\>

Defined in: packages/react/src/components/Canvas/core/registry.ts:24

One extra control on `NodeEditor`'s Basic tab, beyond the `name` field every node has.

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](DiagramNode.md) = [`DiagramNode`](DiagramNode.md)

## Properties

### get?

> `optional` **get?**: (`node`) => `string` \| `number` \| `undefined`

Defined in: packages/react/src/components/Canvas/core/registry.ts:31

Reads the current value off the node. Defaults to `node[key]`.

#### Parameters

##### node

`TNode`

#### Returns

`string` \| `number` \| `undefined`

***

### key

> **key**: `string`

Defined in: packages/react/src/components/Canvas/core/registry.ts:25

***

### label

> **label**: `string`

Defined in: packages/react/src/components/Canvas/core/registry.ts:26

***

### options?

> `optional` **options?**: `object`[]

Defined in: packages/react/src/components/Canvas/core/registry.ts:29

Choices for `valueType: "select"`.

#### label

> **label**: `string`

#### value

> **value**: `string`

***

### set?

> `optional` **set?**: (`node`, `value`) => `TNode`

Defined in: packages/react/src/components/Canvas/core/registry.ts:33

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

Defined in: packages/react/src/components/Canvas/core/registry.ts:27
