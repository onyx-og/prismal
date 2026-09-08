# Function: useSidebar()

> **useSidebar**(`config?`): `UseSidebarReturn`

Defined in: [packages/react/src/hooks/useSidebar/index.tsx:49](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/hooks/useSidebar/index.tsx#L49)

useSidebar

## Parameters

### config?

Configuration for the sidebar.

#### areaId?

`string`

The ID of the DOM element to render the sidebar into.

#### collapsible?

`boolean`

Shows the built-in collapse/expand toggle.

#### defaultCollapsed?

`boolean`

Whether the sidebar starts collapsed.

#### mode?

`"overlay"` \| `"static"`

Whether the sidebar floats over the page or sits in the layout.

## Returns

`UseSidebarReturn`

An object containing the Sidebar component and state management functions.

## Description

A custom hook to manage the state of a Sidebar component.

## Examples

```ts
const { Sidebar, open } = useSidebar();
<Button onClick={open}>Open Sidebar</Button>
<Sidebar>Content</Sidebar>
```

```ts
// Collapsible sidebar: items inside it fall back to icons when collapsed
const { Sidebar, open } = useSidebar({ collapsible: true });
<Sidebar><Menu data={items} /></Sidebar>
```

```ts
// Static sidebar: always on screen, `open`/`close` are unused
const { Sidebar, toggleCollapsed } = useSidebar({ mode: 'static', collapsible: true });
<Sidebar><Menu data={items} /></Sidebar>
```
