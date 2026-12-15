import './index.scss';
import { ReactNode, FC } from 'react';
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
}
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
declare const Modal: FC<ModalProps>;
export default Modal;
