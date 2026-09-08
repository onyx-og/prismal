# Function: setThemeStyle()

> **setThemeStyle**(`style`, `conf`): `object` & `object`

Defined in: [packages/react/src/utils/colors/index.ts:118](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/utils/colors/index.ts#L118)

setThemeStyle

## Parameters

### style

The style object to modify.

### conf

[`ThemeConfig`](../interfaces/ThemeConfig.md)

The theme configuration.

## Returns

`object` & `object`

The modified style object.

## Description

Applies theme token CSS variables to a style object, the same
way setAccentStyle applies accent -- pass the result as `style` on any
element and the theme applies to that subtree only, since custom properties
cascade no further than the scope they are set on.

Only `surface` is required to restyle everything: the raised surface, ink,
muted ink and border are derived from it (lightened on a dark surface,
darkened on a light one, always keeping the surface's own hue cast), and any
explicit value overrides its derived counterpart.

## Example

```ts
// A blue-black host theme: one color in, the full token set out.
const style = setThemeStyle({}, { surface: '#12141c' });
<div style={style}>...Prismal components...</div>
```
