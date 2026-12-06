import { CanvasNode, NodeInput, PaletteEntry } from "./types";
export interface NodePaletteProps<TNode extends CanvasNode = CanvasNode> {
    entries: PaletteEntry<any, NodeInput<TNode>>[];
    onAdd: (entry: PaletteEntry<any, NodeInput<TNode>>) => void;
}
/**
 * @component NodePalette
 * @description A floating panel of buttons — one per `PaletteEntry` — for adding new nodes to the
 * canvas. Canvas renders this docked to the top-left corner while `editable` and `showPalette` are
 * both true, mirroring `NodeInspector` (top-right) and `ViewportControls` (bottom-right).
 * @aliases Toolbox, Shape palette, ~Toolbar
 */
declare const NodePalette: <TNode extends CanvasNode<unknown>>({ entries, onAdd }: NodePaletteProps<TNode>) => import("react/jsx-runtime").JSX.Element;
export default NodePalette;
