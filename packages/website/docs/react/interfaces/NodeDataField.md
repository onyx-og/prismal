# Interface: NodeDataField

Defined in: [packages/react/src/components/Canvas/core/NodeEditor.tsx:12](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeEditor.tsx#L12)

## Properties

### key

> **key**: `string`

Defined in: [packages/react/src/components/Canvas/core/NodeEditor.tsx:14](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeEditor.tsx#L14)

Key into the node's `data` object.

***

### label?

> `optional` **label?**: `string`

Defined in: [packages/react/src/components/Canvas/core/NodeEditor.tsx:15](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeEditor.tsx#L15)

***

### valueType?

> `optional` **valueType?**: `"string"` \| `"number"`

Defined in: [packages/react/src/components/Canvas/core/NodeEditor.tsx:17](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeEditor.tsx#L17)

Coerces the submitted string back to this type when merging into `data`. Defaults to "string".
