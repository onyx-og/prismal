# Theming

Prismal adheres to the host's theme preference — it never decides light or
dark itself, and it ships no switcher. Components paint their surfaces, ink
and borders from a small set of CSS custom properties with light defaults,
and swap to dark values when the host says so. A host that does nothing gets
exactly the light behaviour it always had.

## Theme tokens

Defined in [`styles/vars.scss`](https://github.com/onyx-og/prismal/blob/main/packages/react/src/styles/vars.scss)
and exposed as CSS custom properties on `:root`:

| Token | Light | Dark | Use for |
| --- | --- | --- | --- |
| `--prismal-surface` | `#ffffff` | `#171717` | base surfaces: inputs, page-level backgrounds |
| `--prismal-surface-raised` | `#ffffff` | `#242424` | raised surfaces: Card, Sheet, Modal, menus |
| `--prismal-text` | `#212121` | `#e8e8e8` | primary ink |
| `--prismal-text-muted` | `#666666` | `#9e9e9e` | secondary ink: placeholders, captions, hints |
| `--prismal-border` | `#dddddd` | `#3a3a3a` | hairlines and input borders |

In dark, raised surfaces are deliberately a step *lighter* than the base
surface: shadows are nearly invisible on dark backgrounds, so relative
luminance is what distinguishes a Card from the page behind it.

The dark values are intentionally neutral. Prismal has no opinion about a
host's brand of dark — retinting is the host's job, and it's a one-liner
(see below).

## How the theme is chosen

The host stamps its preference on the document element:

```html
<html data-theme="dark">   <!-- or "light" -->
```

No stamp means *system* — the `prefers-color-scheme` media query decides.
The dark tokens apply in exactly two rules:

```css
@media (prefers-color-scheme: dark) {
  :root:not([data-theme='light']) { /* dark tokens */ }
}
:root[data-theme='dark'] { /* dark tokens */ }
```

The media query rules the system preference; the attribute outranks it in
both directions. That's the whole contract:

- **no stamp** → follow the OS setting
- **`data-theme="dark"`** → dark, even on a light OS
- **`data-theme="light"`** → light, even on a dark OS

There is deliberately no `ThemeProvider` or prop for selecting the active
scheme. The stamp has to reach plain CSS in host stylesheets anyway, and a
React prop would let separate subtrees disagree about the scheme. `<Theme>`
does accept palette props, but those only retint tokens; the host's stamp (or
the system preference) still selects light or dark. One attribute on `<html>`,
readable by every stylesheet on the page, is the whole scheme-selection API.

## Retinting: the `<Theme>` component

`<Theme>` is the front door for customization — accent and palette,
page-wide or scoped to a subtree, uniform or per scheme. Mount it once at
the app root for a brand:

```tsx
import { Theme } from '@prismal/react';

<Theme accent="#6200EE" themeDark={{ surface: '#12141c' }} />
```

Or wrap a subtree to retheme just that region — per-scheme overrides
included:

```tsx
<Theme theme={{ surface: '#fdf6ec' }} themeDark={{ surface: '#1c1633' }}>
  <Card>…</Card>
</Theme>
```

`theme` applies in both schemes; `themeLight` / `themeDark` override while
that scheme is active. Themes nest: tokens resolve from the *nearest*
enclosing Theme, so an inner `<Theme>` wins inside its region — and one that
only sets `themeDark` lets the outer palette show through while light is
active. One caveat: custom properties follow the DOM, not the React tree,
so content portaled elsewhere (a Modal or Sheet given an `areaId`) escapes a
scoped Theme unless the portal target itself sits inside the wrapper. Palettes are derived the same way everywhere: give a
`surface` and the raised surface, ink, muted ink and border follow from it,
keeping its hue cast (see `setThemeStyle` below). `<Theme>` never decides
the scheme — the per-scheme props activate exactly when the host's stamp
(or the system preference) says so.

Everything below is the plumbing `<Theme>` is built on. Reach for it when
you're outside React or need finer control.

### Plain CSS

