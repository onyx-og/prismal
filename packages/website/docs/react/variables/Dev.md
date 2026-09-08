# Variable: Dev

> `const` **Dev**: `object`

Defined in: [packages/react/src/index.ts:150](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/index.ts#L150)

## Type Declaration

### Sandbox

> **Sandbox**: `FC`\<[`SandboxProps`](../interfaces/SandboxProps.md)\>

#### Component

Sandbox

#### Description

A live prop-editing playground: clones its children with editable props driven by a
schema (props-map.json) generated from the package's exported `*Props` interfaces. Used in docs to
let readers tweak a component's props and see the result update in place.

#### Param

**props**

The component props.

#### Returns

The rendered Sandbox component.

#### Example

```ts
<Sandbox>
  <Button type="primary">Primary Button</Button>
</Sandbox>
```
