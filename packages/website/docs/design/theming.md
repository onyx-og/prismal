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

## Styling a component's parts: `styles`

Menu, Breadcrumb, Steps, Table and Gallery (components that render their own
parts from data) take a `styles` tree, and so do the controls: Button, Chip,
Card and the text fields. A tree sets parts, states, modes, schemes and
depth, with values given as token shorthands.

```tsx
<Menu
  data={items}
  styles={{
    item: { padding: 'sm', ':current': { bg: 'primary/12', color: 'primary' } },
    '@collapsed': { item: { justify: 'center' }, label: { hidden: true } },
    '@dark': { item: { ':current': { bg: 'primary/20' } } },
  }}
/>
```

- **Keys:** a bare key is a part (`item`, `icon`); `:state` a state;
  `@mode` a mode the component is in (`@collapsed`, `@vertical`);
  `@dark` / `@light` a scheme (colours only); `level: { 2: … }` a depth.
- **Shorthands:** spacing `none`…`xl` (density follows), colours by token
  name with optional opacity (`primary/12`), `size`, `weight`, `radius`,
  `shadow`, `hidden`. A raw CSS value works for one-offs, but it is the one
  thing a theme can no longer retint.
- **No `@dark` needed for most styles:** shorthands resolve to tokens, and
  the tokens already follow the scheme.
- **Compiled to CSS variables** in the component's `style` attribute, never
  an injected `<style>`, so it works under a strict CSP. Each slot is a
  documented variable -- `--prismal-<component>-<part>[-<state>]-<prop>` --
  that plain CSS can set too. Instance props (`padding`, `size`…) still win.

Each component's `*Styles` type lists its parts and states, and its
`*Slots` manifest (`menuSlots`, `tableSlots`…) lists every variable.

For the controls, the tree's slots come before the flat variables below, so
those keep working:

| Component | Parts and states | Modes |
| --- | --- | --- |
| Button | `root`: bg, color, border, padding, height, gap, radius, shadow; `:hover` (colours, and `bg` colours the ripple), `:active` (shadow) | `@xs`…`@lg`, `@default` / `@primary` / `@text`, `@circle` |
| Chip | `root`: bg, color, border, padding, height, gap, radius, size, weight; `:hover`, `:selected` (colours) | `@sm`…`@lg`, `@default` / `@primary` / `@text` (the look shown, so a selected chip is in its `selectedType` mode) |
| Card | `root`: bg, color, radius, shadow, padding (every section); `header` / `footer`: padding, bg, color; `body`: padding | `@vertical`, `@horizontal` |
| Fields (`FieldStyles`, shared) | `root`: padding, paddingBlock, paddingInline, radius, bg, border (resting colours; focus and hover keep the accent tint) | none |

```tsx
<Button styles={{ root: { radius: 'full' }, '@sm': { root: { padding: ['xs', 'md'] } } }}>Save</Button>
<TextInput name="q" styles={{ root: { paddingInline: 'sm', '@dark': { border: 'primary/40' } } }} />
```

## Padding and size slots

Every padding defaults to the spacing scale (so density reaches it) and can be
set on its own from a theme, a preset's `vars`, or plain CSS. Sized controls
take a per-size slot first, then one for all sizes:

| Component | Variables |
| --- | --- |
| Button | `--prismal-button-padding-{xs,sm,md,lg}`, `--prismal-button-padding`; `--prismal-button-height-{size}`, `--prismal-button-height` |
| Chip | `--prismal-chip-padding-{sm,md,lg}`, `--prismal-chip-padding`; `--prismal-chip-height-{size}`, `--prismal-chip-height` |
| Text fields (TextInput, NumberInput, DateInput, Select, Textarea) | `--prismal-field-padding`, or its halves `--prismal-field-padding-block` / `-inline` (prefixes, suffixes and Textarea's header and footer follow the inline half) |
| Card | `--prismal-card-padding` (the `padding` prop wins) |
| Table | `styles.cell.padding`, `styles.caption.padding` (`--prismal-table-cell-padding`, `-caption-padding`) |
| Alert | `--prismal-alert-padding` |
| Tabs | `--prismal-tabs-panel-padding` |
| Accordion | `--prismal-accordion-title-padding`, `--prismal-accordion-content-padding` (inline) |
| Dropdown | `--prismal-dropdown-toggle-padding`, `--prismal-overlay-padding` (the panel) |
| SearchBar | `--prismal-searchbar-button-padding` |

Controls (Button, Chip, the text fields) size their box in `em` of their own
font: height and padding follow the text, so a control whose font is changed
(or that sits in larger fluid body text) keeps its proportions. Density
scales the block axis only -- height and vertical padding -- and leaves side
padding alone, so labels keep their breathing room in a compact theme.
Button's font is a step of the type scale.

## The type scale

Every `--prismal-font-size-*` step is a multiple of `--prismal-font-base`
(xs .75, sm .875, md 1, lg 1.125, xl 1.5), and the base is fluid: `1rem` up
to a 400px viewport, growing linearly to `1.17rem` at 1000px. Body text and
controls share it, so they grow together; it is rem underneath, so the
user's font setting still applies; and a component's text is the same size
wherever it sits (a button in a heading doesn't grow with the heading -- set
its `size` or `styles.root.size` for that).

Headings have their own steps, `--prismal-font-size-h1` … `-h6`: a
ratio of the base that widens with the viewport too (h1 is 2x the base at
400px and 2.5x at 1000px: 32px to 46.8px by default), so the hierarchy opens
up on large screens. They are rem-based like the rest, so a heading is the
same size wherever it sits.

A preset sets the base with `tokens.fontBase` (`'1rem'` for a fixed scale)
and single steps with `tokens.fontSize`: a number is a multiple of the base,
so `{ sm: .8125 }` stays fluid; a string is a fixed size.

## Theme presets

A preset is a theme's whole look: token values (scales, palette per scheme,
density) and a `styles` tree per component, applied to every instance under
a `<Theme>`.

```tsx
import { Theme, presets } from '@prismal/react';

<Theme preset={[presets.soft, presets.compact]} accent="#0f766e" />
```

Built in: `default` (today's look), `soft` (rounder, tinted raised surface
in light, highlighted current items), `flat` (no shadows, hairline borders)
and `compact` (¾ spacing, a step smaller text). They are plain objects:
spread one and change a line, or merge several left to right.

```ts
const brand: ThemePreset = {
  ...presets.soft,
  tokensDark: { surface: '#12141c' },
  components: {
    ...presets.soft.components,
    breadcrumb: { item: { size: 'lg' } },
    button: { root: { radius: 'full' } },
    field: { root: { radius: 'md' } }, // every text field
  },
};
```

A preset compiles to rules in the `prismal-preset` cascade layer, so the
precedence holds whatever loads first:

1. Prismal's defaults (`prismal-tokens` layer)
2. the preset (`prismal-preset` layer)
3. your own CSS (unlayered)
4. `<Theme>`'s own props
5. an instance's props and `styles`

Palette values in `tokens` apply in both schemes; put scheme-specific ones
in `tokensLight` / `tokensDark`. Under a CSP that forbids inline `<style>`,
pass `nonce` to `<Theme>`, or write the CSS out at build time with
`getPresetCss(preset)` and ship it as a stylesheet.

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
