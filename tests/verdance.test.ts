/**
 * VERDANCE (World 3): its levels, its new trick (Cube Bots that pop into
 * Cubelets), its secret, its story, its shop parts, and the trail that
 * leads into it from Frostline.
 */
import { describe, expect, it } from 'vitest';
import type { Enemy, Level } from '../src/data/types';
import { SHIELD_CORES } from '../src/data/cores';
import { MEMORY_CHIPS, chipsInLevel } from '../src/data/memoryChips';
import { AVATARS } from '../src/data/names';
import { TAIL_GUNS } from '../src/data/tailGuns';
import { WINGBOTS } from '../src/data/wingbots';
import { BOSSES, ENEMIES, LEVELS, STORY, WORLDS, WORLD_MODULES } from '../src/data/worlds';
import { GROUND_SPEED, pathOffset } from '../src/systems/paths';
import { newProfile, type Progress } from '../src/systems/save';
import { CATALOG, makeSaveCode, readSaveCode } from '../src/systems/saveCode';
import { isSecretLevel, newlyFoundSecrets, secretSource } from '../src/systems/secrets';
import { SPLIT_GAP, splitCenter, splitPieces, splitRobotId } from '../src/systems/split';
import { MAX_WORDS, wordCount } from '../src/systems/story';
import { isLevelOpen, isWorldFinale, nextLevel, openLevels } from '../src/systems/unlocks';

const level = (id: string): Level => {
  const found = LEVELS.find((l) => l.id === id);
  if (!found) throw new Error(`No level ${id}`);
  return found;
};
const enemy = (id: string): Enemy => {
  const found = ENEMIES.find((e) => e.id === id);
  if (!found) throw new Error(`No robot ${id}`);
  return found;
};
const progress = (levelsDone: string[], levelsOpen: string[] = []): Progress => ({ levelsDone, levelsOpen, secretsFound: [], memoryChips: [] });

const RUSTFALL = ['rustfall-1', 'rustfall-2', 'rustfall-3', 'rustfall-4'];
const FROSTLINE = ['frostline-1', 'frostline-2', 'frostline-3', 'frostline-4'];
const VERDANCE = ['verdance-1', 'verdance-2', 'verdance-3', 'verdance-4'];
const verdance = WORLD_MODULES.find((m) => m.world.id === 'verdance')!;

/** All of a robot's armor, counting the pieces it pops into (a Cube Bot is really 1 + 4 robots). */
function fullArmor(id: string): number {
  const kind = enemy(id);
  if (!kind.split) return kind.armor;
  return kind.armor + kind.split.count * fullArmor(kind.split.enemy);
}

/** How much robot armor a level sends per minute: a rough "how hard is it" number. */
function armorPerMinute(l: Level): number {
  const total = l.waves.reduce((sum, w) => sum + w.count * (w.mirror ? 2 : 1) * fullArmor(w.enemy), 0);
  return (total / l.lengthSecs) * 60;
}

