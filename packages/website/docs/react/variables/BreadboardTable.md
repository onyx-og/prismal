# Variable: BreadboardTable

> `const` **BreadboardTable**: `FC`\<[`BreadboardTableProps`](../interfaces/BreadboardTableProps.md)\>

Defined in: [packages/react/src/components/Canvas/schematic/breadboard/BreadboardTable.tsx:29](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/schematic/breadboard/BreadboardTable.tsx#L29)

## Component

BreadboardTable

## Description

Renders a solved `BreadboardLayout` as the table people actually build from: one row
per breadboard row, the two five-hole banks either side of the centre trough, and the bus strips
at the outer edges. Each hole carries its component-pin token, tinted by the part's colour.

Deliberately a plain table rather than the `Table` component — that one is a sortable data grid,
and none of what it offers applies to a fixed physical grid.

## Aliases

Breadboard layout, Wiring table

## Example

```ts
<BreadboardTable layout={solveBreadboard(components, nets)} />
```
