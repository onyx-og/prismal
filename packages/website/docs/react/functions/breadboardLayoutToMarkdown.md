# Function: breadboardLayoutToMarkdown()

> **breadboardLayoutToMarkdown**(`layout`, `options?`): `string`

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/table.ts:96](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/table.ts#L96)

breadboardLayoutToMarkdown

## Parameters

### layout

[`BreadboardLayout`](../interfaces/BreadboardLayout.md)

### options?

[`BreadboardTableOptions`](../interfaces/BreadboardTableOptions.md) = `{}`

## Returns

`string`

## Description

Renders a solved board as the markdown table people actually build from: one row per
breadboard row, each bank's five holes in one cell, and the bus strips at the outer edges.
