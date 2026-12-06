# Interface: BreadcrumbItemProps

Defined in: [packages/react/src/components/Breadcrumb/BreadcrumbItem.tsx:10](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Breadcrumb/BreadcrumbItem.tsx#L10)

## Description

Props for the BreadcrumbItem component.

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

### active?

> `optional` **active?**: `boolean`

Defined in: [packages/react/src/components/Breadcrumb/BreadcrumbItem.tsx:16](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Breadcrumb/BreadcrumbItem.tsx#L16)

If true, indicates this is the active/current page.

***

### borderRadius?

> `optional` **borderRadius?**: `BorderRadius`

Defined in: [packages/react/src/components/Component/index.ts:16](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L16)

The border radius of the component.

#### Inherited from

`ComponentProps.borderRadius`

***

### children?

> `optional` **children?**: `ReactNode`

Defined in: [packages/react/src/components/Breadcrumb/BreadcrumbItem.tsx:20](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Breadcrumb/BreadcrumbItem.tsx#L20)

The contents of the item (e.g. label text or custom elements).

***

### className?

> `optional` **className?**: `string`

Defined in: [packages/react/src/components/Component/index.ts:12](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L12)

Additional CSS class for the component.

#### Inherited from

`ComponentProps.className`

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

### href?

> `optional` **href?**: `string`

Defined in: [packages/react/src/components/Breadcrumb/BreadcrumbItem.tsx:12](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Breadcrumb/BreadcrumbItem.tsx#L12)

The destination URL for the link.

***

### maxLabelWidth?

> `optional` **maxLabelWidth?**: `string` \| `number`

Defined in: [packages/react/src/components/Breadcrumb/BreadcrumbItem.tsx:24](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Breadcrumb/BreadcrumbItem.tsx#L24)

The maximum width of the label element.

***

### onClick?

> `optional` **onClick?**: (`e`) => `void`

Defined in: [packages/react/src/components/Breadcrumb/BreadcrumbItem.tsx:14](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Breadcrumb/BreadcrumbItem.tsx#L14)

Click event handler.

#### Parameters

##### e

`MouseEvent`\<`HTMLAnchorElement` \| `HTMLSpanElement`\>

#### Returns

`void`

***

### separator?

> `optional` **separator?**: `ReactNode`

Defined in: [packages/react/src/components/Breadcrumb/BreadcrumbItem.tsx:18](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Breadcrumb/BreadcrumbItem.tsx#L18)

The separator to render after this item. Internal use mainly.

***

### style?

> `optional` **style?**: `CSSProperties`

Defined in: [packages/react/src/components/Component/index.ts:18](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L18)

Custom inline CSS styles.

#### Inherited from

`ComponentProps.style`

***

### truncate?

> `optional` **truncate?**: `boolean`

Defined in: [packages/react/src/components/Breadcrumb/BreadcrumbItem.tsx:22](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Breadcrumb/BreadcrumbItem.tsx#L22)

If true, the label text will be truncated.