describe('Verdance, World 3', () => {
  it('comes right after Frostline', () => {
    expect(WORLDS.map((w) => w.id).slice(0, 3)).toEqual(['rustfall', 'frostline', 'verdance']);
  });

  it('has four levels on the trail and one secret level', () => {
    expect(verdance.world.levels).toEqual(VERDANCE);
    expect(verdance.world.secretLevels).toEqual(['verdance-grotto']);
  });

  it('builds up like the others: Big Snip in level 3, the Logger Walker in level 4', () => {
    expect(level('verdance-1').boss).toBeUndefined();
    expect(level('verdance-2').boss).toBeUndefined();
    expect(level('verdance-3').boss).toBe('verdance-big-snip');
    expect(level('verdance-4').boss).toBe('verdance-logger-walker');
    expect(BOSSES.find((b) => b.id === 'verdance-logger-walker')?.name).toBe('Logger Walker');
  });

  it('gives the Logger Walker three phases, each with its own pose', () => {
    const walker = BOSSES.find((b) => b.id === 'verdance-logger-walker')!;
    expect(walker.phases.map((p) => p.sprite)).toEqual([
      'boss-verdance-logger-walker',
      'boss-verdance-logger-walker-attack',
      'boss-verdance-logger-walker-damaged',
    ]);
  });

  it('has Big Snip make Cube Bots in its second phase', () => {
    const snip = BOSSES.find((b) => b.id === 'verdance-big-snip')!;
    expect(snip.phases).toHaveLength(2);
    const summons = snip.phases[1].attacks.filter((a) => a.kind === 'summon');
    expect(summons.some((a) => a.kind === 'summon' && a.enemy === 'verdance-cube')).toBe(true);
  });

  it('is a little harder than Frostline, level for level (but not a LOT harder)', () => {
    VERDANCE.forEach((id, i) => {
      const now = armorPerMinute(level(id));
      const before = armorPerMinute(level(FROSTLINE[i]));
      expect(now, id).toBeGreaterThanOrEqual(before);
      expect(now, id).toBeLessThanOrEqual(before * 1.3);
    });
  });

  it('only uses Verdance robots (Glowcap Grotto borrows Rustfall Glints on purpose)', () => {
    for (const l of verdance.levels) {
      for (const w of l.waves) {
        const ok = w.enemy.startsWith('verdance-') || (l.id === 'verdance-grotto' && w.enemy === 'rustfall-glint');
        expect(ok, `${l.id}: ${w.enemy}`).toBe(true);
      }
    }
  });

  it('has a checkpoint right before each boss', () => {
    for (const id of ['verdance-3', 'verdance-4']) {
      const l = level(id);
      expect(l.checkpoints[l.checkpoints.length - 1], id).toBe(l.lengthSecs - 1);
    }
  });

  it('introduces the Cube Bot in level 1 with a droid hint', () => {
    const l = level('verdance-1');
    const first = l.waves.find((w) => w.tag === 'first-cube');
    expect(first?.enemy).toBe('verdance-cube');
    const hint = l.tagHints?.['first-cube'];
    expect(hint).toBeDefined();
    expect(wordCount(hint!)).toBeLessThanOrEqual(MAX_WORDS);
  });
});

describe('the new trick: Cube Bots pop into Cubelets', () => {
  it('splits a Cube Bot into four Cubelets that never shoot', () => {
    expect(enemy('verdance-cube').split).toEqual({ enemy: 'verdance-cubelet', count: 4 });
    const cubelet = enemy('verdance-cubelet');
    expect(cubelet.attack.kind).toBe('none');
    expect(cubelet.armor).toBe(1);
  });

  it("doesn't let a Cubelet split again (no robots forever!)", () => {
    expect(enemy('verdance-cubelet').split).toBeUndefined();
  });

  it('only splits into robots that exist', () => {
    for (const e of ENEMIES) if (e.split) expect(ENEMIES.some((x) => x.id === e.split!.enemy), e.id).toBe(true);
  });

  it('sends half the pieces left and half right, in rows', () => {
    const pieces = splitPieces(4);
    expect(pieces.map((p) => p.side)).toEqual([-1, 1, -1, 1]);
    expect(pieces.map((p) => p.x)).toEqual([-SPLIT_GAP, SPLIT_GAP, -SPLIT_GAP, SPLIT_GAP]);
    expect(pieces[0].y).toBeLessThan(pieces[2].y); // top row, then the low row
    expect(pieces[0].y).toBe(-pieces[2].y); // around the old robot's middle
  });

  it('never stacks two pieces on the same spot', () => {
    for (const count of [1, 2, 3, 4, 5, 6]) {
      const spots = splitPieces(count).map((p) => `${p.x},${p.y}`);
      expect(new Set(spots).size, `count ${count}`).toBe(count);
    }
  });

  it('pops the pieces out ON the screen, even if the Cube Bot was scrapped just above it', () => {
    expect(splitCenter(300, 500, 4, 768)).toEqual({ x: 300, y: 500 }); // on the screen: right where it was
    for (const [x, y] of [[300, -60], [5, 400], [760, -10]]) {
      const middle = splitCenter(x, y, 4, 768);
      for (const p of splitPieces(4)) {
        const px = middle.x + p.x;
        const py = middle.y + p.y;
        expect(px > 0 && px < 768 && py > 0, `from ${x},${y}: piece at ${px},${py}`).toBe(true);
      }
    }
  });

  it('names each piece after its parent, the same on both iPads in co-op', () => {
    expect(splitRobotId('w3.0.2', 0)).toBe('w3.0.2>0');
    expect(splitRobotId('w3.0.2', 3)).toBe('w3.0.2>3');
    const ids = splitPieces(4).map((p) => splitRobotId('w3.0.2', p.n));
    expect(new Set(ids).size).toBe(4);
  });
});

