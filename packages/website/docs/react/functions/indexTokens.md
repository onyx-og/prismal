# Function: indexTokens()

> **indexTokens**(`layout`): `Map`\<`string`, [`BreadboardToken`](../interfaces/BreadboardToken.md)\>

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/table.ts:23](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/table.ts#L23)

Every occupied hole, indexed by `"<col><row>"`. A component lead wins over a jumper end, since the
lead is what a person is actually looking for when reading the table.

## Parameters

### layout

[`BreadboardLayout`](../interfaces/BreadboardLayout.md)

## Returns

`Map`\<`string`, [`BreadboardToken`](../interfaces/BreadboardToken.md)\>
