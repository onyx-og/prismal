# Variable: SheetArea

> `const` **SheetArea**: `FC`\<[`SheetAreaProps`](../interfaces/SheetAreaProps.md)\>

Defined in: [packages/react/src/components/Sheet/area.tsx:55](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Sheet/area.tsx#L55)

## Component

SheetArea

## Description

The frame that overlay sheets (Sheet, Modal, Sidebar) cover,
in place of the browser window. Overlay sheets rendered anywhere inside it
portal into it, cover only it, size themselves against it and switch to
their narrow form when it is narrow, not when the window is.

Use it wherever the "screen" is smaller than the window: an embedded
preview, a device frame, a builder canvas, a dashboard panel. It should be
the frame that stays put, with the scrolling content inside it -- a sheet
covers the whole area, so an area that scrolls would carry its sheets
along with the content.

The area becomes a positioned, inline-size query container, so its width
must come from its parent rather than from its content.

## Aliases

Overlay root, Portal target, Modal container

## Param

**props**

The component props.

## Returns

The rendered SheetArea component.

## Example

```ts
<SheetArea style={{ height: 640, width: 360 }}>
  <div style={{ height: '100%', overflow: 'auto' }}>…page…</div>
  <Sheet side="bottom" visible={open} close={hide}>Details</Sheet>
</SheetArea>
```
