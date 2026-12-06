# Interface: TableProps

Defined in: [packages/react/src/components/Table/index.tsx:25](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L25)

## Description

Props for the Table component.

## Extends

- `ComponentProps`

## Properties

### accent?

> `optional` **accent?**: `string`

Defined in: [packages/react/src/utils/colors/index.ts:11](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/utils/colors/index.ts#L11)

#### Inherited from

`ComponentProps.accent`

***

### accentDark?

> `optional` **accentDark?**: `string`

Defined in: [packages/react/src/utils/colors/index.ts:13](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/utils/colors/index.ts#L13)

#### Inherited from

`ComponentProps.accentDark`

***

### accentLight?

> `optional` **accentLight?**: `string`

Defined in: [packages/react/src/utils/colors/index.ts:12](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/utils/colors/index.ts#L12)

#### Inherited from

`ComponentProps.accentLight`

***

### borderRadius?

> `optional` **borderRadius?**: `BorderRadius`

Defined in: [packages/react/src/components/Component/index.ts:16](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L16)

The border radius of the component.

#### Inherited from

`ComponentProps.borderRadius`

***

### caption?

> `optional` **caption?**: `ReactNode`

Defined in: [packages/react/src/components/Table/index.tsx:31](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L31)

The caption for the table.

***

### cellRenderer?

> `optional` **cellRenderer?**: (`props`) => `Element`

Defined in: [packages/react/src/components/Table/index.tsx:33](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L33)

A function to custom render table cells.

#### Parameters

##### props

###### coords?

\[`string`, `string`\]

###### data

`ReactNode`

###### mode?

`string`

#### Returns

`Element`

***

### className?

> `optional` **className?**: `string`

Defined in: [packages/react/src/components/Component/index.ts:12](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L12)

Additional CSS class for the component.

#### Inherited from

`ComponentProps.className`

***

### data

> **data**: \{\[`keyX`: `string`\]: `object`; \} \| `object`[]

Defined in: [packages/react/src/components/Table/index.tsx:27](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L27)

The data for the table, either as an object of objects or an array of objects.

***

### data-id?

> `optional` **data-id?**: `string` \| `number`

Defined in: [packages/react/src/components/Component/index.ts:20](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L20)

A data-id attribute for testing or identification.

#### Inherited from

`ComponentProps.data-id`

***

### elevation?

> `optional` **elevation?**: `Elevation`

Defined in: [packages/react/src/components/Component/index.ts:14](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L14)

The elevation level for box-shadow effects.

#### Inherited from

`ComponentProps.elevation`

***

### footer?

> `optional` **footer?**: `ReactNode`

Defined in: [packages/react/src/components/Table/index.tsx:46](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L46)

Content displayed below the table.

***

### header?

> `optional` **header?**: `ReactNode`

Defined in: [packages/react/src/components/Table/index.tsx:44](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L44)

Content displayed above the table.

***

### infiniteScroll?

> `optional` **infiniteScroll?**: `boolean`

Defined in: [packages/react/src/components/Table/index.tsx:57](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L57)

[DRAFT] Appends the next page when the bottom of the table becomes visible,
instead of pager navigation. Fires `onPageMove` on each advance.

***

### onPageMove?

> `optional` **onPageMove?**: (`page`, `pageCount`) => `void`

Defined in: [packages/react/src/components/Table/index.tsx:42](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L42)

Fired when the displayed page changes. Receives the target page and the count of currently
loaded pages; a target beyond the page count signals demand for data not yet fetched.

#### Parameters

##### page

`number`

##### pageCount

`number`

#### Returns

`void`

***

### onRefresh?

> `optional` **onRefresh?**: () => `void`

Defined in: [packages/react/src/components/Table/index.tsx:54](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L54)

Called when the Refresh button is pressed.

#### Returns

`void`

***

### page?

> `optional` **page?**: `number`

Defined in: [packages/react/src/components/Table/index.tsx:39](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L39)

The current (1-based) page. Updating it moves the table to that page, enabling external pagination control.

***

### pagerInFooter?

> `optional` **pagerInFooter?**: `boolean`

Defined in: [packages/react/src/components/Table/index.tsx:48](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L48)

Embeds the pager in the footer. Defaults to true when pagination is enabled (unless `infiniteScroll` is on).

***

### pagerInHeader?

> `optional` **pagerInHeader?**: `boolean`

Defined in: [packages/react/src/components/Table/index.tsx:50](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L50)

Embeds the pager in the header. Defaults to false.

***

### pageSize?

> `optional` **pageSize?**: `number`

Defined in: [packages/react/src/components/Table/index.tsx:37](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L37)

The maximum number of rows displayed per page. Defaults to 10 when pagination is enabled.

***

### pagination?

> `optional` **pagination?**: `boolean`

Defined in: [packages/react/src/components/Table/index.tsx:35](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L35)

Enables pagination. Automatically enabled when `pageSize` or `infiniteScroll` is provided.

***

### refresh?

> `optional` **refresh?**: `boolean`

Defined in: [packages/react/src/components/Table/index.tsx:52](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Table/index.tsx#L52)

When true, injects a Refresh button in the table header bar.

***

### style?

> `optional` **style?**: `CSSProperties`

Defined in: [packages/react/src/components/Component/index.ts:18](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L18)

Custom inline CSS styles.

#### Inherited from

`ComponentProps.style`
