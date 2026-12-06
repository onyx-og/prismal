# Variable: Table

> `const` **Table**: `ForwardRefExoticComponent`\<[`TableProps`](../interfaces/TableProps.md) & `RefAttributes`\<[`TableRefType`](../type-aliases/TableRefType.md)\>\>

Defined in: [packages/react/src/components/Table/index.tsx:141](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L141)

## Component

Table

## Description

A component to display data in a sortable, optionally paginated table.

## Aliases

Data table, Datatable, Data grid, ~Grid

## Param

**props**

The component props.

## Param

**ref**

Exposes pagination and sorting control (see TableRefType).

## Returns

The rendered Table component.

## Example

```ts
<Table data={[{ id: 1, name: 'Item 1' }]} caption="My Table"
    pageSize={10} refresh onRefresh={reload}
    onPageMove={(page, pageCount) => { if (page >= pageCount) fetchMore(); }}
/>
```