describe('the Verdance secret: the Seed Snatchers', () => {
  const gorge = level('verdance-2');
  const secret = gorge.secrets![0];
  const snatcherWaves = gorge.waves.filter((w) => w.tag);
  const snatcher = enemy('verdance-snatcher');

  it('needs all three seed thieves', () => {
    expect(secret.kind).toBe('destroyTagged');
    expect(secret.tags).toEqual(['seed-1', 'seed-2', 'seed-3']);
  });

  it('puts each thief in exactly one wave: one robot, not mirrored', () => {
    for (const tag of secret.tags) {
      const waves = gorge.waves.filter((w) => w.tag === tag);
      expect(waves, tag).toHaveLength(1);
      expect(waves[0].enemy).toBe('verdance-snatcher');
      expect(waves[0].count).toBe(1);
      expect(waves[0].mirror ?? false).toBe(false);
    }
    expect(snatcherWaves).toHaveLength(3);
  });

  it('sneaks them up from BEHIND: they start below the screen and run up it', () => {
    for (const w of snatcherWaves) {
      expect(w.y ?? 0, w.tag).toBeGreaterThan(1024);
      expect(w.path).toBe('ground');
    }
    expect(snatcher.ground).toBe(true);
    expect(snatcher.speed + GROUND_SPEED).toBeLessThan(0); // faster than the ground scrolls down
    const later = pathOffset('ground', 2, { speed: snatcher.speed, wobble: snatcher.wobble, side: 1 });
    expect(later.y).toBeLessThan(0); // two seconds later it is higher up the screen
  });

  it('never shoots (it just runs away with the seed)', () => {
    expect(snatcher.attack.kind).toBe('none');
  });

  it('is a different kind of secret from Rustfall and Frostline', () => {
    const others = [...level('rustfall-2').waves, ...level('frostline-2').waves].filter((w) => w.tag);
    expect(snatcherWaves.some((w) => others.some((o) => o.enemy === w.enemy))).toBe(false);
    for (const o of others) expect(o.y ?? 0, o.tag).toBeLessThanOrEqual(1024); // nobody else comes from behind
  });

  it('has a short droid hint for every thief, and a clue in the story', () => {
    for (const tag of secret.tags) {
      const hint = gorge.tagHints?.[tag];
      expect(hint, tag).toBeDefined();
      expect(wordCount(hint!), hint).toBeLessThanOrEqual(MAX_WORDS);
    }
    for (const hint of Object.values(secret.hint ?? {})) expect(wordCount(hint), hint).toBeLessThanOrEqual(MAX_WORDS);
    const before = STORY.find((s) => s.id === gorge.story?.before)!;
    expect(before.lines.some((l) => /behind/i.test(l.text))).toBe(true);
  });

  it('is found once all three are scrapped, and only then', () => {
    expect(newlyFoundSecrets(gorge.secrets, ['seed-1', 'seed-2'], [])).toEqual([]);
    expect(newlyFoundSecrets(gorge.secrets, ['seed-3', 'seed-1', 'seed-2'], [])).toEqual([secret]);
  });

  it('opens Glowcap Grotto, a short double-scrap secret level of Verdance', () => {
    expect(secret.destination).toBe('verdance-grotto');
    expect(isSecretLevel('verdance-grotto', WORLDS)).toBe(true);
    expect(secretSource('verdance-grotto', LEVELS)?.level.id).toBe('verdance-2');
    const grotto = level('verdance-grotto');
    expect(grotto.scrapBonus).toBe(2);
    expect(grotto.lengthSecs).toBeLessThanOrEqual(90);
  });

  it('keeps Glowcap Grotto off the trail until it is found', () => {
    const all = [...RUSTFALL, ...FROSTLINE, ...VERDANCE];
    expect(openLevels(progress(all), WORLDS)).not.toContain('verdance-grotto');
    expect(openLevels(progress(all, ['verdance-grotto']), WORLDS)).toContain('verdance-grotto');
  });
});

