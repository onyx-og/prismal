import { CanvasNode, Connector, ConnectorId } from "./types";
import { NodeRegistry } from "./registry";
export interface NodeDataField {
    /** Key into the node's `data` object. */
    key: string;
    label?: string;
    /** Coerces the submitted string back to this type when merging into `data`. Defaults to "string". */
    valueType?: "string" | "number";
}
export interface NodeEditorProps<TNode extends CanvasNode = CanvasNode, TCtx = unknown> {
    node: TNode | null;
    visible: boolean;
    registry: NodeRegistry<TNode, TCtx>;
    ctx: TCtx;
    /** Fields rendered as TextInputs on the "Data" tab. Inferred from `node.data`'s primitive fields when omitted. */
    dataFields?: NodeDataField[];
    onClose?: () => void;
    /** Called with the updated node whenever the Basic or Data tab is submitted. */
    onSubmit: (node: TNode) => void;
    /**
     * All nodes in the graph, used to populate the "Connections" tab's target-node picker.
     * That tab only renders when `nodes`, `connectors`, `onAddConnector`, and `onRemoveConnector`
     * are all provided — omit any of them to keep NodeEditor to just Basic/Data.
     */
    nodes?: readonly TNode[];
    /** All connectors, used to list the ones touching this node on the "Connections" tab. */
    connectors?: Connector[];
    /** Called with a fully-formed connector when "Add connector" is submitted. */
    onAddConnector?: (connector: Connector) => void;
    onRemoveConnector?: (connectorId: ConnectorId) => void;
}
/**
 * @component NodeEditor
 * @description A standalone Modal editor for a single Canvas node — a "Basic" tab for its name plus
 * whatever extra fields its kind declares, a "Data" tab exposing its `data` payload as text fields,
 * and (when wired up with `nodes`/`connectors`/`onAddConnector`/`onRemoveConnector`) a "Connections"
 * tab listing the connectors touching this node with controls to add or remove one. Each tab acts
 * independently and the modal stays open after a submit, so any tab can still be edited. Exported on
 * its own so it's reusable outside Canvas (e.g. driven by an external selection list rather than
 * Canvas's built-in NodeInspector).
 * @aliases Node properties dialog, ~Property editor
 */
declare const NodeEditor: <TNode extends CanvasNode<unknown>, TCtx>(props: NodeEditorProps<TNode, TCtx>) => import("react/jsx-runtime").JSX.Element | null;
export default NodeEditor;
