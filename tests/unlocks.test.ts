import { describe, expect, it } from 'vitest';
import { isUnlocked, nextLevel, openLevels, unlockedBy } from '../src/systems/unlocks';
import { newProfile } from '../src/systems/save';
import { WORLDS } from '../src/data/worlds';
import { ITEMS } from '../src/data/items';
import type { World } from '../src/data/types';

const worlds: World[] = [
  { id: 'a', name: 'A', blurb: '', levels: ['a-1', 'a-2', 'a-3'] },
  { id: 'b', name: 'B', blurb: '', levels: ['b-1', 'b-2'] },
];
const progress = (done: string[], open: string[] = []) => ({ levelsDone: done, levelsOpen: open, secretsFound: [], memoryChips: [] });

describe('level unlocks', () => {
  it('opens the first level of every world', () => {
    expect(openLevels(progress([]), worlds).sort()).toEqual(['a-1', 'b-1']);
  });

  it('clearing a level opens the next one', () => {
    expect(openLevels(progress(['a-1']), worlds).sort()).toEqual(['a-1', 'a-2', 'b-1']);
    expect(openLevels(progress(['a-1', 'a-2']), worlds)).toContain('a-3');
  });

  it('keeps levels opened another way (secrets, later)', () => {
    expect(openLevels(progress([], ['a-secret']), worlds)).toContain('a-secret');
  });

  it('knows the next level, and the end of a world', () => {
    expect(nextLevel('a-1', worlds)).toBe('a-2');
    expect(nextLevel('a-3', worlds)).toBeNull();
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

  it('every unlock rule points at a real level', () => {
    const levels = WORLDS.flatMap((w) => w.levels);
    for (const item of ITEMS) if (item.unlock.kind === 'level') expect(levels, item.id).toContain(item.unlock.level);
  });
});
