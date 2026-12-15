import {
    ReactNode, FC, useMemo, useContext, createContext
} from "react";
import { stylesToVars, slotNames } from 'utils/styles';
import { cardSlots, CardStyles } from './styles';

export type { CardStyles };
export { cardSlots };

// Slot variables an enclosing Card's tree set: a nested Card resets the ones
// its own tree doesn't, so it starts from the defaults instead of inheriting.
const CardSlotsContext = createContext<readonly string[]>([]);
import './index.scss';
import ComponentProps from '../Component';
import { setAccentStyle, setBgStyle, BgConfig } from 'utils/colors';
// FIX: Import missing utility functions `setBorderRadius`, `setPadding`, and `setBoxElevation`.
import { setBorderRadius, setPadding, setBoxElevation } from '../../utils';

import { pickData } from '../../utils';
/**
 * @typedef {object} CardProps
 * @description Props for the Card component.
 */
export interface CardProps extends ComponentProps, BgConfig {
    /** The content for the card's header section. */
    header?: ReactNode;
    /** Additional CSS class for the header. */
    headerClass?: string;
    /** The content for the card's footer section. */
    footer?: ReactNode;
    /** Additional CSS class for the footer. */
    footerClass?: string;
    /** The main content of the card (body). */
    children?: ReactNode; // Card content
    /** Additional CSS class for the body. */
    bodyClass?: string;
    /** The orientation of the card layout. */
    orientation?: "vertical" | "horizontal";
    /** The padding size for the card content. */
    padding?: "none" | 'xs' | "s" | 'm' | 'l';
    /** The semantic element the card renders as. */
    type?: "container" | "fieldset";
    /** The legend content, rendered when `type` is "fieldset". */
    legend?: ReactNode;
    /**
     * Styles tree for the card (see {@link CardStyles}): parts root, header,
     * body, footer. Instance props win over it.
     */
    styles?: CardStyles;
}

/**
 * @component Card
 * @description A flexible content container with optional header, footer, and body sections.
 * @aliases Paper, Panel, Tile, Surface, ~Box
 * @param {CardProps} props The component props.
 * @returns {React.ReactElement} The rendered Card component.
 * @example
 * <Card header={<h2>Card Title</h2>} footer={<Button>Action</Button>}>
 *   <p>This is the card content.</p>
 * </Card>
 */
const Card: FC<CardProps> = (props) => {
    const {
        "data-id": dataId,
        header, headerClass,
        footer, footerClass,
        accent, accentDark, accentLight,
        bg, bgLight, bgDark,
        className, style = {},
        children, bodyClass,
        orientation = "vertical",
        // Radius, padding and elevation default through the theme: left
        // unset, each falls to its --prismal-card-* slot, then the global
        // token (xs radius, space-2 padding, and flat -- a shadow is a
        // deliberate choice about depth, not something every card asserts).
        borderRadius, padding, elevation,
        type = "container", legend,
        styles
    } = props;

    const inherited = useContext(CardSlotsContext);
    const ownNames = useMemo(() => slotNames(cardSlots, styles as any), [styles]);
    const names = useMemo(
        () => inherited.length ? [...new Set([...inherited, ...ownNames])] : ownNames,
        [inherited, ownNames]
    );
    const treeVars = useMemo(
        () => stylesToVars(cardSlots, styles as any, { modes: [orientation] }, inherited),
        [styles, orientation, inherited]
    );

    const Tag = type === "fieldset" ? "fieldset" : "div";

    let cardClass = `prismal-card`;
    if (className) cardClass = `${cardClass} ${className}`;
    cardClass = `${cardClass} prismal-card-${orientation[0]}`;
    if (type === "fieldset") cardClass = `${cardClass} prismal-card-fieldset`;

    let style_: { [key: string]: any } = { ...treeVars, ...style };
    setAccentStyle(style_, { accent, accentLight, accentDark });
    setBgStyle(style_, { bg, bgLight, bgDark });
    setBorderRadius(style_, borderRadius, true);
    setBoxElevation(style_, elevation, true);
    setPadding(style_, padding, true);

    /**
     * @member header_
     * @description Memoized header element.
     * @returns {JSX.Element | null}
     */
    const header_ = useMemo(() => {
        let headerClass_ = "prismal-card-header";
        if (headerClass) {
            headerClass_ = `${headerClass_} ${headerClass}`;
        }
        if (header) {
            return <div className={headerClass_}>
                {header}
            </div>
        }
        return null;
    }, [header, headerClass]);

    /**
     * @member body
     * @description Memoized body content element.
     * @returns {JSX.Element | null}
     */
    const body = useMemo(() => {
        let bodyClass_ = "prismal-card-body";
        if (bodyClass) {
            bodyClass_ = `${bodyClass_} ${bodyClass}`;
        }
        if (children) {
            return <div className={bodyClass_}>
                {children}
            </div>
        }
        return null;
    }, [children, bodyClass]);

    /**
     * @member footer_
     * @description Memoized footer element.
     * @returns {JSX.Element | null}
     */
    const footer_ = useMemo(() => {
        let footerClass_ = "prismal-card-footer";
        if (footerClass) {
            footerClass_ = `${footerClass_} ${footerClass}`;
        }
        if (footer) {
            return <div className={footerClass_}>
                {footer}
            </div>
        }
        return null;
    }, [footer, footerClass]);

    const card = <Tag {...pickData(props)} data-id={dataId}
        className={cardClass}
        style={style_}
    >
        {type === "fieldset" && legend ? <legend className="prismal-card-legend">{legend}</legend> : null}
        {header_}
        {body}
        {footer_}
    </Tag>;
    return <CardSlotsContext.Provider value={names}>{card}</CardSlotsContext.Provider>;
}

export default Card;