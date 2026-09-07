import { bodyProps, SchematicSymbol } from "./common";

/** An open ring marking a probe point — a measured output, not a part. */
const TestPointSymbol: SchematicSymbol = ({ node }) => {
    const r = Math.min(node.width, node.height) / 3;
    return (
        <circle
            {...bodyProps(node)}
            cx={node.width / 2}
            cy={node.height / 2}
            r={r}
            fill="none"
        />
    );
};

export default TestPointSymbol;
