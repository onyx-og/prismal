import { bodyProps, SchematicSymbol } from "./common";

/** A plain box for an integrated circuit. Its pins are drawn by the engine from the kind's `ports()`. */
const IcSymbol: SchematicSymbol = ({ node }) => (
    <rect
        {...bodyProps(node)}
        x={0}
        y={0}
        width={node.width}
        height={node.height}
        rx={3}
        className="prismal-schematic-symbol prismal-schematic-ic"
    />
);

export default IcSymbol;
