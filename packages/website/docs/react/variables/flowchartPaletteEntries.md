# Variable: flowchartPaletteEntries

> `const` **flowchartPaletteEntries**: `PaletteEntry`\<`unknown`, [`FlowchartNode`](../type-aliases/FlowchartNode.md)\<`any`\>\>[]

Defined in: [packages/react/src/components/Canvas/flowchart/palette.tsx:13](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/flowchart/palette.tsx#L13)

The six built-in flowchart shapes, offered as-is by `NodePalette` when Canvas isn't given its own
`paletteEntries`. Derived from `flowchartRegistry`, so a kind added to the registry with a
`palette` block shows up here automatically. Exported so consumers can compose off of it —
`flowchartPaletteEntries.filter(...)` to disable one, `[...flowchartPaletteEntries, myEntry]` to
add one — rather than needing a separate "disable" prop.
