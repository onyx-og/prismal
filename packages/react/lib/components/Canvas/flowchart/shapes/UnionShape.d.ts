import { FC } from "react";
import { UnionNode } from "../types";
/**
 * A converge/funnel shape, full-width/height on the input side and narrowing to a point on the
 * output side. `rotation` is the node's *effective* rotation (its own `rotation` if set, otherwise
 * Canvas's derived default for the current flow direction) — always use the prop, not `node.rotation`
 * directly, so the shape matches whichever ports actually got rendered.
 */
declare const UnionShape: FC<{
    node: UnionNode;
    rotation: number;
}>;
export default UnionShape;
