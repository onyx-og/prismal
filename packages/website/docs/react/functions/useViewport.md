# Function: useViewport()

> **useViewport**(`containerRef`, `options?`): `object`

Defined in: [packages/react/src/components/Canvas/core/useViewport.ts:49](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/useViewport.ts#L49)

useViewport

## Parameters

### containerRef

`RefObject`\<`SVGSVGElement` \| `null`\>

### options?

[`UseViewportOptions`](../interfaces/UseViewportOptions.md) = `{}`

## Returns

`object`

### handleBackgroundPointerDown

> **handleBackgroundPointerDown**: (`event`) => `void`

#### Parameters

##### event

`PointerEvent`\<`SVGSVGElement`\>

#### Returns

`void`

### handlePointerMove

> **handlePointerMove**: (`event`) => `void`

#### Parameters

##### event

`PointerEvent`

#### Returns

`void`

### handlePointerUp

> **handlePointerUp**: (`event`) => `void`

#### Parameters

##### event

`PointerEvent`

#### Returns

`void`

### handleWheel

> **handleWheel**: (`event`) => `void`

#### Parameters

##### event

`WheelEvent`\<`SVGSVGElement`\>

#### Returns

`void`

### lastPanMoved

> **lastPanMoved**: `RefObject`\<`boolean`\>

### resetView

> **resetView**: () => `void`

#### Returns

`void`

### viewport

> **viewport**: [`Viewport`](../interfaces/Viewport.md)

### zoomIn

> **zoomIn**: () => `void`

#### Returns

`void`

### zoomOut

> **zoomOut**: () => `void`

#### Returns

`void`

## Description

Drives Canvas's pan (drag-the-background, or wheel/trackpad scroll) and zoom
(ctrl/cmd+wheel — how browsers report trackpad pinch — or the zoom buttons), zooming toward the
cursor so the point under it stays put. Controlled/uncontrolled like `Tabs`: pass `viewport` +
`onViewportChange` to own the value, or omit both to let the hook manage it internally.
