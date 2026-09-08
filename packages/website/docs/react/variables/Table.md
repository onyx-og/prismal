# Variable: Table

> `const` **Table**: `ForwardRefExoticComponent`\<[`TableProps`](../interfaces/TableProps.md) & `RefAttributes`\<[`TableRefType`](../type-aliases/TableRefType.md)\>\>

Defined in: [packages/react/src/components/Table/index.tsx:140](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Table/index.tsx#L140)

## Component

Table

## Description

A component to display data in a sortable, optionally paginated table.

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
