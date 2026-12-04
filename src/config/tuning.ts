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
/** Where the ship is allowed to fly (game units). The bottom edge stops above the cockpit dashboard. */
export const SHIP_BOUNDS = { minX: 44, maxX: 724, minY: 110 };
/** How far above the dashboard the ship can fly, and where it starts. */
export const SHIP_ABOVE_DASH = 48;
export const SHIP_START_ABOVE_DASH = 130;

// --- Ship looks ---------------------------------------------------------------
/**
 * The ship gets a cooler look as you bolt better parts onto it.
 * Each number is the scrap value of parts (at Ace prices) for looks 1, 2, 3 and 4.
 */
export const SHIP_LOOK_STEPS = [0, 500, 1500, 3500];

// --- Scrolling (parallax: nearer layers move faster) -------------------------
/** Ground scroll speed, units per second. */
export const SCROLL_SPEED = 70;
/** The see-through middle layer (ridges, canyon walls). */
export const MID_SCROLL_SPEED = 95;
/** Props along the edges. */
export const PROP_SCROLL_SPEED = 110;
/** Cloud shadows drift over everything, a bit faster still. */
export const CLOUD_SCROLL_SPEED = 150;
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
/** Damage a Spark Burst does to every robot on screen, and to a boss. */
export const SPARK_BURST_DAMAGE = 12;
export const SPARK_BURST_BOSS_DAMAGE = 30;

// --- End of level -------------------------------------------------------------------
/** Seconds between the last robot leaving and the results screen. */
export const LEVEL_END_DELAY = 2;

// --- Bosses ---------------------------------------------------------------------------
/** Seconds a boss takes to slide in, and to change phases (it can't be hurt meanwhile). */
export const BOSS_ENTER_SECS = 3;
export const BOSS_PHASE_SECS = 1.4;

// --- Hangar shop ------------------------------------------------------------------------
/** Selling gives back this share of what you actually paid. */
export const SELL_BACK_RATE = 0.75;
/**
 * Power level prices: a weapon's powerPrice × this number.
 * POWER_CURVE[5] is the price of going from level 4 to level 5. It gets steep near 11!
 */
export const POWER_CURVE = [0, 0, 1, 1.5, 2, 3, 4, 5.5, 7, 9, 12, 15];

// --- Music --------------------------------------------------------------------------------
/** How loud the music is, 0–1, compared with the sound effects. */
export const MUSIC_VOLUME = 0.55;
