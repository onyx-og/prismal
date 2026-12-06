import { FC } from "react";
export interface ViewportControlsProps {
    scale: number;
    onZoomIn: () => void;
    onZoomOut: () => void;
    onReset: () => void;
}
/**
 * @component ViewportControls
 * @description A small floating zoom-in/zoom-out/reset control docked to the canvas, showing the
 * current zoom percentage (click it to reset to 100%). Purely a convenience over `useViewport`'s
 * `zoomIn`/`zoomOut`/`resetView` — wheel/pinch-zoom and drag-to-pan work without it.
 * @aliases Zoom controls, Map controls
 */
declare const ViewportControls: FC<ViewportControlsProps>;
export default ViewportControls;
