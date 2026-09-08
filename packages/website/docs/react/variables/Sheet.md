# Variable: Sheet

> `const` **Sheet**: `FC`\<`SheetProps`\>

Defined in: packages/react/src/components/Sheet/index.tsx:138

## Component

Sheet

## Description

A panel anchored to an edge of the screen, or centred as a dialog.
It is the shared implementation behind Modal (`side="center"`) and Sidebar
(`side="left"`).

Every edge form supports an expanded and a collapsed state, and can be either an
overlay or a static part of the layout. The current state is published on an
internal context so nested content adapts without the consumer wiring anything up.

## Param

**props**

The component props.

## Returns

The rendered Sheet component.

## Examples

```ts
<Sheet side="right" visible={open} close={() => setOpen(false)}>Details</Sheet>
```

```ts
// Static bottom bar that collapses to a row of icons
<Sheet side="bottom" mode="static" collapsible collapsed={c} toggleCollapsed={t}>
  <Menu data={items} />
</Sheet>
```
