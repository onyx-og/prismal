# Variable: flowchartRegistry

> `const` **flowchartRegistry**: `Readonly`\<`Record`\<`string`, [`NodeKindDefinition`](../interfaces/NodeKindDefinition.md)\<[`FlowchartNode`](../type-aliases/FlowchartNode.md)\<`any`\>, [`FlowchartContext`](../interfaces/FlowchartContext.md)\>\>\>

Defined in: [packages/react/src/components/Canvas/flowchart/registry.tsx:186](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/flowchart/registry.tsx#L186)

The six built-in flowchart kinds. Compose off this rather than forking it —
`mergeRegistry(flowchartRegistry, { note: myNoteKind })` to add one, or pass a filtered
`paletteEntries` to hide one from the palette while keeping it renderable.
