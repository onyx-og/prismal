# Function: NodePalette()

> **NodePalette**\<`TNode`\>(`__namedParameters`): `Element`

Defined in: [packages/react/src/components/Canvas/core/NodePalette.tsx:15](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/NodePalette.tsx#L15)

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](../interfaces/DiagramNode.md)\<`unknown`\>

## Parameters

### \_\_namedParameters

[`NodePaletteProps`](../interfaces/NodePaletteProps.md)\<`TNode`\>

## Returns

`Element`

## Component

NodePalette

## Description

A floating panel of buttons — one per `PaletteEntry` — for adding new nodes to the
canvas. Canvas renders this docked to the top-left corner while `editable` and `showPalette` are
both true, mirroring `NodeInspector` (top-right) and `ViewportControls` (bottom-right).

## Aliases

Toolbox, Shape palette, ~Toolbar
