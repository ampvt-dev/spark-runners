/**
 * SUPERNOVA'S TOUGHER ROBOTS: gold elite robots, an extra boss phase, and
 * extra waves. Each is a GENERAL RULE, so it works for every robot and boss
 * in the game (even ones added later) without any new art. A robot or boss
 * can change the rule for itself with `elite` or `supernovaPhase`
 * (see src/data/types.ts).
 *
 *   ELITE ROBOTS: in Supernova, the robot leading each formation is an ELITE
 *     (and every 4th loose flyer). It glows gold, has 1.5× armor and 1.5×
 *     scrap, and its attack is tougher: an aimed shot becomes a fan of 3, a
 *     fan gets 2 more shots, a ring gets 4 more, and it fires a bit more often.
 *   EXTRA BOSS PHASE: every boss gets one more phase after its last one. It
 *     copies the last phase, glows gold, sways faster and adds a slow ring
 *     of shots, with a bit less armor (so the fight isn't twice as long).
 *   EXTRA WAVES: waves marked `supernovaOnly` only come in Supernova. And
 *     every 4th wave of a level gets an ECHO: the same wave again 2 seconds
 *     later (secret robots and robots sneaking up from behind are never echoed).
 *
 * No Phaser here, so tests/supernova.test.ts can check every rule.
 */
import { PALETTE } from '../data/palette';
import type { Boss, BossPhase, Enemy, EnemyAttack, Level, Wave } from '../data/types';

/** The elite rule's numbers. */
export const ELITE = {
  armor: 1.5, // × armor
  scrap: 1.5, // × scrap
  fireEvery: 0.85, // × the time between shots (smaller = shoots more often)
  aimedFan: 3, // an aimed shot becomes a fan of this many
  aimedAngle: 14, // degrees between the shots of that fan
  moreSpread: 2, // a fan gets this many more shots
  moreRing: 4, // a ring gets this many more shots
  glow: PALETTE.supernovaGold, // the gold glow around an elite
  flyerEvery: 4, // every 4th loose flyer is an elite too
};

/** The extra boss phase's numbers. */
export const SUPERNOVA_PHASE = {
  armor: 0.8, // × the last phase's armor
  rate: 1.25, // × how fast it sways
  maxRange: 260, // it never sways further than this from the middle
  ring: { kind: 'ring', every: [3.2, 4.0], bulletSpeed: 170, count: 12 } as EnemyAttack, // the new slow ring of shots
  line: 'Supernova power! It has one more phase. Keep going!',
};

/** Every 4th wave gets an echo, 2 seconds later. */
export const ECHO_EVERY = 4;
export const ECHO_DELAY = 2;

// --- Elite robots ------------------------------------------------------------------

/** A tougher version of an attack (see the rule at the top). */
export function toughenAttack(a: EnemyAttack): EnemyAttack {
  if (a.kind === 'none') return a;
  const every: [number, number] = [a.every[0] * ELITE.fireEvery, a.every[1] * ELITE.fireEvery];
  if (a.kind === 'aimed') {
    return { kind: 'spread', every, bulletSpeed: a.bulletSpeed, count: ELITE.aimedFan, angle: ELITE.aimedAngle, at: a.at };
  }
  if (a.kind === 'spread') return { ...a, every, count: a.count + ELITE.moreSpread };
  return { ...a, every, count: a.count + ELITE.moreRing }; // a ring
}

/** Elite versions, made once per robot and kept (so the game doesn't make new ones all the time). */
const eliteCache = new Map<Enemy, Enemy>();

/**
 * The gold ELITE version of a robot: the general rule, with anything in the
 * robot's own `elite` numbers used instead. Same id, so secrets and co-op
 * names still work.
 */
export function eliteOf(kind: Enemy): Enemy {
  const cached = eliteCache.get(kind);
  if (cached) return cached;
  const own = kind.elite ?? {};
  const elite: Enemy = {
    ...kind,
    sprite: own.sprite ?? kind.sprite,
    armor: own.armor ?? Math.round(kind.armor * ELITE.armor),
    scrap: own.scrap ?? Math.round(kind.scrap * ELITE.scrap),
    attack: own.attack ?? toughenAttack(kind.attack),
  };
  eliteCache.set(kind, elite);
  return elite;
}

/** In Supernova, the robot leading a formation (slot 0 of each copy) is an elite. */
export function isEliteSlot(slot: number): boolean {
  return slot === 0;
}

/** In Supernova, every 4th loose flyer (the 4th, 8th, 12th...) is an elite. */
export function isEliteFlyer(n: number): boolean {
  return (n + 1) % ELITE.flyerEvery === 0;
}

// --- The extra boss phase ----------------------------------------------------------

/** The general rule's extra phase for a boss: its last phase, gold, faster, with a slow ring of shots. */
export function autoSupernovaPhase(boss: Boss): BossPhase {
  const last = boss.phases[boss.phases.length - 1];
  return {
    ...last,
    armor: Math.round(last.armor * SUPERNOVA_PHASE.armor),
    move: { ...last.move, rate: last.move.rate * SUPERNOVA_PHASE.rate, range: Math.min(SUPERNOVA_PHASE.maxRange, last.move.range) },
    attacks: [...last.attacks, SUPERNOVA_PHASE.ring],
    glow: PALETTE.supernovaGold,
    line: SUPERNOVA_PHASE.line,
  };
}

/** The boss as it's fought: in Supernova, with its extra phase on the end (unless it says 'none'). */
export function bossFor(boss: Boss, supernova: boolean): Boss {
  if (!supernova || boss.supernovaPhase === 'none') return boss;
  const extra = boss.supernovaPhase ?? autoSupernovaPhase(boss);
  return { ...boss, phases: [...boss.phases, extra] };
}

// --- Extra waves ----------------------------------------------------------------------

/** True if a wave may get an echo: no secret robots (tags), nobody sneaking up from behind. */
function canEcho(w: Wave): boolean {
  return !w.tag && w.path !== 'rise' && !w.supernovaOnly;
}

/**
 * A level's waves for this mode. In the campaign, waves marked supernovaOnly
 * are left out. In Supernova they all come, plus an echo of every 4th wave.
 */
export function wavesFor(level: Level, supernova: boolean): Wave[] {
  if (!supernova) return level.waves.filter((w) => !w.supernovaOnly);
  const sorted = [...level.waves].sort((a, b) => a.at - b.at);
  const echoes: Wave[] = [];
  sorted.forEach((w, i) => {
    const at = w.at + ECHO_DELAY;
    if ((i + 1) % ECHO_EVERY === 0 && canEcho(w) && at < level.lengthSecs) {
      echoes.push({ ...w, at, supernovaOnly: true });
    }
  });
  return [...level.waves, ...echoes];
}

/** The level as it's played in this mode (only its waves change). */
export function levelFor(level: Level, supernova: boolean): Level {
  return { ...level, waves: wavesFor(level, supernova) };
}
