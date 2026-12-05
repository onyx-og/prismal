/**
 * @prismal/livrea/react, app side: the React components behind the blocks'
 * host components. Props come from theme code, so every adapter reads them
 * through livrea's `read.*` checks before they reach Prismal.
 *
 * ```tsx
 * import { PRISMAL_HOSTS, PRISMAL_HOST_NAMES } from '@prismal/livrea/react';
 * const components = { ...appComponents, ...PRISMAL_HOSTS };
 * // and allow the names in the client's policy: hosts: new Set([...hostNames(components)])
 * ```
 */
import type { HostComponents } from 'livrea/react';
import { HOST } from '../shared.js';
import { ButtonAdapter } from './button.js';
import { CardAdapter, CardFooterRegion, CardHeaderRegion } from './card.js';
import { SheetAdapter } from './sheet.js';

export { ButtonAdapter } from './button.js';
export { CardAdapter, CardFooterRegion, CardHeaderRegion } from './card.js';
export { SheetAdapter } from './sheet.js';

/** Every adapter, by the host name its block places it by. */
export const PRISMAL_HOSTS: HostComponents = {
    [HOST.card]: CardAdapter,
    [HOST.cardHeader]: CardHeaderRegion,
    [HOST.cardFooter]: CardFooterRegion,
    [HOST.button]: ButtonAdapter,
    [HOST.sheet]: SheetAdapter
};

/** The names to allow in the theme client's `HostPolicy.hosts`. */
export const PRISMAL_HOST_NAMES: ReadonlySet<string> = new Set(Object.values(HOST));
