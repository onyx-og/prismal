# Interface: GalleryProps\<T\>

Defined in: [packages/react/src/components/Gallery/index.tsx:19](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Gallery/index.tsx#L19)

## Extends

- `ComponentProps`

## Type Parameters

### T

`T` *extends* `GalleryItem` = `GalleryItem`

## Properties

### accent?

> `optional` **accent?**: `string`

Defined in: [packages/react/src/utils/colors/index.ts:11](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/utils/colors/index.ts#L11)

#### Inherited from

`ComponentProps.accent`

***

### accentDark?

> `optional` **accentDark?**: `string`

Defined in: [packages/react/src/utils/colors/index.ts:13](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/utils/colors/index.ts#L13)

#### Inherited from

`ComponentProps.accentDark`

***

### accentLight?

> `optional` **accentLight?**: `string`

Defined in: [packages/react/src/utils/colors/index.ts:12](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/utils/colors/index.ts#L12)

#### Inherited from

`ComponentProps.accentLight`

***

### borderRadius?

> `optional` **borderRadius?**: `BorderRadius`

Defined in: [packages/react/src/components/Component/index.ts:16](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Component/index.ts#L16)

The border radius of the component.

#### Inherited from

`ComponentProps.borderRadius`

***

### className?

> `optional` **className?**: `string`

Defined in: [packages/react/src/components/Component/index.ts:12](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Component/index.ts#L12)

Additional CSS class for the component.

#### Inherited from

`ComponentProps.className`

***

### data

> **data**: `T`[]

Defined in: [packages/react/src/components/Gallery/index.tsx:21](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Gallery/index.tsx#L21)

The items to render.

***

### data-id?

> `optional` **data-id?**: `string` \| `number`

Defined in: [packages/react/src/components/Component/index.ts:20](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Component/index.ts#L20)

A data-id attribute for testing or identification.

#### Inherited from

`ComponentProps.data-id`

***

### elevation?

> `optional` **elevation?**: `Elevation`

Defined in: [packages/react/src/components/Component/index.ts:14](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Component/index.ts#L14)

The elevation level for box-shadow effects.

#### Inherited from

`ComponentProps.elevation`

***

### gap?

> `optional` **gap?**: `string` \| `number`

Defined in: [packages/react/src/components/Gallery/index.tsx:27](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Gallery/index.tsx#L27)

The gap between tiles, both horizontal and vertical. A bare number is treated as pixels; a string is used as-is and must include its own unit (e.g. "1rem", "2%").

***

### itemRenderer

> **itemRenderer**: (`item`) => `ReactNode`

Defined in: [packages/react/src/components/Gallery/index.tsx:23](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Gallery/index.tsx#L23)

Renders a single item's content; the tile's aspect ratio is applied by Gallery, not the renderer.

#### Parameters

##### item

`T`

#### Returns

`ReactNode`

***

### legend?

> `optional` **legend?**: (`item`, `context`) => `ReactNode`

Defined in: [packages/react/src/components/Gallery/index.tsx:33](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Gallery/index.tsx#L33)

Renders a legend for a given item. `context` is passed through from `legendContext` untouched — Gallery has no opinion on its shape.

#### Parameters

##### item

`T`

##### context

`Record`\<`string`, `unknown`\>

#### Returns

`ReactNode`

***

### legendContext?

> `optional` **legendContext?**: `Record`\<`string`, `unknown`\>

Defined in: [packages/react/src/components/Gallery/index.tsx:35](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Gallery/index.tsx#L35)

Arbitrary data (e.g. a timestamp, hover state) forwarded as-is to `legend`.

***

### onLoadMore?

> `optional` **onLoadMore?**: () => `void`

Defined in: [packages/react/src/components/Gallery/index.tsx:31](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Gallery/index.tsx#L31)

Called when the trailing sentinel scrolls into view, so the consumer can load and append more data.

#### Returns

`void`

***

### ratios?

> `optional` **ratios?**: `Ratio`[]

Defined in: [packages/react/src/components/Gallery/index.tsx:29](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Gallery/index.tsx#L29)

The pool of ratios randomly assigned to items that don't carry their own `ratio`.

***

### rowHeight?

> `optional` **rowHeight?**: `number`

Defined in: [packages/react/src/components/Gallery/index.tsx:25](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Gallery/index.tsx#L25)

The height of each masonry row in pixels.

***

### style?

> `optional` **style?**: `CSSProperties`

Defined in: [packages/react/src/components/Component/index.ts:18](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Component/index.ts#L18)

Custom inline CSS styles.

#### Inherited from

`ComponentProps.style`
