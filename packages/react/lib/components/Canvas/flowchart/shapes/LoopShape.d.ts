import { FC } from "react";
import { LoopNode } from "../types";
/**
 * A rounded rectangle with a repeat-arrow glyph marking the loop-back port. The glyph is authored
 * for the port's default side (left) and rotated as a group by `rotation` — SVG's `rotate()` is
 * clockwise in the same sense as `rotateSide` in ports.ts, so this always lands the glyph on
 * whichever side `loop-back` actually rendered on.
 */
declare const LoopShape: FC<{
    node: LoopNode;
    rotation: number;
}>;
export default LoopShape;
