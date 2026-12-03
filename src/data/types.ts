/**
 * DATA SHAPES: what a hull, a weapon or a robot is made of.
 *
 * These grow every milestone. The full list is in PLAN.md section 3.
 * Only the parts M1 needs are here so far.
 */

// --- Hulls (Tyrian's "ship") -----------------------------------------------

export interface Hull {
  id: string; // 'hull.scrapper'
  name: string; // "Scrapper"
  blurb: string; // one line for the shop card
  armor: number; // max armor; does NOT regenerate during a level
  speed: number; // top speed, units per second
  hitRadius: number; // the real hitbox: much smaller than the picture, to be fair
  sprite: string; // asset key of stage 1, e.g. 'hull-scrapper-1'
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
  fireRate: number; // volleys per second
  energyPerShot: number; // drawn from the Power Core (used from M3)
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
  levels: WeaponStats[]; // power levels 1–11 (M1 only has level 1)
}

// --- Robots -------------------------------------------------------------------

export interface EnemyAttack {
  kind: 'aimed' | 'none'; // more kinds arrive in M2
  every: [number, number]; // seconds between shots: random between min and max
  bulletSpeed: number;
}

export interface Enemy {
  id: string;
  name: string;
  sprite: string;
  armor: number; // hits it can take (player shots do 1 damage at level 1)
  scrap: number; // scrap it drops (used from M2)
  speed: number; // units per second, downward
  hitRadius: number;
  wobble: number; // side-to-side sway, in units (0 = straight down)
  attack: EnemyAttack;
}
