import { CanvasNode, Connector } from "./types";
export interface CanvasDocument<TData = unknown, TNode = CanvasNode<TData>> {
    version: number;
    nodes: TNode[];
    connectors: Connector[];
}
export declare class CanvasImportError extends Error {
}
/** Serializes a diagram's nodes and connectors to a JSON string. */
export declare const exportCanvasToJSON: <TNode>(nodes: TNode[], connectors: Connector[], pretty?: boolean) => string;
/** Parses and shape-checks a JSON string produced by `exportCanvasToJSON` (or hand-authored in the same shape). */
export declare const importCanvasFromJSON: <TData = unknown, TNode = CanvasNode<TData>>(json: string) => CanvasDocument<TData, TNode>;
/** Triggers a browser download of the diagram as a `.json` file. Browser-only (uses `document`/`URL.createObjectURL`). */
export declare const downloadCanvasJSON: <TNode>(nodes: TNode[], connectors: Connector[], filename?: string) => void;
