import {
    JSX, FC, ReactNode, useState, useLayoutEffect, useEffect
} from 'react';
import './index.scss';
import Button from 'components/Button';
import ComponentProps from '../Component';
import { setAccentStyle } from 'utils/colors';

/**
 * @typedef {object} AlertBaseProps
 * @description Base props for the Alert component.
 */
interface AlertBaseProps extends ComponentProps {
    /** Callback fired when the alert is closed and unmounted. */
    onClose?: () => void;
    /** An element to display as a cover or icon for the alert. */
    cover?: JSX.Element;
    /** Controls the visibility of the alert. */
    visible?: boolean;
    /** Callback to trigger closing the alert. */
    closeAlert?: () => void;
    /** Whether to show the close button. */
    showClose?: boolean;
    /** The corner radius of the alert. */
    cornerRadius?: false | 's' | 'm' | 'l';
    /** Whether to apply a transition effect. */
    transition?: boolean;
    /**
     * The live-region role. `status` (the default) is announced politely;
     * use `alert` for errors that need immediate attention.
     */
    role?: 'status' | 'alert';
    /**
     * Renders in normal document flow instead of as a positioned toast, and
     * shows/hides immediately with no enter or exit delay.
     */
    inline?: boolean;
    /**
     * Tints the background, border and cover in a status colour, in both
     * schemes: `info` (the accent), `success`, `warning`, `error`.
     * Untinted by default.
     */
    tone?: 'info' | 'success' | 'warning' | 'error';
    /**
     * Where the actions go: `row` beside the message, `stacked` under it,
     * or `auto` (default) -- an inline Alert stacks when it is narrower than
     * 32rem; a toast stays in a row.
     */
    layout?: 'auto' | 'row' | 'stacked';
}

/**
 * @typedef {object} AlertCustomProps
 * @description Props for a custom alert with children.
 */
interface AlertCustomProps extends AlertBaseProps {
    /** Custom content for the alert. */
    children?: ReactNode;
    /** Not used in custom alerts. */
    message?: never;
    /** Not used in custom alerts. */
    action?: never;
}

/**
 * @typedef {object} AlertSimpleProps
 * @description Props for a simple alert with a message and actions.
 */
interface AlertSimpleProps extends AlertBaseProps {
    /** Not used in simple alerts. */
    children?: never;
    /** The message to display. */
    message: string;
    /** Action elements to display. */
    action?: JSX.Element[];
}

export type AlertProps = AlertSimpleProps | AlertCustomProps;

/**
 * @component Alert
 * @description A component to display alert messages.
 * @aliases Toast, Snackbar, Notification, Callout, ~Banner, ~Message
 * @param {AlertProps} props The component props.
 * @returns {React.ReactElement | null} The rendered Alert component or null if not visible.
 * @example
 * <Alert message="This is a simple alert." />
 */
const Alert: FC<AlertProps> = (props) => {
    const {
        cover,
        visible = true,
        closeAlert,
        showClose = true,
        cornerRadius = false,
        onClose,
        children,
        message,
        action,
        className,
        accent, accentDark, accentLight,
        role = 'status',
        inline = false,
        tone,
        layout = 'auto'
    } = props;

    const [mounted, mount] = useState(false);
    const [visibility, setVisibility] = useState(false);

    let alertClass = 'prismal-alert';
    if (cornerRadius) alertClass = `${alertClass} corner-radius-${cornerRadius}`;

    let style: { [key: string]: any } = {};
    style = setAccentStyle(style, { accent, accentLight, accentDark });

    if (inline) alertClass = `${alertClass} inline`;
    if (tone) alertClass = `${alertClass} tone-${tone}`;
    if (layout !== 'auto') alertClass = `${alertClass} layout-${layout}`;
    if (className) alertClass = `${alertClass} ${className}`;

    useLayoutEffect(() => {
        let unmountTimeoutId: number,
            visiblityTimeoutId: number;
        if (inline) {
            // No toast choreography: appear and disappear on the spot.
            mount(visible);
            setVisibility(visible);
        } else if (visible) {
            mount(visible);
            visiblityTimeoutId = window.setTimeout(() => setVisibility(true), 150)
        } else {
            unmountTimeoutId = window.setTimeout(() => mount(visible), 1000);
            setVisibility(visible);
        }

        return () => {
            if (unmountTimeoutId) window.clearTimeout(unmountTimeoutId);
            if (visiblityTimeoutId) window.clearTimeout(visiblityTimeoutId);
        }
    }, [visible, inline]);

    if (visibility) {
        alertClass = `${alertClass} visible`;
    }

    /* Trace unmount of component to trigger, if provided,
     * fire onClose callback
     */
    useEffect(() => {
        if (!mounted && !visible) {
            onClose && onClose();
        }
    }, [mounted, visible, onClose]);

    // Display the content as provided children or format message and action
    const content = children ?
        <>
            {children}
            {showClose && <div className='action'><Button onClick={closeAlert} className='alert-close' title='Close'
                iconName='close' shape='circle'
            /></div>}
        </> : <>
            <div className='message'>
                {message}
            </div>
            {(action || showClose) ? <div className='action'>
                {action}
                {showClose && <Button onClick={closeAlert} className='alert-close' title='Close'
                    iconName='close' shape='circle'
                />}
            </div> : null}
        </>

    return (mounted ? <>
        <div
            className={alertClass}
            role={role}
            style={style}
        >
            <div className='alert-wrapper'>
                {cover && <div className='alert-cover'>
                    {cover}
                </div>}
                <div className='alert-content'>
                    {content}
                </div>
            </div>
        </div>
    </> : null);
}

export default Alert;