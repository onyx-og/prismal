# Interface: TextareaProps

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:16](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L16)

## Description

Props for the Textarea component.

## Extends

- `Omit`\<`InputProps`, `"onBlur"`\>.`AriaAttributes`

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

### aria-activedescendant?

> `optional` **aria-activedescendant?**: `string`

Defined in: node\_modules/@types/react/index.d.ts:2483

Identifies the currently active element when DOM focus is on a composite widget, textbox, group, or application.

#### Inherited from

`AriaAttributes.aria-activedescendant`

***

### aria-atomic?

> `optional` **aria-atomic?**: `Booleanish`

Defined in: node\_modules/@types/react/index.d.ts:2485

Indicates whether assistive technologies will present all, or only parts of, the changed region based on the change notifications defined by the aria-relevant attribute.

#### Inherited from

`AriaAttributes.aria-atomic`

***

### aria-autocomplete?

> `optional` **aria-autocomplete?**: `"both"` \| `"none"` \| `"inline"` \| `"list"`

Defined in: node\_modules/@types/react/index.d.ts:2490

Indicates whether inputting text could trigger display of one or more predictions of the user's intended value for an input and specifies how predictions would be
presented if they are made.

#### Inherited from

`AriaAttributes.aria-autocomplete`

***

### aria-braillelabel?

> `optional` **aria-braillelabel?**: `string`

Defined in: node\_modules/@types/react/index.d.ts:2496

Defines a string value that labels the current element, which is intended to be converted into Braille.

#### See

aria-label.

#### Inherited from

`AriaAttributes.aria-braillelabel`

***

### aria-brailleroledescription?

> `optional` **aria-brailleroledescription?**: `string`

Defined in: node\_modules/@types/react/index.d.ts:2501

Defines a human-readable, author-localized abbreviated description for the role of an element, which is intended to be converted into Braille.

#### See

aria-roledescription.

#### Inherited from

`AriaAttributes.aria-brailleroledescription`

***

### aria-busy?

> `optional` **aria-busy?**: `Booleanish`

Defined in: node\_modules/@types/react/index.d.ts:2502

#### Inherited from

`AriaAttributes.aria-busy`

***

### aria-checked?

> `optional` **aria-checked?**: `boolean` \| `"mixed"` \| `"false"` \| `"true"`

Defined in: node\_modules/@types/react/index.d.ts:2507

Indicates the current "checked" state of checkboxes, radio buttons, and other widgets.

#### See

 - aria-pressed
 - aria-selected.

#### Inherited from

`AriaAttributes.aria-checked`

***

### aria-colcount?

> `optional` **aria-colcount?**: `number`

Defined in: node\_modules/@types/react/index.d.ts:2512

Defines the total number of columns in a table, grid, or treegrid.

#### See

aria-colindex.

#### Inherited from

`AriaAttributes.aria-colcount`

***

### aria-colindex?

> `optional` **aria-colindex?**: `number`

Defined in: node\_modules/@types/react/index.d.ts:2517

Defines an element's column index or position with respect to the total number of columns within a table, grid, or treegrid.

#### See

 - aria-colcount
 - aria-colspan.

#### Inherited from

`AriaAttributes.aria-colindex`

***

### aria-colindextext?

> `optional` **aria-colindextext?**: `string`

Defined in: node\_modules/@types/react/index.d.ts:2522

Defines a human readable text alternative of aria-colindex.

#### See

aria-rowindextext.

#### Inherited from

`AriaAttributes.aria-colindextext`

***

### aria-colspan?

> `optional` **aria-colspan?**: `number`

Defined in: node\_modules/@types/react/index.d.ts:2527

Defines the number of columns spanned by a cell or gridcell within a table, grid, or treegrid.

#### See

 - aria-colindex
 - aria-rowspan.

#### Inherited from

`AriaAttributes.aria-colspan`

***

### aria-controls?

> `optional` **aria-controls?**: `string`

Defined in: node\_modules/@types/react/index.d.ts:2532

Identifies the element (or elements) whose contents or presence are controlled by the current element.

#### See

aria-owns.

#### Inherited from

`AriaAttributes.aria-controls`

***

### aria-current?

