/**
 * EVERY LEVEL in the game, from every world.
 *
 * Each level has its own file in its world's folder, like
 * src/data/worlds/rustfall/levels/rustfall-1.ts. To add one: copy a level
 * file, change its id, add it to the END of its world's `levels` list (in the
 * world's index.ts), and put its id in that world's trail or secretLevels.
 *
 * Save codes number levels by their place in this list.
 */
export { LEVELS } from '../worlds';
