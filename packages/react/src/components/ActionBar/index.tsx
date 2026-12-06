import './index.scss';

import {
    forwardRef, ForwardedRef, useRef, useState, useCallback,
    useMemo, Children, isValidElement, useImperativeHandle,
} from 'react';
// Add type-only import for style typing
import type { CSSProperties } from 'react';
import ActionBarSection from './ActionBarSection';

import { setAccentStyle } from 'utils/colors';
import type { ActionBarItemConfig, ActionBarProps, ActionBarItemWithRefProps, ActionBarRef } from './types';


/**
 * @component ActionBarItemWithRef
 * @description Wraps an ActionBar child to expose its DOM node via ref collection.
 * @param {ActionBarItemWithRefProps} props The wrapper props containing children to render.
 * @param {React.Ref<HTMLDivElement>} ref Forwarded ref to the wrapper div.
 * @returns {JSX.Element} The wrapper element that holds the child.
 * @example
 * <ActionBarItemWithRef>
 *   <button>Click</button>
 * </ActionBarItemWithRef>
 */
const ActionBarItemWithRef = forwardRef<HTMLDivElement, ActionBarItemWithRefProps>((props, ref) => {
    const { children } = props;
    const wrapperProps = {
        className: "prismal-actionbar-child-wref",
    };

    return (
        <div {...wrapperProps} ref={ref}>
            {children}
        </div>
    );
});
ActionBarItemWithRef.displayName = 'ActionBarItemWithRef';


/**
 * @component ActionBar
 * @description A flexible bar for actions and navigation, divided into left, center, and right sections.
 * @aliases Toolbar, AppBar, Top bar, Navbar, ~Header
 * @param {ActionBarProps} props The component props.
 * @param {React.Ref<ActionBarRef>} ref Forwarded ref to the ActionBar's managed DOM nodes.
 * @returns {JSX.Element} The rendered ActionBar component.
 * @example
 * <ActionBar items={[{ item: <Button>Action</Button>, position: 'right', key: 'action1' }]} />
 */
const ActionBar = forwardRef<ActionBarRef, ActionBarProps>((props, ref) => {
    const {
        items = [],
        children, defaultPosition = "right",
        type = 'default',
        accent, accentLight, accentDark,
        className, style,
        modalAreaId,
        sectionAlt, "data-id": dataId,
        useAlt = true
    } = props;
    let actionBarClass = `prismal-actionbar prismal-actionbar-${type}`;

    let style_: CSSProperties = {};
    setAccentStyle(style_, { accent, accentLight, accentDark });
    if (style) style_ = { ...style_, ...style };

    if (className) actionBarClass = `${actionBarClass} ${className}`;

    const lowNode = useRef<HTMLDivElement[]>([]);
    const [lowNodeSet, marklowNodeSet] = useState<boolean>(false);

    const children_ = useMemo(() => {
        return Children.toArray(children);
    }, [children]);

    /**
     * @function childrenRefCollector
     * @description Collects child wrapper DOM nodes and marks completion when the last child mounts.
     * @param {HTMLDivElement | null} node The mounted/unmounted DOM node reference.
     * @param {number} i Index of the child node.
     * @returns {void}
     * @example
     * <ActionBarItemWithRef ref={(node) => childrenRefCollector(node, i)}>{el}</ActionBarItemWithRef>
     */
    const childrenRefCollector = useCallback((node: HTMLDivElement | null, i: number) => {
        if (node) {
            lowNode.current[i] = node;
            if (children_.length - 1 === i) {
                marklowNodeSet(true);
            }
        }
    }, [children_]);

    /**
     * @function getChildPosition
     * @description Resolves a child's target section, honoring a `position` prop on the child itself and falling back to `defaultPosition`.
     * @param {unknown} el The child element to inspect.
     * @returns {'left'|'center'|'right'} The resolved section.
     */
    const getChildPosition = useCallback((el: unknown): ActionBarItemConfig["position"] => {
        if (isValidElement(el)) {
            const childPosition = (el.props as { position?: ActionBarItemConfig["position"] })?.position;
            if (childPosition) return childPosition;
        }
        return defaultPosition;
    }, [defaultPosition]);

    /**
     * @function processItem
     * @description Filters items for a given section and augments with children resolved to that section.
     * @param {'left'|'center'|'right'} position The target section to process.
     * @returns {ActionBarItemConfig[]} The list of items to render in the section.
     * @example
     * const leftItems = processItem("left");
     */
    const processItem = useCallback((position: ActionBarItemConfig["position"]) => {
        const items_ = items.filter((i) => i?.position === position);
        const childrenItems: ActionBarItemConfig[] = children_
            .map((el, i) => ({ el, i }))
            .filter(({ el }) => getChildPosition(el) === position)
            .map(({ el, i }) => ({
                item: <ActionBarItemWithRef ref={(node) => childrenRefCollector(node, i)}>{el}</ActionBarItemWithRef>,
                position,
                key: `${position}-${i}`,
            }));

        items_.push(...childrenItems);
        return items_;
    }, [items, children_, getChildPosition, childrenRefCollector]);

    const leftItems = useMemo(() => {
        return processItem("left");
    }, [processItem]);

    const centerItems = useMemo(() => {
        return processItem("center");
    }, [processItem]);

    const rightItems = useMemo(() => {
        return processItem("right");
    }, [processItem]);

    const highNode = useRef<HTMLDivElement>(null);
    const [highNodeSet, markhighNodeSet] = useState<boolean>(false);

    /**
     * @function setHighNodeRef
     * @description Sets the top-level DOM node reference once, when the component mounts.
     * @param {HTMLDivElement | null} node The root node reference or null on unmount.
     * @returns {void}
     * @example
     * <div ref={setHighNodeRef} />
     */
    const setHighNodeRef = useCallback((node: HTMLDivElement | null) => {
        if (highNode.current) return;
        if (node) {
            highNode.current = node;
            markhighNodeSet(true);
        }
    }, [markhighNodeSet]);

    useImperativeHandle(ref, () => ({
        lowNode: lowNode.current, // lowest managed DOM node(s)
        highNode: highNode.current, // highest managed DOM node
    }), [highNodeSet, lowNodeSet]);

    return <div data-id={dataId}
        className={actionBarClass}
        style={style_}
        ref={setHighNodeRef}>
        <ActionBarSection modalClassName='section-left-alt' modalAreaId={modalAreaId}
            altIcon={sectionAlt?.left} type='left' items={leftItems} useAlt={useAlt} />
        <ActionBarSection modalClassName='section-center-alt' modalAreaId={modalAreaId}
            altIcon={sectionAlt?.center} type='center' items={centerItems} useAlt={useAlt} />
        <ActionBarSection modalClassName='section-right-alt' modalAreaId={modalAreaId}
            altIcon={sectionAlt?.right} type='right' items={rightItems} useAlt={useAlt} />
    </div>
});
ActionBar.displayName = 'ActionBar';

export default ActionBar;
export type { ActionBarItemConfig };