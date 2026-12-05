import { describe, expect, it } from 'vitest';
import { BigArtKeeper } from '../src/systems/bigArt';

describe('big pictures', () => {
  it('keeps a picture while a screen shows it', () => {
    const keeper = new BigArtKeeper(0);
    keeper.use('bg-title', 'Title');
    expect(keeper.inUse('bg-title')).toBe(true);
    expect(keeper.release('Title')).toEqual(['bg-title']); // no spares allowed: thrown away at once
    expect(keeper.inUse('bg-title')).toBe(false);
  });

  it('keeps a few let-go pictures as spares, and throws away the oldest', () => {
    const keeper = new BigArtKeeper(2);
    keeper.use('a', 'One');
    expect(keeper.release('One')).toEqual([]);
    keeper.use('b', 'Two');
    expect(keeper.release('Two')).toEqual([]);
    keeper.use('c', 'Three');
    expect(keeper.release('Three')).toEqual(['a']); // three spares: the oldest goes
    expect(keeper.kept).toBe(2);
  });

  it('never throws away a picture another screen still shows', () => {
    const keeper = new BigArtKeeper(0);
    keeper.use('bg-rustfall-far', 'Story');
    keeper.use('bg-rustfall-far', 'Results');
    expect(keeper.release('Story')).toEqual([]);
    expect(keeper.inUse('bg-rustfall-far')).toBe(true);
    expect(keeper.release('Results')).toEqual(['bg-rustfall-far']);
  });

  it('takes a spare back when the next screen wants it', () => {
    const keeper = new BigArtKeeper(1);
    keeper.use('bg-rustfall-far', 'Missions');
    keeper.release('Missions'); // now a spare
    keeper.use('bg-rustfall-far', 'Level'); // the level wants the same ground
    keeper.use('bg-rustfall-mid', 'Level');
    expect(keeper.kept).toBe(2);
    keeper.use('bg-title', 'Title');
    expect(keeper.release('Title')).toEqual([]); // the title is the only spare
    expect(keeper.release('Level')).toEqual(['bg-title', 'bg-rustfall-far']);
    expect(keeper.kept).toBe(1);
  });

  it('a screen that closes twice lets go only once', () => {
    const keeper = new BigArtKeeper(5);
    keeper.use('a', 'Level');
    keeper.release('Level');
    expect(keeper.release('Level')).toEqual([]);
    expect(keeper.kept).toBe(1);
  });
});
