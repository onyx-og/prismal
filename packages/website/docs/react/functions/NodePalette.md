# Function: NodePalette()

> **NodePalette**\<`TNode`\>(`__namedParameters`): `Element`

Defined in: [packages/react/src/components/Canvas/core/NodePalette.tsx:14](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/NodePalette.tsx#L14)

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
