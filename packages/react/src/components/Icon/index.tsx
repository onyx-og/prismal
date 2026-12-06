import 'styles/icons.scss';

/**
 * @typedef {object} IconProps
 * @description Props for the Icon component.
 */
export interface IconProps {
    /** The name of the icon to display. */
    name: string;
    /** Additional CSS class for the icon element. */
    className?: string;
    /**
     * Accessible name, for an icon that carries meaning on its own. Without
     * it the icon is decorative and hidden from assistive technology -- the
     * usual case, since the surrounding control or text supplies the name.
     */
    label?: string;
}

/**
 * @component Icon
 * @description A component to display an icon from the icon font.
 * @aliases Glyph, Icon font, ~Symbol
 * @param {IconProps} props The component props.
 * @returns {React.ReactElement} The rendered Icon component.
 * @example
 * <Icon name="check" />
 * <Icon name="warning" label="Warning" />
 */
const Icon: React.FC<IconProps> = (props: IconProps) => {
    const { name, className, label } = props;

    let className_ = `prismal-icon icon-${name}`;
    if (className) className_ = `${className_} ${className}`;
    return label
        ? <i data-testid={`icon-${name}`} className={className_} role="img" aria-label={label}> </i>
        : <i data-testid={`icon-${name}`} className={className_} aria-hidden="true"> </i>
}

export default Icon;
