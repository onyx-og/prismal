import { FC, ReactNode } from 'react';
import ComponentProps from '../Component';
import { breadcrumbSlots, BreadcrumbStyles } from './styles';
import BreadcrumbItem from './BreadcrumbItem';
import './index.scss';
export interface BreadcrumbItemConfig {
    /** The text or custom elements for the item's label. */
    label: string | ReactNode;
    /** The URL for the link. */
    href?: string;
    /** Click event handler. */
    onClick?: (e: React.MouseEvent<HTMLAnchorElement | HTMLSpanElement>) => void;
}
export interface BreadcrumbProps extends ComponentProps {
    /** List of objects defining the path. Treated as a data-driven approach. */
    items?: BreadcrumbItemConfig[];
    /** The separator to render between items. Can be a preset string or custom node. */
    separator?: 'none' | 'slash' | 'arrow' | 'bullet' | 'pipe' | 'chevron' | 'dash' | ReactNode;
    /** Standard container padding. */
    padding?: 'none' | 'xs' | 's' | 'm' | 'l';
    /** Custom children for the compound component pattern. */
    children?: ReactNode;
    /** If true, item labels are truncated when exceeding max width. */
    truncate?: boolean;
    /** Maximum width of each individual label (e.g. '120px' or 150). */
    maxLabelWidth?: string | number;
    /**
     * Text size of the trail, a step of the type scale. `lg` or `xl` for a
     * breadcrumb used as a page title. Defaults to `md`.
     */
    size?: 'sm' | 'md' | 'lg' | 'xl';
    /**
     * Styles for the trail's parts and states, compiled to
     * `--prismal-breadcrumb-*` variables (see BreadcrumbStyles). Instance
     * props (`padding`, `borderRadius`, `size`) win over it.
     */
    styles?: BreadcrumbStyles;
}
/**
 * @component Breadcrumb
 * @description A customizable and accessible breadcrumb navigation bar with robust formatting and dynamic options.
 * @aliases Breadcrumbs, Crumbs, ~Path
 */
export declare const Breadcrumb: FC<BreadcrumbProps>;
export { BreadcrumbItem };
export type { BreadcrumbItemProps } from './BreadcrumbItem';
export { breadcrumbSlots };
export type { BreadcrumbStyles };
export default Breadcrumb;
