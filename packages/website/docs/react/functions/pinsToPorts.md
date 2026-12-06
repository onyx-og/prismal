# Function: pinsToPorts()

> **pinsToPorts**(`pins`): [`ConnectionPoint`](../interfaces/ConnectionPoint.md)[]

Defined in: [packages/react/src/components/Canvas/schematic/registry.tsx:26](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/registry.tsx#L26)

Derives the engine's connection points from a component's own pins. Pins that don't state an
`offset` are spread evenly along their side, so a 14-pin IC lays its pins out without anyone
having to write fourteen fractions by hand.

This is the whole reason `ports` is a per-instance callback: the old per-*kind* port table could
not have expressed "this IC has 8 pins and that one has 14".

## Parameters

### pins

[`ComponentPin`](../interfaces/ComponentPin.md)[]

## Returns

[`ConnectionPoint`](../interfaces/ConnectionPoint.md)[]
