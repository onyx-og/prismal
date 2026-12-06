# Variable: Gallery

> `const` **Gallery**: `FC`\<[`GalleryProps`](../interfaces/GalleryProps.md)\<`any`\>\>

Defined in: [packages/react/src/components/Gallery/index.tsx:54](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Gallery/index.tsx#L54)

## Component

Gallery

## Description

A masonry gallery with infinite-scroll loading, randomized tile ratios for items that
don't specify their own, and an optional per-item legend.

## Aliases

Image gallery, Photo grid, ~Lightbox, ~Masonry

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
