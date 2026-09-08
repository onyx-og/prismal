# Finding: an open Prismal dropdown panel has no surface of its own

Date: 2026-09-01 · Affects: `@prismal/react` ≥ 1.0.3 (`Dropdown`), via
[`@pads/ui`'s ContextMenu](../../packages/ui/src/ContextMenu.tsx)

## Observed

Every app that opens a context menu paints its own background behind each
menu row, and each one had to be taught the theme separately:

| Where | The override |
| :--- | :--- |
| Note | `.context-menu-item` in `views/Paper/index.scss` — white, hardcoded |
| Office | `.context-menu-item` in `views/Office/Browse.css` — copied from Note, with a comment saying so |
| Desktop shell | the same class again, added with the tab-strip menu |

Each is a *per-row* card: background, radius, `0.5rem` margin, and a shadow
ring, so an open menu reads as a stack of floating pills rather than one
panel. All three were invisible in dark mode until fixed by hand — a fixed
white box under a label whose colour follows the theme.

## Cause

The panel that holds the rows is styled for position and reveal only. From
`@prismal/react/lib/index.css`:

```css
.prismal-dropdown .prismal-dropdown-select > .prismal-dropdown-content {
    list-style: none; padding: 0; margin: 0;
    position: absolute; /* offsets, visibility, clip-path, transition */
}
```

No `background`, no border, no elevation — the rows sit directly on whatever
is behind the menu. The *toggle* beside it does get one
(`.prismal-dropdown-select.type-primary { background-color: var(--prismal-surface-raised) }`),
so the tokens exist and are already themed; the panel simply does not use
them.

That is what the per-row cards are compensating for. They are not a look
anyone chose three times — they are three copies of the same workaround for
a transparent panel, which is also why the theme had to be re-taught three
times.

## What the fix is

`.prismal-dropdown-content`, when open, should carry the raised surface it
already has tokens for: `--prismal-surface-raised`, `--prismal-text`, a
border from `--prismal-border`, and one elevation for the panel as a whole —
themed once, in the component that owns menus
([design system](../specs/design-system.md): surfaces, elevation and menu
rows belong to Prismal, not to the shell around it).

With that in place all three `.context-menu-item` blocks delete, and the
`accent` prop stays the only thing `@pads/ui`'s ContextMenu has to say about
appearance.

## Meanwhile

The overrides stay — without them the menus are unreadable — but they are now
theme-aware everywhere (ADR-0028's two-block pattern) rather than white-only.
Retire them when the panel gets its surface, not before.

Related: [prismal-labels-and-menu-semantics.md](../proposals/prismal-labels-and-menu-semantics.md),
the other standing gap in the same components.
