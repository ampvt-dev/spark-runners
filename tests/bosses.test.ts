/**
 * BOSSES WITH PERSONALITY: every boss has a signature move, every world's
 * big boss has weak points, and all of it follows the house rules (short
 * droid lines, nothing pink, parts you can actually reach).
 */
import { describe, expect, it } from 'vitest';
import { ASSETS } from '../src/data/assets';
import { PALETTE } from '../src/data/palette';
import type { Boss, BossPart } from '../src/data/types';
import { BOSSES, LEVELS, WORLDS } from '../src/data/worlds';
import { isSignature, moveSlots, warnSecs } from '../src/systems/bossMoves';
import { MAX_PARTS_SHARE, partReachable } from '../src/systems/bossParts';
import { MAX_WORDS, wordCount } from '../src/systems/story';

const assetKeys = new Set(ASSETS.map((a) => a.key));

/** The boss at the end of each world (its last level's boss). */
const WORLD_BOSS_IDS = WORLDS.map((w) => {
  const withBoss = w.levels.map((id) => LEVELS.find((l) => l.id === id)).filter((l) => l?.boss);
  return withBoss[withBoss.length - 1]!.boss!;
});
const worldBosses = BOSSES.filter((b) => WORLD_BOSS_IDS.includes(b.id));
const miniBosses = BOSSES.filter((b) => !WORLD_BOSS_IDS.includes(b.id));

/** Every part of every phase of a boss. */
const partsOf = (b: Boss): BossPart[] => b.phases.flatMap((p) => p.parts ?? []);

/** Every signature move of a boss (its phases' own, and its parts'). */
const movesOf = (b: Boss) => b.phases.flatMap((p) => moveSlots(p).map((s) => s.move));

/**
 * True for a pink color: lots of red, and more blue than green (like the
 * robots' bullets). Oranges, yellows, violets and greys are fine.
 */
function looksPink(color: number): boolean {
  const r = (color >> 16) & 255;
  const g = (color >> 8) & 255;
  const b = color & 255;
  return r > g + 40 && b > g + 10;
}

describe('the bosses we know', () => {
  it('finds one big boss at the end of every world, and the rest are mini-bosses', () => {
    expect(WORLD_BOSS_IDS).toEqual([
      'rustfall-scrapjaw',
      'frostline-cryo-sentinel',
      'verdance-logger-walker',
      'coral-deep-tide-dredger',
      'neon-bazaar-ad-bot-blimp',
      'null-citadel-emperor-null',
      'junk-dimension-vacuum',
      'far-rift-static-prime',
    ]);
    expect(miniBosses.length).toBeGreaterThan(0);
  });
});

describe('signature moves', () => {
  it('gives every boss at least one', () => {
    for (const b of BOSSES) expect(movesOf(b).length, b.id).toBeGreaterThanOrEqual(1);
  });

  it('gives every world boss a move in most of its phases, and more than one kind', () => {
    for (const b of worldBosses) {
      const withMove = b.phases.filter((p) => moveSlots(p).length > 0).length;
      expect(withMove, b.id).toBeGreaterThanOrEqual(b.phases.length - 1);
      expect(new Set(movesOf(b).map((m) => m.kind)).size, b.id).toBeGreaterThanOrEqual(2);
    }
  });

  it("keeps the droid's explanations short", () => {
    for (const b of BOSSES) {
      for (const m of movesOf(b)) if (m.say) expect(wordCount(m.say), m.say).toBeLessThanOrEqual(MAX_WORDS);
    }
  });

  it('explains each kind of move the first time a boss does it', () => {
    for (const b of BOSSES) {
      const kinds = new Set(movesOf(b).map((m) => m.kind));
      for (const kind of kinds) {
        const first = movesOf(b).find((m) => m.kind === kind)!;
        expect(first.say, `${b.id} ${kind}`).toBeTruthy();
      }
    }
  });

  it('waits long enough between moves for the warning and the move itself', () => {
    for (const b of BOSSES) {
      for (const m of movesOf(b)) {
        expect(m.every[0], b.id).toBeGreaterThanOrEqual(4);
        expect(m.every[1], b.id).toBeGreaterThanOrEqual(m.every[0]);
        expect(m.every[0], b.id).toBeGreaterThan(warnSecs(0) * 3);
      }
    }
  });

  it('never uses pink for a sweep (pink round discs are only robot bullets)', () => {
    expect(looksPink(PALETTE.enemyShotFill)).toBe(true); // the rule really spots the bullets' pink
    for (const b of BOSSES) {
      for (const m of movesOf(b)) {
        if (m.kind === 'sweep') expect(looksPink(m.color), b.id).toBe(false);
      }
    }
  });

  it('keeps a sweep gap wide enough to fly through', () => {
    for (const b of BOSSES) {
      for (const m of movesOf(b)) if (m.kind === 'sweep') expect(m.gap, b.id).toBeGreaterThanOrEqual(180);
    }
  });

  it('has a picture for everything a boss throws or drops', () => {
    for (const b of BOSSES) {
      for (const m of movesOf(b)) {
        if (m.kind === 'drop') expect(assetKeys.has(m.sprite), m.sprite).toBe(true);
        if (m.kind === 'lunge' && m.sprite) expect(assetKeys.has(m.sprite), m.sprite).toBe(true);
      }
    }
  });

  it('gives a lunge either its own picture or a part to throw', () => {
    for (const b of BOSSES) {
      for (const p of b.phases) {
        for (const slot of moveSlots(p)) {
          if (slot.move.kind === 'lunge') expect(slot.part !== null || slot.move.sprite !== undefined, b.id).toBe(true);
        }
      }
    }
  });

  it('drops only a few mines that pop into a few shots', () => {
    for (const b of BOSSES) {
      for (const m of movesOf(b)) {
        if (m.kind !== 'drop') continue;
        expect(m.count, b.id).toBeLessThanOrEqual(4);
        expect(m.shots, b.id).toBeLessThanOrEqual(8);
      }
    }
  });
});

