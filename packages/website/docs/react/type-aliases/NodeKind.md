# Type Alias: NodeKind

> **NodeKind** = `string`

Defined in: [packages/react/src/components/Canvas/core/types.ts:42](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L42)

Which registry entry renders and ports a node. Deliberately an open `string`: a preset declares its
own narrowed union (see `FlowchartKind`, `SchematicKind`) without the engine having to know it.
