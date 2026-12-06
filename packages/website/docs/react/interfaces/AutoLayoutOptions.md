# Interface: AutoLayoutOptions

Defined in: [packages/react/src/components/Canvas/core/layout.ts:17](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/layout.ts#L17)

## Extended by

- [`UseAutoLayoutOptions`](UseAutoLayoutOptions.md)

## Properties

### direction?

> `optional` **direction?**: `"horizontal"` \| `"vertical"`

Defined in: [packages/react/src/components/Canvas/core/layout.ts:19](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/layout.ts#L19)

Axis the graph flows along. Perpendicular siblings are centered on the cross axis. Defaults to "vertical".

***

### layerSpacing?

> `optional` **layerSpacing?**: `number`

Defined in: [packages/react/src/components/Canvas/core/layout.ts:23](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/layout.ts#L23)

Minimum gap between layers along the flow axis, in px — layers spread further apart on a larger canvas.

***

### nodeSpacing?

> `optional` **nodeSpacing?**: `number`

Defined in: [packages/react/src/components/Canvas/core/layout.ts:21](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/layout.ts#L21)

Minimum gap between sibling nodes on the cross axis, in px.

***

### padding?

> `optional` **padding?**: `number`

Defined in: [packages/react/src/components/Canvas/core/layout.ts:25](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/layout.ts#L25)

Outer margin kept clear around the canvas edges, in px.
