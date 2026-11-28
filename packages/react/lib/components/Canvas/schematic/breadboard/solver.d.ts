import { Net, SchematicComponent } from "../types";
import { BreadboardLayout, SolveOptions } from "./types";
import { bankOf, columnsOf } from "./spec";
/**
 * @function solveBreadboard
 * @description Assigns every pin of a netlist to a physical breadboard hole, adding the jumpers
 * needed to make the netlist real, and reports anything it could not satisfy.
 *
 * The solve is deterministic: components are walked in a stable order, every "first available" scan
 * runs low row to high row and left bank to right, and nothing consults a clock or a random source.
 * Two runs over the same netlist produce byte-identical output, which is what makes a solved board
 * safe to commit and diff.
 *
 * Capacity failures do not throw — a board that places twelve of fourteen parts plus a diagnostic
 * saying why the other two didn't fit is directly renderable, and far more useful to a UI than an
 * exception. `BreadboardSolverError` is reserved for a malformed spec or a netlist that names a
 * component which does not exist.
 */
export declare const solveBreadboard: (components: readonly SchematicComponent<any>[], nets: readonly Net[], options?: SolveOptions) => BreadboardLayout;
export { bankOf, columnsOf };
