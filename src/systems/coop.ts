/**
 * CO-OP RULES: two pilots, two iPads, one level.
 *
 * Each iPad runs the whole level itself. The waves come from the level's
 * timeline, so both iPads send the same robots at the same moments. The
 * iPads only tell each other a few things, about 15 times a second:
 *  - where their ship is (so you can see your co-pilot),
 *  - which robots their bullets hit (so a robot hit on one iPad is hit on both),
 *  - the clock (the host's clock wins, so the waves stay in step).
 * Anything random that decides what appears (loose flyers, boss helpers) is
 * picked by the host and sent across.
 *
 * Everything here is plain rules with no Phaser, so the tests can check it.
 */
import type { DifficultyId } from '../data/difficulty';

/** How often each iPad sends its update, per second. */
export const TICKS_PER_SEC = 15;

/** How long a downed ship takes to come back, while the co-pilot keeps flying. */
export const REBOOT_SECS = 5;

/** Seconds a ship can't be hurt after it comes back. */
export const REBOOT_SAFE_SECS = 2;

/**
 * The robots' difficulty when two pilots play together: the gentler of the two,
 * so a Cadet can always keep up with an Ace. (Scrap, prices and shields stay
 * each pilot's own.)
 */
export function worldDifficulty(a: DifficultyId, b: DifficultyId): DifficultyId {
  return a === 'cadet' || b === 'cadet' ? 'cadet' : 'ace';
}

// --- Robot names -------------------------------------------------------------------
// Both iPads must call each robot by the same name, so "I hit robot w3.0.2"
// means the same robot on both. Names come from where the robot came from,
// never from a running count (one iPad might count in a different order).

/** A robot from the level's timeline: wave number, copy (0, or 1 for the mirror), slot in the formation. */
export const waveRobotId = (wave: number, copy: number, slot: number) => `w${wave}.${copy}.${slot}`;

/** The host's nth loose flyer. */
export const flyerRobotId = (n: number) => `f${n}`;

/** A boss helper: the host's nth summon, slot in its formation. */
export const summonRobotId = (n: number, slot: number) => `s${n}.${slot}`;

// --- Keeping the clocks together -------------------------------------------------------

/**
 * The guest's clock runs a little fast or slow until it matches the host's.
 * `errorSecs` is how far the host is ahead (negative: behind). Returns the speed
 * to run the guest's game at: 1 is normal. Small errors are ignored, and the
 * speed never changes by more than a quarter (faster) or a fifth (slower), so
 * nobody notices.
 */
export function clockWarp(errorSecs: number): number {
  if (Math.abs(errorSecs) < 0.03) return 1;
  return Math.min(1.25, Math.max(0.8, 1 + errorSecs * 0.6));
}

/**
 * Where the host's clock is now, from its last message: the time it sent, plus
 * half a round trip for the message to arrive, plus the time since it arrived.
 */
export function hostTimeNow(sentTime: number, rttMs: number, secsSinceArrival: number): number {
  return sentTime + rttMs / 2000 + secsSinceArrival;
}

// --- The boss ---------------------------------------------------------------------------

export interface BossHealth {
  phase: number; // which phase (0 = first); equal to the number of phases once it's beaten
  armor: number; // armor left in this phase
  parts?: number[]; // armor left on each of this phase's parts, in order (0 = shot off). See src/systems/bossParts.ts
}

/**
 * The guest's boss listens to the host's boss. Both take every hit, so they
 * mostly agree already; this fixes small differences. Returns what the guest's
 * boss should change to, or null if it's fine as it is.
 *  - The host is on a later phase: jump to it.
 *  - Same phase, but the host's boss has less armor: lower ours to match.
 *  - Never go backwards (armor only goes down; phases only go up).
 */
export function reconcileBoss(mine: BossHealth, host: BossHealth): BossHealth | null {
  if (host.phase > mine.phase) return { ...host };
  if (host.phase === mine.phase && host.armor < mine.armor) return withParts({ ...host }, mine.parts, host.parts);
  // Same phase, same armor: maybe the host shot off more of a part
  const parts = host.phase === mine.phase ? reconcileParts(mine.parts, host.parts) : null;
  return parts ? { ...mine, parts } : null;
}