> `optional` **aria-current?**: `boolean` \| `"time"` \| `"page"` \| `"false"` \| `"true"` \| `"date"` \| `"step"` \| `"location"`

Defined in: node\_modules/@types/react/index.d.ts:2534

Indicates the element that represents the current item within a container or set of related elements.

#### Inherited from

`AriaAttributes.aria-current`

***

### aria-describedby?

> `optional` **aria-describedby?**: `string`

Defined in: node\_modules/@types/react/index.d.ts:2539

Identifies the element (or elements) that describes the object.

#### See

aria-labelledby

#### Inherited from

`AriaAttributes.aria-describedby`

***

### aria-description?

> `optional` **aria-description?**: `string`

Defined in: node\_modules/@types/react/index.d.ts:2544

Defines a string value that describes or annotates the current element.

#### See

related aria-describedby.

#### Inherited from

`AriaAttributes.aria-description`

***

### aria-details?

> `optional` **aria-details?**: `string`

Defined in: node\_modules/@types/react/index.d.ts:2549

Identifies the element that provides a detailed, extended description for the object.

#### See

aria-describedby.

#### Inherited from

`AriaAttributes.aria-details`

***

### aria-disabled?

> `optional` **aria-disabled?**: `Booleanish`

Defined in: node\_modules/@types/react/index.d.ts:2554

Indicates that the element is perceivable but disabled, so it is not editable or otherwise operable.

#### See

 - aria-hidden
 - aria-readonly.

#### Inherited from

`AriaAttributes.aria-disabled`

***

### ~~aria-dropeffect?~~

> `optional` **aria-dropeffect?**: `"none"` \| `"link"` \| `"copy"` \| `"move"` \| `"execute"` \| `"popup"`

Defined in: node\_modules/@types/react/index.d.ts:2559

Indicates what functions can be performed when a dragged object is released on the drop target.

#### Deprecated

in ARIA 1.1

#### Inherited from

`AriaAttributes.aria-dropeffect`

***

### aria-errormessage?

> `optional` **aria-errormessage?**: `string`

Defined in: node\_modules/@types/react/index.d.ts:2564

Identifies the element that provides an error message for the object.

#### See

 - aria-invalid
 - aria-describedby.

#### Inherited from

`AriaAttributes.aria-errormessage`

***

### aria-expanded?

> `optional` **aria-expanded?**: `Booleanish`

Defined in: node\_modules/@types/react/index.d.ts:2566

Indicates whether the element, or another grouping element it controls, is currently expanded or collapsed.

#### Inherited from

`AriaAttributes.aria-expanded`

***

### aria-flowto?

> `optional` **aria-flowto?**: `string`

Defined in: node\_modules/@types/react/index.d.ts:2571

Identifies the next element (or elements) in an alternate reading order of content which, at the user's discretion,
allows assistive technology to override the general default of reading in document source order.

#### Inherited from

`AriaAttributes.aria-flowto`

***

### ~~aria-grabbed?~~

> `optional` **aria-grabbed?**: `Booleanish`

Defined in: node\_modules/@types/react/index.d.ts:2576

Indicates an element's "grabbed" state in a drag-and-drop operation.

#### Deprecated

in ARIA 1.1

#### Inherited from

`AriaAttributes.aria-grabbed`

***

### aria-haspopup?

> `optional` **aria-haspopup?**: `boolean` \| `"dialog"` \| `"menu"` \| `"listbox"` \| `"grid"` \| `"false"` \| `"true"` \| `"tree"`

Defined in: node\_modules/@types/react/index.d.ts:2578

Indicates the availability and type of interactive popup element, such as menu or dialog, that can be triggered by an element.

#### Inherited from

`AriaAttributes.aria-haspopup`

***

### aria-hidden?

> `optional` **aria-hidden?**: `Booleanish`

Defined in: node\_modules/@types/react/index.d.ts:2583

Indicates whether the element is exposed to an accessibility API.

#### See

aria-disabled.

#### Inherited from

`AriaAttributes.aria-hidden`

***

### aria-invalid?

> `optional` **aria-invalid?**: `boolean` \| `"false"` \| `"true"` \| `"grammar"` \| `"spelling"`

