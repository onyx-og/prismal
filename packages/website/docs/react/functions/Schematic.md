# Function: Schematic()

> **Schematic**\<`TData`\>(`props`): `Element`

Defined in: [packages/react/src/components/Canvas/schematic/index.tsx:44](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/index.tsx#L44)

## Type Parameters

### TData

`TData`

## Parameters

### props

[`SchematicProps`](../interfaces/SchematicProps.md)\<`TData`\>

## Returns

`Element`

## Component

Schematic

## Description

A circuit schematic: parts with real pins (an IC declares as many as it has), wired
into undirected nets and drawn with right-angled wires. This is `Canvas` bound to
`schematicPreset`, with a netlist in place of a connector list.

Feed its output to `solveBreadboard` to turn a netlist into physical breadboard holes.

## Aliases

Circuit diagram, Wiring diagram, Circuit editor

## Example

```ts
<Schematic
  nodes={components}
  nets={nets}
  onNodesChange={setComponents}
  onNetsChange={setNets}
/>
```
