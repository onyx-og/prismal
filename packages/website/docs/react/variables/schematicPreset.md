# Variable: schematicPreset

> `const` **schematicPreset**: [`CanvasPreset`](../interfaces/CanvasPreset.md)\<[`SchematicComponent`](../interfaces/SchematicComponent.md)\<`any`\>, [`SchematicContext`](../interfaces/SchematicContext.md)\>

Defined in: [packages/react/src/components/Canvas/schematic/preset.ts:19](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/preset.ts#L19)

Binds Canvas into a circuit schematic: parts with real pins, right-angled wires, and a plain grid
arrangement.

The layout is deliberately `gridLayout` and not the flowchart's layered one: a netlist has no
roots and no direction, so layering it would read a net's arbitrary star centre as a fan-out and
produce meaningless depths. Grid at least gives an imported netlist a legible starting position.
Placement that actually means something is the breadboard solver's job, not the canvas's.
