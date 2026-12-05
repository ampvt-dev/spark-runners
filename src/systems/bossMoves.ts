/**
 * SIGNATURE MOVES: the rules for a boss's big tricks. No Phaser here, so the
 * tests can check them. The pictures are in src/game/bossMoves/.
 *
 *   lunge   a piece shoots out on a chain toward you, then reels back in
 *   sweep   a long beam sweeps down across every lane, with one gap to fly through
 *   charge  the whole boss dives down the screen at you, then floats back up
 *   drop    it drops slow mines that land, blink, then pop into a few shots
 *
 * Every move goes through the same steps:
 *   warn  a flash, a glow or a dotted line shows what's coming (about 1 s on Cadet)
 *   go    it happens (the jaw shoots out, the beam sweeps, the boss dives...)
 *   hold  a short pause at the far end (mines blink on the ground)
 *   back  it comes back (the jaw reels in, the boss floats up)
 *
 * PACE: the robots' bullet speed for this difficulty (0.7 on Cadet, 1.15 on
 * Ace, more in Supernova). Moves go at that pace too, and the warnings get a
 * little shorter as the pace goes up. Cadets also get a wider gap in a sweep.
 *
 * CO-OP: the leading boss (the host's) decides when a move starts and where
 * it goes: a PLAN. It sends the plan, and the other iPad's boss follows it.
 */
import type { BossAttack, BossPhase, SignatureMove } from '../data/types';

/** The kinds of signature move. */
export type MoveKind = SignatureMove['kind'];
export const SIGNATURE_KINDS: readonly MoveKind[] = ['lunge', 'sweep', 'charge', 'drop'];

/** True for a signature move (not just bullets or helpers). */
export function isSignature(a: BossAttack): a is SignatureMove {
  return (SIGNATURE_KINDS as readonly string[]).includes(a.kind);
}

/** The numbers for every move, at pace 1. Change them freely! */
export const MOVES = {
  warnMost: 1.0, // the longest warning, in seconds (Cadet)
  warnLeast: 0.6, // the shortest (Supernova Ace)
  restAfter: 1.2, // seconds after one move ends before another may start
  lungeOut: 900, // units a second as the piece shoots out
  lungeBack: 420, // units a second as it reels back in (slower, so you can see it)
  lungeHold: 0.3, // seconds it stays out
  sweepSpeed: 260, // units a second the beam sweeps down
  sweepThick: 26, // how thick the beam is
  chargeDown: 760, // units a second as the boss dives
  chargeUp: 300, // units a second as it floats back up
  chargeHold: 0.35, // seconds it stays down
  dropFall: 0.9, // seconds a mine takes to fall to the ground
  dropFuse: 1.7, // × the warning: how long a mine blinks on the ground before it pops
  dropDrift: 70, // units a second: a mine on the ground scrolls down with the ground
  dropShotSpeed: 170, // the mine's shots (× the difficulty's bullet speed)
};

/** A spot on the field: [x, y] in game units. */
export type Spot = [number, number];

/** Where a move goes, decided by the leading boss. In co-op it's sent to the other iPad. */
export interface MovePlan {
  at: Spot[]; // lunge: where the piece reaches; sweep: [gap middle, 0]; charge: where the boss dives to; drop: where each mine lands
  pace: number; // the leading iPad's pace, so both iPads time the move the same
}

/** The part of the screen moves happen in. `floor` is the lowest the ship can fly. */
export interface Field {
  w: number;
  floor: number;
}

/** How long each step of a move lasts, in seconds. */
export interface MoveTiming {
  warn: number;
  go: number;
  hold: number;
  back: number;
}

export type MoveStage = 'warn' | 'go' | 'hold' | 'back' | 'done';

const clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));

/** Seconds of warning before a move: 1 s at Cadet's pace, shorter on Ace, never under 0.6 s. */
export function warnSecs(pace: number): number {
  return clamp(1.3 - 0.5 * pace, MOVES.warnLeast, MOVES.warnMost);
}

