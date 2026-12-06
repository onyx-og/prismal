# Type Alias: ShapeRotation

> **ShapeRotation** = `0` \| `90` \| `180` \| `270`

Defined in: [packages/react/src/components/Canvas/core/types.ts:36](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/types.ts#L36)

Degrees clockwise a node's ports (and any rotation-aware detail its renderer draws) are turned from
that kind's own authored default. Each kind picks its own meaning for "0" — whichever orientation it
was drawn in — so this is kind-relative, not a global compass value.
