import { CanvasNode, Connector } from "./types";

const CANVAS_DOCUMENT_VERSION = 1;

export interface CanvasDocument<TData = unknown, TNode = CanvasNode<TData>> {
    version: number;
    nodes: TNode[];
    connectors: Connector[];
}

export class CanvasImportError extends Error {}

/** Serializes a diagram's nodes and connectors to a JSON string. */
export const exportCanvasToJSON = <TNode,>(
    nodes: TNode[],
    connectors: Connector[],
    pretty = true,
): string => {
    const document: CanvasDocument<unknown, TNode> = { version: CANVAS_DOCUMENT_VERSION, nodes, connectors };
    return JSON.stringify(document, null, pretty ? 2 : undefined);
};

/** Parses and shape-checks a JSON string produced by `exportCanvasToJSON` (or hand-authored in the same shape). */
export const importCanvasFromJSON = <TData = unknown, TNode = CanvasNode<TData>>(
    json: string,
): CanvasDocument<TData, TNode> => {
    let parsed: unknown;
    try {
        parsed = JSON.parse(json);
    } catch (error) {
        throw new CanvasImportError(`Canvas JSON is not valid JSON: ${(error as Error).message}`);
    }

    if (
        !parsed || typeof parsed !== "object"
        || !Array.isArray((parsed as { nodes?: unknown }).nodes)
        || !Array.isArray((parsed as { connectors?: unknown }).connectors)
    ) {
        throw new CanvasImportError("Canvas JSON must be an object with `nodes` and `connectors` arrays.");
    }

    const document = parsed as CanvasDocument<TData, TNode>;
    document.nodes.forEach((node, i) => {
        // `shape` is the pre-rename spelling of `kind` — documents written by an older Canvas still
        // carry it, and Canvas normalizes it away at its prop boundary, so accept either here.
        const { id, kind, shape, position } = node as { id?: string; kind?: string; shape?: string; position?: unknown };
        if (!id || !(kind ?? shape) || !position) {
            throw new CanvasImportError(`Node at index ${i} is missing a required field (id, kind, or position).`);
        }
    });
    document.connectors.forEach((connector, i) => {
        if (!connector.id || !connector.sourcePoint || !connector.destinationPoints) {
            throw new CanvasImportError(`Connector at index ${i} is missing a required field (id, sourcePoint, or destinationPoints).`);
        }
    });

    return { version: document.version ?? CANVAS_DOCUMENT_VERSION, nodes: document.nodes, connectors: document.connectors };
};

/** Triggers a browser download of the diagram as a `.json` file. Browser-only (uses `document`/`URL.createObjectURL`). */
export const downloadCanvasJSON = <TNode,>(
    nodes: TNode[],
    connectors: Connector[],
    filename = "canvas.json",
): void => {
    const blob = new Blob([exportCanvasToJSON(nodes, connectors)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = window.document.createElement("a");
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
};