Defined in: node\_modules/@types/react/index.d.ts:2588

Indicates the entered value does not conform to the format expected by the application.

#### See

aria-errormessage.

#### Inherited from

`AriaAttributes.aria-invalid`

***

### aria-keyshortcuts?

> `optional` **aria-keyshortcuts?**: `string`

Defined in: node\_modules/@types/react/index.d.ts:2590

Indicates keyboard shortcuts that an author has implemented to activate or give focus to an element.

#### Inherited from

`AriaAttributes.aria-keyshortcuts`

***

### aria-label?

> `optional` **aria-label?**: `string`

Defined in: node\_modules/@types/react/index.d.ts:2595

Defines a string value that labels the current element.

#### See

aria-labelledby.

#### Inherited from

`AriaAttributes.aria-label`

***

### aria-labelledby?

> `optional` **aria-labelledby?**: `string`

Defined in: node\_modules/@types/react/index.d.ts:2600

Identifies the element (or elements) that labels the current element.

#### See

aria-describedby.

#### Inherited from

`AriaAttributes.aria-labelledby`

***

### aria-level?

> `optional` **aria-level?**: `number`

Defined in: node\_modules/@types/react/index.d.ts:2602

Defines the hierarchical level of an element within a structure.

#### Inherited from

`AriaAttributes.aria-level`

***

### aria-live?

> `optional` **aria-live?**: `"off"` \| `"assertive"` \| `"polite"`

Defined in: node\_modules/@types/react/index.d.ts:2604

Indicates that an element will be updated, and describes the types of updates the user agents, assistive technologies, and user can expect from the live region.

#### Inherited from

`AriaAttributes.aria-live`

***

### aria-modal?

> `optional` **aria-modal?**: `Booleanish`

Defined in: node\_modules/@types/react/index.d.ts:2606

Indicates whether an element is modal when displayed.

#### Inherited from

`AriaAttributes.aria-modal`

***

### aria-multiline?

> `optional` **aria-multiline?**: `Booleanish`

Defined in: node\_modules/@types/react/index.d.ts:2608

Indicates whether a text box accepts multiple lines of input or only a single line.

#### Inherited from

`AriaAttributes.aria-multiline`

***

### aria-multiselectable?

> `optional` **aria-multiselectable?**: `Booleanish`

Defined in: node\_modules/@types/react/index.d.ts:2610

Indicates that the user may select more than one item from the current selectable descendants.

#### Inherited from

`AriaAttributes.aria-multiselectable`

***

### aria-orientation?

> `optional` **aria-orientation?**: `"horizontal"` \| `"vertical"`

Defined in: node\_modules/@types/react/index.d.ts:2612

Indicates whether the element's orientation is horizontal, vertical, or unknown/ambiguous.

#### Inherited from

`AriaAttributes.aria-orientation`

***

### aria-owns?

> `optional` **aria-owns?**: `string`

Defined in: node\_modules/@types/react/index.d.ts:2618

Identifies an element (or elements) in order to define a visual, functional, or contextual parent/child relationship
between DOM elements where the DOM hierarchy cannot be used to represent the relationship.

#### See

aria-controls.

#### Inherited from

`AriaAttributes.aria-owns`

***

### aria-placeholder?

> `optional` **aria-placeholder?**: `string`

Defined in: node\_modules/@types/react/index.d.ts:2623

Defines a short hint (a word or short phrase) intended to aid the user with data entry when the control has no value.
A hint could be a sample value or a brief description of the expected format.

#### Inherited from

`AriaAttributes.aria-placeholder`

***

### aria-posinset?

> `optional` **aria-posinset?**: `number`

Defined in: node\_modules/@types/react/index.d.ts:2628

Defines an element's number or position in the current set of listitems or treeitems. Not required if all elements in the set are present in the DOM.

#### See

aria-setsize.

#### Inherited from

`AriaAttributes.aria-posinset`

***

### aria-pressed?

> `optional` **aria-pressed?**: `boolean` \| `"mixed"` \| `"false"` \| `"true"`

Defined in: node\_modules/@types/react/index.d.ts:2633

Indicates the current "pressed" state of toggle buttons.

#### See

 - aria-checked
 - aria-selected.

#### Inherited from

