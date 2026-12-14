# Proposal: a `styles` tree for data-driven components, with light/dark and theme presets

Status: **implemented**, except generated per-component slot docs. Core in
`utils/styles` and `styles/slots.scss`; `styles` trees on Menu, Breadcrumb (with
requests 18 and 20), Steps, Table and Gallery; presets in `utils/presets` with
`<Theme preset nonce>`, `getPresetCss`, and the built-in `default`, `soft`, `flat` and
`compact`. Deviations from this draft: presets name their scheme tokens
`tokensLight` / `tokensDark`; raw values are typed as a branded string rather than a
`Raw<>` wrapper; a mode and a depth together are not expressible in a preset. Answers dits request 21 (`docs/prismal-requests.md`
in dits). Folds in requests 18–20 (Breadcrumb size and background, the light raised surface).

## The problem

A component built from `data` (Menu, Table, Gallery, Steps, Breadcrumb) renders its own
parts. The app can reach the root (`style`, `className`) and, at most, each item's
`className`. Nothing reaches the icon, label or chevron, a state (current, hover, open,
disabled), a depth, or a mode (collapsed, vertical). Apps fall back to CSS on Prismal's
internal classes, such as `.dits-nav-settings .prismal-menu-item`. That breaks whenever the
markup changes, and it has to win on specificity.

## The shape (as dits proposed it)

```tsx
<Menu
  data={items}
  styles={{
    item: {
      padding: 'sm',
      ':current': { bg: 'primary/12', color: 'primary' },
      ':hover': { bg: 'primary/6' },
      icon: { size: 'md' },
      label: { weight: 'semibold' },
    },
    submenu: { indent: 'md', level: { 2: { item: { size: 'sm' } } } },
    '@collapsed': { item: { justify: 'center' }, label: { hidden: true } },
    '@dark': { item: { ':current': { bg: 'primary/20' } } },
  }}
/>
```

The keys follow four rules:
- **Bare keys** are parts.
- **`:` keys** are states.
- **`level`** sets values by depth.
- **`@` keys** are modes, including the colour scheme.

The values are a small set of shorthands that resolve to tokens. A styles tree never
holds arbitrary CSS.

## How it compiles

**To custom properties only.** The tree becomes slot variables written into the
component root's `style` attribute. It never injects a `<style>` element, because dits
runs a strict CSP that allows `style` attributes but needs a nonce for `<style>`. Plain
CSS can set the same variables, so the tree and a stylesheet are two ways to set one
thing.

**Prismal keeps the selectors.** States, depths and modes stay in Prismal's own CSS
(`.is-current`, `[data-depth="2"]`, `.is-collapsed`). Each rule reads its own variable
and falls back through a chain:

```scss
.prismal-menu-item.is-current {
  background: var(--prismal-menu-item-current-bg,
              var(--prismal-menu-item-bg,
              color-mix(in srgb, var(--color-primary-light) 18%, transparent)));
}
```

**Variable naming.** Names follow the pattern
`--prismal-<component>-<part>[-<state>][-d<depth>][-<mode>]-<property>`. For example:
- `--prismal-menu-item-current-bg`
- `--prismal-menu-label-collapsed-hidden`
- `--prismal-menu-item-d2-size`

**A slot manifest per component** is the single source for three things:
- the TS types (`MenuStyles`, where a misspelled part fails to compile)
- the SCSS read chains, through a Sass mixin or a small generator
- the documented slot list

It's a short file:

```ts
export const menuSlots = defineSlots({
  item:    { props: ['bg', 'color', 'padding', 'size', 'weight', 'radius', 'justify'],
             states: ['current', 'hover', 'open', 'disabled', 'focus'] },
  icon:    { props: ['size', 'color', 'hidden'] },
  label:   { props: ['weight', 'size', 'hidden'] },
  chevron: { props: ['color', 'hidden'] },
  submenu: { props: ['indent', 'rail'] },
}, { modes: ['collapsed', 'vertical', 'horizontal'], depth: 3 });
```

Without a manifest, the slot names, the types and the CSS would drift apart.

**One helper in `Component`.** `useStyles(manifest, styles)` turns the tree into the
style object, so the shorthands mean the same thing in every component.

## Shorthands

| Key | Accepts | Compiles to |
|---|---|---|
| `padding`, `gap`, `indent` | `none`…`xl`, or `[y, x]` | `var(--prismal-space-N)` (density follows) |
| `bg`, `color`, `border` | `primary`, `surface`, `surface-raised`, `text`, `text-muted`, `border`, `success`… ; `name/NN` for opacity | `var(--color-primary)` ; `color-mix(in srgb, var(--color-primary) NN%, transparent)` |
| `size` | `xs`…`xl` | `var(--prismal-font-size-*)` |
| `weight` | `regular`…`bold` | `var(--prismal-font-weight-*)` |
| `radius` | `none`…`full` | `var(--prismal-radius-*)` |
| `shadow` | `0`…`5`, `overlay` | `var(--prismal-elevation-*)` |
| `hidden` | `true` | a flag variable that the CSS reads (see below) |
| `justify` | `start`, `center`, `end` | the keyword |

**Escape hatch.** A raw CSS value (`'#c93967'`, `'12px'`) is accepted but flagged by the
types (`Raw<string>`). It's allowed for one-offs and discouraged in shared code, because
a raw value is the one thing a theme can no longer retint.

**`hidden` as a variable.** Custom properties can't switch `display` directly. The CSS
reads the flag as `display: var(--…-hidden, revert)`, and the shorthand writes `none`.

## Light and dark

