# Variable: flowchartPreset

> `const` **flowchartPreset**: [`CanvasPreset`](../interfaces/CanvasPreset.md)\<[`FlowchartNode`](../type-aliases/FlowchartNode.md)\<`any`\>, [`FlowchartContext`](../interfaces/FlowchartContext.md)\>

Defined in: [packages/react/src/components/Canvas/flowchart/preset.ts:14](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/flowchart/preset.ts#L14)

Binds Canvas into a flowchart: the six built-in kinds, curved edges, and layered auto-layout
following the connectors. `Diagram` is this preset applied; `Canvas`'s own defaults come from the
same object, which is what keeps the two from drifting apart.
