/**
 * FROSTLINE (World 2): its levels, its secret, its story, and the trail that
 * leads into it from Rustfall.
 */
import { describe, expect, it } from 'vitest';
import type { Level } from '../src/data/types';
import { AVATARS } from '../src/data/names';
import { BOSSES, ENEMIES, LEVELS, STORY, WORLDS, WORLD_MODULES } from '../src/data/worlds';
import { newProfile, type Progress } from '../src/systems/save';
import { CATALOG, makeSaveCode, readSaveCode } from '../src/systems/saveCode';
import { isSecretLevel, newlyFoundSecrets, secretSource } from '../src/systems/secrets';
import { MAX_WORDS, wordCount } from '../src/systems/story';
import { isLevelOpen, isWorldFinale, nextLevel, openLevels } from '../src/systems/unlocks';

const level = (id: string): Level => {
  const found = LEVELS.find((l) => l.id === id);
  if (!found) throw new Error(`No level ${id}`);
  return found;
};
const progress = (levelsDone: string[], levelsOpen: string[] = []): Progress => ({ levelsDone, levelsOpen, secretsFound: [], memoryChips: [] });

const RUSTFALL = ['rustfall-1', 'rustfall-2', 'rustfall-3', 'rustfall-4'];
const FROSTLINE = ['frostline-1', 'frostline-2', 'frostline-3', 'frostline-4'];
const frostline = WORLD_MODULES.find((m) => m.world.id === 'frostline')!;

/** How much robot armor a level sends per minute: a rough "how hard is it" number. */
function armorPerMinute(l: Level): number {
  const armor = new Map(ENEMIES.map((e) => [e.id, e.armor]));
  const total = l.waves.reduce((sum, w) => sum + w.count * (w.mirror ? 2 : 1) * (armor.get(w.enemy) ?? 0), 0);
  return (total / l.lengthSecs) * 60;
}

describe('Frostline, World 2', () => {
  it('comes right after Rustfall', () => {
    expect(WORLDS.map((w) => w.id).slice(0, 2)).toEqual(['rustfall', 'frostline']);
  });

  it('has four levels on the trail and one secret level', () => {
    expect(frostline.world.levels).toEqual(FROSTLINE);
    expect(frostline.world.secretLevels).toEqual(['frostline-cave']);
  });

  it('builds up like Rustfall: a mini-boss in level 3, the Cryo Sentinel in level 4', () => {
    expect(level('frostline-1').boss).toBeUndefined();
    expect(level('frostline-2').boss).toBeUndefined();
    expect(level('frostline-3').boss).toBe('frostline-blizzard-blower');
    expect(level('frostline-4').boss).toBe('frostline-cryo-sentinel');
    expect(BOSSES.find((b) => b.id === 'frostline-cryo-sentinel')?.name).toBe('Cryo Sentinel');
  });

  it('gives the Cryo Sentinel three phases, each with its own pose', () => {
    const sentinel = BOSSES.find((b) => b.id === 'frostline-cryo-sentinel')!;
    expect(sentinel.phases.map((p) => p.sprite)).toEqual([
      'boss-frostline-cryo-sentinel',
      'boss-frostline-cryo-sentinel-attack',
      'boss-frostline-cryo-sentinel-damaged',
    ]);
  });

  it("has a Blizzard Blower whose wind pushes you away (negative pull)", () => {
    const blower = BOSSES.find((b) => b.id === 'frostline-blizzard-blower')!;
    for (const phase of blower.phases) expect(phase.pull ?? 0).toBeLessThan(0);
  });

  it('is a bit harder than Rustfall, level for level', () => {
    FROSTLINE.forEach((id, i) => {
      expect(armorPerMinute(level(id)), id).toBeGreaterThanOrEqual(armorPerMinute(level(RUSTFALL[i])));
    });
  });

  it('only uses Frostline robots (the Crystal Cave borrows Rustfall Glints on purpose)', () => {
    for (const l of frostline.levels) {
      for (const w of l.waves) {
        const ok = w.enemy.startsWith('frostline-') || (l.id === 'frostline-cave' && w.enemy === 'rustfall-glint');
        expect(ok, `${l.id}: ${w.enemy}`).toBe(true);
      }
    }
  });

  it('has a checkpoint right before each boss', () => {
    for (const id of ['frostline-3', 'frostline-4']) {
      const l = level(id);
      expect(l.checkpoints[l.checkpoints.length - 1], id).toBe(l.lengthSecs - 1);
    }
  });
});

