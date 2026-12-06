# Function: mergeRegistry()

> **mergeRegistry**\<`TNode`, `TCtx`\>(...`parts`): [`NodeRegistry`](../type-aliases/NodeRegistry.md)\<`TNode`, `TCtx`\>

Defined in: [packages/react/src/components/Canvas/core/registry.ts:112](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L112)

Composes registries left-to-right, later entries winning — `mergeRegistry(flowchartRegistry, { note: myNoteKind })`
to extend a preset, or to override one of its kinds without forking the whole table.

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](../interfaces/DiagramNode.md)\<`unknown`\>

### TCtx

`TCtx`

## Parameters

### parts

...`Readonly`\<`Record`\<`string`, [`NodeKindDefinition`](../interfaces/NodeKindDefinition.md)\<`TNode`, `TCtx`\>\>\>[]

## Returns

[`NodeRegistry`](../type-aliases/NodeRegistry.md)\<`TNode`, `TCtx`\>
