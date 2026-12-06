# Function: Diagram()

> **Diagram**\<`TData`\>(`props`): `Element`

Defined in: [packages/react/src/components/Canvas/flowchart/index.tsx:35](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/flowchart/index.tsx#L35)

## Type Parameters

### TData

`TData`

## Parameters

### props

[`DiagramProps`](../interfaces/DiagramProps.md)\<`TData`\>

## Returns

`Element`

## Component

Diagram

## Description

A flowchart: Circle, Rectangle, Decision, Merge, Loop and End nodes joined by curved
connectors, laid out along the diagram's `orientation`. This is `Canvas` bound to
`flowchartPreset` — the same preset `Canvas` falls back to when it isn't given one, so
`<Diagram>` and a bare `<Canvas>` render identically. Reach for `Canvas` directly only to swap the
registry, router or layout.

## Aliases

Flowchart, Flow diagram, ~Process map

## Example

```ts
<Diagram
  nodes={nodes}
  connectors={connectors}
  onNodesChange={setNodes}
  onConnectorsChange={setConnectors}
  orientation="landscape"
  autoLayout
/>
```
