# Interface: MenuItemData

Defined in: [packages/react/src/components/Menu/index.tsx:13](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/index.tsx#L13)

## Properties

### ariaCurrent?

> `optional` **ariaCurrent?**: `boolean` \| `"time"` \| `"page"` \| `"false"` \| `"true"` \| `"date"` \| `"step"` \| `"location"`

Defined in: [packages/react/src/components/Menu/index.tsx:35](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/index.tsx#L35)

Explicit aria-current value ('page' | 'step' | 'location' | 'date' | 'time' | 'true' | 'false' | boolean).

***

### className?

> `optional` **className?**: `string`

Defined in: [packages/react/src/components/Menu/index.tsx:23](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/index.tsx#L23)

***

### defaultOpen?

> `optional` **defaultOpen?**: `boolean`

Defined in: [packages/react/src/components/Menu/index.tsx:25](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/index.tsx#L25)

Initial open state if rendered as an inline collapsible submenu in a sidebar.

***

### href?

> `optional` **href?**: `string`

Defined in: [packages/react/src/components/Menu/index.tsx:31](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/index.tsx#L31)

URL this item links to.

***

### icon?

> `optional` **icon?**: `ReactNode`

Defined in: [packages/react/src/components/Menu/index.tsx:18](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/index.tsx#L18)

An explicit icon element, taking precedence over `iconName`.

***

### iconName?

> `optional` **iconName?**: `string`

Defined in: [packages/react/src/components/Menu/index.tsx:20](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/index.tsx#L20)

Name of an icon from the icon font, used when `icon` is not given.

***

### isCurrent?

> `optional` **isCurrent?**: `boolean`

Defined in: [packages/react/src/components/Menu/index.tsx:33](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/index.tsx#L33)

Marks this item as linking to the current page. Sets aria-current="page".

***

### isOpen?

> `optional` **isOpen?**: `boolean`

Defined in: [packages/react/src/components/Menu/index.tsx:27](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/index.tsx#L27)

Controlled open state for this submenu.

***

### items?

> `optional` **items?**: `MenuItemData`[]

Defined in: [packages/react/src/components/Menu/index.tsx:16](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/index.tsx#L16)

***

### label

> **label**: `ReactNode`

Defined in: [packages/react/src/components/Menu/index.tsx:14](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/index.tsx#L14)

***

### onClick?

> `optional` **onClick?**: () => `void`

Defined in: [packages/react/src/components/Menu/index.tsx:15](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/index.tsx#L15)

#### Returns

`void`

***

### onToggle?

> `optional` **onToggle?**: (`open`) => `void`

Defined in: [packages/react/src/components/Menu/index.tsx:29](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/index.tsx#L29)

Callback when this submenu is toggled.

#### Parameters

##### open

`boolean`

#### Returns

`void`

***

### title?

> `optional` **title?**: `string`

Defined in: [packages/react/src/components/Menu/index.tsx:22](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/index.tsx#L22)

Hover hint / initials source, defaulting to the label's plain text.
