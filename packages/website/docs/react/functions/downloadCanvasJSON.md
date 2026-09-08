# Function: downloadCanvasJSON()

> **downloadCanvasJSON**\<`TNode`\>(`nodes`, `connectors`, `filename?`): `void`

Defined in: [packages/react/src/components/Canvas/core/serialize.ts:61](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/serialize.ts#L61)

Triggers a browser download of the diagram as a `.json` file. Browser-only (uses `document`/`URL.createObjectURL`).

## Type Parameters

### TNode

`TNode`

## Parameters

### nodes

`TNode`[]

### connectors

[`Connector`](../interfaces/Connector.md)[]

### filename?

`string` = `"canvas.json"`

## Returns

`void`
