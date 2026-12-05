/** Labelled options for the Inspector, over the scales in ../shared.ts. */
import type { Padding, Radius } from '../shared.js';

export const PADDING_OPTIONS = [
    { value: 'none', label: { en: 'None', it: 'Nessuna' } },
    { value: 'xs', label: { en: 'Extra small', it: 'Molto piccola' } },
    { value: 's', label: { en: 'Small', it: 'Piccola' } },
    { value: 'm', label: { en: 'Medium', it: 'Media' } },
    { value: 'l', label: { en: 'Large', it: 'Grande' } }
] as const satisfies readonly { value: Padding; label: Record<string, string> }[];

export const RADIUS_OPTIONS = [
    { value: 'none', label: { en: 'Square', it: 'Squadrati' } },
    { value: 'xs', label: { en: 'Extra small', it: 'Molto piccoli' } },
    { value: 'sm', label: { en: 'Small', it: 'Piccoli' } },
    { value: 'md', label: { en: 'Medium', it: 'Medi' } },
    { value: 'lg', label: { en: 'Large', it: 'Grandi' } },
    { value: 'xl', label: { en: 'Extra large', it: 'Molto grandi' } },
    { value: 'full', label: { en: 'Pill', it: 'Pillola' } }
] as const satisfies readonly { value: Radius; label: Record<string, string> }[];
