import { MouseEvent as ReactMouseEvent, memo } from "react";
import { CanvasNode, Connector, destinationList } from "./types";
import { NodeRegistry } from "./registry";
import { resolveEndpoint } from "./geometry";
import { EdgeRouter } from "./routing";

export interface ConnectorViewProps<TNode extends CanvasNode = CanvasNode, TCtx = unknown> {
    connector: Connector;
    nodes: readonly TNode[];
    registry: NodeRegistry<TNode, TCtx>;
    ctx: TCtx;
    router: EdgeRouter<TNode>;
    onClickConnector?: (connector: Connector, event: ReactMouseEvent) => void;
    /** Fades this connector — used while it's the one being rewired by a drag-to-connect gesture, so the in-progress preview line doesn't read as a duplicate. */
    dimmed?: boolean;
}

/**
 * @component ConnectorView
 * @description Renders an edge between a source port and one or more destination ports. When
 * `destinationPoints` holds more than one endpoint, a path is drawn to each — the branching case.
 * The path shape itself comes from the `EdgeRouter` the preset supplies.
 */
const ConnectorView = <TNode extends CanvasNode, TCtx>({
    connector, nodes, registry, ctx, router, onClickConnector, dimmed,
}: ConnectorViewProps<TNode, TCtx>) => {
    const source = resolveEndpoint(registry, nodes, connector.sourcePoint, ctx);
    if (!source) return null;

    const destinations = destinationList(connector)
        .map((endpoint) => resolveEndpoint(registry, nodes, endpoint, ctx))
        .filter((resolved): resolved is NonNullable<typeof resolved> => resolved !== null);

    if (destinations.length === 0) return null;

    let className = "prismal-canvas-connector";
    if (connector.isSelected) className += " prismal-canvas-connector-selected";
    if (dimmed) className += " prismal-canvas-connector-dimmed";

    const routes = destinations.map((destination) => router({
        from: { position: source.position, side: source.point?.side, node: source.node },
        to: { position: destination.position, side: destination.point?.side, node: destination.node },
        connector,
        nodes,
    }));

    const anchor = routes[0].labelAnchor ?? {
        x: (source.position.x + destinations[0].position.x) / 2,
        y: (source.position.y + destinations[0].position.y) / 2,
    };

    return (
        <g className={className} data-connector-id={connector.id}>
            {routes.map((route, i) => (
                <path
                    key={i}
                    className="prismal-canvas-connector-path"
                    d={route.d}
                    fill="none"
                    markerEnd="url(#prismal-canvas-arrow)"
                    onClick={(event) => onClickConnector?.(connector, event)}
                />
            ))}
            {connector.label ? (
                <text className="prismal-canvas-connector-label" x={anchor.x} y={anchor.y} textAnchor="middle">
                    {connector.label}
                </text>
            ) : null}
        </g>
    );
};

export default memo(ConnectorView) as typeof ConnectorView;
