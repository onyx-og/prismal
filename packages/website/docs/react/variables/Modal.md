# Variable: Modal

> `const` **Modal**: `FC`\<`ModalProps`\>

Defined in: [packages/react/src/components/Modal/index.tsx:51](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Modal/index.tsx#L51)

## Component

Modal

## Description

A modal dialog component that can be rendered in a portal.

Modal is the centred form of [Sheet](Sheet.md) -- it is kept as its own component
because `closeModal` and its dialog-only prop set are the established API, but
the behaviour (portal, backdrop, enter/exit animation, header) all lives in Sheet.

## Aliases

Dialog, Popup, Overlay, ~Lightbox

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
