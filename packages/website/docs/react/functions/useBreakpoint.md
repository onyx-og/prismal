# Function: useBreakpoint()

> **useBreakpoint**(`options?`): [`UseBreakpointResult`](../interfaces/UseBreakpointResult.md)

Defined in: [packages/react/src/hooks/useBreakpoint/index.ts:50](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/hooks/useBreakpoint/index.ts#L50)

useBreakpoint

## Parameters

### options?

[`UseBreakpointOptions`](../interfaces/UseBreakpointOptions.md) = `{}`

Optional effect/deps/node configuration.

## Returns

[`UseBreakpointResult`](../interfaces/UseBreakpointResult.md)

The current breakpoint and resolved node (null if `node` wasn't provided).

## Description

Tracks the current responsive breakpoint (the same xs/sm/md/lg/xl bands defined in
styles/utils.scss), optionally running an effect and/or resolving a node whenever it changes.

## Examples

```ts
const { breakpoint } = useBreakpoint();
```

```ts
const { node } = useBreakpoint({ node: (bp) => bp === "xs" ? <MobileNav /> : <DesktopNav /> });
```

```ts
useBreakpoint({ effect: (bp) => console.log("now at", bp), deps: [someValue] });
```
