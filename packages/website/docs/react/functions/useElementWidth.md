# Function: useElementWidth()

> **useElementWidth**(`ref`): `number`

Defined in: [packages/react/src/hooks/useElementWidth/index.tsx:13](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/hooks/useElementWidth/index.tsx#L13)

useElementWidth

## Parameters

### ref

`RefObject`\<`HTMLElement` \| `null` \| `undefined`\>

A ref to the element to measure.

## Returns

`number`

The current width of the element.

## Description

A custom hook that tracks the width of a DOM element, updating on resize and content changes.

## Example

```ts
const myRef = useRef(null);
const width = useElementWidth(myRef);
<div ref={myRef}>Width is {width}px</div>
```
