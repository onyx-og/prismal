import type { ThemePreset } from './index';

/**
 * Prismal's built-in presets. Plain objects: spread one and change a line,
 * or layer several (`<Theme preset={[presets.soft, presets.compact]}>`).
 */

/** Today's look, unchanged. A named starting point to spread from. */
const defaultPreset: ThemePreset = { name: 'default' };

/**
 * Rounder shapes, tinted surfaces, highlighted rather than coloured current
 * items. In light, raised surfaces take a whisper of the accent so a Card
 * without a border still stands off the page (dits request 19).
 */
const soft: ThemePreset = {
    name: 'soft',
    tokens: {
        radius: { xs: '.375rem', sm: '.625rem', md: '.75rem', lg: '1rem', xl: '1.25rem' },
        vars: {
            '--prismal-radius': 'var(--prismal-radius-sm)',
            '--prismal-chip-radius': 'var(--prismal-radius-full)',
        },
    },
    tokensLight: {
        surfaceRaised: 'color-mix(in srgb, var(--color-primary) 4%, #ffffff)',
    },
    components: {
        menu: {
            item: { radius: 'md', ':current': { bg: 'primary/12' }, ':hover': { bg: 'primary/6' } },
            '@dark': { item: { ':current': { bg: 'primary/20' } } },
        },
        breadcrumb: { root: { padding: 'none' } },
        table: {
            head: { bg: 'primary/12' },
            row: { ':even': { bg: 'primary/6' }, ':hover': { bg: 'primary/12' } },
        },
        gallery: { item: { radius: 'md' } },
    },
};

/**
 * No shadows: surfaces are told apart by hairline borders instead. Dropdown
 * panels get a ring in place of their shadow.
 */
const flat: ThemePreset = {
    name: 'flat',
    tokens: {
        elevation: {
            1: 'none', 2: 'none', 3: 'none', 4: 'none', 5: 'none',
            overlay: '0 0 0 var(--prismal-border-width) var(--prismal-border)',
        },
        vars: {
            '--prismal-card-border': 'var(--prismal-border-width) solid var(--prismal-border)',
        },
    },
    components: {
        table: {
            head: { bg: 'transparent', weight: 'semibold' },
            row: { ':even': { bg: 'transparent' }, ':hover': { bg: 'primary/6' } },
            cell: { border: 'border' },
        },
        gallery: { item: { shadow: 0 } },
    },
};

/** Denser: three-quarter spacing and a step smaller body text. */
const compact: ThemePreset = {
    name: 'compact',
    tokens: {
        density: .75,
        // Multiples of the fluid base, so compact text still grows with the viewport.
        fontSize: { sm: .8125, md: .9375 },
        // Density alone would take buttons to ~28px on top of the smaller
        // font; these keep them at 28 / 34 / 40px, in em so they still follow
        // a button whose font is changed.
        vars: {
            '--prismal-button-height-sm': '2.15em',
            '--prismal-button-height-md': '2.27em',
            '--prismal-button-height-lg': '2.22em',
        },
    },
    components: {
        menu: { item: { padding: ['xs', 'sm'] } },
        table: { cell: { padding: ['xs', 'sm'] } },
        steps: { root: { gap: 'xs' } },
    },
};

export const presets = { default: defaultPreset, soft, flat, compact };
