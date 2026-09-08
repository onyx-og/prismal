# Variable: Modal

> `const` **Modal**: `FC`\<`ModalProps`\>

Defined in: [packages/react/src/components/Modal/index.tsx:50](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Modal/index.tsx#L50)

## Component

Modal

## Description

A modal dialog component that can be rendered in a portal.

Modal is the centred form of [Sheet](Sheet.md) -- it is kept as its own component
because `closeModal` and its dialog-only prop set are the established API, but
the behaviour (portal, backdrop, enter/exit animation, header) all lives in Sheet.

## Param

**props**

The component props.

## Returns

The rendered Modal component.

## Example

```ts
<Modal title="My Modal" visible={true} closeModal={() => {}}>
  <p>This is the modal content.</p>
</Modal>
```
