# Function: useElementHeight()

> **useElementHeight**(`ref`): `number`

Defined in: [packages/react/src/hooks/useElementHeight/index.tsx:13](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/hooks/useElementHeight/index.tsx#L13)

useElementHeight

## Parameters

### ref

`RefObject`\<`HTMLElement`\>

A ref to the element to measure.

## Returns

`number`

The current height of the element.

## Description

A custom hook that tracks the height of a DOM element, updating on resize and content changes.

## Example

```ts
const myRef = useRef(null);
const height = useElementHeight(myRef);
<div ref={myRef}>Height is {height}px</div>
```
