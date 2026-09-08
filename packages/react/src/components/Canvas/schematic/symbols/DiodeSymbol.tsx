import { bodyProps, frameOf, SchematicSymbol, SymbolFrame } from "./common";

/** Triangle pointing at the cathode bar — current flows anode to cathode, left to right as drawn. */
const DiodeSymbol: SchematicSymbol = ({ node, rotation }) => {
    const { w, h } = frameOf(node, rotation);
    const size = Math.min(w * 0.4, h * 0.7);
    const cx = w / 2;
    const cy = h / 2;
    const left = cx - size / 2;
    const right = cx + size / 2;

    return (
        <SymbolFrame node={node} rotation={rotation}>
                <line {...bodyProps(node)} x1={0} y1={cy} x2={left} y2={cy} />
                <line {...bodyProps(node)} x1={right} y1={cy} x2={w} y2={cy} />
                <polygon
                    {...bodyProps(node)}
                    points={`${left},${cy - size / 2} ${right},${cy} ${left},${cy + size / 2}`}
                    fill={node.color ?? "currentColor"}
                />
                <line {...bodyProps(node)} x1={right} y1={cy - size / 2} x2={right} y2={cy + size / 2} />
        </SymbolFrame>
    );
};

export default DiodeSymbol;
