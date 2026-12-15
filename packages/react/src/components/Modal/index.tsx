import './index.scss';
import { ReactNode, FC } from 'react';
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
        size = 'md'
    } = props;

    return <Sheet
        data-id={dataId}
        side="center"
        size={size in MODAL_SIZES ? MODAL_SIZES[size] : size}
        {...Object.fromEntries(Object.entries(props).filter(([k]) => k.startsWith('aria-')))}
        areaId={areaId}
        title={title}
        visible={visible}
        close={closeModal}
        onClose={onClose}
        showClose={showClose}
        header={header as any}
        footer={footer as any}
        className={className ? `prismal-modal ${className}` : 'prismal-modal'}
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