Because the tokens are custom properties, a host can retint either scheme
from its own stylesheet without touching component internals:

```css
:root[data-theme='dark'] {
  --prismal-surface: #12141c;
  --prismal-surface-raised: #181b26;
}
```

## `setThemeStyle` — scoped theming from JS

For retinting from the JS side — or theming just a subtree — use
`setThemeStyle`. It works exactly like `setAccentStyle`: it writes the token
variables into a style object, and applying that style to an element scopes
the theme to that element's subtree, since custom properties cascade no
further than where they are set.

```tsx
import { setThemeStyle } from '@prismal/react';

// One color in, the full token set out.
const style = setThemeStyle({}, { surface: '#12141c' });

<div style={style}>
  {/* every Prismal component in here uses the derived palette */}
</div>
```

Only `surface` is required. The raised surface, ink, muted ink and border
are derived from it — lightened on a dark surface, darkened on a light one,
always keeping the surface's own hue cast, so a blue-black base yields
blue-cast ink and borders. Any explicit value overrides its derived
counterpart:

```tsx
setThemeStyle({}, {
  surface: '#12141c',
  surfaceRaised: '#181b26', // override the derived raised surface
  // text, textMuted, border still derived
});
```

Note that `setThemeStyle` sets the tokens for *both* schemes on that scope —
it's a retint, not a scheme switch. The light/dark decision still belongs to
the stamp.

## Retinting one scheme: `ThemeRetint` / `getThemeCss`

`setThemeStyle` applies its palette in *both* schemes — inline custom
properties outrank every stylesheet rule, so at the root it would force a
dark palette onto light too. To retint **only one scheme** (the common case:
a host's own brand of dark, with light untouched), the palette has to land
as stylesheet rules under the contract's own selectors. `ThemeRetint` does
exactly that — mount it once at the app root:

```tsx
import { ThemeRetint } from '@prismal/react';

<ThemeRetint scheme="dark" theme={{
  surface: '#12141c',
  surfaceRaised: '#181b26',
}} />
```

It still never decides the scheme — the retint activates exactly when
Prismal's own dark does: system-dark unless stamped light, or an explicit
`data-theme="dark"`. Outside React, `getThemeCss(theme, scheme)` returns the
same CSS as a string. Both derive missing values the way `setThemeStyle`
does, and both keep the contract's selectors defined in one place — don't
hand-copy the two dark rules into host code.

## Per-component surface: `bg`, `bgLight`, `bgDark`

Every component accepts a surface override through `ComponentProps`,
honoured by the surface carriers (Card — and Sheet, Modal and Sidebar
through it):

```tsx
<Card bg="#f4f0ff">…</Card>                          // both schemes
<Card bgLight="#f4f0ff" bgDark="#1c1633">…</Card>    // per scheme
```

An inline style can't see which scheme is active, so these set one variable
per scheme (`--prismal-bg-light` / `--prismal-bg-dark`) and the component
stylesheets pick the right slot inside the same light/dark rules that swap
the tokens. The variables inherit — set them on a container and every
surface below it retints:

```tsx
import { setBgStyle } from '@prismal/react';

const style = setBgStyle({}, { bgDark: '#181b26' });
<section style={style}>…</section>
```

## For contributors: the `vars.dark` mixin

Component styling that the shared tokens can't express (Canvas's slate SVG
palette, for instance) uses the `vars.dark` mixin, which wraps declarations
in the contract's two rules:

```scss
@use '../../styles/vars';

.my-component-glyph {
  fill: #64748b;

  @include vars.dark {
    fill: #94a3b8;
  }
}
```

Never test `[data-theme='dark']` directly — an un-anchored attribute
selector misses the system preference entirely, and honours stamps on
elements other than `:root`, which the contract reserves for the host.

Prefer the tokens wherever they fit: a surface should be
`var(--prismal-surface-raised)`, not a hand-picked pair of colors. Colors
that are *contrast against accent* (a label on a `--color-primary`
background) or overlays on media (a caption over an image) are theme-
independent and stay literal.
