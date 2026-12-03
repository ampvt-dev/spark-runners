/**
 * DATA SHAPES: what a hull, a weapon, a robot or a level is made of.
 *
 * These grow every milestone. The full list is in PLAN.md section 3.
 */

// --- Hulls (Tyrian's "ship") -----------------------------------------------

export interface Hull {
  id: string; // 'hull.scrapper'
  name: string; // "Scrapper"
  blurb: string; // one line for the shop card
  armor: number; // max armor; does NOT regenerate during a level
  speed: number; // top speed, units per second
  hitRadius: number; // the real hitbox: much smaller than the picture, to be fair
  sprites: [string, string, string]; // stages 1–3; stage 2 at power 5+, stage 3 at power 9+
  muzzle: { x: number; y: number }; // where shots leave the nose, from the ship's center
  thruster: { x: number; y: number }; // where the flame sits, from the ship's center
}

// --- Weapons ------------------------------------------------------------------

/** One projectile in a volley. */
export interface Shot {
  angle: number; // degrees; 0 = straight ahead, negative = left, positive = right
  speed: number; // units per second
  offsetX: number; // where it starts, sideways from the ship's nose
}

/** A weapon at one power level. */
export interface WeaponStats {
  fireRate: number; // volleys per second (if there's enough energy)
  energyPerShot: number; // energy one volley takes from the Power Core
  damage: number; // per projectile
  shots: Shot[];
}

/** Tyrian's "front gun". */
export interface NoseCannon {
  id: string;
  name: string;
  blurb: string;
  icon: string;
  price: number;
  levels: WeaponStats[]; // power levels 1–11: exactly 11
}

/** Soaks up hits before your armor does, and recharges from the Power Core. */
export interface ShieldCore {
  id: string;
  name: string;
  blurb: string;
  icon: string;
  price: number;
  capacity: number; // shield points
  rechargePerSec: number; // points per second, while energy allows
  energyPerPoint: number; // Power Core energy per shield point
  rechargeDelay: number; // seconds after a hit before it starts recharging
}

/** Makes the energy that guns and shield run on. */
export interface PowerCore {
  id: string;
  name: string;
  blurb: string;
  icon: string;
  price: number;
  outputPerSec: number; // energy added each second
  capacity: number; // most energy it can store (the HUD energy bar)
}

// --- Robots -------------------------------------------------------------------

export type EnemyAttack =
  | { kind: 'none' }
  /** One shot straight at the player. */
  | { kind: 'aimed'; every: [number, number]; bulletSpeed: number }
  /** A fan of shots centered on the player. */
  | { kind: 'spread'; every: [number, number]; bulletSpeed: number; count: number; angle: number }
  /** A ring of shots in every direction. */
  | { kind: 'ring'; every: [number, number]; bulletSpeed: number; count: number };

export type PickupKind = 'scrap' | 'scrap-big' | 'power' | 'shield' | 'repair' | 'spark-shard';

export interface Enemy {
  id: string;
  name: string;
  sprite: string;
  armor: number; // hits it can take (a level-1 rivet does 1 damage)
  scrap: number; // scrap it drops, before difficulty
  speed: number; // units per second along its path
  hitRadius: number;
  wobble: number; // how far it sways or zig-zags sideways, in units
  attack: EnemyAttack;
  drops?: { kind: PickupKind; chance: number }[]; // extra pickups, chance 0–1
  ground?: boolean; // drives on the ground: drawn under flyers, can't crash into you
  turret?: string; // a separate gun sprite that turns to aim at you
  spin?: number; // degrees per second the sprite spins (sawbot)
}

// --- Levels -------------------------------------------------------------------

/** Shapes a group of robots can fly in. See src/systems/formations.ts. */
export type Formation = 'single' | 'line' | 'v' | 'arc' | 'column' | 'box' | 'pincer' | 'circle';

/** How a robot moves. See src/systems/paths.ts. */
export type PathName = 'straight' | 'sway' | 'swoop' | 'hover' | 'zigzag' | 'cross' | 'ground';

/** One group of robots arriving at a set time. */
export interface Wave {
  at: number; // seconds into the level
  enemy: string;
  count: number;
  formation: Formation;
  path: PathName;
  x: number; // center of the group, in game units (384 = middle)
  y?: number; // where it starts (default: just above the screen)
  spacing?: number; // gap between robots (default 90)
  mirror?: boolean; // also send a copy flipped left↔right
}

/** Loose robots that cross the screen on their own between waves. */
export interface Flyers {
  enemies: string[];
  every: [number, number]; // seconds between flyers
  quietNear: number; // no flyers this many seconds before or after a wave
}

export interface Level {
  id: string;
  name: string;
  world: string;
  lengthSecs: number; // the level is over after this (once the robots are gone)
  checkpoints: number[]; // seconds; retry starts from the last one you passed
  waves: Wave[];
  flyers: Flyers;
  clearLine: string; // what the droid says on the results screen (≤ 12 words)
}
