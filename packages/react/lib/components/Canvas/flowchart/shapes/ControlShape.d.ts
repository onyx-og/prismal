import { FC } from "react";
import { ControlNode } from "../types";
/** A decision diamond: one input on top, two outputs (right/bottom). */
declare const ControlShape: FC<{
    node: ControlNode;
}>;
export default ControlShape;
