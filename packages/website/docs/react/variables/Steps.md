# Variable: Steps

> `const` **Steps**: `FC`\<[`StepsProps`](../interfaces/StepsProps.md)\>

Defined in: packages/react/src/components/Steps/index.tsx:64

## Component

Steps

## Description

Where the user is in a multi-step flow: each step with its
label, the current one marked, the done ones filled.

## Aliases

Stepper, Wizard steps, Progress steps, ~Progress, ~Timeline

## Param

**props**

The component props.

## Returns

The rendered Steps component.

## Example

```ts
<Steps current={1} steps={[{ label: 'Account' }, { label: 'Verify email' }, { label: 'Your handle' }]} />
```
