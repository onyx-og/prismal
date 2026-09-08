# Function: getThemeCss()

> **getThemeCss**(`conf`, `scheme?`, `scope?`): `string`

Defined in: [packages/react/src/utils/colors/index.ts:179](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/utils/colors/index.ts#L179)

getThemeCss

## Parameters

### conf

[`ThemeConfig`](../interfaces/ThemeConfig.md)

The palette; derived exactly as in setThemeStyle.

### scheme?

[`ThemeScheme`](../type-aliases/ThemeScheme.md) = `'both'`

Which scheme the retint applies to.

### scope?

`string`

A selector for the subtree the retint applies to
(e.g. a class). Omitted, the retint is page-wide (scoped to `:root`).

## Returns

`string`

CSS text, ready for a `<style>` tag (see Theme).

## Description

Renders a ThemeConfig as a CSS string, scoped to a scheme.

`setThemeStyle` emits *inline* custom properties, and an inline property
outranks every stylesheet rule -- applied to a root element it would force
its palette onto both schemes. When a retint should follow the theme
contract instead (apply only while dark, or only while light), it has to be
a stylesheet rule under the contract's own selectors. This produces that
rule, so hosts don't hand-copy the selectors -- the contract stays defined
in one place, here.

## Example

```ts
getThemeCss({ surface: '#12141c' }, 'dark')
//
```

## Media

(prefers-color-scheme: dark) { :root:not([data-theme='light']) { ... } }
// :root[data-theme='dark'] { ... }
