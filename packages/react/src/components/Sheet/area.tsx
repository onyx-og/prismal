import {
    createContext, useContext, useState, FC, ReactNode, CSSProperties
} from 'react';

/** The class that marks an element as a sheet area; any element carrying it contains the overlays portaled into it. */
export const SHEET_AREA_CLASS = 'prismal-sheet-area';

const SheetAreaContext = createContext<HTMLElement | null>(null);

/**
 * @function useSheetArea
 * @description The element of the nearest enclosing SheetArea, or `null`
 * outside of one (or before it has mounted).
 * @returns {HTMLElement | null} Where overlay sheets in this subtree portal to.
 */
export const useSheetArea = (): HTMLElement | null => useContext(SheetAreaContext);

/**
 * @typedef {object} SheetAreaProps
 * @description Props for the SheetArea component.
 */
export interface SheetAreaProps {
    /** Additional CSS class for the area. */
    className?: string;
    /** Inline styles for the area. */
    style?: CSSProperties;
    /** The content overlays in this area cover. */
    children?: ReactNode;
}

/**
 * @component SheetArea
 * @description The frame that overlay sheets (Sheet, Modal, Sidebar) cover,
 * in place of the browser window. Overlay sheets rendered anywhere inside it
 * portal into it, cover only it, size themselves against it and switch to
 * their narrow form when it is narrow, not when the window is.
 *
 * Use it wherever the "screen" is smaller than the window: an embedded
 * preview, a device frame, a builder canvas, a dashboard panel. It should be
 * the frame that stays put, with the scrolling content inside it -- a sheet
 * covers the whole area, so an area that scrolls would carry its sheets
 * along with the content.
 *
 * The area becomes a positioned, inline-size query container, so its width
 * must come from its parent rather than from its content.
 * @aliases Overlay root, Portal target, Modal container
 * @param {SheetAreaProps} props The component props.
 * @returns {React.ReactElement} The rendered SheetArea component.
 * @example
 * <SheetArea style={{ height: 640, width: 360 }}>
 *   <div style={{ height: '100%', overflow: 'auto' }}>…page…</div>
 *   <Sheet side="bottom" visible={open} close={hide}>Details</Sheet>
 * </SheetArea>
 */
const SheetArea: FC<SheetAreaProps> = ({ className, style, children }) => {
    // State rather than a ref: sheets read the element during render, so they
    // must render again once it exists.
    const [element, setElement] = useState<HTMLElement | null>(null);
    return <div ref={setElement} className={className ? `${SHEET_AREA_CLASS} ${className}` : SHEET_AREA_CLASS} style={style}>
        <SheetAreaContext.Provider value={element}>
            {children}
        </SheetAreaContext.Provider>
    </div>;
};

export default SheetArea;
