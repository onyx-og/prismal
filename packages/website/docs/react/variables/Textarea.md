# Variable: Textarea

> `const` **Textarea**: `ForwardRefExoticComponent`\<[`TextareaProps`](../interfaces/TextareaProps.md) & `RefAttributes`\<[`InputRefType`](../type-aliases/InputRefType.md)\>\>

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:55](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Form/Textarea/index.tsx#L55)

## Component

Textarea

## Description

A multi-line text input component for forms, with optional header, footer, and legend sections.
Grows automatically to fit its content unless `autogrow` is set to false.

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
