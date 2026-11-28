import { PointerEvent as ReactPointerEvent, RefObject, WheelEvent as ReactWheelEvent } from "react";
export interface Viewport {
    /** Pan offset, in screen px, applied before scale (`screen = pan + content * scale`). */
    x: number;
    y: number;
    scale: number;
}
export declare const DEFAULT_VIEWPORT: Viewport;
export interface UseViewportOptions {
    /** Controlled viewport. Omit to let the hook manage pan/zoom internally. */
    viewport?: Viewport;
    onViewportChange?: (viewport: Viewport) => void;
    minZoom?: number;
    maxZoom?: number;
    /** Multiplier applied per zoom-in step (button or ctrl/pinch-wheel notch). Defaults to 1.2. */
    zoomStep?: number;
    panEnabled?: boolean;
    zoomEnabled?: boolean;
}
/**
 * @function useViewport
 * @description Drives Canvas's pan (drag-the-background, or wheel/trackpad scroll) and zoom
 * (ctrl/cmd+wheel — how browsers report trackpad pinch — or the zoom buttons), zooming toward the
 * cursor so the point under it stays put. Controlled/uncontrolled like `Tabs`: pass `viewport` +
 * `onViewportChange` to own the value, or omit both to let the hook manage it internally.
 */
export declare const useViewport: (containerRef: RefObject<SVGSVGElement | null>, options?: UseViewportOptions) => {
    viewport: Viewport;
    lastPanMoved: RefObject<boolean>;
    handleBackgroundPointerDown: (event: ReactPointerEvent<SVGSVGElement>) => void;
    handlePointerMove: (event: ReactPointerEvent) => void;
    handlePointerUp: (event: ReactPointerEvent) => void;
    handleWheel: (event: ReactWheelEvent<SVGSVGElement>) => void;
    zoomIn: () => void;
    zoomOut: () => void;
    resetView: () => void;
};
