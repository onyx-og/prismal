import {
    useState, useCallback, useMemo, useRef, FC, ReactElement
} from 'react';
import Modal, { ModalProps } from '../../components/Modal';

/**
 * @typedef {object} UseModalReturn
 * @description The return object of the useModal hook.
 * @property {FC<ModalProps>} Modal The Modal component, pre-configured with state management.
 * @property {boolean} state The current visibility state of the modal.
 * @property {() => void} open A function to open the modal.
 * @property {() => void} close A function to close the modal.
 */
type UseModalReturn = {
    Modal: FC<ModalProps>;
    state: boolean;
    open: () => void;
    close: () => void;
}
/**
 * @function useModal
 * @description A custom hook to manage the state of a Modal component.
 * @param {object} [config] Configuration for the modal.
 * @param {string} [config.areaId] The ID of the DOM element to render the modal into.
 * @returns {UseModalReturn} An object containing the Modal component and state management functions.
 * @example
 * const { Modal, open, close } = useModal();
 * <Button onClick={open}>Open Modal</Button>
 * <Modal title="My Modal">Content</Modal>
 */
const useModal = (
    config?: {areaId?: string}
): UseModalReturn => {
    const [ state, setState ] = useState(false);
    
    /**
     * @function close
     * @description Closes the modal.
     */
    const close = useCallback( () => {
        setState(false)
    }, []);

    /**
     * @function open
     * @description Opens the modal.
     */
    const open = useCallback( () => {
        setState(true)
    }, []);

    // The values the wrapper injects, read through a ref so the wrapper's own
    // identity can stay fixed. Written during render: the consumer re-renders
    // whenever `state` changes, so the wrapper re-renders with it and reads the
    // fresh values from here.
    const latest = useRef({ state, close, areaId: config?.areaId });
    latest.current = { state, close, areaId: config?.areaId };

    /**
     * Created once.
     *
     * Defining the wrapper inline gave it a new function identity on every
     * render, and React treats a new component type as a different component:
     * the whole modal subtree was torn down and remounted on every state
     * change. That remount is what broke the animation -- useTransitionState
     * re-initialised with `visible` already true, so the open state was painted
     * on the very first frame with no closed state to transition from, and on
     * close the tree unmounted instantly instead of playing the exit.
     */
    const _Modal = useMemo<FC<ModalProps>>(() => (props): ReactElement => {
        const { state, close, areaId } = latest.current;
        return <Modal areaId={areaId} visible={state} closeModal={close} {...props}/>;
    }, []);

    return { Modal: _Modal, state, open, close }
}

export default useModal;