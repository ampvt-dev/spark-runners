/**
 * CO-OP RULES: up to four pilots, each on their own iPad, one level.
 *
 * Each iPad runs the whole level itself. The waves come from the level's
 * timeline, so every iPad sends the same robots at the same moments. The
 * iPads only tell each other a few things, about 15 times a second:
 *  - where their ship is (so you can see your co-pilots),
 *  - which robots their bullets hit (so a robot hit on one iPad is hit on all),
 *  - the clock (the host's clock wins, so the waves stay in step).
 * Anything random that decides what appears (loose flyers, boss helpers) is
 * picked by the host and sent to everyone. So is anything that must happen
 * the same way everywhere: the boss's moves, going back to the checkpoint,
 * winning the level.
 *
 * Everything here is plain rules with no Phaser, so the tests can check it.
 */
import type { Difficulty, DifficultyId } from '../data/difficulty';
import type { CoopMsgType } from '../game/coop/protocol';

/** How often each iPad sends its update, per second. */
export const TICKS_PER_SEC = 15;

/** How long a downed ship takes to come back, while the co-pilots keep flying. */
export const REBOOT_SECS = 5;

/** Seconds a ship can't be hurt after it comes back. */
export const REBOOT_SAFE_SECS = 2;

/** The host's seat. Seats 1, 2 and 3 are guests (see src/net/link.ts). */
export const HOST_SEAT = 0;

/** The most pilots in one game: the host and three guests. */
export const MAX_PILOTS = 4;

/**
 * The robots' difficulty when pilots play together: the gentlest of them,
 * so a Cadet can always keep up with Aces. (Scrap, prices and shields stay
 * each pilot's own.)
 */
export function worldDifficulty(...pilots: DifficultyId[]): DifficultyId {
  return pilots.includes('cadet') ? 'cadet' : 'ace';
}

// --- More pilots, tougher robots ----------------------------------------------------

/**
 * How much tougher robots and bosses are with more pilots: 1 pilot ×1,
 * 2 pilots ×1.4, 3 pilots ×1.8, 4 pilots ×2.2.
 *
 * Why these numbers? With N pilots shooting, robots soak up N times the
 * shots. If armor went up N times too, co-op would feel like flying alone,
 * only slower. Each extra pilot adds a bit less, so the more pilots, the
 * faster robots still pop compared with flying alone:
 *   2 pilots: 1.4 / 2 = 0.70 of the time a robot takes alone
 *   3 pilots: 1.8 / 3 = 0.60
 *   4 pilots: 2.2 / 4 = 0.55
 * Two-pilot co-op used to add no armor at all (robots popped twice as fast),
 * so it gets tougher, but gently: ×1.4, not ×1.5. Four kids still melt
 * robots nearly twice as fast as one, but a boss lasts long enough to see
 * its moves.
 *
 * It multiplies on top of everything else: the world's toughness
 * (src/systems/toughness.ts), Cadet or Ace, and Supernova.
 */
export const CREW_TOUGHNESS: readonly number[] = [1, 1.4, 1.8, 2.2];

/** The toughness for this many pilots (1 to 4). */
export function crewToughness(pilots: number): number {
  const n = Math.min(MAX_PILOTS, Math.max(1, Math.round(pilots)));
  return CREW_TOUGHNESS[n - 1]!;
}

/** The robots' difficulty with the crew's toughness added to their armor. */
export function withCrewToughness(diff: Difficulty, pilots: number): Difficulty {
  return { ...diff, enemyArmor: diff.enemyArmor * crewToughness(pilots) };
}

// --- Who is in charge --------------------------------------------------------------

/**
 * Messages only the host may send: they decide what happens in everyone's
 * level (or lobby), so a guest's copy would only muddle things.
 */
export const HOST_ONLY: ReadonlySet<CoopMsgType> = new Set<CoopMsgType>(['picking', 'start', 'flyer', 'summon', 'bossMove', 'retry', 'clear']);

/** Should we listen to this message from this seat? (Everything, except host-only messages from a guest.) */
export function trusted(type: CoopMsgType, from: number): boolean {
  return from === HOST_SEAT || !HOST_ONLY.has(type);
}

/**
 * Who flies when the host launches: the host, and every guest that's waiting
 * in the lobby ready to go (not in the Hangar, not out of play time) whose
 * game is the same version. Smallest seat first.
 */
export function launchCrew(guests: { seat: number; ready: boolean; known: boolean; clash: boolean }[]): number[] {
  const going = guests.filter((g) => g.ready && g.known && !g.clash).map((g) => g.seat);
  return [HOST_SEAT, ...going.sort((a, b) => a - b)];
}

