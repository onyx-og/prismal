import { CanvasPreset } from "../core/preset";
import { orthogonalRouter } from "../core/routing";
import { gridLayout } from "../core/layout";
import { schematicRegistry } from "./registry";
import { registryPaletteEntries } from "../core/registry";
import { SchematicComponent, SchematicContext } from "./types";

export const schematicPaletteEntries = registryPaletteEntries(schematicRegistry);

/**
 * Binds Canvas into a circuit schematic: parts with real pins, right-angled wires, and a plain grid
 * arrangement.
 *
 * The layout is deliberately `gridLayout` and not the flowchart's layered one: a netlist has no
 * roots and no direction, so layering it would read a net's arbitrary star centre as a fan-out and
 * produce meaningless depths. Grid at least gives an imported netlist a legible starting position.
 * Placement that actually means something is the breadboard solver's job, not the canvas's.
 */
export const schematicPreset: CanvasPreset<SchematicComponent<any>, SchematicContext> = {
    registry: schematicRegistry,
    router: orthogonalRouter({ stub: 12, radius: 0 }),
    defaultLayout: (options) => gridLayout<SchematicComponent<any>>(options),
    paletteEntries: schematicPaletteEntries,
    defaultContext: { nets: [], showNetLabels: true },
    variant: "schematic",
};
