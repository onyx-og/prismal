# Variable: FloatingActionMenu

> `const` **FloatingActionMenu**: `FC`\<[`FloatingActionMenuProps`](../interfaces/FloatingActionMenuProps.md)\>

Defined in: packages/react/src/components/FloatingActionMenu/index.tsx:74

## Component

FloatingActionMenu

## Description

A floating trigger that opens a short list of actions, keeping
them out of the permanent layout.

- Tap (or Enter/Space): the menu opens; tap an action.
- Long press, then drag up or down: the highlight follows the pointer and
  stays level with the trigger, the list sliding around it; releasing picks.
- Keyboard: arrows (and Home/End) move, Enter picks, Escape or Tab closes.

## Aliases

FAB, Floating action button, Speed dial, ~Action sheet, ~Context menu

## Param

**props**

The component props.

## Returns

The rendered FloatingActionMenu component.

## Example

```ts
<FloatingActionMenu
  actions={[{ key: 'new', label: 'New chat', iconName: 'plus' }, { key: 'search', label: 'Search', iconName: 'search' }]}
  onSelect={run}
/>
```