describe('the trail into Verdance', () => {
  it("stays closed until Frostline's boss is beaten", () => {
    expect(isLevelOpen(progress([]), WORLDS, 'verdance-1')).toBe(false);
    expect(isLevelOpen(progress([...RUSTFALL, 'frostline-1', 'frostline-2', 'frostline-3']), WORLDS, 'verdance-1')).toBe(false);
  });

  it('opens Verdance 1 (and only Verdance 1) when the Ice Fortress is cleared', () => {
    const open = openLevels(progress([...RUSTFALL, ...FROSTLINE]), WORLDS);
    expect(open).toContain('verdance-1');
    expect(open).not.toContain('verdance-2');
  });

  it('opens the next Verdance level as each one is cleared', () => {
    const done = [...RUSTFALL, ...FROSTLINE];
    expect(isLevelOpen(progress([...done, 'verdance-1']), WORLDS, 'verdance-2')).toBe(true);
    expect(isLevelOpen(progress([...done, 'verdance-1', 'verdance-2', 'verdance-3']), WORLDS, 'verdance-4')).toBe(true);
  });

  it("sends the Next level button from Frostline's boss to Verdance", () => {
    expect(nextLevel('frostline-4', WORLDS)).toBe('verdance-1');
    expect(nextLevel('verdance-1', WORLDS)).toBe('verdance-2');
    expect(nextLevel('verdance-4', WORLDS)).toBe(WORLDS[3]?.levels[0] ?? null); // world 4, once it exists
    expect(nextLevel('verdance-grotto', WORLDS)).toBeNull(); // secret levels aren't on the trail
  });

  it('knows Verdance 4 finishes the world', () => {
    expect(isWorldFinale('verdance-4', WORLDS)).toBe(true);
    expect(isWorldFinale('verdance-3', WORLDS)).toBe(false);
  });
});

describe('Chapter 3: Verdance', () => {
  const chapter3 = STORY.filter((s) => s.chapter === 'Chapter 3: Verdance');

  it('has a scene before and after every Verdance level', () => {
    for (const l of verdance.levels) {
      for (const id of [l.story?.before, l.story?.after]) {
        const scene = STORY.find((s) => s.id === id);
        expect(scene?.chapter, `${l.id}: ${id}`).toBe('Chapter 3: Verdance');
      }
    }
  });

  it(`keeps every line to ${MAX_WORDS} words or fewer`, () => {
    for (const scene of chapter3) for (const line of scene.lines) expect(wordCount(line.text), line.text).toBeLessThanOrEqual(MAX_WORDS);
    for (const l of verdance.levels) {
      for (const text of [l.intro, l.clearLine]) if (text) expect(wordCount(text), text).toBeLessThanOrEqual(MAX_WORDS);
    }
    for (const b of BOSSES.filter((x) => x.id.startsWith('verdance-'))) {
      expect(wordCount(b.intro), b.intro).toBeLessThanOrEqual(MAX_WORDS);
      for (const p of b.phases) if (p.line) expect(wordCount(p.line), p.line).toBeLessThanOrEqual(MAX_WORDS);
    }
  });

  it('only lets the heroes and Emperor Null talk (robots are just the enemies)', () => {
    const cast = new Set(['pilot', 'droid', 'mentor', 'null']);
    for (const scene of chapter3) for (const line of scene.lines) expect(cast.has(line.who), `${scene.id}: ${line.who}`).toBe(true);
  });

  it('ends with an ending card', () => {
    expect(STORY.find((s) => s.id === 'verdance-4-after')?.ending).toMatch(/^End of Chapter 3/);
  });
});

describe('the Verdance shop parts', () => {
  const find = <T extends { id: string }>(list: T[], id: string) => list.find((p) => p.id === id)!;
  const spitter = find(TAIL_GUNS, 'tail.seed-spitter');
  const bark = find(SHIELD_CORES, 'shield.bark-shield');
  const bumble = find(WINGBOTS, 'wing.bumble-bot');

  it('come after every older part in their lists (save codes number parts by place)', () => {
    // An older part is one you can buy without visiting Verdance or any later world
    // (Supernova parts come later, and so does the Snow Globe: the depth pass added it to Frostline's shop)
    const ADDED_LATER = ['shield.snow-globe'];
    const older = (p: { id?: string; unlock?: { kind: string; level?: string } }) =>
      !ADDED_LATER.includes(p.id ?? '') && (!p.unlock || p.unlock.kind === 'start' || /^(rustfall|frostline)-/.test(p.unlock.level ?? ''));
    for (const [list, part] of [[TAIL_GUNS, spitter], [SHIELD_CORES, bark], [WINGBOTS, bumble]] as const) {
      const at = (list as { id: string }[]).indexOf(part);
      (list as Parameters<typeof older>[0][]).forEach((p, i) => {
        if (older(p)) expect(i, (p as { id: string }).id).toBeLessThan(at);
      });
    }
  });

  it('are unlocked by clearing Verdance levels (the Bumble Bot by the secret)', () => {
    expect(spitter.unlock).toEqual({ kind: 'level', level: 'verdance-1' });
    expect(bark.unlock).toEqual({ kind: 'level', level: 'verdance-3' });
    expect(bumble.unlock).toEqual({ kind: 'level', level: 'verdance-grotto' });
  });

  it('gives the Seed Spitter 11 power levels in both modes', () => {
    expect(spitter.modes.map((m) => m.label)).toEqual(['Back', 'Sides']);
    for (const mode of spitter.modes) expect(mode.levels, mode.label).toHaveLength(11);
  });

  it('makes the Bark Shield tougher than the Hubcap, for the same energy a second', () => {
    const hubcap = find(SHIELD_CORES, 'shield.hubcap');
    expect(bark.capacity).toBeGreaterThan(hubcap.capacity);
    expect(bark.price).toBeGreaterThan(hubcap.price);
    expect(bark.rechargePerSec * bark.energyPerPoint).toBe(hubcap.rechargePerSec * hubcap.energyPerPoint);
  });
});

