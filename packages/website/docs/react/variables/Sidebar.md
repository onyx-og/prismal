# Variable: Sidebar

> `const` **Sidebar**: `FC`\<`SidebarProps`\>

Defined in: [packages/react/src/components/Sidebar/index.tsx:82](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Sidebar/index.tsx#L82)

## Component

Sidebar

## Description

A panel attached to an edge of the screen, as an overlay or as a
static part of the layout, with an expanded and a collapsed (icon rail) form.

Sidebar is the edge-attached form of [Sheet](Sheet.md) -- kept as its own component
because `closeSidebar`/`width`/`collapsedWidth` are the established API, but the
behaviour all lives in Sheet.

## Param

**props**

The component props.

## Returns

The rendered Sidebar component.

## Examples

```ts
<Sidebar visible={true} closeSidebar={() => {}}>
  <p>Sidebar content.</p>
</Sidebar>
```

```ts
// Static rail on the right, collapsible by dragging its edge
<Sidebar mode="static" side="right" dragEdge handle collapsed={c} toggleCollapsed={t}>
  <Menu data={items} />
</Sidebar>
```
