import { bodyProps, SchematicSymbol } from "./common";

/**
 * A supply or ground marker. Positive rails point up as a bar on a stem; ground points down as the
 * usual three shrinking bars, so the two are distinguishable without reading the label.
 */
const RailSymbol: SchematicSymbol = ({ node }) => {
    const { width: w, height: h } = node;
    const cx = w / 2;
    const ground = node.data && (node.data as { polarity?: string }).polarity === "negative";

    if (ground) {
        return (
            <>
                <line {...bodyProps(node)} x1={cx} y1={0} x2={cx} y2={h * 0.45} />
                {[0, 1, 2].map((i) => {
                    const half = (w * 0.42) * (1 - i * 0.3);
                    const y = h * 0.45 + i * (h * 0.18);
                    return <line key={i} {...bodyProps(node)} x1={cx - half} y1={y} x2={cx + half} y2={y} />;
                })}
            </>
        );
    }

    return (
        <>
            <line {...bodyProps(node)} x1={cx} y1={h} x2={cx} y2={h * 0.35} />
            <line {...bodyProps(node)} x1={cx - w * 0.35} y1={h * 0.35} x2={cx + w * 0.35} y2={h * 0.35} />
        </>
    );
};

export default RailSymbol;