/** How wide a sweep's gap is: a bit wider for Cadets, a bit narrower at a fast pace. */
export function sweepGap(gap: number, pace: number): number {
  return Math.round(gap * clamp(1.5 - 0.5 * pace, 0.9, 1.2));
}

/**
 * Where a move starts, from where the boss is now: a lunge from its part (or
 * gun spot), a sweep from just under the boss, a drop from its belly, a
 * charge from its middle. Both iPads use this, so they agree.
 */
export function moveFrom(move: SignatureMove, boss: { x: number; y: number; radius: number }, part: { x: number; y: number } | null): Spot {
  switch (move.kind) {
    case 'lunge': {
      const spot = part ?? move.from ?? { x: 0, y: boss.radius * 0.6 };
      return [boss.x + spot.x, boss.y + spot.y];
    }
    case 'sweep':
      return [boss.x, boss.y + boss.radius * 0.7];
    case 'charge':
      return [boss.x, boss.y];
    case 'drop':
      return [boss.x, boss.y + boss.radius * 0.3];
  }
}

/** What the leading boss knows when it picks a plan. `rand` gives 0–1 (Math.random in the game). */
export interface PlanInput {
  from: Spot; // where the move starts: the boss's middle, or the part / gun spot that lunges
  target: Spot; // the closest ship
  radius: number; // the boss's hit radius
  field: Field;
  pace: number;
  rand: () => number;
}

/** Picks where a move goes (the leading boss does this, then everyone follows the plan). */
export function planMove(move: SignatureMove, input: PlanInput): MovePlan {
  const { from, target, radius, field, pace, rand } = input;
  switch (move.kind) {
    case 'lunge': {
      // Straight at the ship (a little past it), but never further than the chain reaches
      const dx = target[0] - from[0];
      const dy = target[1] - from[1];
      const dist = Math.hypot(dx, dy);
      const len = Math.min(move.reach, dist + 40);
      const dir = dist > 1 ? [dx / dist, dy / dist] : [0, 1];
      const end: Spot = [clamp(from[0] + dir[0] * len, 20, field.w - 20), clamp(from[1] + dir[1] * len, 60, field.floor + 20)];
      return { at: [end], pace };
    }
    case 'sweep': {
      // The gap can be anywhere, as long as all of it is on the screen
      const half = sweepGap(move.gap, pace) / 2;
      const gapX = half + 24 + rand() * (field.w - 2 * (half + 24));
      return { at: [[Math.round(gapX), 0]], pace };
    }
    case 'charge': {
      // Dive at the ship: low enough to reach it, but never off the bottom
      const x = clamp(target[0], radius * 0.8, field.w - radius * 0.8);
      const y = clamp(target[1] - radius * 0.5, from[1] + 120, field.floor - radius * 0.3);
      return { at: [[Math.round(x), Math.round(y)]], pace };
    }
    case 'drop': {
      // Spread across the middle lanes (not the scenery at the edges), one mine
      // per slice, somewhere between the boss and the ship
      const at: Spot[] = [];
      const left = field.w * 0.12;
      const slice = (field.w * 0.76) / move.count;
      const top = from[1] + radius + 60;
      const bottom = Math.max(top, field.floor - 260);
      for (let i = 0; i < move.count; i++) {
        const x = clamp(left + slice * (i + 0.5) + (rand() - 0.5) * slice * 0.5, 50, field.w - 50);
        const y = top + rand() * (bottom - top);
        at.push([Math.round(x), Math.round(y)]);
      }
      return { at, pace };
    }
  }
}

