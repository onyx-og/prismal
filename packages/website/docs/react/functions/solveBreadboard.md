# Function: solveBreadboard()

> **solveBreadboard**(`components`, `nets`, `options?`): [`BreadboardLayout`](../interfaces/BreadboardLayout.md)

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/solver.ts:49](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/solver.ts#L49)

solveBreadboard

## Parameters

### components

readonly [`SchematicComponent`](../interfaces/SchematicComponent.md)\<`any`\>[]

### nets

readonly [`Net`](../interfaces/Net.md)[]

### options?

[`SolveOptions`](../interfaces/SolveOptions.md) = `{}`

## Returns

[`BreadboardLayout`](../interfaces/BreadboardLayout.md)

## Description

Assigns every pin of a netlist to a physical breadboard hole, adding the jumpers
needed to make the netlist real, and reports anything it could not satisfy.

The solve is deterministic: components are walked in a stable order, every "first available" scan
runs low row to high row and left bank to right, and nothing consults a clock or a random source.
Two runs over the same netlist produce byte-identical output, which is what makes a solved board
safe to commit and diff.

Capacity failures do not throw — a board that places twelve of fourteen parts plus a diagnostic
saying why the other two didn't fit is directly renderable, and far more useful to a UI than an
exception. `BreadboardSolverError` is reserved for a malformed spec or a netlist that names a
component which does not exist.
