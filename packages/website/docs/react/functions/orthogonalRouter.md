# Function: orthogonalRouter()

> **orthogonalRouter**(`options?`): [`EdgeRouter`](../type-aliases/EdgeRouter.md)\<`any`\>

Defined in: [packages/react/src/components/Canvas/core/routing.ts:182](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/core/routing.ts#L182)

Right-angled routing: a straight stub out of each port, a perpendicular escape when a wire would
otherwise cross the body of the node it just left, then axis-aligned runs between the two.

It clears each endpoint's *own* node only. It is not a general obstacle-avoiding router and will
still cross unrelated parts.

## Parameters

### options?

`OrthogonalRouterOptions` = `{}`

## Returns

[`EdgeRouter`](../type-aliases/EdgeRouter.md)\<`any`\>
