# Function: useElementWidth()

> **useElementWidth**(`ref`): `number`

Defined in: [packages/react/src/hooks/useElementWidth/index.tsx:13](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/hooks/useElementWidth/index.tsx#L13)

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