describe('the Frostline secret: the Signal Jammers', () => {
  const lake = level('frostline-2');
  const secret = lake.secrets![0];
  const jammerWaves = lake.waves.filter((w) => w.tag);

  it('needs all four jammers', () => {
    expect(secret.kind).toBe('destroyTagged');
    expect(secret.tags).toEqual(['jammer-1', 'jammer-2', 'jammer-3', 'jammer-4']);
  });

  it('puts each jammer in exactly one wave: one tower, not mirrored', () => {
    for (const tag of secret.tags) {
      const waves = lake.waves.filter((w) => w.tag === tag);
      expect(waves, tag).toHaveLength(1);
      expect(waves[0].enemy).toBe('frostline-jammer');
      expect(waves[0].count).toBe(1);
      expect(waves[0].mirror ?? false).toBe(false);
    }
    expect(jammerWaves).toHaveLength(4);
  });

  it('hides the jammers at the edges of the screen, as ground robots that never shoot', () => {
    for (const w of jammerWaves) expect(w.x < 120 || w.x > 768 - 120, `${w.tag} at x ${w.x}`).toBe(true);
    const jammer = ENEMIES.find((e) => e.id === 'frostline-jammer')!;
    expect(jammer.ground).toBe(true);
    expect(jammer.attack.kind).toBe('none');
  });

  it('is a different kind of secret from Rustfall (towers at the edges, not shiny drones)', () => {
    const glintWaves = level('rustfall-2').waves.filter((w) => w.tag);
    expect(jammerWaves.some((w) => glintWaves.some((g) => g.enemy === w.enemy))).toBe(false);
  });

  it('has a short droid hint for every jammer, and a clue in the story', () => {
    for (const tag of secret.tags) {
      const hint = lake.tagHints?.[tag];
      expect(hint, tag).toBeDefined();
      expect(wordCount(hint!), hint).toBeLessThanOrEqual(MAX_WORDS);
    }
    const before = STORY.find((s) => s.id === lake.story?.before)!;
    expect(before.lines.some((l) => /jamming/i.test(l.text))).toBe(true);
  });

  it('is found once all four are scrapped, and only then', () => {
    expect(newlyFoundSecrets(lake.secrets, ['jammer-1', 'jammer-2', 'jammer-3'], [])).toEqual([]);
    expect(newlyFoundSecrets(lake.secrets, ['jammer-4', 'jammer-2', 'jammer-1', 'jammer-3'], [])).toEqual([secret]);
  });

  it('opens the Crystal Cave, a short double-scrap secret level of Frostline', () => {
    expect(secret.destination).toBe('frostline-cave');
    expect(isSecretLevel('frostline-cave', WORLDS)).toBe(true);
    expect(secretSource('frostline-cave', LEVELS)?.level.id).toBe('frostline-2');
    const cave = level('frostline-cave');
    expect(cave.scrapBonus).toBe(2);
    expect(cave.lengthSecs).toBeLessThanOrEqual(90);
  });

  it('keeps the Crystal Cave off the trail until it is found', () => {
    const all = [...RUSTFALL, ...FROSTLINE];
    expect(openLevels(progress(all), WORLDS)).not.toContain('frostline-cave');
    expect(openLevels(progress(all, ['frostline-cave']), WORLDS)).toContain('frostline-cave');
  });
});

