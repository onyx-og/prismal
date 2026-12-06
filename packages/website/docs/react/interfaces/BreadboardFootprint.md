# Interface: BreadboardFootprint

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:56](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L56)

## Description

How a component physically sits on a breadboard. Distinct from how its symbol is
drawn: `mount` decides which holes its leads can occupy, `leadSpan` how far apart they are.

## Properties

### bank?

> `optional` **bank?**: `"left"` \| `"right"` \| `"either"`

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:66](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L66)

Which bank the solver should prefer. Defaults to "either".

***

### keepOut?

> `optional` **keepOut?**: `number`

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:68](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L68)

Rows the body physically covers, and which therefore can't host another lead. Defaults to `leadSpan + 1`.

***

### leadSpan

> **leadSpan**: `number`

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:58](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L58)

Rows the package spans, seat 0 to last seat. A 0.1in-pitch inline part is `pins.length - 1`.

***

### mount

> **mount**: `"inline"` \| `"axial"` \| `"dip"`

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:64](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L64)

- `inline` — every pin on its own consecutive row, one column bank (TO-220, SIP)
- `axial` — exactly two pins, one at each end of `leadSpan` (resistor, capacitor, diode)
- `dip` — pins paired across the centre trough: even seats on the left bank, odd on the right

***

### polarised?

> `optional` **polarised?**: `boolean`

Defined in: [packages/react/src/components/Canvas/schematic/types.ts:70](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/types.ts#L70)

Polarised parts must not be reversed — the solver keeps seat 0 on the lower row.
