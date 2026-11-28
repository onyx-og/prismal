import { ConnectionPoint, ShapeRotation } from "../core/types";
import { NodeKindDefinition } from "../core/registry";
import { ComponentPin, SchematicComponent, SchematicContext } from "./types";
/**
 * Derives the engine's connection points from a component's own pins. Pins that don't state an
 * `offset` are spread evenly along their side, so a 14-pin IC lays its pins out without anyone
 * having to write fourteen fractions by hand.
 *
 * This is the whole reason `ports` is a per-instance callback: the old per-*kind* port table could
 * not have expressed "this IC has 8 pins and that one has 14".
 */
export declare const pinsToPorts: (pins: ComponentPin[]) => ConnectionPoint[];
/** A part's effective rotation. Per part, not per canvas — a circuit has no single flow direction. */
export declare const rotationOf: (node: SchematicComponent<any>) => ShapeRotation;
/**
 * A part's connection points: its pins, turned with the part. Rotating moves a pin's *side*, so a
 * vertical resistor's leads leave the top and bottom without the pins being redeclared.
 */
export declare const portsOf: (node: SchematicComponent<any>) => ConnectionPoint[];
/** The built-in schematic parts. Extend with `mergeRegistry(schematicRegistry, { transistor: ... })`. */
export declare const schematicRegistry: Readonly<Record<string, NodeKindDefinition<SchematicComponent<any>, SchematicContext>>>;
