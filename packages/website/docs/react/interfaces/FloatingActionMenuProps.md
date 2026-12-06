# Interface: FloatingActionMenuProps

Defined in: packages/react/src/components/FloatingActionMenu/index.tsx:28

## Description

Props for the FloatingActionMenu component.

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

### actions

> **actions**: [`FloatingAction`](FloatingAction.md)[]

Defined in: packages/react/src/components/FloatingActionMenu/index.tsx:30

The actions, first one nearest the trigger.

***

### borderRadius?

> `optional` **borderRadius?**: `BorderRadius`

Defined in: [packages/react/src/components/Component/index.ts:16](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L16)

The border radius of the component.

#### Inherited from

`ComponentProps.borderRadius`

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

### dragStep?

> `optional` **dragStep?**: `number`

Defined in: packages/react/src/components/FloatingActionMenu/index.tsx:53

Pointer travel, in px, that moves the highlight by one action. Defaults to 44.

***

### elevation?

> `optional` **elevation?**: `Elevation`

Defined in: [packages/react/src/components/Component/index.ts:14](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L14)

The elevation level for box-shadow effects.

#### Inherited from

`ComponentProps.elevation`

***

### fixed?

> `optional` **fixed?**: `boolean`

Defined in: packages/react/src/components/FloatingActionMenu/index.tsx:49

Pins the menu to the viewport's bottom corner (right, or left when
`side` is `right`). Otherwise it sits where it's rendered -- for
instance in a sticky dock at the bottom of a scrolling pane.

***

### label?

> `optional` **label?**: `string`

Defined in: packages/react/src/components/FloatingActionMenu/index.tsx:34

Accessible name of the trigger and the menu. Defaults to "Actions".

***

### longPressMs?

> `optional` **longPressMs?**: `number`

Defined in: packages/react/src/components/FloatingActionMenu/index.tsx:51

How long, in ms, a press must last to start a drag-to-pick. Defaults to 350.

***

### onSelect

> **onSelect**: (`key`) => `void`

Defined in: packages/react/src/components/FloatingActionMenu/index.tsx:32

Called with the picked action's key.

#### Parameters

##### key

`string`

#### Returns

`void`

***

### side?

> `optional` **side?**: `"left"` \| `"right"`

Defined in: packages/react/src/components/FloatingActionMenu/index.tsx:43

Which side of the trigger the actions open on. Defaults to `left`, for
a trigger in a bottom-right corner.

***

### style?

> `optional` **style?**: `CSSProperties`

Defined in: [packages/react/src/components/Component/index.ts:18](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L18)

Custom inline CSS styles.

#### Inherited from

`ComponentProps.style`

***

### triggerIcon?

> `optional` **triggerIcon?**: `ReactNode`

Defined in: packages/react/src/components/FloatingActionMenu/index.tsx:38

An explicit trigger icon element, taking precedence over `triggerIconName`.

***

### triggerIconName?

> `optional` **triggerIconName?**: `string`

Defined in: packages/react/src/components/FloatingActionMenu/index.tsx:36

Icon of the trigger, from the icon font. Defaults to `ellipsis-h`.
