# Function: setBgStyle()

> **setBgStyle**(`style`, `conf`): `object` & `object`

Defined in: [packages/react/src/utils/colors/index.ts:69](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/utils/colors/index.ts#L69)

setBgStyle

## Parameters

### style

The style object to modify.

### conf

[`BgConfig`](../interfaces/BgConfig.md)

The surface override configuration.

## Returns

`object` & `object`

The modified style object.

## Description

Applies the per-scheme surface override variables to a style
object. An inline custom property cannot see which scheme is active, so this
sets one variable per scheme (`--prismal-bg-light` / `--prismal-bg-dark`)
and the component stylesheets pick the right one inside the same
light/dark rules that swap the theme tokens.
