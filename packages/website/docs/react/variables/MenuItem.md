# Variable: MenuItem

> `const` **MenuItem**: `React.FC`\<[`MenuItemProps`](../interfaces/MenuItemProps.md)\>

Defined in: [packages/react/src/components/Menu/menu-item.tsx:65](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Menu/menu-item.tsx#L65)

## Component

MenuItem

## Description

A single menu entry. It adapts to the width it is given: the
label truncates with an ellipsis, and inside a collapsed Sidebar (or with
`iconOnly`) it renders as an icon alone -- `icon`, else `iconName`, else the
label's initials -- keeping the full label as a hover hint.

In vertical/sidebar menus (when not collapsed), an item with children renders
as an inline collapsible accordion section with an expandable chevron.

## Aliases

Nav item, Menu entry, ~List item

## Param

**props**

The component props.

## Returns

The rendered MenuItem component.

## Example

```ts
<MenuItem iconName="cog" label="User Settings" onClick={open} />
```
