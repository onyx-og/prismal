# Variable: ViewportControls

> `const` **ViewportControls**: `FC`\<[`ViewportControlsProps`](../interfaces/ViewportControlsProps.md)\>

Defined in: [packages/react/src/components/Canvas/core/ViewportControls.tsx:17](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/ViewportControls.tsx#L17)

## Component

ViewportControls

## Description

A small floating zoom-in/zoom-out/reset control docked to the canvas, showing the
current zoom percentage (click it to reset to 100%). Purely a convenience over `useViewport`'s
`zoomIn`/`zoomOut`/`resetView` — wheel/pinch-zoom and drag-to-pan work without it.
