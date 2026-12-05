/**
 * EVERY WORLD'S LOOKS: the code-drawn placeholder pictures (grounds, props,
 * robots, bosses), by asset key. When the designer's real picture arrives,
 * the game uses that instead.
 *
 * This is kept apart from ./index.ts on purpose: drawing needs Phaser, and the
 * tests run without Phaser. So only the game imports this file
 * (src/game/placeholders.ts), and a world's index.ts never imports its looks.ts.
 *
 * To add a world: import its looks below and add them to WORLD_LOOKS.
 */
import type { Drawer } from '../../game/drawKit';
import { FROSTLINE_LOOKS } from './frostline/looks';
import { RUSTFALL_LOOKS } from './rustfall/looks';
import { VERDANCE_LOOKS } from './verdance/looks';
import { CORAL_DEEP_LOOKS } from './coral-deep/looks';
import { NEON_BAZAAR_LOOKS } from './neon-bazaar/looks';
import { NULL_CITADEL_LOOKS } from './null-citadel/looks';
import { JUNK_DIMENSION_LOOKS } from './junk-dimension/looks';
import { FAR_RIFT_LOOKS } from './far-rift/looks';
import { PART_LOOKS } from '../../game/placeholderParts'; // the depth pass's new shop parts

export const WORLD_LOOKS: Record<string, Drawer> = {
  ...RUSTFALL_LOOKS,
  ...FROSTLINE_LOOKS,
  ...VERDANCE_LOOKS,
  ...CORAL_DEEP_LOOKS,
  ...NEON_BAZAAR_LOOKS,
  ...NULL_CITADEL_LOOKS,
  ...JUNK_DIMENSION_LOOKS,
  ...FAR_RIFT_LOOKS,
  ...PART_LOOKS,
};
