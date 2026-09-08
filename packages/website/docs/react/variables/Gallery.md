# Variable: Gallery

> `const` **Gallery**: `FC`\<[`GalleryProps`](../interfaces/GalleryProps.md)\<`any`\>\>

Defined in: [packages/react/src/components/Gallery/index.tsx:53](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Gallery/index.tsx#L53)

## Component

Gallery

## Description

A masonry gallery with infinite-scroll loading, randomized tile ratios for items that
don't specify their own, and an optional per-item legend.

## Param

**props**

The component props.

## Returns

The rendered Gallery component.

## Example

```ts
<Gallery
  data={photos}
  itemRenderer={(photo) => <img src={photo.src} alt={photo.alt} />}
  legend={(photo, ctx) => <span>{photo.caption} — {String(ctx.now)}</span>}
  legendContext={{ now: Date.now() }}
  onLoadMore={loadNextPage}
/>
```
