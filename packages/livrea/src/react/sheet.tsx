import { useState } from 'react';
import { createPortal } from 'react-dom';
import { Button, Sheet, SheetArea } from '@prismal/react';
import { read, useOverlayLayer, type HostComponentProps } from 'livrea/react';
import { SHEET_SIDES } from '../shared.js';

/**
 * A button and the Sheet it opens. Open state lives here, app-side: opening
 * and closing never round-trip through the theme worker.
 *
 * Under an overlay layer (a builder's device screen), the sheet portals into
 * it, inside a SheetArea filling it, so it covers that screen and stays in
 * view however far the theme scrolls. Without one, it covers the window.
 */
export function SheetAdapter(props: HostComponentProps) {
    const [open, setOpen] = useState(false);
    const layer = useOverlayLayer();
    const sheet = (
        <Sheet
            side={read.oneOf(props.side, SHEET_SIDES, 'right')}
            title={read.text(props.title)}
            visible={open}
            close={() => setOpen(false)}
        >
            {props.children}
        </Sheet>
    );
    return (
        <>
            <Button type="default" onClick={() => setOpen(true)}>
                {read.text(props.label, 'Open')}
            </Button>
            {layer
                ? createPortal(<SheetArea style={{ position: 'absolute', inset: 0 }}>{sheet}</SheetArea>, layer)
                : sheet}
        </>
    );
}
