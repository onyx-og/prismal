# Function: resolveKind()

> **resolveKind**\<`TNode`, `TCtx`\>(`registry`, `kind`): [`NodeKindDefinition`](../interfaces/NodeKindDefinition.md)\<`TNode`, `TCtx`\>

Defined in: [packages/react/src/components/Canvas/core/registry.ts:76](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/registry.ts#L76)

This kind's definition, or `unknownKindDefinition` when the registry has no entry for it. Never
returns undefined: with an open `kind`, an unrecognized one is reachable through an imported
document or a swapped preset, and rendering a placeholder beats throwing mid-tree.

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](../interfaces/DiagramNode.md)\<`unknown`\>

### TCtx

`TCtx`

## Parameters

### registry

[`NodeRegistry`](../type-aliases/NodeRegistry.md)\<`TNode`, `TCtx`\>

### kind

`string`

## Returns

[`NodeKindDefinition`](../interfaces/NodeKindDefinition.md)\<`TNode`, `TCtx`\>
