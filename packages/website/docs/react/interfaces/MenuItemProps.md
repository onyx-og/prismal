# Interface: MenuItemProps

Defined in: [packages/react/src/components/Menu/menu-item.tsx:9](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/menu-item.tsx#L9)

## Properties

### ariaCurrent?

> `optional` **ariaCurrent?**: `boolean` \| `"time"` \| `"page"` \| `"false"` \| `"true"` \| `"date"` \| `"step"` \| `"location"`

Defined in: [packages/react/src/components/Menu/menu-item.tsx:47](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/menu-item.tsx#L47)

Explicit aria-current value ('page' | 'step' | 'location' | 'date' | 'time' | 'true' | 'false' | boolean).

***

### children?

> `optional` **children?**: `ReactNode`

Defined in: [packages/react/src/components/Menu/menu-item.tsx:13](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/menu-item.tsx#L13)

***

### className?

> `optional` **className?**: `string`

Defined in: [packages/react/src/components/Menu/menu-item.tsx:14](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/menu-item.tsx#L14)

***

### defaultOpen?

> `optional` **defaultOpen?**: `boolean`

Defined in: [packages/react/src/components/Menu/menu-item.tsx:33](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/menu-item.tsx#L33)

Initial open state when rendered as an inline collapsible submenu in a sidebar.
Defaults to false.

***

### href?

> `optional` **href?**: `string`

Defined in: [packages/react/src/components/Menu/menu-item.tsx:43](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/menu-item.tsx#L43)

URL this item links to.

***

### icon?

> `optional` **icon?**: `ReactNode`

Defined in: [packages/react/src/components/Menu/menu-item.tsx:16](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/menu-item.tsx#L16)

An explicit icon element, taking precedence over `iconName`.

***

### iconName?

> `optional` **iconName?**: `string`

Defined in: [packages/react/src/components/Menu/menu-item.tsx:18](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/menu-item.tsx#L18)

Name of an icon from the icon font, used when `icon` is not given.

***

### iconOnly?

> `optional` **iconOnly?**: `boolean`

Defined in: [packages/react/src/components/Menu/menu-item.tsx:28](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/menu-item.tsx#L28)

Forces icon-only rendering. When omitted, the item renders icon-only if
it sits inside a collapsed Sheet (Sidebar).

***

### isCurrent?

> `optional` **isCurrent?**: `boolean`

Defined in: [packages/react/src/components/Menu/menu-item.tsx:45](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/menu-item.tsx#L45)

Marks this item as linking to the current page/location. Sets aria-current="page".

***

### isOpen?

> `optional` **isOpen?**: `boolean`

Defined in: [packages/react/src/components/Menu/menu-item.tsx:37](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/menu-item.tsx#L37)

Controlled open state for the submenu.

***

### label?

> `optional` **label?**: `ReactNode`

Defined in: [packages/react/src/components/Menu/menu-item.tsx:11](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/menu-item.tsx#L11)

The item's label. Truncated with an ellipsis when space runs out.

***

### onClick?

> `optional` **onClick?**: () => `void`

Defined in: [packages/react/src/components/Menu/menu-item.tsx:12](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/menu-item.tsx#L12)

#### Returns

`void`

***

### onToggle?

> `optional` **onToggle?**: (`isOpen`) => `void`

Defined in: [packages/react/src/components/Menu/menu-item.tsx:41](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/menu-item.tsx#L41)

Callback invoked when the submenu open state changes.

#### Parameters

##### isOpen

`boolean`

#### Returns

`void`

***

### title?

> `optional` **title?**: `string`

Defined in: [packages/react/src/components/Menu/menu-item.tsx:23](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/menu-item.tsx#L23)

Text used for the hover hint and for the initials fallback. Defaults to
the plain text of `label`; provide it when the label is not plain text.