/** Adds the matched-up parts to a fix (only if the boss has parts). */
function withParts(fix: BossHealth, mine?: number[], host?: number[]): BossHealth {
  const parts = reconcileParts(mine, host) ?? mine;
  if (parts) fix.parts = parts;
  else delete fix.parts;
  return fix;
}

/**
 * Boss parts, the same way: each part's armor can only go DOWN to the host's.
 * Returns the fixed list, or null if nothing needs fixing.
 */
export function reconcileParts(mine?: number[], host?: number[]): number[] | null {
  if (!mine || !host || mine.length !== host.length) return null;
  const fixed = mine.map((armor, i) => Math.min(armor, host[i]));
  return fixed.some((armor, i) => armor !== mine[i]) ? fixed : null;
}

// --- Hits ---------------------------------------------------------------------------------

/** Adds up this tick's hits, one entry per robot, ready to send. */
export class HitBatch {
  private hits = new Map<string, number>();
  private parts = new Map<string, number>(); // hits on boss parts, by part name (see partKey in bossParts.ts)
  boss = 0; // damage to the boss this tick

  add(robotId: string, damage: number): void {
    this.hits.set(robotId, (this.hits.get(robotId) ?? 0) + damage);
  }

  /** A hit on one of the boss's parts (an armor plate, an arm cannon...). */
  addPart(partName: string, damage: number): void {
    this.parts.set(partName, (this.parts.get(partName) ?? 0) + damage);
  }

  get empty(): boolean {
    return this.hits.size === 0 && this.boss === 0 && this.parts.size === 0;
  }

  /** Hands over everything collected and starts again. */
  take(): { hits: [string, number][]; boss: number; parts: [string, number][] } {
    const out = { hits: [...this.hits.entries()], boss: this.boss, parts: [...this.parts.entries()] };
    this.hits.clear();
    this.parts.clear();
    this.boss = 0;
    return out;
  }
}

/**
 * Hits on robots this iPad hasn't seen yet (the co-pilot's iPad was a moment
 * ahead). They wait a little while for the robot to show up, then are dropped.
 */
export class PendingHits {
  private waiting = new Map<string, { damage: number; until: number }>();

  constructor(private keepSecs = 2) {}

  add(robotId: string, damage: number, now: number): void {
    const old = this.waiting.get(robotId);
    this.waiting.set(robotId, { damage: (old?.damage ?? 0) + damage, until: now + this.keepSecs });
  }

  /** Damage waiting for this robot (0 if none). It's removed once taken. */
  take(robotId: string): number {
    const entry = this.waiting.get(robotId);
    this.waiting.delete(robotId);
    return entry?.damage ?? 0;
  }

  /** Forgets hits that waited too long. */
  expire(now: number): void {
    for (const [id, entry] of this.waiting) if (entry.until < now) this.waiting.delete(id);
  }

  get size(): number {
    return this.waiting.size;
  }
}

// --- Going down ------------------------------------------------------------------------

/**
 * In co-op a downed ship reboots after a few seconds while the co-pilot keeps
 * flying. Only when both ships are down at once does everyone go back to the
 * checkpoint.
 */
export function bothDown(meAlive: boolean, partnerAlive: boolean): boolean {
  return !meAlive && !partnerAlive;
}

/** The one ship robots shoot at: the closest one still flying (null if none). */
export function closestShip<P extends { x: number; y: number }>(from: { x: number; y: number }, ships: (P | null)[]): P | null {
  let best: P | null = null;
  let bestDist = Infinity;
  for (const ship of ships) {
    if (!ship) continue;
    const d = (ship.x - from.x) ** 2 + (ship.y - from.y) ** 2;
    if (d < bestDist) {
      best = ship;
      bestDist = d;
    }
  }
  return best;
}
