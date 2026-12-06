# Variable: Select

> `const` **Select**: `ForwardRefExoticComponent`\<`SelectProps` & `RefAttributes`\<[`InputRefType`](../type-aliases/InputRefType.md)\>\>

Defined in: [packages/react/src/components/Form/Select/index.tsx:71](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Select/index.tsx#L71)

## Component

Select

## Description

A select input component for forms with single or multiple selection.

## Aliases

Picker, Dropdown select, Listbox, Multiselect, ~Combobox, ~Autocomplete

## Param

**props**

The component props.

## Param

**ref**

The forwarded ref to the select element.

## Returns

The rendered Select component.

## Example

```ts
<Select name="colors" label="Colors" options={[{ value: 'red', element: 'Red' }]} />
```
