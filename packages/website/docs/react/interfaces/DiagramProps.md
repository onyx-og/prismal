# Interface: DiagramProps\<TData\>

Defined in: [packages/react/src/components/Canvas/flowchart/index.tsx:6](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/flowchart/index.tsx#L6)

## Extends

- `Omit`\<[`CanvasProps`](CanvasProps.md)\<[`FlowchartNode`](../type-aliases/FlowchartNode.md)\<`TData`\>, [`FlowchartContext`](FlowchartContext.md)\>, `"preset"` \| `"orientation"`\>

## Type Parameters

### TData

`TData` = `unknown`

## Properties

### accent?

> `optional` **accent?**: `string`

Defined in: [packages/react/src/utils/colors/index.ts:11](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/utils/colors/index.ts#L11)

#### Inherited from

[`AccentConfig`](AccentConfig.md).[`accent`](AccentConfig.md#accent)

***

### accentDark?

> `optional` **accentDark?**: `string`

Defined in: [packages/react/src/utils/colors/index.ts:13](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/utils/colors/index.ts#L13)

#### Inherited from

[`AccentConfig`](AccentConfig.md).[`accentDark`](AccentConfig.md#accentdark)

***

### accentLight?

> `optional` **accentLight?**: `string`

Defined in: [packages/react/src/utils/colors/index.ts:12](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/utils/colors/index.ts#L12)

#### Inherited from

[`AccentConfig`](AccentConfig.md).[`accentLight`](AccentConfig.md#accentlight)

***

### autoLayout?

> `optional` **autoLayout?**: `boolean` \| [`AutoLayoutOptions`](AutoLayoutOptions.md) \| [`LayoutStrategy`](../type-aliases/LayoutStrategy.md)\<[`FlowchartNode`](../type-aliases/FlowchartNode.md)\<`TData`\>\>

Defined in: [packages/react/src/components/Canvas/index.tsx:64](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L64)

Automatically arranges nodes, re-fitting whenever the canvas resizes. `true` uses the preset's
default arrangement; pass an options object to tune it, or a `LayoutStrategy` of your own to
replace it outright. Off by default so manual node positions are left alone.

#### Inherited from

`Omit.autoLayout`

***

### borderRadius?

> `optional` **borderRadius?**: `BorderRadius`

Defined in: [packages/react/src/components/Component/index.ts:16](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L16)

The border radius of the component.

#### Inherited from

[`CardProps`](CardProps.md).[`borderRadius`](CardProps.md#borderradius)

***

### className?

> `optional` **className?**: `string`

Defined in: [packages/react/src/components/Component/index.ts:12](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L12)

Additional CSS class for the component.

#### Inherited from

[`CardProps`](CardProps.md).[`className`](CardProps.md#classname)

***

### connectors

> **connectors**: [`Connector`](Connector.md)[]

Defined in: [packages/react/src/components/Canvas/index.tsx:34](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L34)

#### Inherited from

`Omit.connectors`

***

### context?

> `optional` **context?**: [`FlowchartContext`](FlowchartContext.md)

Defined in: [packages/react/src/components/Canvas/index.tsx:48](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L48)

The render context handed to every kind callback. Defaults to the preset's.

#### Inherited from

`Omit.context`

***

### data-id?

> `optional` **data-id?**: `string` \| `number`

Defined in: [packages/react/src/components/Component/index.ts:20](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L20)

A data-id attribute for testing or identification.

#### Inherited from

[`CardProps`](CardProps.md).[`data-id`](CardProps.md#data-id)

***

### dataFields?

> `optional` **dataFields?**: [`NodeDataField`](NodeDataField.md)[]

Defined in: [packages/react/src/components/Canvas/index.tsx:72](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L72)

Fields rendered on `NodeEditor`'s Data tab. Inferred from the editing node's `data` when omitted.

#### Inherited from

`Omit.dataFields`

***

### editable?

> `optional` **editable?**: `boolean`

Defined in: [packages/react/src/components/Canvas/index.tsx:70](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L70)

Shows a `NodeInspector` fieldset over the canvas whenever exactly one node is selected, its
legend hosting an Edit button that opens `NodeEditor` (a Basic-info tab plus a Data tab built
from the node's `data` payload). Submitting either tab calls `onNodesChange`. Defaults to true.

#### Inherited from

`Omit.editable`

***

### elevation?

> `optional` **elevation?**: `Elevation`

Defined in: [packages/react/src/components/Component/index.ts:14](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L14)

The elevation level for box-shadow effects.

#### Inherited from

[`CardProps`](CardProps.md).[`elevation`](CardProps.md#elevation)

***

### height?

> `optional` **height?**: `string` \| `number`

Defined in: [packages/react/src/components/Canvas/index.tsx:93](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L93)

#### Inherited from

`Omit.height`

***

### maxZoom?

> `optional` **maxZoom?**: `number`

Defined in: [packages/react/src/components/Canvas/index.tsx:86](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L86)

#### Inherited from

`Omit.maxZoom`

***

### minZoom?

> `optional` **minZoom?**: `number`

Defined in: [packages/react/src/components/Canvas/index.tsx:85](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L85)

#### Inherited from

`Omit.minZoom`

***

### multiSelect?

> `optional` **multiSelect?**: `boolean`

Defined in: [packages/react/src/components/Canvas/index.tsx:50](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L50)

Whether shift/ctrl/meta-click adds to the current selection instead of replacing it. Defaults to true.

#### Inherited from

`Omit.multiSelect`

***

### nodes

> **nodes**: [`NodeInput`](../type-aliases/NodeInput.md)\<[`FlowchartNode`](../type-aliases/FlowchartNode.md)\<`TData`\>\>[]

Defined in: [packages/react/src/components/Canvas/index.tsx:33](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L33)

#### Inherited from

`Omit.nodes`

***

### onConnectorsChange?

> `optional` **onConnectorsChange?**: (`connectors`) => `void`

Defined in: [packages/react/src/components/Canvas/index.tsx:36](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L36)

#### Parameters

##### connectors

[`Connector`](Connector.md)[]

#### Returns

`void`

#### Inherited from

`Omit.onConnectorsChange`

***

### onNodesChange?

> `optional` **onNodesChange?**: (`nodes`) => `void`

Defined in: [packages/react/src/components/Canvas/index.tsx:35](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L35)

#### Parameters

##### nodes

[`FlowchartNode`](../type-aliases/FlowchartNode.md)\<`TData`\>[]

#### Returns

`void`

#### Inherited from

`Omit.onNodesChange`

***

### onViewportChange?

> `optional` **onViewportChange?**: (`viewport`) => `void`

Defined in: [packages/react/src/components/Canvas/index.tsx:91](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L91)

#### Parameters

##### viewport

[`Viewport`](Viewport.md)

#### Returns

`void`

#### Inherited from

`Omit.onViewportChange`

***

### orientation?

> `optional` **orientation?**: [`CanvasOrientation`](../type-aliases/CanvasOrientation.md)

Defined in: [packages/react/src/components/Canvas/flowchart/index.tsx:14](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/flowchart/index.tsx#L14)

The direction the diagram flows in — "portrait" (top-to-bottom, the default) or "landscape"
(left-to-right). Sets the default rotation of the kinds whose ports follow the flow
(Decision, Merge, Loop, End), drives `autoLayout`'s direction, and is set as a CSS modifier
class for orientation-specific styling.

***

### paletteEntries?

> `optional` **paletteEntries?**: `PaletteEntry`\<`any`, [`NodeInput`](../type-aliases/NodeInput.md)\<[`FlowchartNode`](../type-aliases/FlowchartNode.md)\<`TData`\>\>\>[]

Defined in: [packages/react/src/components/Canvas/index.tsx:78](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L78)

Entries shown in the floating "add node" palette. Defaults to the preset's — pass a
filtered/extended array to disable a built-in one or inject a custom one, e.g.
`flowchartPaletteEntries.filter((e) => e.id !== "loop").concat(myEntry)`.

#### Inherited from

`Omit.paletteEntries`

***

### panEnabled?

> `optional` **panEnabled?**: `boolean`

Defined in: [packages/react/src/components/Canvas/index.tsx:82](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L82)

Whether dragging the empty canvas background (or plain wheel/trackpad scroll) pans the view. Defaults to true.

#### Inherited from

`Omit.panEnabled`

***

### registry?

> `optional` **registry?**: `Readonly`\<`Record`\<`string`, [`NodeKindDefinition`](NodeKindDefinition.md)\<[`FlowchartNode`](../type-aliases/FlowchartNode.md)\<`TData`\>, [`FlowchartContext`](FlowchartContext.md)\>\>\>

Defined in: [packages/react/src/components/Canvas/index.tsx:44](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L44)

Overrides just the preset's registry — e.g. `mergeRegistry(flowchartRegistry, { note: myKind })`.

#### Inherited from

`Omit.registry`

***

### router?

> `optional` **router?**: [`EdgeRouter`](../type-aliases/EdgeRouter.md)\<[`FlowchartNode`](../type-aliases/FlowchartNode.md)\<`TData`\>\>

Defined in: [packages/react/src/components/Canvas/index.tsx:46](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L46)

Overrides just the preset's edge router.

#### Inherited from

`Omit.router`

***

### showPalette?

> `optional` **showPalette?**: `boolean`

Defined in: [packages/react/src/components/Canvas/index.tsx:80](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L80)

Shows the floating node palette. Defaults to true when `editable`.

#### Inherited from

`Omit.showPalette`

***

### showZoomControls?

> `optional` **showZoomControls?**: `boolean`

Defined in: [packages/react/src/components/Canvas/index.tsx:88](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L88)

Shows the floating zoom in/out/reset control. Defaults to true when `zoomEnabled`.

#### Inherited from

`Omit.showZoomControls`

***

### style?

> `optional` **style?**: `CSSProperties`

Defined in: [packages/react/src/components/Component/index.ts:18](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L18)

Custom inline CSS styles.

#### Inherited from

[`CardProps`](CardProps.md).[`style`](CardProps.md#style)

***

### viewport?

> `optional` **viewport?**: [`Viewport`](Viewport.md)

Defined in: [packages/react/src/components/Canvas/index.tsx:90](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L90)

Controlled pan/zoom. Omit along with `onViewportChange` to let Canvas manage it internally.

#### Inherited from

`Omit.viewport`

***

### width?

> `optional` **width?**: `string` \| `number`

Defined in: [packages/react/src/components/Canvas/index.tsx:92](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L92)

#### Inherited from

`Omit.width`

***

### zoomEnabled?

> `optional` **zoomEnabled?**: `boolean`

Defined in: [packages/react/src/components/Canvas/index.tsx:84](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Canvas/index.tsx#L84)

Whether ctrl/cmd+wheel (how browsers report trackpad pinch) and the zoom buttons work. Defaults to true.

#### Inherited from

`Omit.zoomEnabled`
