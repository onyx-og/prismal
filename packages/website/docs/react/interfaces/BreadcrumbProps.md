# Interface: BreadcrumbProps

Defined in: [packages/react/src/components/Breadcrumb/index.tsx:17](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Breadcrumb/index.tsx#L17)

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

### children?

> `optional` **children?**: `ReactNode`

Defined in: [packages/react/src/components/Breadcrumb/index.tsx:25](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Breadcrumb/index.tsx#L25)

Custom children for the compound component pattern.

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

### items?

> `optional` **items?**: [`BreadcrumbItemConfig`](BreadcrumbItemConfig.md)[]

Defined in: [packages/react/src/components/Breadcrumb/index.tsx:19](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Breadcrumb/index.tsx#L19)

List of objects defining the path. Treated as a data-driven approach.

***

### maxLabelWidth?

> `optional` **maxLabelWidth?**: `string` \| `number`

Defined in: [packages/react/src/components/Breadcrumb/index.tsx:29](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Breadcrumb/index.tsx#L29)

Maximum width of each individual label (e.g. '120px' or 150).

***

### padding?

> `optional` **padding?**: `"none"` \| `"xs"` \| `"s"` \| `"m"` \| `"l"`

Defined in: [packages/react/src/components/Breadcrumb/index.tsx:23](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Breadcrumb/index.tsx#L23)

Standard container padding.

***

### separator?

> `optional` **separator?**: `ReactNode`

Defined in: [packages/react/src/components/Breadcrumb/index.tsx:21](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Breadcrumb/index.tsx#L21)

The separator to render between items. Can be a preset string or custom node.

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

Defined in: [packages/react/src/components/Breadcrumb/index.tsx:27](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Breadcrumb/index.tsx#L27)

If true, item labels are truncated when exceeding max width.
