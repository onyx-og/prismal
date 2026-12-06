# Type Alias: InputRefType

> **InputRefType** = `object`

Defined in: [packages/react/src/components/Form/types.ts:73](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L73)

## Description

The ref object exposed by form input components.

## Properties

### checkValidity

> **checkValidity**: () => (`string` \| `boolean`)[]

Defined in: [packages/react/src/components/Form/types.ts:81](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L81)

A function to trigger validation.

#### Returns

(`string` \| `boolean`)[]

***

### clear?

> `optional` **clear?**: () => `void`

Defined in: [packages/react/src/components/Form/types.ts:99](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L99)

Empties the input (unchecks a Toggle, moves a Range to `min`) and fires
`onChange`. Clears any shown errors without re-validating, so a required
field doesn't flag itself as empty right after a submit.

#### Returns

`void`

***

### element

> **element**: `HTMLInputElement` \| `HTMLTextAreaElement` \| `HTMLSelectElement` \| `null`

Defined in: [packages/react/src/components/Form/types.ts:79](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L79)

The DOM element of the input.

***

### getValidity

> **getValidity**: () => (`string` \| `boolean`)[]

Defined in: [packages/react/src/components/Form/types.ts:83](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L83)

A function to get the current validation errors.

#### Returns

(`string` \| `boolean`)[]

***

### getValue

> **getValue**: (`args?`) => `any`

Defined in: [packages/react/src/components/Form/types.ts:85](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L85)

A function to get the current value of the input.

#### Parameters

##### args?

`any`

#### Returns

`any`

***

### isInputRefType

> **isInputRefType**: `boolean`

Defined in: [packages/react/src/components/Form/types.ts:75](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L75)

A flag to identify this as an input ref.

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/react/src/components/Form/types.ts:77](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L77)

The name of the input.

***

### setValue?

> `optional` **setValue?**: (`value`) => `void`

Defined in: [packages/react/src/components/Form/types.ts:93](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L93)

Sets the value programmatically, running the same path as user input:
resizing, validation and `onChange` all fire. The value takes the same
shape `getValue` returns (a string, a number for NumberInput/Range, a
boolean for Toggle, `{ from, to }` for DateInputCombo, an array for a
multiple Select). Not available on file inputs.

#### Parameters

##### value

`any`

#### Returns

`void`
