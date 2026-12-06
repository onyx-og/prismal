import { FC } from 'react';
import { GraphType } from './types';
import "./index.scss";
interface GraphKeys {
    x: string;
    y?: string | string[];
    open?: string;
    high?: string;
    low?: string;
    close?: string;
}
export interface GraphProps {
    type: GraphType;
    data: any[];
    keys: GraphKeys;
    onDataProcessed?: (processedData: any[]) => void;
    className?: string;
    title?: string;
    showMarkers?: boolean;
    isCurved?: boolean;
    colors?: string[];
    layout?: 'vertical' | 'horizontal';
}
/**
 * @component Graph
 * @description A chart of tabular data: line, area, bar and candlestick types.
 * @aliases Chart, Line chart, Bar chart, Area chart, Candlestick chart, Plot
 */
export declare const Graph: FC<GraphProps>;
export { GraphType } from './types';
