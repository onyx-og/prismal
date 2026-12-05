# @prismal/livrea

Prismal components as [livrea](https://github.com/onyx-ac/livrea) blocks. Theme authors place them in slots and tune them in livrea's visual builder. The app renders them with real `@prismal/react` components.

> **Status: beta scaffold.** It needs livrea's block API (`defineBlock`, `field.blocks`, `useOverlayLayer`), which is on livrea's `develop` branch and not in a published release yet. Until it is, `livrea` is a dev dependency on a local checkout (`file:../../../onyx-ac/livrea/packages/livrea`). Point that at the release once it's out. The Sheet adapter also needs `SheetArea`, which comes after `@prismal/react@1.1.0-beta.0`.

## Two entry points, two sides

A livrea theme runs sandboxed in a worker. It can't import React or Prismal; it can only place *host components* by name, which the app renders. So the package is split along that line:

| Import | Runs in | Contains | Depends on |
|---|---|---|---|
| `@prismal/livrea` | the theme's worker | blocks (`defineBlock`) and host component references | `livrea` |
| `@prismal/livrea/react` | the app | adapters that render Prismal, keyed by host name | `react`, `@prismal/react`, `livrea/react` |

Both import their host names and prop scales from one shared module, so they can't drift apart.

## Theme side

```tsx
import { defineSettings, field, settingsJson } from 'livrea';
import { PRISMAL_BLOCKS, PRISMAL_BLOCK_IDS } from '@prismal/livrea';

export const settings = defineSettings({
  homeMain: field.blocks({
    label: { en: 'Home: main content' },
    allowed: ['my-hero', ...PRISMAL_BLOCK_IDS],
    default: []
  })
});

export const theme = { /* layout, pages, */ settings, blocks: [...myBlocks, ...PRISMAL_BLOCKS] };
export const schema = settingsJson(settings, { blocks: [...myBlocks, ...PRISMAL_BLOCKS] });
```

| Block | Fields | Slots |
|---|---|---|
| `prismal-card` | padding, corners, layout, elevation, accent, header/footer on/off | `Header`, `Body`, `Footer` |
| `prismal-button` | label, style, size, icon, action, action value | none |
| `prismal-sheet` | button label, title, side | `Body` |

`prismal-button` calls the theme's `this.action(action, value)` when pressed, using one of the actions your app declares (for example `navigate` with `articles`). With no action set, it does nothing.

## App side

```tsx
import { hostNames } from 'livrea/react';
import { PRISMAL_HOSTS } from '@prismal/livrea/react';
import '@prismal/react/lib/index.css';

const components = { ...appComponents, ...PRISMAL_HOSTS };
// The theme client's policy must allow them: hosts: hostNames(components)
```

## How it bridges the gap

Only plain data crosses from theme to app, so the adapters follow a few conventions:

- **Scales are spelled as Prismal spells them.** `padding` is `none/xs/s/m/l`, `borderRadius` is `none/xs/sm/md/lg/xl/full`, and elevation goes from 0 to 4. They live in `src/shared.ts`.
- **ReactNode props become slots.** Card's `header` and `footer` travel as children inside region markers (`PrismalCardHeader`, `PrismalCardFooter`), and the adapter lifts them back into the props.
- **Callbacks become function references.** livrea turns a top-level function prop into a callback into the theme. Nested ones (inside arrays or objects) don't survive the trip, so adapters expose one callback, such as `onSelect(id)`, instead.
- **Components with a `data` form use it** rather than inspecting `children`. A slot reaches React as a single unit element, however many blocks it holds.
- **Interactive state stays in the app.** A sheet's open state, and later Canvas drags, live in the adapter, so nothing waits on a trip through the worker.
- **Overlays cover the theme's screen.** Under a livrea `OverlayLayerProvider` (the builder's device screen provides one), the Sheet adapter portals into it inside a `SheetArea`. Without one, it covers the window as usual.

## Adding a component

1. Add its host name and value scales to `src/shared.ts`.
2. Theme side: in `src/blocks/<name>.tsx` (with the `/** @jsxImportSource livrea */` pragma), add a `hostComponent()` and a `defineBlock()` whose `field.*` controls map onto the props. Add it to `PRISMAL_BLOCKS`.
3. App side: in `src/react/<name>.tsx`, add an adapter that reads every prop with `read.*` and falls back to Prismal's defaults. Add it to `PRISMAL_HOSTS`.
