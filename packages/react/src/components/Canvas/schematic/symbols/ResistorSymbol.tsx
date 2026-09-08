import { bodyProps, frameOf, SchematicSymbol, SymbolFrame } from "./common";

/** IEC resistor: a plain rectangle body with a lead stub out of each end. */
const ResistorSymbol: SchematicSymbol = ({ node, rotation }) => {
    const { w, h } = frameOf(node, rotation);
    const bodyW = w * 0.6;
    const x = (w - bodyW) / 2;
    const y = h * 0.25;

    return (
        <SymbolFrame node={node} rotation={rotation}>
                <line {...bodyProps(node)} x1={0} y1={h / 2} x2={x} y2={h / 2} />
                <line {...bodyProps(node)} x1={x + bodyW} y1={h / 2} x2={w} y2={h / 2} />
                <rect {...bodyProps(node)} x={x} y={y} width={bodyW} height={h * 0.5} fill="none" />
        </SymbolFrame>
    );
};

export default ResistorSymbol;
