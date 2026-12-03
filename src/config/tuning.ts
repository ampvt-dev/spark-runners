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

// --- Robots and waves --------------------------------------------------------
/** Gap between robots in a formation, when the level doesn't say. */
export const WAVE_SPACING = 90;
/** Where waves start: just above the top of the screen. */
export const WAVE_START_Y = -70;
/** Every Nth formation you wipe out completely drops a power-up (the others drop a scrap crate). */
export const POWER_EVERY_FORMATIONS = 5;
/** Formations smaller than this don't drop a bonus. */
export const BONUS_MIN_GROUP = 3;

// --- Damage ---------------------------------------------------------------------
/** A robot bullet hitting the ship. */
export const BULLET_DAMAGE = 1;
/** Crashing into a robot: damage to the ship, and to the robot. */
export const CRASH_DAMAGE = 2;
export const CRASH_HURTS_ROBOT = 6;

// --- Pickups --------------------------------------------------------------------
/** How close a pickup has to get to be collected. */
export const COLLECT_RADIUS = 44;
/** Armor a repair pickup gives back. */
export const REPAIR_POINTS = 3;

// --- Spark meter ------------------------------------------------------------------
/** How much each scrapped robot and each Spark shard fills the meter (1 = full). */
export const SPARK_PER_ROBOT = 0.03;
export const SPARK_PER_SHARD = 0.25;
/** Damage a Spark Burst does to every robot on screen. */
export const SPARK_BURST_DAMAGE = 12;

// --- End of level -------------------------------------------------------------------
/** Seconds between the last robot leaving and the results screen. */
export const LEVEL_END_DELAY = 2;
