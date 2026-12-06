# Variable: Textarea

> `const` **Textarea**: `ForwardRefExoticComponent`\<[`TextareaProps`](../interfaces/TextareaProps.md) & `RefAttributes`\<[`InputRefType`](../type-aliases/InputRefType.md)\>\>

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:72](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L72)

## Component

Textarea

## Description

A multi-line text input component for forms, with optional header, footer, and legend sections.
Grows automatically to fit its content unless `autogrow` is set to false.

## Aliases

Text area, Multiline input, Multiline text field, Composer

## Param

**props**

The component props.

## Param

**ref**

The forwarded ref to the textarea element.

## Returns

The rendered Textarea component.

## Example

```ts
<Textarea label="Bio" name="bio" rows={4} legend="About you" />
```
