# Interface: StepsProps

Defined in: packages/react/src/components/Steps/index.tsx:24

## Description

Props for the Steps component.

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

### aria-label?

> `optional` **aria-label?**: `string`

Defined in: packages/react/src/components/Steps/index.tsx:51

Accessible name for the list. Defaults to `Step 2 of 3`, with the
current step and the total.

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

### current

> **current**: `number`

Defined in: packages/react/src/components/Steps/index.tsx:31

Index of the step being shown. Steps before it are done, steps after it
are to come. Use `steps.length` once every step is done.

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

### hideLabels?

> `optional` **hideLabels?**: `boolean`

Defined in: packages/react/src/components/Steps/index.tsx:41

Hides the labels (they stay available to assistive technology).

***

### onStepClick?

> `optional` **onStepClick?**: (`index`) => `void`

Defined in: packages/react/src/components/Steps/index.tsx:46

Makes done steps clickable, to go back to them. Called with the step's
index.

#### Parameters

##### index

`number`

#### Returns

`void`

***

### orientation?

> `optional` **orientation?**: `"horizontal"` \| `"vertical"`

Defined in: packages/react/src/components/Steps/index.tsx:39

Layout direction. Defaults to `horizontal`.

***

### steps

> **steps**: [`StepItem`](StepItem.md)[]

Defined in: packages/react/src/components/Steps/index.tsx:26

The steps, in order.

***

### style?

> `optional` **style?**: `CSSProperties`

Defined in: [packages/react/src/components/Component/index.ts:18](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L18)

Custom inline CSS styles.

#### Inherited from

`ComponentProps.style`

***

### type?

> `optional` **type?**: `"bar"` \| `"numbered"`

Defined in: packages/react/src/components/Steps/index.tsx:37

- `bar` (default): a segment per step, labels underneath.
- `numbered`: a numbered marker per step, joined by a line; done steps
  show a check.