describe('Memory Chips 4 to 7', () => {
  it('follow on from the Rustfall chips, in order', () => {
    expect(MEMORY_CHIPS.map((c) => c.id).slice(0, 7)).toEqual(['chip-1', 'chip-2', 'chip-3', 'chip-4', 'chip-5', 'chip-6', 'chip-7']);
  });

  it('hide chips 4 and 5 in Frostline, and 6 and 7 in Verdance', () => {
    expect(MEMORY_CHIPS[3].levelId.startsWith('frostline-')).toBe(true);
    expect(MEMORY_CHIPS[4].levelId.startsWith('frostline-')).toBe(true);
    expect(chipsInLevel('verdance-3').map((c) => c.id)).toEqual(['chip-6']);
    expect(chipsInLevel('verdance-grotto').map((c) => c.id)).toEqual(['chip-7']);
  });

  it('tell how NUL-1 renamed himself NULL', () => {
    const lines = MEMORY_CHIPS[6].scene.lines.map((l) => l.text).join(' ');
    expect(lines).toMatch(/CALL ME NULL/);
  });
});

describe('save codes with Verdance', () => {
  it('number Verdance after Frostline', () => {
    expect(CATALOG.levels.slice(10, 15)).toEqual([...VERDANCE, 'verdance-grotto']);
    expect(CATALOG.secrets[2]).toBe('verdance-2-seeds');
    expect(CATALOG.chips.slice(3, 7)).toEqual(['chip-4', 'chip-5', 'chip-6', 'chip-7']);
  });

  it('still fit every list in its bits', () => {
    for (const list of [CATALOG.noses, CATALOG.tails, CATALOG.shields, CATALOG.powers, CATALOG.wings]) expect(list.length).toBeLessThan(32);
    expect(CATALOG.levels.length).toBeLessThan(128);
    expect(CATALOG.secrets.length).toBeLessThan(64);
    expect(CATALOG.chips.length).toBeLessThan(64);
  });

  it('bring back Verdance progress, the grotto, the new parts and the chips', () => {
    const p = newProfile(1, 'Leafy', AVATARS[0], 'cadet');
    p.campaign.levelsDone = [...RUSTFALL, ...FROSTLINE, 'verdance-1', 'verdance-2'];
    p.campaign.secretsFound = ['verdance-2-seeds'];
    p.campaign.memoryChips = ['chip-6', 'chip-7'];
    p.loadout.tail = 'tail.seed-spitter';
    p.loadout.shield = 'shield.bark-shield';
    const back = readSaveCode(makeSaveCode(p), 1);
    expect(back.ok).toBe(true);
    if (!back.ok) return;
    expect(back.profile.campaign.levelsDone).toEqual(p.campaign.levelsDone);
    expect(back.profile.campaign.levelsOpen).toContain('verdance-grotto');
    expect(back.profile.campaign.memoryChips).toEqual(['chip-6', 'chip-7']);
    expect(back.profile.loadout.tail).toBe('tail.seed-spitter');
    expect(back.profile.loadout.shield).toBe('shield.bark-shield');
    expect(openLevels(back.profile.campaign, WORLDS)).toContain('verdance-3');
  });
});
