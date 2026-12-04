import { describe, expect, it } from 'vitest';
import { LEVELS } from '../src/data/levels';
import { WORLDS } from '../src/data/worlds';
import type { SecretTrigger } from '../src/data/types';
import { isSecretLevel, newlyFoundSecrets, secretSource } from '../src/systems/secrets';
import { openLevels } from '../src/systems/unlocks';

const glints: SecretTrigger = {
  id: 'test-glints',
  kind: 'destroyTagged',
  tags: ['a', 'b', 'c'],
  destination: 'secret-level',
  hint: { cadet: 'Get them all.', ace: 'A riddle.' },
};

describe('secrets', () => {
  it('are found once every tagged robot is scrapped', () => {
    expect(newlyFoundSecrets([glints], ['a', 'b'], [])).toEqual([]);
    expect(newlyFoundSecrets([glints], ['c', 'a', 'b'], [])).toEqual([glints]);
  });

  it("aren't found twice", () => {
    expect(newlyFoundSecrets([glints], ['a', 'b', 'c'], ['test-glints'])).toEqual([]);
  });

  it('are fine in a level that has none', () => {
    expect(newlyFoundSecrets(undefined, ['a'], [])).toEqual([]);
  });

  it('open their secret level for good', () => {
    const progress = { levelsDone: [], levelsOpen: ['rustfall-1', 'rustfall-vault'], secretsFound: [], memoryChips: [] };
    expect(openLevels(progress, WORLDS)).toContain('rustfall-vault');
  });

  it('keep secret levels off the trail until found', () => {
    const progress = { levelsDone: ['rustfall-1', 'rustfall-2', 'rustfall-3', 'rustfall-4'], levelsOpen: ['rustfall-1'], secretsFound: [], memoryChips: [] };
    expect(openLevels(progress, WORLDS)).not.toContain('rustfall-vault');
    expect(isSecretLevel('rustfall-vault', WORLDS)).toBe(true);
    expect(isSecretLevel('rustfall-2', WORLDS)).toBe(false);
  });
});

describe('the secrets in the game', () => {
  const secrets = LEVELS.flatMap((level) => (level.secrets ?? []).map((secret) => ({ level, secret })));

  it('have unique ids', () => {
    const ids = secrets.map((s) => s.secret.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it.each(secrets.map((s) => [s.secret.id, s] as const))('%s watches robots that really appear in its level', (_id, { level, secret }) => {
    const tags = level.waves.map((w) => w.tag).filter(Boolean);
    for (const tag of secret.tags) expect(tags, tag).toContain(tag);
  });

  it.each(secrets.map((s) => [s.secret.id, s] as const))('%s opens a real secret level, with short hints', (_id, { secret }) => {
    expect(WORLDS.some((w) => w.secretLevels?.includes(secret.destination))).toBe(true);
    for (const hint of [secret.hint.cadet, secret.hint.ace]) expect(hint.split(/\s+/).length, hint).toBeLessThanOrEqual(12);
  });

  it('every secret level has exactly one way in', () => {
    for (const id of WORLDS.flatMap((w) => w.secretLevels ?? [])) {
      expect(secrets.filter((s) => s.secret.destination === id), id).toHaveLength(1);
      expect(secretSource(id, LEVELS)).not.toBeNull();
    }
  });

  it('keeps droid hints short, and only for tags that exist', () => {
    for (const level of LEVELS) {
      const tags = level.waves.map((w) => w.tag);
      for (const [tag, line] of Object.entries(level.tagHints ?? {})) {
        expect(tags, tag).toContain(tag);
        expect(line.split(/\s+/).length, line).toBeLessThanOrEqual(12);
      }
    }
  });
});
