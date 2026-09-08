# Interface: NodeShapeProps\<TNode, TCtx\>

Defined in: packages/react/src/components/Canvas/core/registry.ts:6

Props every kind's `render` (and `decorate`) receives. Drawn in node-local coords: (0,0) is the node's top-left, extending to `node.width` × `node.height`.

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](DiagramNode.md) = [`DiagramNode`](DiagramNode.md)

### TCtx

`TCtx` = `unknown`

## Properties

### ctx

> **ctx**: `TCtx`

Defined in: packages/react/src/components/Canvas/core/registry.ts:12

Preset-supplied context, the same value for every node on the canvas. The flowchart puts its
flow direction here; the schematic puts its netlist. Opaque to the engine.

***

### node

> **node**: `TNode`

Defined in: packages/react/src/components/Canvas/core/registry.ts:7

***

### rotation

> **rotation**: [`ShapeRotation`](../type-aliases/ShapeRotation.md)

Defined in: packages/react/src/components/Canvas/core/registry.ts:14

Already resolved via the kind's own `rotation` hook, so renderers never re-derive it.
