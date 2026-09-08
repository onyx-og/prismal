# Interface: UseViewportOptions

Defined in: [packages/react/src/components/Canvas/core/useViewport.ts:19](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/useViewport.ts#L19)

## Properties

### maxZoom?

> `optional` **maxZoom?**: `number`

Defined in: [packages/react/src/components/Canvas/core/useViewport.ts:24](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/useViewport.ts#L24)

***

### minZoom?

> `optional` **minZoom?**: `number`

Defined in: [packages/react/src/components/Canvas/core/useViewport.ts:23](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/useViewport.ts#L23)

***

### onViewportChange?

> `optional` **onViewportChange?**: (`viewport`) => `void`

Defined in: [packages/react/src/components/Canvas/core/useViewport.ts:22](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/useViewport.ts#L22)

#### Parameters

##### viewport

[`Viewport`](Viewport.md)

#### Returns

`void`

***

### panEnabled?

> `optional` **panEnabled?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/useViewport.ts:27](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/useViewport.ts#L27)

***

### viewport?

> `optional` **viewport?**: [`Viewport`](Viewport.md)

Defined in: [packages/react/src/components/Canvas/core/useViewport.ts:21](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/useViewport.ts#L21)

Controlled viewport. Omit to let the hook manage pan/zoom internally.

***

### zoomEnabled?

> `optional` **zoomEnabled?**: `boolean`

Defined in: [packages/react/src/components/Canvas/core/useViewport.ts:28](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/useViewport.ts#L28)

***

### zoomStep?

> `optional` **zoomStep?**: `number`

Defined in: [packages/react/src/components/Canvas/core/useViewport.ts:26](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/core/useViewport.ts#L26)

Multiplier applied per zoom-in step (button or ctrl/pinch-wheel notch). Defaults to 1.2.
