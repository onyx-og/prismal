import './index.scss';
import { ReactNode, FC, useSyncExternalStore, useCallback } from 'react';
import Sheet from 'components/Sheet';
import ComponentProps from '../Component';
import { BgConfig } from 'utils/colors';

/**
 * @typedef {object} ModalProps
 * @description Props for the Modal component.
 */
export interface ModalProps extends ComponentProps, BgConfig {
    /** The ID of the DOM element where the modal should be rendered (portaled). */
    areaId?: string;
    /** Custom header content for the modal. */
    header?: ReactNode;
    /** Custom footer content for the modal. */
    footer?: ReactNode;
    /** Additional CSS class for the modal background overlay. */
    bgClassName?: string;
    /** Additional CSS class for the modal foreground (the modal itself). */
    fgClassName?: string;
    /** The title to be displayed in the modal header. */
    title?: string;
    /** The main content of the modal. */
    children?: ReactNode;
    /** Controls the visibility of the modal. */
    visible?: boolean;
    /** Callback function to close the modal. */
    closeModal?: () => void;
    /** If true, shows the close button in the header. */
    showClose?: boolean;
    /** Specify side-effect for modal close */
    onClose?: () => void;
    /**
     * Width of the dialog: `sm` 24rem, `md` 32rem (default), `lg` 48rem,
     * `fit` (the content's width), or any CSS length. Capped by the viewport.
     */
    size?: 'sm' | 'md' | 'lg' | 'fit' | string;
    /**
     * On narrow screens, opens as a full-width bottom sheet (swipe down to
     * close) instead of a centred dialog. `true` uses `(max-width: 48rem)`;
     * a string is the media query to use.
     */
    sheetOnPhone?: boolean | string;
};

const PHONE_QUERY = '(max-width: 48rem)';

/** Whether a media query matches, kept up to date; false on the server. */
const useMediaQuery = (query: string | null) => {
    const subscribe = useCallback((onChange: () => void) => {
        if (!query || typeof window === 'undefined') return () => {};
        const list = window.matchMedia(query);
        list.addEventListener('change', onChange);
        return () => list.removeEventListener('change', onChange);
    }, [query]);
    return useSyncExternalStore(
        subscribe,
        () => !!query && window.matchMedia(query).matches,
        () => false
    );
};

const MODAL_SIZES: Record<string, string | undefined> = { sm: '24rem', md: '32rem', lg: '48rem', fit: undefined };

/**
 * @component Modal
 * @description A modal dialog component that can be rendered in a portal.
 *
 * Modal is the centred form of {@link Sheet} -- it is kept as its own component
 * because `closeModal` and its dialog-only prop set are the established API, but
 * the behaviour (portal, backdrop, enter/exit animation, header) all lives in Sheet.
 * @aliases Dialog, Popup, Overlay, ~Lightbox
 * @param {ModalProps} props The component props.
 * @returns {React.ReactElement} The rendered Modal component.
 * @example
 * <Modal title="My Modal" visible={true} closeModal={() => {}}>
 *   <p>This is the modal content.</p>
 * </Modal>
 */
const Modal: FC<ModalProps> = (props) => {
    const {
        "data-id": dataId,
        areaId,
        title,
        children,
        visible,
        closeModal,
        onClose,
        showClose,
        header, footer,
        className, style,
        accent, accentDark, accentLight,
        borderRadius = 'xs', elevation,
        bg, bgLight, bgDark,
        bgClassName, fgClassName,
        size = 'md',
        sheetOnPhone = false
    } = props;

    const asSheet = useMediaQuery(sheetOnPhone ? (sheetOnPhone === true ? PHONE_QUERY : sheetOnPhone) : null);

    return <Sheet
        data-id={dataId}
        side={asSheet ? 'bottom' : 'center'}
        // A phone sheet is as tall as its content (capped in CSS).
        size={asSheet ? 'auto' : (size in MODAL_SIZES ? MODAL_SIZES[size] : size)}
        swipeToClose={asSheet}
        {...Object.fromEntries(Object.entries(props).filter(([k]) => k.startsWith('aria-')))}
        areaId={areaId}
        title={title}
        visible={visible}
        close={closeModal}
        onClose={onClose}
        showClose={showClose}
        header={header as any}
        footer={footer as any}
        className={`prismal-modal${asSheet ? ' is-phone-sheet' : ''}${className ? ` ${className}` : ''}`}
        style={style}
        accent={accent} accentDark={accentDark} accentLight={accentLight}
        borderRadius={borderRadius}
        elevation={elevation}
        bg={bg} bgLight={bgLight} bgDark={bgDark}
        bgClassName={bgClassName ? `modal-bg ${bgClassName}` : 'modal-bg'}
        fgClassName={fgClassName ? `modal-fg ${fgClassName}` : 'modal-fg'}
    >
        {children}
    </Sheet>
}

export default Modal;
