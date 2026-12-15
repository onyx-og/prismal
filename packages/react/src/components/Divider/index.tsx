import { FC, ReactNode, CSSProperties } from 'react';
import ComponentProps from '../Component';
import { setAccentStyle } from '../../utils/colors';
import './index.scss';

import { pickData } from '../../utils';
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
const Divider: FC<DividerProps> = (props) => {
    const {
        "data-id": dataId,
        label,
        labelPosition = 'center',
        orientation = 'horizontal',
        spacing = 'md',
        semantic = true,
        className, style,
        accent, accentLight, accentDark,
    } = props;

    let style_: CSSProperties = {};
    setAccentStyle(style_, { accent, accentLight, accentDark });
    if (style) style_ = { ...style_, ...style };

    let className_ = `prismal-divider is-${orientation} spacing-${spacing}`;
    if (label != null && label !== false) className_ = `${className_} has-label label-${labelPosition}`;
    if (className) className_ = `${className_} ${className}`;

    return <div
        {...pickData(props)} data-id={dataId}
        className={className_}
        style={style_}
        role={semantic ? 'separator' : undefined}
        aria-orientation={semantic && orientation === 'vertical' ? 'vertical' : undefined}
    >
        {label != null && label !== false
            ? <span className="prismal-divider-label">{label}</span>
            : null}
    </div>;
};

export default Divider;
export { Divider };
