# Variable: ThemeRetint

> `const` **ThemeRetint**: `FC`\<`ThemeRetintProps`\>

Defined in: [packages/react/src/components/ThemeRetint/index.tsx:33](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/ThemeRetint/index.tsx#L33)

## Component

ThemeRetint

## Description

Retints Prismal's theme tokens for one scheme, page-wide.
Mount once at the app root. This is the stylesheet-level counterpart of
setThemeStyle: where that scopes a palette to a subtree in both schemes,
this scopes it to a *scheme* under the theme contract's own rules -- and
still never decides the scheme; the host's stamp does.

## Aliases

Theme override, Palette override

## Param

**props**

The component props.

## Returns

A style element carrying the retint.

## Example

```ts
// The suite's brand of dark; light stays untouched.
<ThemeRetint scheme="dark" theme={{ surface: '#12141c', surfaceRaised: '#181b26' }} />
```
