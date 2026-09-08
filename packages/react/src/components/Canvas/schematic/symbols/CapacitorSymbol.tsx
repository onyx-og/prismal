import { bodyProps, frameOf, SchematicSymbol, SymbolFrame } from "./common";

/**
 * Two parallel plates. A polarised part curves the negative plate and marks the positive lead, so an
 * electrolytic reads differently from a ceramic at a glance.
 */
const CapacitorSymbol: SchematicSymbol = ({ node, rotation }) => {
    const { w, h } = frameOf(node, rotation);
    const gap = 6;
    const mid = w / 2;
    const top = h * 0.15;
    const bottom = h * 0.85;
    const polarised = node.footprint?.polarised;

    return (
        <SymbolFrame node={node} rotation={rotation}>
                <line {...bodyProps(node)} x1={0} y1={h / 2} x2={mid - gap / 2} y2={h / 2} />
                <line {...bodyProps(node)} x1={mid + gap / 2} y1={h / 2} x2={w} y2={h / 2} />
                <line {...bodyProps(node)} x1={mid - gap / 2} y1={top} x2={mid - gap / 2} y2={bottom} />
                {polarised ? (
                    <path
                        {...bodyProps(node)}
                        fill="none"
                        d={`M ${mid + gap / 2 + 4} ${top} Q ${mid + gap / 2 - 3} ${h / 2}, ${mid + gap / 2 + 4} ${bottom}`}
                    />
                ) : (
                    <line {...bodyProps(node)} x1={mid + gap / 2} y1={top} x2={mid + gap / 2} y2={bottom} />
                )}
                {polarised ? (
                    <text className="prismal-schematic-polarity" x={mid - gap / 2 - 7} y={top + 2} textAnchor="middle">+</text>
                ) : null}
        </SymbolFrame>
    );
};

export default CapacitorSymbol;
