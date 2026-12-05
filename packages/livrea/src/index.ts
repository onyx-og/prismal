/**
 * @prismal/livrea, theme side: Prismal components as livrea blocks. Runs in
 * the theme's worker, so it imports livrea alone (never React or Prismal);
 * the app renders the components through @prismal/livrea/react.
 */
import { PrismalButton } from './blocks/button.js';
import { PrismalCard } from './blocks/card.js';
import { PrismalSheet } from './blocks/sheet.js';

export { PrismalButton, PrismalButtonHost } from './blocks/button.js';
export { PrismalCard, PrismalCardFooter, PrismalCardHeader, PrismalCardHost } from './blocks/card.js';
export { PrismalSheet, PrismalSheetHost } from './blocks/sheet.js';
export { PADDING_OPTIONS, RADIUS_OPTIONS } from './blocks/options.js';
export * from './shared.js';

/** Every Prismal block, for a theme's `blocks` and `settingsJson()`. */
export const PRISMAL_BLOCKS = [PrismalCard, PrismalButton, PrismalSheet] as const;

/** Their ids, for a `field.blocks()`'s `allowed`. */
export const PRISMAL_BLOCK_IDS: readonly string[] = PRISMAL_BLOCKS.map((block) => block.id);
