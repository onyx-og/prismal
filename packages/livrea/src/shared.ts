/**
 * What both sides agree on, with no dependencies: the names themes place
 * Prismal components by, and the values each prop accepts. The theme side
 * (blocks, in the worker) and the app side (adapters, in React) both import
 * this, so a name or a scale can't drift between them.
 */

/** The host component names, as themes place them and as the app's policy must allow them. */
export const HOST = {
    card: 'PrismalCard',
    cardHeader: 'PrismalCardHeader',
    cardFooter: 'PrismalCardFooter',
    button: 'PrismalButton',
    sheet: 'PrismalSheet'
} as const;

// Prismal's scales, spelled as Prismal spells them: padding and corner radius
// use different steps, and elevation stops at 4.
export const PADDINGS = ['none', 'xs', 's', 'm', 'l'] as const;
export const RADII = ['none', 'xs', 'sm', 'md', 'lg', 'xl', 'full'] as const;
export const ELEVATION_MAX = 4;
export const ORIENTATIONS = ['vertical', 'horizontal'] as const;
export const BUTTON_TYPES = ['default', 'primary', 'text'] as const;
export const BUTTON_SIZES = ['xs', 'sm', 'md', 'lg'] as const;
export const SHEET_SIDES = ['right', 'left', 'bottom', 'top', 'center'] as const;

export type Padding = (typeof PADDINGS)[number];
export type Radius = (typeof RADII)[number];
export type Orientation = (typeof ORIENTATIONS)[number];
export type ButtonType = (typeof BUTTON_TYPES)[number];
export type ButtonSize = (typeof BUTTON_SIZES)[number];
export type SheetSide = (typeof SHEET_SIDES)[number];
