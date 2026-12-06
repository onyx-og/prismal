import { JSX, FC, ReactNode } from 'react';
import ComponentProps from '../Component';
import './index.scss';
type Orientation = 'horizontal' | 'vertical';
/**
 * @typedef {string} SliderAnimation
 * @description The transition physics applied when moving between slides.
 * - `ease`: a smooth, standard slide with no overshoot (default).
 * - `bounce`: the slide overshoots slightly before settling, for a springier feel.
 * - `linear`: a constant-speed slide, with no easing.
 * - `none`: the slide change is instant, with no transition.
 */
export type SliderAnimation = 'ease' | 'bounce' | 'linear' | 'none';
interface SliderProcProps extends ComponentProps {
    type: "process";
    id?: number;
    slides: any[];
    spacing?: number;
    slideWrapper: (arg0: any) => JSX.Element;
    size?: 'xl' | 'l' | 'm' | 's';
    orientation?: Orientation;
    /** The transition physics applied when moving between slides. Defaults to `ease`. */
    animation?: SliderAnimation;
    navElBackward?: JSX.Element;
    navElForward?: JSX.Element;
    labelClass?: string;
    labelEl?: JSX.Element;
    showNavBar?: boolean;
    autoPlay?: false | number;
    /** The controlled active slide index. Falls back to internal state when omitted. */
    selected?: number;
    /** Called whenever the active slide changes, from any source (swipe, keyboard, pagination, autoplay). */
    onChange?: (index: number) => void;
    /**
     * Called with (fromIndex, toIndex) before any internal navigation (pagination
     * click, swipe, arrow key, or autoplay tick) commits. Return false to block the
     * transition entirely — the slider stays on `fromIndex` and no onChange fires.
     * Omit for the previous unguarded behavior. Not consulted for programmatic
     * changes via the `selected` prop — a controlling parent is assumed to have
     * already applied its own gating before choosing to change `selected`.
     */
    canAdvance?: (fromIndex: number, toIndex: number) => boolean;
}
interface SliderRawProps extends ComponentProps {
    type: "raw";
    id?: number;
    spacing?: number;
    size?: 'xl' | 'l' | 'm' | 's';
    orientation?: Orientation;
    /** The transition physics applied when moving between slides. Defaults to `ease`. */
    animation?: SliderAnimation;
    children: ReactNode[];
    navElBackward?: JSX.Element;
    navElForward?: JSX.Element;
    labelClass?: string;
    labelEl?: JSX.Element;
    showNavBar?: boolean;
    autoPlay?: false | number;
    /** The controlled active slide index. Falls back to internal state when omitted. */
    selected?: number;
    /** Called whenever the active slide changes, from any source (swipe, keyboard, pagination, autoplay). */
    onChange?: (index: number) => void;
    /**
     * Called with (fromIndex, toIndex) before any internal navigation (pagination
     * click, swipe, arrow key, or autoplay tick) commits. Return false to block the
     * transition entirely — the slider stays on `fromIndex` and no onChange fires.
     * Omit for the previous unguarded behavior. Not consulted for programmatic
     * changes via the `selected` prop — a controlling parent is assumed to have
     * already applied its own gating before choosing to change `selected`.
     */
    canAdvance?: (fromIndex: number, toIndex: number) => boolean;
}
export type SliderProps = SliderProcProps | SliderRawProps;
/**
 * @component Slider
 * @description Shows one slide at a time, with pagination, swipe, arrow keys and
 * optional autoplay. For a range input, see Range.
 * @aliases Carousel, Slideshow, Swiper, ~Gallery
 */
declare const Slider: FC<SliderProps>;
export default Slider;
