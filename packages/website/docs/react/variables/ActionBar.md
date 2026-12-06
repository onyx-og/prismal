# Variable: ActionBar

> `const` **ActionBar**: `ForwardRefExoticComponent`\<`ActionBarProps` & `RefAttributes`\<`ActionBarRef`\>\>

Defined in: [packages/react/src/components/ActionBar/index.tsx:51](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/ActionBar/index.tsx#L51)

## Component

ActionBar

## Description

A flexible bar for actions and navigation, divided into left, center, and right sections.

## Aliases

Toolbar, AppBar, Top bar, Navbar, ~Header

## Param

**props**

The component props.

## Param

**ref**

Forwarded ref to the ActionBar's managed DOM nodes.

## Returns

The rendered ActionBar component.

## Example

```ts
<ActionBar items={[{ item: <Button>Action</Button>, position: 'right', key: 'action1' }]} />
```
