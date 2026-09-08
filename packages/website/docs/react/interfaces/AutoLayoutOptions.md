# Interface: AutoLayoutOptions

Defined in: packages/react/src/components/Canvas/core/layout.ts:17

## Extended by

- [`UseAutoLayoutOptions`](UseAutoLayoutOptions.md)

## Properties

### direction?

> `optional` **direction?**: `"horizontal"` \| `"vertical"`

Defined in: packages/react/src/components/Canvas/core/layout.ts:19

Axis the graph flows along. Perpendicular siblings are centered on the cross axis. Defaults to "vertical".

***

### layerSpacing?

> `optional` **layerSpacing?**: `number`

Defined in: packages/react/src/components/Canvas/core/layout.ts:23

Minimum gap between layers along the flow axis, in px — layers spread further apart on a larger canvas.

***

### nodeSpacing?

> `optional` **nodeSpacing?**: `number`

Defined in: packages/react/src/components/Canvas/core/layout.ts:21

Minimum gap between sibling nodes on the cross axis, in px.

***

### padding?

> `optional` **padding?**: `number`

Defined in: packages/react/src/components/Canvas/core/layout.ts:25

Outer margin kept clear around the canvas edges, in px.