describe('the trail into Frostline', () => {
  it("is closed to a brand-new pilot", () => {
    expect(isLevelOpen(progress([]), WORLDS, 'frostline-1')).toBe(false);
  });

  it("stays closed until Rustfall's boss is beaten", () => {
    expect(isLevelOpen(progress(['rustfall-1', 'rustfall-2', 'rustfall-3']), WORLDS, 'frostline-1')).toBe(false);
  });

  it("opens Frostline 1 (and only Frostline 1) when Scrapjaw's Den is cleared", () => {
    const open = openLevels(progress(RUSTFALL), WORLDS);
    expect(open).toContain('frostline-1');
    expect(open).not.toContain('frostline-2');
  });

  it('opens the next Frostline level as each one is cleared', () => {
    expect(isLevelOpen(progress([...RUSTFALL, 'frostline-1']), WORLDS, 'frostline-2')).toBe(true);
    expect(isLevelOpen(progress([...RUSTFALL, 'frostline-1', 'frostline-2', 'frostline-3']), WORLDS, 'frostline-4')).toBe(true);
  });

  it("sends the Next level button from Rustfall's boss to Frostline", () => {
    expect(nextLevel('rustfall-4', WORLDS)).toBe('frostline-1');
    expect(nextLevel('frostline-1', WORLDS)).toBe('frostline-2');
    expect(nextLevel('frostline-4', WORLDS)).toBe(WORLDS[2]?.levels[0] ?? null); // world 3, once it exists
    expect(nextLevel('rustfall-vault', WORLDS)).toBeNull(); // secret levels aren't on the trail
    expect(nextLevel('frostline-cave', WORLDS)).toBeNull();
  });

  it('knows Frostline 4 finishes the world', () => {
    expect(isWorldFinale('frostline-4', WORLDS)).toBe(true);
    expect(isWorldFinale('frostline-3', WORLDS)).toBe(false);
  });
});

describe('Chapter 2: Frostline', () => {
  const chapter2 = STORY.filter((s) => s.chapter === 'Chapter 2: Frostline');

  it('has a scene before and after every Frostline level', () => {
    for (const l of frostline.levels) {
      for (const id of [l.story?.before, l.story?.after]) {
        const scene = STORY.find((s) => s.id === id);
        expect(scene?.chapter, `${l.id}: ${id}`).toBe('Chapter 2: Frostline');
      }
    }
  });

  it(`keeps every line to ${MAX_WORDS} words or fewer`, () => {
    for (const scene of chapter2) for (const line of scene.lines) expect(wordCount(line.text), line.text).toBeLessThanOrEqual(MAX_WORDS);
  });

  it('only lets the heroes and Emperor Null talk (robots are just the enemies)', () => {
    const cast = new Set(['pilot', 'droid', 'mentor', 'null']);
    for (const scene of chapter2) for (const line of scene.lines) expect(cast.has(line.who), `${scene.id}: ${line.who}`).toBe(true);
  });

  it("follows on from Rustfall: Chapter 1's last scene points to Frostline", () => {
    const end = STORY.find((s) => s.id === 'rustfall-4-after')!;
    expect(end.ending).toMatch(/Frostline/);
  });

  it('ends with an ending card', () => {
    expect(STORY.find((s) => s.id === 'frostline-4-after')?.ending).toMatch(/^End of Chapter 2/);
  });
});

describe('save codes with Frostline', () => {
  it('number Frostline after Rustfall', () => {
    expect(CATALOG.levels.slice(5, 10)).toEqual([...FROSTLINE, 'frostline-cave']);
    expect(CATALOG.secrets[1]).toBe('frostline-2-jammers');
  });

  it('bring back Frostline progress and the Crystal Cave', () => {
    const p = newProfile(1, 'Frosty', AVATARS[0], 'cadet');
    p.campaign.levelsDone = [...RUSTFALL, 'frostline-1', 'frostline-2'];
    p.campaign.secretsFound = ['frostline-2-jammers'];
    const back = readSaveCode(makeSaveCode(p), 1);
    expect(back.ok).toBe(true);
    if (!back.ok) return;
    expect(back.profile.campaign.levelsDone).toEqual(p.campaign.levelsDone);
    expect(back.profile.campaign.levelsOpen).toContain('frostline-cave');
    expect(openLevels(back.profile.campaign, WORLDS)).toContain('frostline-3');
  });
});
