# Function: NodeInspector()

> **NodeInspector**\<`TNode`, `TCtx`\>(`__namedParameters`): `Element`

Defined in: [packages/react/src/components/Canvas/core/NodeInspector.tsx:22](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeInspector.tsx#L22)

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](../interfaces/DiagramNode.md)\<`unknown`\>

### TCtx

`TCtx`

## Parameters

### \_\_namedParameters

[`NodeInspectorProps`](../interfaces/NodeInspectorProps.md)\<`TNode`, `TCtx`\>

## Returns

`Element`

## Component

NodeInspector

## Description

A fieldset-styled summary card for the selected node (inspired by `Card`'s
`type="fieldset"` + `legend`), whose legend hosts the Edit button that opens `NodeEditor`.
Canvas renders this only while exactly one node is selected. The rows between Kind and Position
come from the node's own kind definition, so no kind is named here.
