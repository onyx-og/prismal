# Variable: Theme

> `const` **Theme**: `FC`\<`ThemeProps`\>

Defined in: [packages/react/src/components/Theme/index.tsx:57](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Theme/index.tsx#L57)

## Component

Theme

## Description

The front door for theming: accent and palette, page-wide or
scoped to a subtree, uniform or per scheme. Everything it does lands as
token custom properties, so it composes with CSS overrides and never
decides light vs dark itself -- the host's `data-theme` stamp (or the
system preference) keeps that role, exactly per the theme contract.

Mount once at the app root for a brand:

## Aliases

ThemeProvider, Theme provider, ~Color mode

## Examples

```ts
<Theme accent="#6200EE" themeDark={{ surface: '#12141c' }} />

Or wrap a subtree to retheme just that region:
```

```ts
<Theme theme={{ surface: '#fdf6ec' }} themeDark={{ surface: '#1c1633' }}>
  <Card>…</Card>
</Theme>
```

## Param

**props**

The component props.

## Returns

A style element, plus a layout-neutral
wrapper when children are given.