`AriaAttributes.aria-pressed`

***

### aria-readonly?

> `optional` **aria-readonly?**: `Booleanish`

Defined in: node\_modules/@types/react/index.d.ts:2638

Indicates that the element is not editable, but is otherwise operable.

#### See

aria-disabled.

#### Inherited from

`AriaAttributes.aria-readonly`

***

### aria-relevant?

> `optional` **aria-relevant?**: `"text"` \| `"all"` \| `"additions"` \| `"additions removals"` \| `"additions text"` \| `"removals"` \| `"removals additions"` \| `"removals text"` \| `"text additions"` \| `"text removals"`

Defined in: node\_modules/@types/react/index.d.ts:2643

Indicates what notifications the user agent will trigger when the accessibility tree within a live region is modified.

#### See

aria-atomic.

#### Inherited from

`AriaAttributes.aria-relevant`

***

### aria-required?

> `optional` **aria-required?**: `Booleanish`

Defined in: node\_modules/@types/react/index.d.ts:2656

Indicates that user input is required on the element before a form may be submitted.

#### Inherited from

`AriaAttributes.aria-required`

***

### aria-roledescription?

> `optional` **aria-roledescription?**: `string`

Defined in: node\_modules/@types/react/index.d.ts:2658

Defines a human-readable, author-localized description for the role of an element.

#### Inherited from

`AriaAttributes.aria-roledescription`

***

### aria-rowcount?

> `optional` **aria-rowcount?**: `number`

Defined in: node\_modules/@types/react/index.d.ts:2663

Defines the total number of rows in a table, grid, or treegrid.

#### See

aria-rowindex.

#### Inherited from

`AriaAttributes.aria-rowcount`

***

### aria-rowindex?

> `optional` **aria-rowindex?**: `number`

Defined in: node\_modules/@types/react/index.d.ts:2668

Defines an element's row index or position with respect to the total number of rows within a table, grid, or treegrid.

#### See

 - aria-rowcount
 - aria-rowspan.

#### Inherited from

`AriaAttributes.aria-rowindex`

***

### aria-rowindextext?

> `optional` **aria-rowindextext?**: `string`

Defined in: node\_modules/@types/react/index.d.ts:2673

Defines a human readable text alternative of aria-rowindex.

#### See

aria-colindextext.

#### Inherited from

`AriaAttributes.aria-rowindextext`

***

### aria-rowspan?

> `optional` **aria-rowspan?**: `number`

Defined in: node\_modules/@types/react/index.d.ts:2678

Defines the number of rows spanned by a cell or gridcell within a table, grid, or treegrid.

#### See

 - aria-rowindex
 - aria-colspan.

#### Inherited from

`AriaAttributes.aria-rowspan`

***

### aria-selected?

> `optional` **aria-selected?**: `Booleanish`

Defined in: node\_modules/@types/react/index.d.ts:2683

Indicates the current "selected" state of various widgets.

#### See

 - aria-checked
 - aria-pressed.

#### Inherited from

`AriaAttributes.aria-selected`

***

### aria-setsize?

> `optional` **aria-setsize?**: `number`

Defined in: node\_modules/@types/react/index.d.ts:2688

Defines the number of items in the current set of listitems or treeitems. Not required if all elements in the set are present in the DOM.

#### See

aria-posinset.

#### Inherited from

`AriaAttributes.aria-setsize`

***

### aria-sort?

> `optional` **aria-sort?**: `"none"` \| `"ascending"` \| `"descending"` \| `"other"`

Defined in: node\_modules/@types/react/index.d.ts:2690

Indicates if items in a table or grid are sorted in ascending or descending order.

#### Inherited from

`AriaAttributes.aria-sort`

***

### aria-valuemax?

> `optional` **aria-valuemax?**: `number`

Defined in: node\_modules/@types/react/index.d.ts:2692

Defines the maximum allowed value for a range widget.

#### Inherited from

`AriaAttributes.aria-valuemax`

***

### aria-valuemin?

> `optional` **aria-valuemin?**: `number`

Defined in: node\_modules/@types/react/index.d.ts:2694

Defines the minimum allowed value for a range widget.

#### Inherited from

