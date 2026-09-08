# Type Alias: NodeKind

> **NodeKind** = `string`

Defined in: packages/react/src/components/Canvas/core/types.ts:42

Which registry entry renders and ports a node. Deliberately an open `string`: a preset declares its
own narrowed union (see `FlowchartKind`, `SchematicKind`) without the engine having to know it.
