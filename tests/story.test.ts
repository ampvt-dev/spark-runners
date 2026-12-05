import { describe, expect, it } from 'vitest';
import { ASSETS } from '../src/data/assets';
import { LEVELS } from '../src/data/levels';
import { AVATARS, DROID_NAME, MENTOR_NAME, NAME_MAX } from '../src/data/names';
import { SONGS } from '../src/data/music';
import { STORY } from '../src/data/worlds';
import { repairSave } from '../src/systems/save';
import { MAX_WORDS, fillNames, portraitKey, shouldPlay, sideOf, wordCount } from '../src/systems/story';

const names = { pilot: 'X'.repeat(NAME_MAX), droid: DROID_NAME, mentor: MENTOR_NAME };
const imageKeys = new Set(ASSETS.filter((a) => a.kind === 'image').map((a) => a.key));

describe('story rules', () => {
  it('fills in names', () => {
    expect(fillNames('Go, {pilot}! Ask {mentor} and {droid}.', { pilot: 'Mo', droid: 'Nibs', mentor: 'Granny' })).toBe(
      'Go, Mo! Ask Granny and Nibs.',
    );
  });

  it('counts words, ignoring loose punctuation', () => {
    expect(wordCount('Tape and hope.')).toBe(3);
    expect(wordCount('MY BEST ROBOT... BEATEN?  ')).toBe(4);
    expect(wordCount("Don't argue - ever!")).toBe(3);
  });

  it('plays a scene only once', () => {
    expect(shouldPlay([], 'prologue')).toBe(true);
    expect(shouldPlay(['prologue'], 'prologue')).toBe(false);
    expect(shouldPlay([], undefined)).toBe(false);
  });

  it('puts friends on the left and baddies on the right', () => {
    expect(sideOf('droid')).toBe('left');
    expect(sideOf('pilot')).toBe('left');
    expect(sideOf('null')).toBe('right');
    expect(sideOf('scrapjaw')).toBe('right');
  });
});

describe('the story script', () => {
  it('has unique scene ids', () => {
    const ids = STORY.map((s) => s.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it(`keeps every line to ${MAX_WORDS} words or fewer, even with long names`, () => {
    for (const scene of STORY) {
      for (const line of scene.lines) {
        const text = fillNames(line.text, names);
        expect(wordCount(text), `${scene.id}: "${text}"`).toBeLessThanOrEqual(MAX_WORDS);
      }
    }
  });

  it('only uses names it knows how to fill in', () => {
    for (const scene of STORY) {
      for (const line of scene.lines) expect(fillNames(line.text, names), scene.id).not.toMatch(/[{}]/);
    }
  });

  it('has a portrait for every speaker and mood', () => {
    for (const scene of STORY) {
      for (const line of scene.lines) {
        const key = portraitKey(line.who, line.mood ?? 'neutral', AVATARS[0]);
        expect(imageKeys.has(key), `${scene.id}: ${key}`).toBe(true);
      }
    }
  });

  it('only shows story pictures that are on the art list', () => {
    const pictures = STORY.flatMap((scene) => scene.lines.filter((line) => line.picture).map((line) => `${scene.id}: ${line.picture}`));
    expect(pictures.length).toBeGreaterThan(0);
    for (const where of pictures) expect(imageKeys.has(where.split(': ')[1]), where).toBe(true);
  });

  it('only uses songs that exist', () => {
    const songs = new Set(SONGS.map((s) => s.id));
    for (const scene of STORY) if (scene.music) expect(songs.has(scene.music), scene.id).toBe(true);
  });

  it('gives every level a scene before and after, and they all exist', () => {
    const ids = new Set(STORY.map((s) => s.id));
    for (const level of LEVELS) {
      expect(level.story?.before && ids.has(level.story.before), `${level.id} before`).toBe(true);
      expect(level.story?.after && ids.has(level.story.after), `${level.id} after`).toBe(true);
    }
  });

  it('starts with a prologue', () => {
    expect(STORY.some((s) => s.id === 'prologue')).toBe(true);
  });
});

describe('story in the save', () => {
  it('gives old saves an empty storySeen list', () => {
    const old = { version: 1, profiles: [{ name: 'Mo', scrap: 50 }, null], settings: {} };
    const save = repairSave(old);
    expect(save.profiles[0]?.storySeen).toEqual([]);
  });
});
