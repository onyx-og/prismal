# Variable: ThemeRetint

> `const` **ThemeRetint**: `FC`\<`ThemeRetintProps`\>

Defined in: packages/react/src/components/ThemeRetint/index.tsx:32

## Component

ThemeRetint

## Description

Retints Prismal's theme tokens for one scheme, page-wide.
Mount once at the app root. This is the stylesheet-level counterpart of
setThemeStyle: where that scopes a palette to a subtree in both schemes,
this scopes it to a *scheme* under the theme contract's own rules -- and
still never decides the scheme; the host's stamp does.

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
