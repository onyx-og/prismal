# ~~Type Alias: CanvasNode\<TData\>~~

> **CanvasNode**\<`TData`\> = [`FlowchartNodeInput`](FlowchartNodeInput.md)\<`TData`\>

Defined in: [packages/react/src/components/Canvas/types.ts:94](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/types.ts#L94)

A flowchart node, in either the current `kind` spelling or the legacy `shape` one.

## Type Parameters

### TData

`TData` = `unknown`

## Deprecated

Nodes discriminate on `kind` now. Use `FlowchartNode` for a flowchart node, or
`DiagramNode` for the engine's own generic node.
