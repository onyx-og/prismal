# Variable: Form

> `const` **Form**: `FC`\<`FormProps`\>

Defined in: [packages/react/src/components/Form/index.tsx:53](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/index.tsx#L53)

## Component

Form

## Description

A form component that manages form state, validation, and submission.

## Aliases

Form provider, ~Form group

## Param

**props**

The component props.

## Returns

The rendered Form component.

## Example

```ts
<Form name="login" onSubmit={(data) => console.log(data)}>
  <TextInput name="username" label="Username" />
  <TextInput name="password" label="Password" type="password" />
</Form>
```
