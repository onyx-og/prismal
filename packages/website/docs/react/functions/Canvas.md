# Function: Canvas()

> **Canvas**\<`TNode`, `TCtx`\>(`props`): `Element`

Defined in: [packages/react/src/components/Canvas/index.tsx:114](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L114)

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](../interfaces/DiagramNode.md)\<`unknown`\> = [`FlowchartNode`](../type-aliases/FlowchartNode.md)\<`any`\>

### TCtx

`TCtx` = [`FlowchartContext`](../interfaces/FlowchartContext.md)

## Parameters

### props

[`CanvasProps`](../interfaces/CanvasProps.md)\<`TNode`, `TCtx`\>

## Returns

`Element`

## Component

Canvas

## Description

A node-graph canvas: draggable, selectable nodes connected by Connectors, rendered as
a single SVG. What a node *is* comes from a `CanvasPreset` — Canvas itself knows only positions,
ports and edges — so the same engine drives a flowchart (`Diagram`) and a circuit schematic
(`Schematic`). Left unconfigured it uses `flowchartPreset`. Fully controlled: Canvas proposes
changes through `onNodesChange`/`onConnectorsChange` rather than owning state itself.

## Example

```ts
<Canvas
  nodes={nodes}
  connectors={connectors}
  onNodesChange={setNodes}
  onConnectorsChange={setConnectors}
  autoLayout
/>
```
