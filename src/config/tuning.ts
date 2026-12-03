/**
 * TUNING: numbers we'll change a lot while playtesting.
 *
 * Change a number, save, and the game reloads with it.
 */

// --- Controls -------------------------------------------------------------
/** How far the ship moves for each unit your finger moves. 1 = same distance. */
export const DRAG_SENSITIVITY = 1.25;
/** Keyboard speed when testing on a computer, units per second. */
export const KEYBOARD_SPEED = 520;

// --- Play area --------------------------------------------------------------
/** Where the ship is allowed to fly (game units). */
export const SHIP_BOUNDS = { minX: 44, maxX: 724, minY: 120, maxY: 970 };
/** Where the ship starts each level. */
export const SHIP_START = { x: 384, y: 860 };

// --- Scrolling --------------------------------------------------------------
/** Ground scroll speed, units per second. Props scroll a bit faster (parallax). */
export const SCROLL_SPEED = 70;
export const PROP_SCROLL_SPEED = 110;
/** Seconds between new props on EACH edge (random between these two). */
export const PROP_EVERY: [number, number] = [2.0, 2.8];

// --- M1 test spawner (replaced by the level timeline in M2) ------------------
/** Seconds between drone waves at the start. */
export const SPAWN_EVERY = 1.6;
/** Chance that a wave is a line of 3 instead of 1 drone. */
export const SPAWN_LINE_CHANCE = 0.3;