/** Names in a sentence: "Ann", "Ann and Bo", "Ann, Bo and Cy". */
export function crewLine(names: string[]): string {
  if (names.length <= 1) return names[0] ?? '';
  return `${names.slice(0, -1).join(', ')} and ${names[names.length - 1]}`;
}

// --- Where the ships go ----------------------------------------------------------------

/**
 * Where a ship starts (and reboots), from the middle of the screen: side by
 * side in seat order. Two ships sit 240 apart (the host on the left, like
 * always); four sit 180 apart so they all fit.
 */
export function startOffset(index: number, count: number): number {
  if (count <= 1) return 0;
  const gap = Math.min(240, 720 / count);
  return (index - (count - 1) / 2) * gap;
}

/** Each seat's color, for name tags and HUD pips, so you can tell who's who. */
export const SEAT_COLORS: readonly string[] = ['#FFD277', '#9BE7FF', '#9BE27A', '#FF9FD8'];

export function seatColor(seat: number): string {
  return SEAT_COLORS[seat] ?? '#FFFFFF';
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

/** Clocks further apart than this can't be nudged back together. */
export const OUT_OF_STEP_SECS = 4;

/**
 * Two iPads' level clocks are hopelessly apart (say a guest's Wi-Fi dropped
 * while everyone went back to the checkpoint). That guest flies on alone,
 * and the others don't take them back into their level.
 */
export function outOfStep(errorSecs: number): boolean {
  return Math.abs(errorSecs) > OUT_OF_STEP_SECS;
}

// --- The boss ---------------------------------------------------------------------------

export interface BossHealth {
  phase: number; // which phase (0 = first); equal to the number of phases once it's beaten
  armor: number; // armor left in this phase
  parts?: number[]; // armor left on each of this phase's parts, in order (0 = shot off). See src/systems/bossParts.ts
}

/**
 * A co-pilot's tick arrived: does our boss need fixing? Only the host's
 * tick counts (it's the only one that carries the boss), and the host's own
 * boss is never fixed. Null means leave it alone.
 */
export function bossFixFromTick(from: number, iAmHost: boolean, mine: BossHealth, tick: { bossState?: [number, number]; bossParts?: number[] }): BossHealth | null {
  if (iAmHost || from !== HOST_SEAT || !tick.bossState) return null;
  return reconcileBoss(mine, { phase: tick.bossState[0], armor: tick.bossState[1], parts: tick.bossParts });
}

/**
 * A guest's boss listens to the host's boss. Every iPad takes every hit, so
 * they mostly agree already; this fixes small differences. Returns what the
 * guest's boss should change to, or null if it's fine as it is.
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
 * Hits on robots this iPad hasn't seen yet (a co-pilot's iPad was a moment
 * ahead). They wait a little while for the robot to show up, then are dropped.
 * Hits from several co-pilots on the same robot add up.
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
 * In co-op a downed ship reboots after a few seconds while the co-pilots keep
 * flying. Only when EVERY ship is down at once does everyone go back to the
 * checkpoint. (The host checks, and tells everyone.)
 */
export function allDown(meAlive: boolean, othersAlive: boolean[]): boolean {
  return !meAlive && othersAlive.every((alive) => !alive);
}

/**
 * Who is pausing right now, by seat. Anyone can pause, and that pauses
 * everyone. The game only carries on once NOBODY is pausing: if two pilots
 * pause, one tapping Resume doesn't end the other's pause.
 */
export class PauseVotes {
  private seats: number[] = [];

  pause(seat: number): void {
    if (!this.seats.includes(seat)) this.seats.push(seat);
  }

  /** That pilot tapped Resume (or left the game). */
  resume(seat: number): void {
    this.seats = this.seats.filter((s) => s !== seat);
  }

  get paused(): boolean {
    return this.seats.length > 0;
  }

  has(seat: number): boolean {
    return this.seats.includes(seat);
  }

  /** Someone other than `me` who is pausing (the first to pause), or null. */
  someoneElse(me: number): number | null {
    return this.seats.find((s) => s !== me) ?? null;
  }

  /**
   * Which pause screen `me` should see: 'mine' (our own, with Resume), the
   * seat of a co-pilot we're waiting for ("Bo paused"), or null (playing).
   */
  screenFor(me: number): 'mine' | number | null {
    return this.has(me) ? 'mine' : this.someoneElse(me);
  }

  clear(): void {
    this.seats = [];
  }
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
