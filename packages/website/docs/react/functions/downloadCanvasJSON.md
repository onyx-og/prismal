# Function: downloadCanvasJSON()

> **downloadCanvasJSON**\<`TNode`\>(`nodes`, `connectors`, `filename?`): `void`

Defined in: [packages/react/src/components/Canvas/core/serialize.ts:61](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/serialize.ts#L61)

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
