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
const NodePalette = <TNode extends CanvasNode>({ entries, onAdd }: NodePaletteProps<TNode>) => (
    <div className="prismal-canvas-palette">
        {entries.map((entry) => (
            <button
                key={entry.id}
                type="button"
                className="prismal-canvas-palette-item"
                title={`Add ${entry.label}`}
                onClick={() => onAdd(entry)}
            >
                {entry.icon}
                <span className="prismal-canvas-palette-item-label">{entry.label}</span>
            </button>
        ))}
    </div>
);

export default NodePalette;
