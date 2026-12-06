# Function: hex2rgba()

> **hex2rgba**(`hex`, `alpha?`): `string` \| `undefined`

Defined in: [packages/react/src/utils/colors/index.ts:223](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/utils/colors/index.ts#L223)

hex2rgba

## Parameters

### hex

`string`

The hex color code (e.g., '#fff' or '#ffffff').

### alpha?

`number`

An optional alpha value (0-1).

## Returns

`string` \| `undefined`

The rgba or rgb string, or undefined if the hex is invalid.

## Description

Converts a 3 or 6-digit hex color code to an rgba or rgb string.

## Example

```ts
hex2rgba('#fff', 0.5) // 'rgba(255, 255, 255, 0.5)'
```
