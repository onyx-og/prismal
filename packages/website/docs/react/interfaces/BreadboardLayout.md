# Interface: BreadboardLayout

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:104](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L104)

## Description

A solved board: where every pin sits, every jumper needed to make the netlist real,
and anything the solver could not satisfy. Every array is sorted, and the solve is deterministic,
so two runs over the same netlist produce byte-identical JSON.

## Properties

### assignments

> **assignments**: [`RowAssignment`](RowAssignment.md)[]

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:112](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L112)

Sorted by row, then bank.

***

### diagnostics

> **diagnostics**: [`SolverDiagnostic`](SolverDiagnostic.md)[]

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:113](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L113)

***

### jumpers

> **jumpers**: [`BreadboardJumper`](BreadboardJumper.md)[]

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:110](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L110)

Sorted by reason, then row, then column.

***

### placements

> **placements**: [`BreadboardPlacement`](BreadboardPlacement.md)[]

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:108](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L108)

Sorted by designator.

***

### spec

> **spec**: [`BreadboardSpec`](BreadboardSpec.md)

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:106](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L106)

***

### version

> **version**: `1`

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:105](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L105)
