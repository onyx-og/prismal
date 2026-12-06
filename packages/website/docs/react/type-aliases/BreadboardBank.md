# Type Alias: BreadboardBank

> **BreadboardBank** = `"left"` \| `"right"`

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/types.ts:9](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/types.ts#L9)

Which half of a row a hole is in. The two banks are the whole point of a breadboard's electrical
model: within a row, columns a-e are one node and f-j are another, and the centre trough means
they are *never* connected. Everything in the solver is bank-aware for that reason.
