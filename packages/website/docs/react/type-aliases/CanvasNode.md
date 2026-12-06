# ~~Type Alias: CanvasNode\<TData\>~~

> **CanvasNode**\<`TData`\> = [`FlowchartNodeInput`](FlowchartNodeInput.md)\<`TData`\>

Defined in: [packages/react/src/components/Canvas/types.ts:126](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/types.ts#L126)

A flowchart node, in either the current `kind` spelling or the legacy `shape` one.

## Type Parameters

### TData

`TData` = `unknown`

## Deprecated

Nodes discriminate on `kind` now. Use `FlowchartNode` for a flowchart node, or
`DiagramNode` for the engine's own generic node.
