/**
 * SHIP POWER: one friendly number for how strong a ship is.
 *
 *   Ship Power = damage a second + armor + shield + energy
 *
 *  - DAMAGE A SECOND: what the Nose Cannon, Tail Gun and both Wingbots do in
 *    one second if every shot lands. If the guns want more energy than the
 *    Power Core makes, they count less (in a level they'd stall).
 *  - ARMOR: the hull's armor, plus a little for speed (zippy ships dodge more).
 *  - SHIELD: the Shield Core's size, plus a bit for how fast it refills.
 *  - ENERGY: a fifth of what the Power Core makes each second.
 *
 * Every planet also has a SUGGESTED power, from how tough its robots are
 * (src/systems/toughness.ts) and how far along the galaxy it is
 * (src/data/tiers.ts): about what the last world's best gear at power 5
 * adds up to. The galaxy map compares the two:
 *   green  = ready (your power is at least 90% of the suggestion)
 *   yellow = tough (at least 60%)
 *   red    = upgrade first
 *
 * Robots never look at your gear, so buying better parts always helps.
 * No Phaser here, so tests/power.test.ts can check every rule.
 */
import { DIFFICULTY, type DifficultyId } from '../data/difficulty';
import { getHull, getLevel, getNoseCannon, getPowerCore, getShieldCore, getTailGun, getWingbot } from '../data/registry';
import { START_TIER, SUPERNOVA_TIER, worldTier } from '../data/tiers';
import type { Hull, Item, NoseCannon, PowerCore, ShieldCore, TailGun, WeaponStats, WingBehavior, Wingbot } from '../data/types';
import { gunDrain } from './energy';
import { type Loadout, newProfile } from './save';
import { robotArmorMult } from './toughness';

// --- Which tier a part belongs to ----------------------------------------------------

/** A part's tier: the tier of the world whose level unlocks it (src/data/tiers.ts). */
export function tierOf(item: Item): number {
  const rule = item.unlock;
  if (rule.kind === 'level') return worldTier(getLevel(rule.level).world);
  if (rule.kind === 'start') return START_TIER;
  return SUPERNOVA_TIER; // Supernova's Hangar tier and the true ending's hull
}

// --- Damage a second ------------------------------------------------------------------

/** A missile's blast counts for half: sometimes it catches nobody, in a crowd it catches lots. */
export const BLAST_COUNTS = 0.5;
/** A shot that goes through robots counts 10% more for each extra robot it can go through... */
export const PIERCE_BONUS = 0.1;
/** ...up to 3 extra robots. */
export const PIERCE_MOST = 3;

/**
 * Damage a second from a gun at one power level, if every shot lands.
 * A saw counts its bites. A missile adds half its blast. A shot that goes
 * through robots counts a bit more.
 */
export function gunDamage(w: WeaponStats): number {
  if (w.saw) return w.fireRate * w.damage;
  const blast = (w.missile?.blastDamage ?? 0) * BLAST_COUNTS;
  const extraRobots = Math.min(PIERCE_MOST, (w.pierce ?? 1) - 1);
  const pierce = 1 + extraRobots * PIERCE_BONUS;
  return w.fireRate * w.shots.length * (w.damage + blast) * pierce;
}

/** A Tail Gun's damage a second at one power level: its stronger mode. */
export function tailDamage(tail: TailGun, level: number): number {
  const back = gunDamage(tail.modes[0].levels[level - 1]);
  const sides = gunDamage(tail.modes[1].levels[level - 1]);
  return Math.max(back, sides);
}

/** A Wingbot's damage a second. Launchers count while they have rockets. */
export function wingDamage(b: WingBehavior): number {
  switch (b.kind) {
    case 'drone':
      return b.fireRate * b.damage;
    case 'launcher':
      return b.damage / b.fireEvery;
    case 'saw':
      return b.biteRate * b.damage;
    case 'boom':
      return (b.damage + b.missile.blastDamage * BLAST_COUNTS) / b.fireEvery;
    case 'vee':
      return b.fireRate * b.damage * 2; // two shots in each V
  }
}

// --- Ship Power -------------------------------------------------------------------------

/** Every part of a ship, looked up (see shipPowerOf for a saved loadout). */
export interface PowerParts {
  hull: Hull;
  nose: NoseCannon;
  noseLevel: number;
  tail: TailGun | null;
  tailLevel: number;
  shield: ShieldCore;
  power: PowerCore;
  wings: Wingbot[];
}

/** A ship's power, and the four things it's made of. */
export interface ShipPower {
  damage: number; // damage a second (guns slowed if the core can't keep up, plus Wingbots)
  armor: number; // hull armor, plus speed ÷ 100
  shield: number; // shield size, plus refill per second × 3
  energy: number; // Power Core energy a second ÷ 5
  total: number; // Ship Power: all four added up, rounded
}

