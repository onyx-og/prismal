import { CanvasProps } from "../index";
import { Net, SchematicComponent, SchematicContext } from "./types";
export interface SchematicProps<TData = unknown> extends Omit<CanvasProps<SchematicComponent<TData>, SchematicContext>, "preset" | "connectors" | "onConnectorsChange" | "context" | "orientation"> {
    /**
     * The netlist. This — not a connector list — is the source of truth: a net is an undirected set
     * of pins, and the connectors Canvas draws are derived from it.
     */
    nets: Net[];
    /**
     * Called with the regrouped netlist whenever a wire is drawn, rewired or deleted. Nets whose pin
     * set survives keep their id, name, rail and colour, so editing doesn't renumber the netlist out
     * from under a solved breadboard.
     */
    onNetsChange?: (nets: Net[]) => void;
    /** Draws each pin's net name beside it. Defaults to true. */
    showNetLabels?: boolean;
}
/**
 * @component Schematic
 * @description A circuit schematic: parts with real pins (an IC declares as many as it has), wired
 * into undirected nets and drawn with right-angled wires. This is `Canvas` bound to
 * `schematicPreset`, with a netlist in place of a connector list.
 *
 * Feed its output to `solveBreadboard` to turn a netlist into physical breadboard holes.
 * @aliases Circuit diagram, Wiring diagram, Circuit editor
 * @example
 * <Schematic
 *   nodes={components}
 *   nets={nets}
 *   onNodesChange={setComponents}
 *   onNetsChange={setNets}
 * />
 */
declare const Schematic: <TData>(props: SchematicProps<TData>) => import("react/jsx-runtime").JSX.Element;
export default Schematic;
export { schematicPreset, schematicPaletteEntries } from "./preset";
export { schematicRegistry, pinsToPorts } from "./registry";
export * from "./types";
export * from "./netlist";