**Most styles need no `@dark` at all.** Every shorthand resolves to a token, and the
tokens already swap with the scheme. A custom property whose value holds `var()` is
resolved on the element that declares it, in whichever scheme is active there. So
`bg: 'primary/12'` is the accent at 12% in light, and the dark accent at 12% in dark.
`color: 'text-muted'` is the muted ink of the active scheme. The tree inherits the theme
contract without doing anything.

**`@dark` and `@light` are for real differences per scheme**, such as a tint that needs
20% on dark but 12% on light. These can't compile to a plain inline variable, since an
inline style can't see which scheme is active (the same problem as `bg`, `bgLight` and
`bgDark`). They reuse that solution: the tree writes scheme-suffixed slots, and Prismal's
CSS chooses between them inside the contract's two dark rules:

```scss
.prismal-menu-item.is-current {
  background: var(--prismal-menu-item-current-bg-light, var(--prismal-menu-item-current-bg, …));
  @include vars.dark {
    background: var(--prismal-menu-item-current-bg-dark, var(--prismal-menu-item-current-bg, …));
  }
}
```

The generator emits this pair only for the properties marked `schemes: true` in the
manifest, which means colour properties. Spacing and type don't change per scheme.

Two rules keep this consistent with the theme contract:
- **Prismal never decides the scheme.** `@dark` is active exactly when Prismal's own dark
  is: system dark unless the page is stamped light, or an explicit `data-theme="dark"`.
- **Modes and the scheme compose in a fixed order.** Collapsed and dark together is
  `--…-collapsed-current-bg-dark`. The chain tries the most specific variable first, then
  steps back: scheme, then mode, then state, then the base slot, then the default.

## Theme presets

A styles tree on one instance fixes one Menu. A **preset** is the same tree, set for a
whole theme: every Menu, Chip and Breadcrumb under it. Presets are where the look of a
theme like Astryx lives. Tokens set colour and scale; presets also set the shape of each
component.

```ts
const soft: ThemePreset = {
  tokens:      { radius: { md: '.75rem', lg: '1rem' }, density: 1.1 },
  tokensLight: { surfaceRaised: 'surface/97 + primary/3' },  // request 19
  components: {
    menu:       { item: { radius: 'md', ':current': { bg: 'primary/12', weight: 'semibold' } } },
    breadcrumb: { root: { bg: 'transparent' }, item: { size: 'lg' } },   // requests 18, 20
    chip:       { root: { radius: 'full' } },
  },
};

<Theme preset={soft} accent="#0f766e" />
<Theme preset={[soft, compact]} />   // merged left to right
```

**How presets compile.** A preset can't use inline style: it applies to every instance,
and to portaled content too. So it compiles to **stylesheet rules setting the same slot
variables**, scoped like `<Theme>` already scopes its tokens:

```css
@layer prismal-tokens, prismal-preset;
@layer prismal-preset {
  .prismal-theme-r1 .prismal-menu, :root .prismal-menu { --prismal-menu-item-radius: var(--prismal-radius-md); }
}
```

**Precedence, from weakest to strongest:**
1. Prismal's defaults (`@layer prismal-tokens`)
2. the preset (`@layer prismal-preset`)
3. the host's own CSS (unlayered, so it beats every preset)
4. the instance's `styles` and props (inline)

Each step is a deliberate choice, and none depends on which stylesheet loads first.

**Built-in presets.** Prismal would ship a few: `default` (today's look), `soft`, `flat`
(no shadows) and `compact`. Each is a plain object, so an app can spread one and change a
line. Density stays a token (`data-prismal-density`); a preset only sets its starting
value.

**CSP.** `<Theme>` injects a `<style>` element today, which dits can't allow without a
nonce. Two options, both proposed:
- `nonce` on `<Theme>`
- `getPresetCss(preset)`, to write the CSS out at build time as a static stylesheet

The instance tree never needs either.

**Request 19 (light raised surface).** This becomes a preset decision instead of a token
change. The `default` preset keeps today's white-on-white. `soft` derives a tinted raised
surface in light. A token change alone would restyle every existing app.

## Requests 18 and 20 without the tree

Both are small enough to fix directly in the meantime, without waiting for the tree:
- **Breadcrumb `size`** (`sm`, `md`, `lg`).
- **Breadcrumb background transparent by default**, with `--prismal-breadcrumb-bg` as its
  slot.

Under the tree they become `breadcrumb.item.size` and `breadcrumb.root.bg`.

## Rollout

1. `defineSlots`, the `useStyles` helper, the SCSS read-chain mixin and shorthand
   resolution, with tests for every shorthand.
2. **Menu first**, since it is dits' case: item, icon, label, chevron, submenu; states;
   depths up to 3; collapsed, vertical and horizontal; schemes for colour properties.
3. Breadcrumb and Steps, both small, to prove the manifest isn't Menu-shaped.
4. `<Theme preset>`, `getPresetCss` and `nonce`; ship `default`, `soft`, `flat` and
   `compact`.
5. Table and Gallery.
6. Document each component's slots, generated from its manifest.

## Open questions

- **Variable count.** Parts × properties × states × depths × modes × schemes multiplies
  fast. The proposal is that the manifest declares which combinations exist, and only
  those get read chains. Is depth 3 enough?
- **`hidden` through a variable** is unusual. The alternative is a class toggled from the
  tree, which needs the tree at render time; it's available there, so either works.
- **Name.** Is `styles` too close to `style`? `slots` or `parts` would read as different.
- **Merging.** Should a preset's component tree and an instance tree merge per key, or
  should the instance win per part? This proposal assumes per key, as CSS does.
- **Other kinds of item:** Group, Chip, Button. Their children are the app's own, so they
  need the tree less, but a preset still wants to reach them (`chip.root.radius`). They
  could expose slots only to presets, with no instance `styles` prop.
