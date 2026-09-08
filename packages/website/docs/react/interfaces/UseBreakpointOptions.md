# Interface: UseBreakpointOptions

Defined in: [packages/react/src/hooks/useBreakpoint/index.ts:23](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/hooks/useBreakpoint/index.ts#L23)

## Properties

### deps?

> `optional` **deps?**: `unknown`[]

Defined in: [packages/react/src/hooks/useBreakpoint/index.ts:27](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/hooks/useBreakpoint/index.ts#L27)

Extra dependencies that re-trigger `effect` even when the breakpoint itself hasn't changed.

***

### effect?

> `optional` **effect?**: (`breakpoint`) => `void` \| (() => `void`)

Defined in: [packages/react/src/hooks/useBreakpoint/index.ts:25](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/hooks/useBreakpoint/index.ts#L25)

Called whenever the active breakpoint changes; may return a cleanup function, like useEffect.

#### Parameters

##### breakpoint

[`Breakpoint`](../type-aliases/Breakpoint.md)

#### Returns

`void` \| (() => `void`)

***

### node?

> `optional` **node?**: `ReactNode` \| ((`breakpoint`) => `ReactNode`)

Defined in: [packages/react/src/hooks/useBreakpoint/index.ts:29](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/hooks/useBreakpoint/index.ts#L29)

A node to render for the current breakpoint, either static or resolved per-breakpoint.
