import { describe, expect, it } from 'vitest';
import { ASSETS } from '../src/data/assets';
import { LEVELS } from '../src/data/levels';
import { MEMORY_CHIPS, chipsInLevel } from '../src/data/memoryChips';
import { AVATARS, DROID_NAME, MENTOR_NAME, NAME_MAX } from '../src/data/names';
import { getStory } from '../src/data/registry';
import { STORY } from '../src/data/worlds';
import { GAME_W } from '../src/config/display';
import { MAX_WORDS, fillNames, portraitKey, wordCount } from '../src/systems/story';

const names = { pilot: 'X'.repeat(NAME_MAX), droid: DROID_NAME, mentor: MENTOR_NAME };
const imageKeys = new Set(ASSETS.filter((a) => a.kind === 'image').map((a) => a.key));

describe('memory chips', () => {
  it('have unique ids that no story scene uses', () => {
    const ids = MEMORY_CHIPS.map((c) => c.id);
    expect(new Set(ids).size).toBe(ids.length);
    for (const id of ids) expect(STORY.some((s) => s.id === id), id).toBe(false);
  });

  it('play like story scenes', () => {
    for (const chip of MEMORY_CHIPS) expect(getStory(chip.id)).toBe(chip.scene);
  });

  it('are hidden in real levels, on the screen, before the level ends', () => {
    for (const chip of MEMORY_CHIPS) {
      const level = LEVELS.find((l) => l.id === chip.levelId);
      expect(level, chip.id).toBeDefined();
      expect(chip.at, chip.id).toBeGreaterThan(0);
      expect(chip.at, chip.id).toBeLessThan(level!.lengthSecs);
      expect(chip.x, chip.id).toBeGreaterThanOrEqual(40);
      expect(chip.x, chip.id).toBeLessThanOrEqual(GAME_W - 40);
    }
  });

  it(`keep every line to ${MAX_WORDS} words, with portraits that exist`, () => {
    for (const chip of MEMORY_CHIPS) {
      for (const line of chip.scene.lines) {
        const text = fillNames(line.text, names);
        expect(wordCount(text), `${chip.id}: "${text}"`).toBeLessThanOrEqual(MAX_WORDS);
        expect(text, chip.id).not.toMatch(/[{}]/);
        expect(imageKeys.has(portraitKey(line.who, line.mood ?? 'neutral', AVATARS[0])), `${chip.id}: ${line.who}`).toBe(true);
      }
    }
  });

  it('have art for the pickup and the icon', () => {
    expect(imageKeys.has('pickup-memory-chip')).toBe(true);
    expect(imageKeys.has('icon-memory-chip')).toBe(true);
  });

  it('can be found per level', () => {
    expect(chipsInLevel('rustfall-2').map((c) => c.id)).toEqual(['chip-1']);
    expect(chipsInLevel('nowhere')).toEqual([]);
  });
});
