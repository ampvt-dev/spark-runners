import { describe, expect, it } from 'vitest';
import { isUnlocked, isWorldFinale, nextLevel, openLevels, trail, unlockedBy, worldOf } from '../src/systems/unlocks';
import { newProfile } from '../src/systems/save';
import { WORLDS } from '../src/data/worlds';
import { ITEMS } from '../src/data/items';
import type { World } from '../src/data/types';

const worlds: World[] = [
  { id: 'a', name: 'A', blurb: '', backdrop: '', levels: ['a-1', 'a-2', 'a-3'], secretLevels: ['a-secret'] },
  { id: 'b', name: 'B', blurb: '', backdrop: '', levels: ['b-1', 'b-2'] },
];
const progress = (done: string[], open: string[] = []) => ({ levelsDone: done, levelsOpen: open, secretsFound: [], memoryChips: [] });

describe('level unlocks', () => {
  it('opens only the very first level at the start (later worlds wait their turn)', () => {
    expect(openLevels(progress([]), worlds)).toEqual(['a-1']);
  });

  it('clearing a level opens the next one', () => {
    expect(openLevels(progress(['a-1']), worlds).sort()).toEqual(['a-1', 'a-2']);
    expect(openLevels(progress(['a-1', 'a-2']), worlds)).toContain('a-3');
  });

  it("clearing a world's last level opens the next world", () => {
    expect(openLevels(progress(['a-1', 'a-2']), worlds)).not.toContain('b-1');
    expect(openLevels(progress(['a-1', 'a-2', 'a-3']), worlds)).toContain('b-1');
    expect(trail(worlds)).toEqual(['a-1', 'a-2', 'a-3', 'b-1', 'b-2']);
  });

  it('knows which world a level is in, and which level ends a world', () => {
    expect(worldOf('b-2', worlds)?.id).toBe('b');
    expect(worldOf('a-secret', worlds)?.id).toBe('a');
    expect(worldOf('nope', worlds)).toBeNull();
    expect(isWorldFinale('a-3', worlds)).toBe(true);
    expect(isWorldFinale('a-2', worlds)).toBe(false);
    expect(isWorldFinale('a-secret', worlds)).toBe(false);
  });

  it('keeps levels opened another way (secrets, later)', () => {
    expect(openLevels(progress([], ['a-secret']), worlds)).toContain('a-secret');
  });

  it('knows the next level, crossing into the next world, and the end of the trail', () => {
    expect(nextLevel('a-1', worlds)).toBe('a-2');
    expect(nextLevel('a-3', worlds)).toBe('b-1');
    expect(nextLevel('b-2', worlds)).toBeNull();
    expect(nextLevel('a-secret', worlds)).toBeNull();
    expect(nextLevel('nope', worlds)).toBeNull();
  });

  it('a brand-new pilot can only play Junk Run', () => {
    const p = newProfile(1, 'Mo', 'hero-1', 'cadet');
    expect(openLevels(p.campaign, WORLDS)).toEqual(['rustfall-1']);
  });
});

describe('shop unlocks', () => {
  it('starter parts are always there; others wait for their level', () => {
    expect(isUnlocked({ kind: 'start' }, progress([]))).toBe(true);
    expect(isUnlocked({ kind: 'level', level: 'rustfall-1' }, progress([]))).toBe(false);
    expect(isUnlocked({ kind: 'level', level: 'rustfall-1' }, progress(['rustfall-1']))).toBe(true);
  });

  it('clearing Junk Run adds new parts to the shop', () => {
    const names = unlockedBy('rustfall-1', ITEMS).map((i) => i.id);
    expect(names).toContain('nose.scatter-pipe');
    expect(names).toContain('tail.back-blaster');
  });

  it('every unlock rule points at a real level (on the trail, or a secret level)', () => {
    const levels = WORLDS.flatMap((w) => [...w.levels, ...(w.secretLevels ?? [])]);
    for (const item of ITEMS) if (item.unlock.kind === 'level') expect(levels, item.id).toContain(item.unlock.level);
  });
});
