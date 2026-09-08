# Function: NodeEditor()

> **NodeEditor**\<`TNode`, `TCtx`\>(`props`): `Element` \| `null`

Defined in: [packages/react/src/components/Canvas/core/NodeEditor.tsx:71](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodeEditor.tsx#L71)

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](../interfaces/DiagramNode.md)\<`unknown`\>

### TCtx

`TCtx`

## Parameters

### props

[`NodeEditorProps`](../interfaces/NodeEditorProps.md)\<`TNode`, `TCtx`\>

## Returns

`Element` \| `null`

## Component

NodeEditor

## Description

A standalone Modal editor for a single Canvas node — a "Basic" tab for its name plus
whatever extra fields its kind declares, a "Data" tab exposing its `data` payload as text fields,
and (when wired up with `nodes`/`connectors`/`onAddConnector`/`onRemoveConnector`) a "Connections"
tab listing the connectors touching this node with controls to add or remove one. Each tab acts
independently and the modal stays open after a submit, so any tab can still be edited. Exported on
its own so it's reusable outside Canvas (e.g. driven by an external selection list rather than
Canvas's built-in NodeInspector).
