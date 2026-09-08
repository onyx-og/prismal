# Variable: flowchartPreset

> `const` **flowchartPreset**: [`CanvasPreset`](../interfaces/CanvasPreset.md)\<[`FlowchartNode`](../type-aliases/FlowchartNode.md)\<`any`\>, [`FlowchartContext`](../interfaces/FlowchartContext.md)\>

Defined in: packages/react/src/components/Canvas/flowchart/preset.ts:14

Binds Canvas into a flowchart: the six built-in kinds, curved edges, and layered auto-layout
following the connectors. `Diagram` is this preset applied; `Canvas`'s own defaults come from the
same object, which is what keeps the two from drifting apart.