/** Speed counts this much: a hull that flies 1000 adds 10. */
export const SPEED_COUNTS = 1 / 100;
/** A shield that refills 1 point a second adds 3. */
export const REFILL_COUNTS = 3;
/** Energy counts this much: a core that makes 50 a second adds 10. */
export const ENERGY_COUNTS = 1 / 5;

export function shipPower(parts: PowerParts): ShipPower {
  // The guns: if they want more energy than the core makes, they'd stall, so they count less
  const nose = parts.nose.levels[parts.noseLevel - 1];
  const tailStats = parts.tail ? parts.tail.modes[0].levels[parts.tailLevel - 1] : null;
  const hunger = gunDrain(nose.fireRate, nose.energyPerShot) + (tailStats ? gunDrain(tailStats.fireRate, tailStats.energyPerShot) : 0);
  const keepUp = Math.min(1, parts.power.outputPerSec / hunger);
  const guns = gunDamage(nose) + (parts.tail ? tailDamage(parts.tail, parts.tailLevel) : 0);
  let wings = 0;
  for (const wing of parts.wings) wings += wingDamage(wing.behavior);

  const damage = guns * keepUp + wings;
  const armor = parts.hull.armor + parts.hull.speed * SPEED_COUNTS;
  const shield = parts.shield.capacity + parts.shield.rechargePerSec * REFILL_COUNTS;
  const energy = parts.power.outputPerSec * ENERGY_COUNTS;
  return { damage, armor, shield, energy, total: Math.round(damage + armor + shield + energy) };
}

/** The parts of a saved loadout, looked up by id. */
export function partsOf(l: Loadout): PowerParts {
  const wings: Wingbot[] = [];
  if (l.wingL) wings.push(getWingbot(l.wingL));
  if (l.wingR) wings.push(getWingbot(l.wingR));
  return {
    hull: getHull(l.hull),
    nose: getNoseCannon(l.nose),
    noseLevel: l.noseLevel,
    tail: l.tail ? getTailGun(l.tail) : null,
    tailLevel: l.tailLevel,
    shield: getShieldCore(l.shield),
    power: getPowerCore(l.power),
    wings,
  };
}

/** Ship Power for a saved loadout (what the Hangar shows). */
export function shipPowerOf(l: Loadout): ShipPower {
  return shipPower(partsOf(l));
}

// --- Suggested power for each planet ------------------------------------------------------

/**
 * A world's suggested power has two parts:
 *  - THE SHIP PART: the armor, shield and energy a ship usually has by the time
 *    it gets there. 42 in Rustfall, and 10 more for each tier after that.
 *  - THE DAMAGE PART: the damage a second it takes to scrap that world's robots
 *    in good time. 35 for Rustfall's robots as written, times how much tougher
 *    the robots are (the world's toughness, Cadet or Ace, Supernova), and 4%
 *    more for each tier, because later worlds send more robots a minute.
 *    (Before the Dec 2026 threat pass toughness grew slower, so this was 16%.
 *    Now toughness itself grows about as fast as the gear.)
 */
export const SHIP_PART_BASE = 42;
export const SHIP_PART_STEP = 10;
export const DAMAGE_PART_BASE = 35;
export const MORE_ROBOTS = 1.04;
/** Green ("ready") from 90% of the suggestion, yellow ("tough") from 60%, red below. */
export const READY_AT = 0.9;
export const TOUGH_AT = 0.6;

/** The Ship Power of a brand-new pilot's ship on Cadet or Ace (they start with different Power Cores). */
export function newShipPower(difficulty: DifficultyId): number {
  return shipPowerOf(newProfile(1, '', '', difficulty).loadout).total;
}

/** How much Ship Power a world suggests (see the two parts above). */
export function suggestedPower(worldId: string, difficulty: DifficultyId, supernova: boolean): number {
  const tier = worldTier(worldId);
  const shipPart = SHIP_PART_BASE + SHIP_PART_STEP * (tier - 1);
  const toughness = robotArmorMult(worldId, DIFFICULTY[difficulty].enemyArmor, supernova);
  const damagePart = DAMAGE_PART_BASE * toughness * MORE_ROBOTS ** (tier - 1);
  const suggested = Math.round(shipPart + damagePart);
  // Every pilot starts in the first world, so it never asks for more than a brand-new ship has
  if (tier === START_TIER && !supernova) return Math.min(suggested, newShipPower(difficulty));
  return suggested;
}

export type Readiness = 'ready' | 'tough' | 'upgrade';

/** Ready, tough, or upgrade first: your Ship Power against a planet's suggestion. */
export function readiness(power: number, suggested: number): Readiness {
  if (power >= suggested * READY_AT) return 'ready';
  if (power >= suggested * TOUGH_AT) return 'tough';
  return 'upgrade';
}