`AriaAttributes.aria-valuemin`

***

### aria-valuenow?

> `optional` **aria-valuenow?**: `number`

Defined in: node\_modules/@types/react/index.d.ts:2699

Defines the current value for a range widget.

#### See

aria-valuetext.

#### Inherited from

`AriaAttributes.aria-valuenow`

***

### aria-valuetext?

> `optional` **aria-valuetext?**: `string`

Defined in: node\_modules/@types/react/index.d.ts:2701

Defines the human readable text alternative of aria-valuenow for a range widget.

#### Inherited from

`AriaAttributes.aria-valuetext`

***

### autoComplete?

> `optional` **autoComplete?**: `string`

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:56](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L56)

The native autocomplete hint.

***

### autoFocus?

> `optional` **autoFocus?**: `boolean`

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:54](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L54)

Focuses the textarea on mount.

***

### autogrow?

> `optional` **autogrow?**: `boolean`

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:28](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L28)

If true, the textarea automatically grows its height to fit its content. Defaults to true.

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

### cols?

> `optional` **cols?**: `number`

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:20](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L20)

The visible width, in average character widths.

***

### data-id?

> `optional` **data-id?**: `string` \| `number`

Defined in: [packages/react/src/components/Component/index.ts:20](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L20)

A data-id attribute for testing or identification.

#### Inherited from

[`CardProps`](CardProps.md).[`data-id`](CardProps.md#data-id)

***

### disabled?

> `optional` **disabled?**: `boolean`

Defined in: [packages/react/src/components/Form/types.ts:30](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L30)

If true, the input is disabled.

#### Inherited from

`Omit.disabled`

***

### elevation?

> `optional` **elevation?**: `Elevation`

Defined in: [packages/react/src/components/Component/index.ts:14](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L14)

The elevation level for box-shadow effects.

#### Inherited from

[`CardProps`](CardProps.md).[`elevation`](CardProps.md#elevation)

***

### footer?

> `optional` **footer?**: `ReactNode`

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:38](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L38)

Content rendered below the textarea.

***

### footerClass?

> `optional` **footerClass?**: `string`

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:40](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L40)

Additional CSS class for the footer.

***

### gridPlacement?

> `optional` **gridPlacement?**: `GridArea` \| \{ `column?`: GridColumn \| undefined; `row?`: GridRow \| undefined; \}

Defined in: [packages/react/src/components/Form/types.ts:51](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L51)

Defines the grid placement for the input.

#### Inherited from

`Omit.gridPlacement`

***

### header?

> `optional` **header?**: `ReactNode`

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:34](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L34)

Content rendered above the textarea.

***

### headerClass?

> `optional` **headerClass?**: `string`

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:36](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L36)

Additional CSS class for the header.

***

### id?

> `optional` **id?**: `string`

Defined in: [packages/react/src/components/Form/types.ts:11](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L11)

The ID of the input element.

#### Inherited from

`Omit.id`

***

### inline?

> `optional` **inline?**: `boolean`

Defined in: [packages/react/src/components/Form/types.ts:28](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L28)

If true, the input is displayed inline.

#### Inherited from

`Omit.inline`

***

### label?

> `optional` **label?**: `string`

Defined in: [packages/react/src/components/Form/types.ts:15](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L15)

The label text for the input.

#### Inherited from

`Omit.label`

***

### labelClass?

> `optional` **labelClass?**: `string`

Defined in: [packages/react/src/components/Form/types.ts:17](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L17)

Additional CSS class for the label.

#### Inherited from

`Omit.labelClass`

***

### labelPosition?

> `optional` **labelPosition?**: `"after"` \| `"before"`

Defined in: [packages/react/src/components/Form/types.ts:21](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L21)

The position of the label relative to the input.

#### Inherited from

`Omit.labelPosition`

***

### labelSeparator?

> `optional` **labelSeparator?**: `string` \| `null`

Defined in: [packages/react/src/components/Form/types.ts:19](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L19)

Separator character to display after the label.

#### Inherited from

`Omit.labelSeparator`

***

### legend?

> `optional` **legend?**: `ReactNode`

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:42](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L42)

The legend content. When provided, the component renders as a `<fieldset>`.

***

### maxLength?