/** How long each step of a move lasts. `from` is where it starts (as in planMove). */
export function moveTiming(move: SignatureMove, plan: MovePlan, from: Spot, field: Field): MoveTiming {
  const pace = plan.pace;
  const warn = warnSecs(pace);
  switch (move.kind) {
    case 'lunge': {
      const len = Math.hypot(plan.at[0][0] - from[0], plan.at[0][1] - from[1]);
      return { warn, go: len / (MOVES.lungeOut * pace), hold: MOVES.lungeHold, back: len / (MOVES.lungeBack * pace) };
    }
    case 'sweep': {
      const far = field.floor + 60 - from[1]; // from just under the boss to past the ship
      return { warn, go: far / (MOVES.sweepSpeed * pace), hold: 0, back: 0 };
    }
    case 'charge': {
      const depth = Math.abs(plan.at[0][1] - from[1]);
      return { warn, go: depth / (MOVES.chargeDown * pace), hold: MOVES.chargeHold, back: depth / (MOVES.chargeUp * pace) };
    }
    case 'drop':
      return { warn, go: MOVES.dropFall, hold: MOVES.dropFuse * warn, back: 0 };
  }
}

/** The whole move, start to finish, in seconds. */
export function moveLength(t: MoveTiming): number {
  return t.warn + t.go + t.hold + t.back;
}

/** Which step a move is on, `secs` after it started, and how far through that step (0–1). */
export function moveStage(secs: number, t: MoveTiming): { stage: MoveStage; k: number } {
  const steps: [MoveStage, number][] = [
    ['warn', t.warn],
    ['go', t.go],
    ['hold', t.hold],
    ['back', t.back],
  ];
  let left = secs;
  for (const [stage, length] of steps) {
    if (left < length) return { stage, k: length > 0 ? left / length : 1 };
    left -= length;
  }
  return { stage: 'done', k: 1 };
}

/** How far out a lunging piece is (0 = home, 1 = all the way out). It flies out fast and reels in slowly. */
export function lungeOut(stage: MoveStage, k: number): number {
  if (stage === 'go') return 1 - (1 - k) * (1 - k); // fast, slowing at the end
  if (stage === 'hold') return 1;
  if (stage === 'back') return 1 - k;
  return 0;
}

/** Where a sweep's beam is, from its start (`fromY`) down to just past the ship. */
export function sweepY(stage: MoveStage, k: number, fromY: number, field: Field): number {
  if (stage === 'warn') return fromY;
  const far = field.floor + 60;
  return stage === 'go' ? fromY + (far - fromY) * k : far;
}

/**
 * True if a sweep's beam touches the ship. The gap is safe: the ship is fine
 * if its middle is inside the gap.
 */
export function sweepHits(beamY: number, gapX: number, gapW: number, ship: { x: number; y: number; r: number }): boolean {
  if (Math.abs(ship.y - beamY) > MOVES.sweepThick / 2 + ship.r) return false;
  return Math.abs(ship.x - gapX) > gapW / 2;
}

/**
 * How far a charging boss has gone: `slide` from its spot to the dive's x
 * (it lines up during the warning), and `dive` down and back (0 = home, 1 = all the way down).
 */
export function chargeAt(stage: MoveStage, k: number): { slide: number; dive: number } {
  switch (stage) {
    case 'warn':
      return { slide: k, dive: 0 };
    case 'go':
      return { slide: 1, dive: k * k }; // speeds up as it falls
    case 'hold':
      return { slide: 1, dive: 1 };
    case 'back':
      return { slide: 1 - k, dive: 1 - k };
    default:
      return { slide: 0, dive: 0 };
  }
}

/** One signature move of a phase, and the part it belongs to (null: the boss itself). */
export interface MoveSlot {
  move: SignatureMove;
  part: string | null;
}

/**
 * A phase's signature moves, numbered: first the boss's own (in its attack
 * list), then its parts' (in part order). Co-op messages use these numbers.
 */
export function moveSlots(phase: BossPhase): MoveSlot[] {
  const slots: MoveSlot[] = [];
  for (const a of phase.attacks) {
    if (isSignature(a)) slots.push({ move: a, part: null });
  }
  for (const p of phase.parts ?? []) {
    if (p.attack && isSignature(p.attack)) slots.push({ move: p.attack, part: p.id });
  }
  return slots;
}
