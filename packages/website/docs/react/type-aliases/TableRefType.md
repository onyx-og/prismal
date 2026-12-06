# Type Alias: TableRefType

> **TableRefType** = `object`

Defined in: [packages/react/src/components/Table/index.tsx:65](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L65)

## Description

The ref object exposed by the Table component, allowing external
control of pagination and sorting (mirrors the InputRefType strategy).

## Properties

### element

> **element**: `HTMLDivElement` \| `null`

Defined in: [packages/react/src/components/Table/index.tsx:69](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L69)

The root DOM element of the table container.

***

### getOrder

> **getOrder**: () => \[`string`, `"asc"` \| `"desc"`\] \| `null`

Defined in: [packages/react/src/components/Table/index.tsx:81](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L81)

Returns the active sort as [columnKey, order], or null when unsorted.

#### Returns

\[`string`, `"asc"` \| `"desc"`\] \| `null`

***

### getPage

> **getPage**: () => `number`

Defined in: [packages/react/src/components/Table/index.tsx:71](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L71)

Returns the current (1-based) page.

#### Returns

`number`

***

### getPageCount

> **getPageCount**: () => `number`

Defined in: [packages/react/src/components/Table/index.tsx:73](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L73)

Returns the count of currently loaded pages.

#### Returns

`number`

***

### isTableRefType

> **isTableRefType**: `boolean`

Defined in: [packages/react/src/components/Table/index.tsx:67](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L67)

A flag to identify this as a table ref.

***

### nextPage

> **nextPage**: () => `void`

Defined in: [packages/react/src/components/Table/index.tsx:77](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L77)

Moves the table to the next page. Fires `onPageMove`.

#### Returns

`void`

***

### previousPage

> **previousPage**: () => `void`

Defined in: [packages/react/src/components/Table/index.tsx:79](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L79)

Moves the table to the previous page. Fires `onPageMove`.

#### Returns

`void`

***

### setOrder

> **setOrder**: (`keyX`, `order?`) => `void`

Defined in: [packages/react/src/components/Table/index.tsx:83](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L83)

Sorts the table by the given column key and order.

#### Parameters

##### keyX

`string`

##### order?

`"asc"` \| `"desc"`

#### Returns

`void`

***

### setPage

> **setPage**: (`page`) => `void`

Defined in: [packages/react/src/components/Table/index.tsx:75](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L75)

Moves the table to the given page (clamped to bounds). Fires `onPageMove`.

#### Parameters

##### page

`number`

#### Returns

`void`