> `optional` **maxLength?**: `number`

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:22](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L22)

The maximum number of characters allowed.

***

### name?

> `optional` **name?**: `string`

Defined in: [packages/react/src/components/Form/types.ts:13](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L13)

The name of the input element.

#### Inherited from

`Omit.name`

***

### onBlur?

> `optional` **onBlur?**: `FocusEventHandler`\<`HTMLTextAreaElement`\>

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:52](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L52)

Blur handler on the textarea itself.

***

### onChange?

> `optional` **onChange?**: (`arg?`) => `void`

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:44](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L44)

Callback for when the textarea value changes.

#### Parameters

##### arg?

`string`

#### Returns

`void`

#### Overrides

`Omit.onChange`

***

### onFocus?

> `optional` **onFocus?**: `FocusEventHandler`\<`HTMLTextAreaElement`\>

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:50](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L50)

Focus handler on the textarea itself.

***

### onKeyDown?

> `optional` **onKeyDown?**: `KeyboardEventHandler`\<`HTMLTextAreaElement`\>

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:46](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L46)

Key down handler on the textarea itself (e.g. Enter-to-send).

***

### onKeyUp?

> `optional` **onKeyUp?**: `KeyboardEventHandler`\<`HTMLTextAreaElement`\>

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:48](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L48)

Key up handler on the textarea itself.

***

### placeholder?

> `optional` **placeholder?**: `string`

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:32](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L32)

Placeholder text for the textarea.

#### Overrides

`Omit.placeholder`

***

### readOnly?

> `optional` **readOnly?**: `boolean`

Defined in: [packages/react/src/components/Form/types.ts:34](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L34)

If true, the input is read-only.

#### Inherited from

`Omit.readOnly`

***

### required?

> `optional` **required?**: `boolean`

Defined in: [packages/react/src/components/Form/types.ts:32](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L32)

If true, the input is required.

#### Inherited from

`Omit.required`

***

### resize?

> `optional` **resize?**: `"both"` \| `"none"` \| `"horizontal"` \| `"vertical"`

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:26](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L26)

Controls whether/how the textarea can be resized by the user.

***

### rows?

> `optional` **rows?**: `number`

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:18](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L18)

The number of visible text lines.

***

### showLength?

> `optional` **showLength?**: `boolean`

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:24](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L24)

If true, shows a live character counter (paired with `maxLength` when set). Defaults to false.

***

### spellCheck?

> `optional` **spellCheck?**: `boolean`

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:58](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L58)

Whether the browser spellchecks the content.

***

### style?

> `optional` **style?**: `CSSProperties`

Defined in: [packages/react/src/components/Component/index.ts:18](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Component/index.ts#L18)

Custom inline CSS styles.

#### Inherited from

[`CardProps`](CardProps.md).[`style`](CardProps.md#style)

***

### title?

> `optional` **title?**: `string`

Defined in: [packages/react/src/components/Form/types.ts:26](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L26)

The title attribute for the input.

#### Inherited from

`Omit.title`

***

### type?

> `optional` **type?**: `"default"` \| `"primary"`

Defined in: [packages/react/src/components/Form/Textarea/index.tsx:30](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/Textarea/index.tsx#L30)

The visual style of the input.

***

### validator?

> `optional` **validator?**: (`arg?`) => `string` \| `boolean`

Defined in: [packages/react/src/components/Form/types.ts:49](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L49)

A function to validate the input's value.

#### Parameters

##### arg?

`string` \| `number` \| `boolean`

#### Returns

`string` \| `boolean`

#### Inherited from

`Omit.validator`

***

### value?

> `optional` **value?**: `string` \| `number`

Defined in: [packages/react/src/components/Form/types.ts:43](https://github.com/onyx-og/prismal/blob/030e9e7f6767201f367c8c38e465698830705253/packages/react/src/components/Form/types.ts#L43)

The value of the input. Passed once, it's the initial value; when it
changes, the new value is written into the field without firing
onChange (the parent already has it), so it works as a controlled value
too. Inputs also report, through onChange, any value the field holds at
mount that differs from this prop, such as a value the browser restores
on back/forward navigation or autofill.

#### Inherited from

`Omit.value`
