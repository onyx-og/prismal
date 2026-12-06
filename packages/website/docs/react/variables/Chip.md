# Variable: Chip

> `const` **Chip**: `FC`\<[`ChipProps`](../interfaces/ChipProps.md)\>

Defined in: [packages/react/src/components/Chip/index.tsx:56](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Chip/index.tsx#L56)

## Component

Chip

## Description

A compact label. Static by default; with `onClick` it becomes
a button, and with `selected`/`defaultSelected`/`onSelectedChange` a
toggle (a filter chip).

## Aliases

Tag, Pill, Token, Filter chip, Toggle chip, ~Badge, ~Label

## Param

**props**

The component props.

## Returns

The rendered Chip component.

## Example

```ts
<Chip label="New" type="primary" />
<Chip label="Vegan" selected={vegan} onSelectedChange={setVegan} />
```
