# Proposal: Prismal should adhere to the host's theme preference

Status: draft, to be dispatched to the prismal repo
Origin: Pads suite theme preference (paper ADR-0028)

## The problem

Prismal customizes accent, and nothing else. Its components paint their
surfaces and text in fixed light-scheme colors — white-ish Cards, near-black
Text — so the moment a host app goes dark, Prismal content turns black on
black: the host can retint its own chrome around the components, but not the
components themselves.

Pads now carries a suite-wide theme preference: `system` (the
`prefers-color-scheme` media query decides) or an explicit `light`/`dark`,
stamped by the host as `data-theme="light" | "dark"` on the document element.
No stamp means system. Prismal is the one layer that ignores it.

## Proposed contract

1. **Tokens, not colors.** Components read their surface/ink colors from CSS
   custom properties with light defaults — the same mechanism accent already
   rides. At minimum: `--prismal-surface`, `--prismal-surface-raised` (Card,
   menus, modals), `--prismal-text`, `--prismal-text-muted`, `--prismal-border`.

2. **Honor the stamp, in two rules.** The dark values apply exactly twice:

   ```css
   @media (prefers-color-scheme: dark) {
       :root:not([data-theme='light']) { /* dark tokens */ }
   }
   :root[data-theme='dark'] { /* dark tokens */ }
   ```

   The media query rules `system`; the attribute outranks it in both
   directions. This is the standard opt-out pattern, and it is what the Pads
   stylesheets already do — Prismal adopting it means one selector convention
   across the whole page.

3. **No toggle of its own.** Prismal never decides the theme and ships no
   switcher; the host owns the preference and the stamp. A host that stamps
   nothing gets exactly today's behavior in light system settings — the
   defaults make this change invisible until a host opts in, so it is not
   breaking.

4. **Overridable per host.** Because the tokens are custom properties, a host
   can retint either scheme (`:root[data-theme='dark'] { --prismal-surface:
   #12141c; }`) without touching component internals — accent customization
   and theming become the same story.

## Why not a ThemeProvider prop

A React context would work for Prismal's own tree, but the stamp has to reach
plain CSS in host stylesheets anyway (they color everything around the
components), and a prop would let two subtrees disagree — the per-app
granularity the suite explicitly rejects. One attribute on `<html>`, readable
by every stylesheet on the page, is the whole API.
