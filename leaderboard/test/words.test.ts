// The server's word lists and limits must be exactly the game's.
import { describe, expect, it } from 'vitest';
import * as GameLists from '../../src/data/callsigns';
import { allCallsignNames, callsignName } from '../../src/systems/callsigns';
import { MAX_SCORE as GAME_MAX_SCORE } from '../../src/systems/endless';
import { MAX_SCORE, MAX_TOP } from '../src/rules';
import { TOP_COUNT } from '../../src/systems/leaderboard';
import { ADJECTIVES, NOUNS, isWordPair, nameOf } from '../src/words';
import migration from '../migrations/0001_scores.sql?raw';

describe('the word lists', () => {
  it('are the very same lists the game uses', () => {
    expect(ADJECTIVES).toBe(GameLists.ADJECTIVES);
    expect(NOUNS).toBe(GameLists.NOUNS);
    expect(ADJECTIVES.length).toBe(24);
    expect(NOUNS.length).toBe(24);
  });

  it('build every name exactly as the game does', () => {
    const names: string[] = [];
    for (let adj = 0; adj < ADJECTIVES.length; adj++) {
      for (let noun = 0; noun < NOUNS.length; noun++) {
        expect(nameOf(adj, noun)).toBe(callsignName({ adj, noun }));
        names.push(nameOf(adj, noun));
      }
    }
    expect(names).toEqual(allCallsignNames());
  });

  it('only accept whole numbers inside the lists', () => {
    expect(isWordPair(0, 0)).toBe(true);
    expect(isWordPair(23, 23)).toBe(true);
    for (const [adj, noun] of [
      [24, 0],
      [0, 24],
      [-1, 0],
      [0, -1],
      [1.5, 0],
      ['1', 0],
      [null, 0],
      [0, undefined],
      [NaN, 0],
      [Infinity, 0],
    ]) {
      expect(isWordPair(adj, noun)).toBe(false);
    }
  });
});

describe('limits shared with the game and the database', () => {
  it('the highest score is the same as the game’s', () => {
    expect(MAX_SCORE).toBe(GAME_MAX_SCORE);
  });

  it('the server sends at least as many rows as the game shows', () => {
    expect(MAX_TOP).toBeGreaterThanOrEqual(TOP_COUNT);
  });

  it('the database checks match the lists and the highest score', () => {
    expect(migration).toContain(`adj < ${ADJECTIVES.length}`);
    expect(migration).toContain(`noun < ${NOUNS.length}`);
    expect(migration).toContain(`score <= ${MAX_SCORE}`);
  });

  it('the database keeps only adj, noun, score and day', () => {
    const table = migration.match(/CREATE TABLE scores \(([\s\S]*?)\n\);/);
    expect(table).not.toBeNull();
    const columns = (table?.[1] ?? '')
      .split('\n')
      .map((line) => line.trim().split(/\s+/)[0])
      .filter((word) => word && word !== 'PRIMARY');
    expect(columns).toEqual(['adj', 'noun', 'score', 'day']);
  });
});
