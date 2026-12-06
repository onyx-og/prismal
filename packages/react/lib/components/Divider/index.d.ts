import { FC, ReactNode } from 'react';
import ComponentProps from '../Component';
import './index.scss';
/**
 * @typedef {object} DividerProps
 * @description Props for the Divider component.
 */
export interface DividerProps extends ComponentProps {
    /**
     * Text (or any content) set into the line, such as "or" between two ways
     * in. Without it the divider is a plain rule.
     */
    label?: ReactNode;
    /** Where the label sits along the line. Defaults to `center`. */
    labelPosition?: 'start' | 'center' | 'end';
    /** Direction of the line. Defaults to `horizontal`. */
    orientation?: 'horizontal' | 'vertical';
    /** Space around the line, along its cross axis. Defaults to `md`. */
    spacing?: 'none' | 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    /**
     * When true (the default), the divider is a `separator` for assistive
     * technology. Set false for a purely visual rule.
     */
    semantic?: boolean;
}
/**
 * @component Divider
 * @description A thin rule separating content, optionally with a label set
 * into it ("or").
 * @aliases Separator, Hr, Rule, ~Spacer
 * @param {DividerProps} props The component props.
 * @returns {React.ReactElement} The rendered Divider component.
 * @example
 * <Divider />
 * <Divider label="or" />
 */
declare const Divider: FC<DividerProps>;
export default Divider;
export { Divider };
