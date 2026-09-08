# Interface: CanvasProps\<TNode, TCtx\>

Defined in: [packages/react/src/components/Canvas/index.tsx:29](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L29)

## Extends

- `ComponentProps`

## Type Parameters

### TNode

`TNode` *extends* [`DiagramNode`](DiagramNode.md) = [`FlowchartNode`](../type-aliases/FlowchartNode.md)\<`any`\>

### TCtx

`TCtx` = [`FlowchartContext`](FlowchartContext.md)

## Properties

### accent?

> `optional` **accent?**: `string`

Defined in: [packages/react/src/utils/colors/index.ts:11](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/utils/colors/index.ts#L11)

#### Inherited from

`ComponentProps.accent`

***

### accentDark?

> `optional` **accentDark?**: `string`

Defined in: [packages/react/src/utils/colors/index.ts:13](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/utils/colors/index.ts#L13)

#### Inherited from

`ComponentProps.accentDark`

***

### accentLight?

> `optional` **accentLight?**: `string`

Defined in: [packages/react/src/utils/colors/index.ts:12](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/utils/colors/index.ts#L12)

#### Inherited from

`ComponentProps.accentLight`

***

### autoLayout?

> `optional` **autoLayout?**: `boolean` \| [`AutoLayoutOptions`](AutoLayoutOptions.md) \| [`LayoutStrategy`](../type-aliases/LayoutStrategy.md)\<`NoInfer`\<`TNode`\>\>

Defined in: [packages/react/src/components/Canvas/index.tsx:64](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L64)

Automatically arranges nodes, re-fitting whenever the canvas resizes. `true` uses the preset's
default arrangement; pass an options object to tune it, or a `LayoutStrategy` of your own to
replace it outright. Off by default so manual node positions are left alone.

***

### borderRadius?

> `optional` **borderRadius?**: `BorderRadius`

Defined in: [packages/react/src/components/Component/index.ts:16](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Component/index.ts#L16)

The border radius of the component.

#### Inherited from

`ComponentProps.borderRadius`

***

### className?

> `optional` **className?**: `string`

Defined in: [packages/react/src/components/Component/index.ts:12](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Component/index.ts#L12)

Additional CSS class for the component.

#### Inherited from

`ComponentProps.className`

***

### connectors

> **connectors**: [`Connector`](Connector.md)[]

Defined in: [packages/react/src/components/Canvas/index.tsx:34](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L34)

***

### context?

> `optional` **context?**: `NoInfer`\<`TCtx`\>

Defined in: [packages/react/src/components/Canvas/index.tsx:48](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L48)

The render context handed to every kind callback. Defaults to the preset's.

***

### data-id?

> `optional` **data-id?**: `string` \| `number`

Defined in: [packages/react/src/components/Component/index.ts:20](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Component/index.ts#L20)

A data-id attribute for testing or identification.

#### Inherited from

`ComponentProps.data-id`

***

### dataFields?

> `optional` **dataFields?**: [`NodeDataField`](NodeDataField.md)[]

Defined in: [packages/react/src/components/Canvas/index.tsx:72](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L72)

Fields rendered on `NodeEditor`'s Data tab. Inferred from the editing node's `data` when omitted.

***

### editable?

> `optional` **editable?**: `boolean`

Defined in: [packages/react/src/components/Canvas/index.tsx:70](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L70)

Shows a `NodeInspector` fieldset over the canvas whenever exactly one node is selected, its
legend hosting an Edit button that opens `NodeEditor` (a Basic-info tab plus a Data tab built
from the node's `data` payload). Submitting either tab calls `onNodesChange`. Defaults to true.

***

### elevation?

> `optional` **elevation?**: `Elevation`

Defined in: [packages/react/src/components/Component/index.ts:14](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Component/index.ts#L14)

The elevation level for box-shadow effects.

#### Inherited from

`ComponentProps.elevation`

***

### height?

> `optional` **height?**: `string` \| `number`

Defined in: [packages/react/src/components/Canvas/index.tsx:93](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L93)

***

### maxZoom?

> `optional` **maxZoom?**: `number`

Defined in: [packages/react/src/components/Canvas/index.tsx:86](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L86)

***

### minZoom?

> `optional` **minZoom?**: `number`

Defined in: [packages/react/src/components/Canvas/index.tsx:85](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L85)

***

### multiSelect?

> `optional` **multiSelect?**: `boolean`

Defined in: [packages/react/src/components/Canvas/index.tsx:50](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L50)

Whether shift/ctrl/meta-click adds to the current selection instead of replacing it. Defaults to true.

***

### nodes

> **nodes**: `NoInfer`\<[`NodeInput`](../type-aliases/NodeInput.md)\<`TNode`\>\>[]

Defined in: [packages/react/src/components/Canvas/index.tsx:33](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L33)

***

### onConnectorsChange?

> `optional` **onConnectorsChange?**: (`connectors`) => `void`

Defined in: [packages/react/src/components/Canvas/index.tsx:36](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L36)

#### Parameters

##### connectors

[`Connector`](Connector.md)[]

#### Returns

`void`

***

### onNodesChange?

> `optional` **onNodesChange?**: (`nodes`) => `void`

Defined in: [packages/react/src/components/Canvas/index.tsx:35](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L35)

#### Parameters

##### nodes

`NoInfer`\<`TNode`\>[]

#### Returns

`void`

***

### onViewportChange?

> `optional` **onViewportChange?**: (`viewport`) => `void`

Defined in: [packages/react/src/components/Canvas/index.tsx:91](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L91)

#### Parameters

##### viewport

[`Viewport`](Viewport.md)

#### Returns

`void`

***

### ~~orientation?~~

> `optional` **orientation?**: [`CanvasOrientation`](../type-aliases/CanvasOrientation.md)

Defined in: [packages/react/src/components/Canvas/index.tsx:58](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L58)

The direction the diagram flows in — "portrait" (top-to-bottom, the default) or "landscape"
(left-to-right).

#### Deprecated

Flow direction is a flowchart concept, not an engine one — it means nothing to a
netlist. Use it on `Diagram` instead; it stays functional here for now.

***

### paletteEntries?

> `optional` **paletteEntries?**: `PaletteEntry`\<`any`, `NoInfer`\<[`NodeInput`](../type-aliases/NodeInput.md)\<`TNode`\>\>\>[]

Defined in: [packages/react/src/components/Canvas/index.tsx:78](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L78)

Entries shown in the floating "add node" palette. Defaults to the preset's — pass a
filtered/extended array to disable a built-in one or inject a custom one, e.g.
`flowchartPaletteEntries.filter((e) => e.id !== "loop").concat(myEntry)`.

***

### panEnabled?

> `optional` **panEnabled?**: `boolean`

Defined in: [packages/react/src/components/Canvas/index.tsx:82](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L82)

Whether dragging the empty canvas background (or plain wheel/trackpad scroll) pans the view. Defaults to true.

***

### preset?

> `optional` **preset?**: [`CanvasPreset`](CanvasPreset.md)\<`TNode`, `TCtx`\>

Defined in: [packages/react/src/components/Canvas/index.tsx:42](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L42)

The bundle of registry, router, layout and palette that makes Canvas behave as one kind of
diagram. Defaults to `flowchartPreset` — which is what `Diagram` binds explicitly, so an
unconfigured `<Canvas>` and a `<Diagram>` render identically.

***

### registry?

> `optional` **registry?**: `Readonly`\<`Record`\<`string`, [`NodeKindDefinition`](NodeKindDefinition.md)\<`TNode`, `TCtx`\>\>\>

Defined in: [packages/react/src/components/Canvas/index.tsx:44](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L44)

Overrides just the preset's registry — e.g. `mergeRegistry(flowchartRegistry, { note: myKind })`.

***

### router?

> `optional` **router?**: [`EdgeRouter`](../type-aliases/EdgeRouter.md)\<`NoInfer`\<`TNode`\>\>

Defined in: [packages/react/src/components/Canvas/index.tsx:46](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L46)

Overrides just the preset's edge router.

***

### showPalette?

> `optional` **showPalette?**: `boolean`

Defined in: [packages/react/src/components/Canvas/index.tsx:80](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L80)

Shows the floating node palette. Defaults to true when `editable`.

***

### showZoomControls?

> `optional` **showZoomControls?**: `boolean`

Defined in: [packages/react/src/components/Canvas/index.tsx:88](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L88)

Shows the floating zoom in/out/reset control. Defaults to true when `zoomEnabled`.

***

### style?

> `optional` **style?**: `CSSProperties`

Defined in: [packages/react/src/components/Component/index.ts:18](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Component/index.ts#L18)

Custom inline CSS styles.

#### Inherited from

`ComponentProps.style`

***

### viewport?

> `optional` **viewport?**: [`Viewport`](Viewport.md)

Defined in: [packages/react/src/components/Canvas/index.tsx:90](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L90)

Controlled pan/zoom. Omit along with `onViewportChange` to let Canvas manage it internally.

***

### width?

> `optional` **width?**: `string` \| `number`

Defined in: [packages/react/src/components/Canvas/index.tsx:92](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L92)

***

### zoomEnabled?

> `optional` **zoomEnabled?**: `boolean`

Defined in: [packages/react/src/components/Canvas/index.tsx:84](https://github.com/onyx-og/prismal/blob/dde787299c73dc17332b4e0628ff41f363591da5/packages/react/src/components/Canvas/index.tsx#L84)

Whether ctrl/cmd+wheel (how browsers report trackpad pinch) and the zoom buttons work. Defaults to true.