describe('weak points', () => {
  it('gives every world boss weak points to shoot off first', () => {
    for (const b of worldBosses) {
      const weak = partsOf(b).filter((p) => p.weakPoint);
      expect(weak.length, b.id).toBeGreaterThanOrEqual(1);
      // ...right from the start of the fight
      expect(b.phases[0].parts?.some((p) => p.weakPoint), b.id).toBe(true);
    }
  });

  it("tells you about them in the droid's line for that phase", () => {
    for (const b of BOSSES) {
      for (const p of b.phases) {
        if (p.parts?.some((part) => part.weakPoint)) expect(p.line, b.id).toMatch(/first/i);
      }
    }
  });

  it('can always be reached by your shots (they stick out below the core)', () => {
    for (const b of BOSSES) {
      for (const p of partsOf(b)) expect(partReachable(p, b.hitRadius), `${b.id} ${p.id}`).toBe(true);
    }
  });

  it('leaves the core most of the armor, so the fight is just as long', () => {
    for (const b of BOSSES) {
      for (const p of b.phases) {
        const share = (p.parts ?? []).reduce((sum, part) => sum + part.share, 0);
        expect(share, b.id).toBeLessThanOrEqual(MAX_PARTS_SHARE);
        for (const part of p.parts ?? []) expect(part.share, part.id).toBeGreaterThan(0);
      }
    }
  });

  it('has a picture for every part, and a different id for each part in a phase', () => {
    for (const b of BOSSES) {
      for (const p of b.phases) {
        const ids = (p.parts ?? []).map((part) => part.id);
        expect(new Set(ids).size, b.id).toBe(ids.length);
        for (const part of p.parts ?? []) expect(assetKeys.has(part.sprite), part.sprite).toBe(true);
      }
    }
  });

  it('has a stub picture on the list for every part that leaves a stub', () => {
    for (const part of BOSSES.flatMap(partsOf)) {
      if (part.stub) expect(assetKeys.has(`${part.sprite}-stub`), `${part.sprite}-stub`).toBe(true);
    }
  });

  it('never puts parts on the Spark shield phase (that one is about the Spark Burst)', () => {
    for (const b of BOSSES.filter((x) => x.needsSparkBurst)) {
      const last = b.phases[b.phases.length - 1];
      expect(last.parts ?? [], b.id).toEqual([]);
      expect(moveSlots(last), b.id).toEqual([]);
    }
  });

  it('only lets a part do signature moves or shoot (never call in helpers)', () => {
    for (const b of BOSSES) {
      for (const part of partsOf(b)) {
        if (part.attack) expect(part.attack.kind === 'summon', part.id).toBe(false);
      }
    }
  });

  it("only lets a part do a lunge (sweeps, charges and drops are the whole boss's moves)", () => {
    for (const b of BOSSES) {
      for (const part of partsOf(b)) {
        if (part.attack && isSignature(part.attack)) expect(part.attack.kind, part.id).toBe('lunge');
      }
    }
  });
});
