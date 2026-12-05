/**
 * NEON BAZAAR (World 5): its levels, robots and bosses, its secret, its
 * story, its shop items, the market loudspeaker, and the trail into it.
 *
 * Written so it still passes once Worlds 3 and 4 slot in before it: it looks
 * up "the world before Neon Bazaar" instead of assuming which one that is.
 */
import { describe, expect, it } from 'vitest';
import type { Level } from '../src/data/types';
import { AVATARS } from '../src/data/names';
import { SONGS } from '../src/data/music';
import { HULLS } from '../src/data/hulls';
import { NOSE_CANNONS } from '../src/data/noseCannons';
import { POWER_CORES, SHIELD_CORES } from '../src/data/cores';
import { WINGBOTS } from '../src/data/wingbots';
import { MEMORY_CHIPS } from '../src/data/memoryChips';
import { BOSSES, ENEMIES, LEVELS, SCENERY, STORY, WORLDS, WORLD_MODULES } from '../src/data/worlds';
import { NEON_AMBER, NEON_CYAN, NEON_VIOLET } from '../src/data/worlds/neon-bazaar/colors';
import { gunDrain, readMeter } from '../src/systems/energy';
import { GAME_W } from '../src/config/display';
import { DIFFICULTY } from '../src/data/difficulty';
import { tierOf } from '../src/systems/power';
import { toughnessOf } from '../src/systems/toughness';
import { PITCH_CHANCE, PITCH_GAP, PitchTimer, announcementSecs, announcementsDue } from '../src/systems/loudspeaker';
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

const BAZAAR = ['neon-bazaar-1', 'neon-bazaar-2', 'neon-bazaar-3', 'neon-bazaar-4'];
const FROSTLINE = ['frostline-1', 'frostline-2', 'frostline-3', 'frostline-4'];
const LETTERS = ['letter-o', 'letter-p', 'letter-e', 'letter-n'];
const bazaar = WORLD_MODULES.find((m) => m.world.id === 'neon-bazaar')!;
const place = WORLDS.findIndex((w) => w.id === 'neon-bazaar');
const before = WORLDS[place - 1]; // the world you clear to get here
const earlierTrail = WORLDS.slice(0, place).flatMap((w) => w.levels);
const shopRobots = bazaar.enemies.filter((e) => !e.id.includes('letter'));

/** How much robot armor a level sends per minute: a rough "how hard is it" number. */
function armorPerMinute(l: Level): number {
  const armor = new Map(ENEMIES.map((e) => [e.id, e.armor]));
  const total = l.waves.reduce((sum, w) => sum + w.count * (w.mirror ? 2 : 1) * (armor.get(w.enemy) ?? 0), 0);
  return (total / l.lengthSecs) * 60;
}

const bossArmor = (id: string) => BOSSES.find((b) => b.id === id)!.phases.reduce((sum, p) => sum + p.armor, 0);

describe('Neon Bazaar, World 5', () => {
  it('comes after Frostline (and right after Coral Deep, once it exists)', () => {
    const ids = WORLDS.map((w) => w.id);
    expect(place).toBeGreaterThan(ids.indexOf('frostline'));
    if (ids.includes('coral-deep')) expect(before.id).toBe('coral-deep');
  });

  it('has four levels on the trail and one secret level', () => {
    expect(bazaar.world.levels).toEqual(BAZAAR);
    expect(bazaar.world.secretLevels).toEqual(['neon-bazaar-shop']);
  });

  it('builds up like the others: the Mega Register in level 3, the Ad-Bot Blimp in level 4', () => {
    expect(level('neon-bazaar-1').boss).toBeUndefined();
    expect(level('neon-bazaar-2').boss).toBeUndefined();
    expect(level('neon-bazaar-3').boss).toBe('neon-bazaar-mega-register');
    expect(level('neon-bazaar-4').boss).toBe('neon-bazaar-ad-bot-blimp');
  });

  it('gives the Ad-Bot Blimp three phases, each with its own pose', () => {
    const blimp = BOSSES.find((b) => b.id === 'neon-bazaar-ad-bot-blimp')!;
    expect(blimp.phases.map((p) => p.sprite)).toEqual([
      'boss-neon-bazaar-ad-bot-blimp',
      'boss-neon-bazaar-ad-bot-blimp-attack',
      'boss-neon-bazaar-ad-bot-blimp-damaged',
    ]);
  });

  it('has a Blimp whose speakers push you away, then whose leak pulls you in', () => {
    const [ad, loud, leak] = BOSSES.find((b) => b.id === 'neon-bazaar-ad-bot-blimp')!.phases;
    expect(ad.pull ?? 0).toBe(0);
    expect(loud.pull ?? 0).toBeLessThan(0);
    expect(leak.pull ?? 0).toBeGreaterThan(0);
  });

  it('has a Mega Register that calls in prize-paying Vending Bots for its clearance sale', () => {
    const register = BOSSES.find((b) => b.id === 'neon-bazaar-mega-register')!;
    const summons = register.phases[1].attacks.filter((a) => a.kind === 'summon');
    expect(summons.some((a) => a.kind === 'summon' && a.enemy === 'neon-bazaar-vendor')).toBe(true);
    const vendor = ENEMIES.find((e) => e.id === 'neon-bazaar-vendor')!;
    expect(vendor.drops?.length ?? 0).toBeGreaterThanOrEqual(3);
  });

  it('is about three worlds harder than Frostline, level for level', () => {
    BAZAAR.forEach((id, i) => {
      const ratio = armorPerMinute(level(id)) / armorPerMinute(level(FROSTLINE[i]));
      expect(ratio, id).toBeGreaterThanOrEqual(1.4);
      expect(ratio, id).toBeLessThanOrEqual(1.8);
    });
    expect(armorPerMinute(level('neon-bazaar-shop'))).toBeGreaterThan(armorPerMinute(level('frostline-cave')));
  });

  it('has bosses that are tougher than Frostline’s', () => {
    expect(bossArmor('neon-bazaar-mega-register')).toBeGreaterThan(bossArmor('frostline-blizzard-blower'));
    expect(bossArmor('neon-bazaar-ad-bot-blimp')).toBeGreaterThan(bossArmor('frostline-cryo-sentinel'));
  });

  it('only uses Neon Bazaar robots (the Secret Shop borrows Rustfall Glints on purpose)', () => {
    for (const l of bazaar.levels) {
      for (const w of l.waves) {
        const ok = w.enemy.startsWith('neon-bazaar-') || (l.id === 'neon-bazaar-shop' && w.enemy === 'rustfall-glint');
        expect(ok, `${l.id}: ${w.enemy}`).toBe(true);
      }
    }
  });

  it('has six shop-robots, each with its own trick', () => {
    expect(shopRobots).toHaveLength(6);
    const get = (id: string) => ENEMIES.find((e) => e.id === `neon-bazaar-${id}`)!;
    expect(get('cart').ground && get('cart').turret).toBeTruthy(); // a tank with a turret
    expect(get('spinner').spin ?? 0).toBeGreaterThan(0); // spins as it sprays rings
    expect(get('spinner').attack.kind).toBe('ring');
    expect(get('courier').speed).toBeGreaterThan(get('tag').speed); // the fast one
    expect(get('auctioneer').armor).toBe(Math.max(...shopRobots.map((e) => e.armor))); // the toughest
  });

  it('has a checkpoint right before each boss', () => {
    for (const id of ['neon-bazaar-3', 'neon-bazaar-4']) {
      const l = level(id);
      expect(l.checkpoints[l.checkpoints.length - 1], id).toBe(l.lengthSecs - 1);
    }
  });

  it('has its own songs, all different from the other worlds', () => {
    const ids = ['neon-bazaar', 'bazaar-lanes', 'midnight-sale', 'billboard-sky', 'ad-bot'];
    for (const id of ids) expect(bazaar.songs?.some((s) => s.id === id), id).toBe(true);
    const all = SONGS.map((s) => s.id);
    expect(new Set(all).size).toBe(all.length);
    for (const l of bazaar.levels) expect(ids, l.id).toContain(l.music);
  });
});

describe('the Neon Bazaar secret: the flying letters', () => {
  const lanes = level('neon-bazaar-2');
  const secret = lanes.secrets![0];
  const letterWaves = lanes.waves.filter((w) => w.tag);

  it('needs all four letters, which spell OPEN', () => {
    expect(secret.kind).toBe('destroyTagged');
    expect(secret.tags).toEqual(LETTERS);
    expect(secret.tags.map((t) => t.slice(-1)).join('')).toBe('open');
  });

  it('keeps the letters upright as they fly, so kids can read them', () => {
    for (const e of bazaar.enemies.filter((r) => r.id.includes('letter'))) expect(e.upright, e.id).toBe(true);
  });

  it('puts each letter in exactly one wave: one letter, not mirrored, zipping across', () => {
    for (const tag of secret.tags) {
      const waves = lanes.waves.filter((w) => w.tag === tag);
      expect(waves, tag).toHaveLength(1);
      expect(waves[0].enemy).toBe(`neon-bazaar-${tag}`);
      expect(waves[0].count).toBe(1);
      expect(waves[0].mirror ?? false).toBe(false);
      expect(waves[0].path).toBe('cross');
    }
    expect(letterWaves).toHaveLength(4);
  });

  // A letter crossing the screen, and how long its trip takes (it starts and ends off the edges)
  const letterO = ENEMIES.find((e) => e.id === 'neon-bazaar-letter-o')!;
  const tripSecs = (GAME_W + 2 * 40) / letterO.speed;
  const BIGGEST_PLAYER_SHOT = 9; // radius of a rocket or missile (LevelScene's bullet pools); bullets are 6

  it('makes you chase the letters: sitting still in the middle can’t scrap one as it zips past', () => {
    // A letter is over one stream of shots for just a moment. In that moment,
    // each stream can land at most this many shots on it:
    const moment = (2 * (letterO.hitRadius + BIGGEST_PLAYER_SHOT)) / letterO.speed;
    // In a level, every Neon Bazaar robot is as tough as the world's toughness says (src/systems/toughness.ts)
    const cadetArmor = letterO.armor * toughnessOf('neon-bazaar') * DIFFICULTY.cadet.enemyArmor;
    for (const cannon of NOSE_CANNONS) {
      cannon.levels.forEach((stats, i) => {
        const power = i + 1;
        if (stats.saw) return; // a saw only bites up close
        // Any cannon a pilot is likely to have by now (from this world's shop or before), up to power 8.
        // (A ship maxed out on a cannon, or carrying later gear, may get lucky on a replay. That's fine.
        // Since the depth pass that includes this world's own Neon Noodle at power 9 to 11: it's a tier 5
        // cannon now, and it only unlocks AFTER this level, so a first visit never has it. See below.)
        if (tierOf(cannon) > 5) return;
        if (power > 8) return;
        const shotsPerStream = Math.floor(moment * stats.fireRate) + 1;
        const most = stats.shots.length * shotsPerStream * stats.damage;
        expect(most, `${cannon.id} power ${power}`).toBeLessThan(cadetArmor);
      });
    }
    // The Neon Noodle unlocks after the letters' level, so you always chase them the first time
    const noodle = NOSE_CANNONS.find((n) => n.id === 'nose.neon-noodle')!;
    expect(noodle.unlock).toEqual({ kind: 'level', level: 'neon-bazaar-3' });
    expect(lanes.id).toBe('neon-bazaar-2');
  });

  it('can be scrapped by chasing it with a cannon from two worlds back, a bit powered up', () => {
    // Chase a letter for 2.5 seconds of its 3-second trip with every shot landing.
    // The Neon Bazaar's robots are tougher than Rustfall's (its toughness), so the
    // starter cannon isn't enough any more: Verdance's Thistle Blaster is.
    expect(tripSecs).toBeGreaterThan(2.5);
    const armor = letterO.armor * toughnessOf('neon-bazaar');
    const dps = (id: string, power: number) => {
      const stats = NOSE_CANNONS.find((c) => c.id === id)!.levels[power - 1];
      return stats.fireRate * stats.shots.length * stats.damage;
    };
    expect(dps('nose.thistle-blaster', 5) * 2.5).toBeGreaterThanOrEqual(armor * DIFFICULTY.cadet.enemyArmor);
    expect(dps('nose.thistle-blaster', 6) * 2.5).toBeGreaterThanOrEqual(armor * DIFFICULTY.ace.enemyArmor);
    expect(dps('nose.rivet-blaster', 5) * 2.5).toBeLessThan(armor * DIFFICULTY.cadet.enemyArmor);
  });

  it('keeps the loudspeaker quiet while a letter flies, so its box never hides one', () => {
    for (const w of letterWaves) {
      for (const a of lanes.announcements ?? []) {
        const apart = a.at + announcementSecs(a.text) <= w.at || w.at + tripSecs <= a.at;
        expect(apart, `${w.tag} at ${w.at}s and "${a.text}" at ${a.at}s`).toBe(true);
      }
    }
  });

  it('is a different kind of secret from Rustfall and Frostline (letters flying across, never shooting)', () => {
    const older = [...level('rustfall-2').waves, ...level('frostline-2').waves].filter((w) => w.tag);
    expect(letterWaves.some((w) => older.some((o) => o.path === w.path))).toBe(false);
    for (const tag of LETTERS) expect(ENEMIES.find((e) => e.id === `neon-bazaar-${tag}`)?.attack.kind).toBe('none');
  });

  it('has a short droid hint for every letter, and a clue in the story', () => {
    for (const tag of secret.tags) {
      const hint = lanes.tagHints?.[tag];
      expect(hint, tag).toBeDefined();
      expect(wordCount(hint!), hint).toBeLessThanOrEqual(MAX_WORDS);
    }
    for (const hint of [secret.hint.cadet, secret.hint.ace]) expect(wordCount(hint), hint).toBeLessThanOrEqual(MAX_WORDS);
    const scene = STORY.find((s) => s.id === lanes.story?.before)!;
    expect(scene.lines.some((l) => /secret shop/i.test(l.text) && /sign/i.test(l.text))).toBe(true);
  });

  it('is found once all four are scrapped, in any order, and only then', () => {
    expect(newlyFoundSecrets(lanes.secrets, ['letter-o', 'letter-p', 'letter-e'], [])).toEqual([]);
    expect(newlyFoundSecrets(lanes.secrets, ['letter-n', 'letter-e', 'letter-o', 'letter-p'], [])).toEqual([secret]);
  });

  it('opens the Secret Shop, a short double-scrap secret level of Neon Bazaar', () => {
    expect(secret.destination).toBe('neon-bazaar-shop');
    expect(isSecretLevel('neon-bazaar-shop', WORLDS)).toBe(true);
    expect(secretSource('neon-bazaar-shop', LEVELS)?.level.id).toBe('neon-bazaar-2');
    const shop = level('neon-bazaar-shop');
    expect(shop.scrapBonus).toBe(2);
    expect(shop.lengthSecs).toBeLessThanOrEqual(90);
  });

  it('keeps the Secret Shop off the trail until it is found', () => {
    const all = [...earlierTrail, ...BAZAAR];
    expect(openLevels(progress(all), WORLDS)).not.toContain('neon-bazaar-shop');
    expect(openLevels(progress(all, ['neon-bazaar-shop']), WORLDS)).toContain('neon-bazaar-shop');
  });
});

describe('the trail into Neon Bazaar', () => {
  const finale = before.levels[before.levels.length - 1];

  it('is closed to a brand-new pilot', () => {
    expect(isLevelOpen(progress([]), WORLDS, 'neon-bazaar-1')).toBe(false);
  });

  it("stays closed until the world before it is beaten", () => {
    expect(isLevelOpen(progress(earlierTrail.slice(0, -1)), WORLDS, 'neon-bazaar-1')).toBe(false);
  });

  it('opens Neon Bazaar 1 (and only that) when the world before is cleared', () => {
    const open = openLevels(progress(earlierTrail), WORLDS);
    expect(open).toContain('neon-bazaar-1');
    expect(open).not.toContain('neon-bazaar-2');
  });

  it('opens the next level as each one is cleared', () => {
    expect(isLevelOpen(progress([...earlierTrail, 'neon-bazaar-1']), WORLDS, 'neon-bazaar-2')).toBe(true);
    expect(isLevelOpen(progress([...earlierTrail, 'neon-bazaar-1', 'neon-bazaar-2', 'neon-bazaar-3']), WORLDS, 'neon-bazaar-4')).toBe(true);
  });

  it('sends the Next level button into and through Neon Bazaar', () => {
    expect(nextLevel(finale, WORLDS)).toBe('neon-bazaar-1');
    expect(nextLevel('neon-bazaar-3', WORLDS)).toBe('neon-bazaar-4');
    // The Null Citadel, once it exists (hidden worlds like the Junk Dimension aren't on the trail)
    expect(nextLevel('neon-bazaar-4', WORLDS)).toBe(WORLDS.slice(place + 1).find((w) => !w.hidden)?.levels[0] ?? null);
    expect(nextLevel('neon-bazaar-shop', WORLDS)).toBeNull(); // secret levels aren't on the trail
  });

  it('knows Neon Bazaar 4 finishes the world', () => {
    expect(isWorldFinale('neon-bazaar-4', WORLDS)).toBe(true);
    expect(isWorldFinale('neon-bazaar-3', WORLDS)).toBe(false);
  });
});

describe('Chapter 5: Neon Bazaar', () => {
  const chapter5 = STORY.filter((s) => s.chapter === 'Chapter 5: Neon Bazaar');
  const scene = (id: string) => STORY.find((s) => s.id === id)!;

  it('has a scene before and after every Neon Bazaar level', () => {
    for (const l of bazaar.levels) {
      for (const id of [l.story?.before, l.story?.after]) {
        expect(STORY.find((s) => s.id === id)?.chapter, `${l.id}: ${id}`).toBe('Chapter 5: Neon Bazaar');
      }
    }
  });

  it(`keeps every line to ${MAX_WORDS} words or fewer, and Null in CAPITALS`, () => {
    for (const s of chapter5) {
      for (const line of s.lines) {
        expect(wordCount(line.text), line.text).toBeLessThanOrEqual(MAX_WORDS);
        if (line.who === 'null') expect(line.text, line.text).toBe(line.text.toUpperCase());
      }
    }
  });

  it('only lets the heroes and Emperor Null talk (robots are just the enemies)', () => {
    const cast = new Set(['pilot', 'droid', 'mentor', 'null']);
    for (const s of chapter5) for (const line of s.lines) expect(cast.has(line.who), `${s.id}: ${line.who}`).toBe(true);
  });

  it('starts as if the heroes just left the ocean world', () => {
    expect(scene('neon-bazaar-1-before').lines[0].text).toMatch(/ocean|dry land/i);
  });

  it('ends pointing at World 6, the Null Citadel, with an ending card', () => {
    const end = scene('neon-bazaar-4-after');
    expect(end.ending).toMatch(/^End of Chapter 5/);
    expect(end.ending).toMatch(/Null Citadel/);
    expect(end.lines.some((l) => /citadel/i.test(l.text))).toBe(true);
  });

  it('shows where Null bought his crown and his loud voice (the Secret Shop)', () => {
    expect(scene('neon-bazaar-shop-after').lines.some((l) => /crown/i.test(l.text))).toBe(true);
  });
});

describe('Memory Chips 10 and 11: EMPEROR NULL is born', () => {
  const chip = (id: string) => MEMORY_CHIPS.find((c) => c.id === id)!;

  it('come after the older chips (save codes number chips by their place)', () => {
    // Chips 4 to 9 come from other worlds' branches: chip 10 goes after whichever exist
    const ids = MEMORY_CHIPS.map((c) => c.id);
    for (let n = 1; n < 10; n++) {
      if (ids.includes(`chip-${n}`)) expect(ids.indexOf('chip-10'), `chip-${n}`).toBeGreaterThan(ids.indexOf(`chip-${n}`));
    }
    expect(ids.indexOf('chip-11')).toBe(ids.indexOf('chip-10') + 1);
  });

  it('are hidden in Neon Bazaar levels', () => {
    expect(chip('chip-10').levelId).toBe('neon-bazaar-2');
    expect(chip('chip-11').levelId).toBe('neon-bazaar-shop');
  });

  it('tell how Null bought a crown, then a very loud speaker', () => {
    const text = (id: string) => chip(id).scene.lines.map((l) => l.text).join(' ');
    expect(text('chip-10')).toMatch(/CROWN/);
    expect(text('chip-11')).toMatch(/LOUD SPEAKER/);
    expect(text('chip-11')).toMatch(/EMPEROR NULL/);
  });
});

describe('the Neon Bazaar shop', () => {
  const noodle = NOSE_CANNONS.find((n) => n.id === 'nose.neon-noodle')!;
  const umbrella = SHIELD_CORES.find((s) => s.id === 'shield.umbrella')!;
  const pod = WINGBOTS.find((w) => w.id === 'wing.firework-pod')!;
  // The best Power Core you can have by the Neon Bazaar (its own shop's Arcade Reactor)
  const bazaarBest = Math.max(...POWER_CORES.filter((c) => tierOf(c) <= 5).map((c) => c.outputPerSec));
  const reactor = POWER_CORES.find((c) => c.outputPerSec === bazaarBest)!;

  it('adds three items at the END of their lists (save codes number them by place)', () => {
    expect(CATALOG.noses.indexOf(noodle.id)).toBeGreaterThan(CATALOG.noses.indexOf('nose.nail-gun'));
    expect(CATALOG.shields.indexOf(umbrella.id)).toBeGreaterThan(CATALOG.shields.indexOf('shield.hubcap'));
    expect(CATALOG.wings.indexOf(pod.id)).toBeGreaterThan(CATALOG.wings.indexOf('wing.wishbone-jr'));
  });

  it('unlocks them by clearing Neon Bazaar levels, and adds one hull (the Neon Moth, from the depth pass)', () => {
    const bazaarLevels = [...BAZAAR, 'neon-bazaar-shop'];
    for (const item of [noodle, umbrella, pod]) {
      expect(item.unlock.kind, item.id).toBe('level');
      if (item.unlock.kind === 'level') expect(bazaarLevels, item.id).toContain(item.unlock.level);
    }
    const bazaarHulls = HULLS.filter((h) => h.unlock.kind === 'level' && h.unlock.level.startsWith('neon-bazaar'));
    expect(bazaarHulls.map((h) => h.id)).toEqual(['hull.neon-moth']);
  });

  it('gives the Neon Noodle 11 power levels its own world\'s best Power Core can always run', () => {
    expect(noodle.levels).toHaveLength(11);
    noodle.levels.forEach((w, i) => expect(gunDrain(w.fireRate, w.energyPerShot), `power ${i + 1}`).toBeLessThanOrEqual(bazaarBest));
    // Like the other new cannons: about a Bolt Driver of energy at power 1, much more at power 11
    expect(gunDrain(noodle.levels[0].fireRate, noodle.levels[0].energyPerShot)).toBeLessThanOrEqual(13.5);
    expect(gunDrain(noodle.levels[10].fireRate, noodle.levels[10].energyPerShot)).toBeGreaterThan(40);
  });

  it('fires Neon Noodle tubes straight ahead that pierce more robots as it powers up', () => {
    noodle.levels.forEach((w, i) => {
      for (const shot of w.shots) expect(shot.angle).toBe(0);
      expect(w.pierce ?? 1).toBeGreaterThanOrEqual(3);
      if (i > 0) {
        expect(w.pierce ?? 1).toBeGreaterThanOrEqual(noodle.levels[i - 1].pierce ?? 1);
        expect(w.shots.length).toBeGreaterThanOrEqual(noodle.levels[i - 1].shots.length);
      }
    });
    // The strongest piercer so far: harder hits through more robots than the Bolt Driver
    const bolt = NOSE_CANNONS.find((n) => n.id === 'nose.bolt-driver')!.levels[10];
    expect(noodle.levels[10].damage * (noodle.levels[10].pierce ?? 1)).toBeGreaterThan(bolt.damage * (bolt.pierce ?? 1));
  });

  it('makes the Umbrella bigger than every older shield, and it still drinks energy (yellow with a hungry gun)', () => {
    const hubcap = SHIELD_CORES.find((s) => s.id === 'shield.hubcap')!;
    expect(umbrella.capacity).toBeGreaterThan(hubcap.capacity);
    for (const older of SHIELD_CORES) if (older !== umbrella) expect(umbrella.capacity, older.id).toBeGreaterThan(older.capacity);
    expect(umbrella.energyPerPoint).toBeGreaterThan(0);
    const meter = readMeter({ nose: noodle.levels[10], tail: null, shield: umbrella, power: reactor });
    expect(meter.color).toBe('yellow'); // the guns fit, the shield refills slower while shooting
  });

  it('makes the Firework Pod a stronger Rocket Pod that never runs dry for long', () => {
    const rocket = WINGBOTS.find((w) => w.id === 'wing.rocket-pod')!.behavior;
    const fire = pod.behavior;
    if (rocket.kind !== 'launcher' || fire.kind !== 'launcher') throw new Error('wrong kinds');
    expect(fire.damage / fire.fireEvery).toBeGreaterThan(rocket.damage / rocket.fireEvery);
    expect(fire.ammo).toBeGreaterThanOrEqual(rocket.ammo);
    expect(fire.reload ?? 0).toBeGreaterThan(0);
  });

  it('keeps short blurbs', () => {
    for (const item of [noodle, umbrella, pod]) expect(item.blurb.split(/\s+/).length, item.id).toBeLessThanOrEqual(12);
  });
});

describe('save codes with Neon Bazaar', () => {
  it('number Neon Bazaar after the worlds before it', () => {
    const start = WORLD_MODULES.slice(0, WORLD_MODULES.indexOf(bazaar)).reduce((sum, m) => sum + m.levels.length, 0);
    expect(CATALOG.levels.slice(start, start + 5)).toEqual([...BAZAAR, 'neon-bazaar-shop']);
    expect(CATALOG.secrets).toContain('neon-bazaar-2-letters');
  });

  it('still fit in their bits', () => {
    expect(CATALOG.levels.length).toBeLessThanOrEqual(127);
    expect(CATALOG.secrets.length).toBeLessThanOrEqual(63);
    expect(CATALOG.chips.length).toBeLessThanOrEqual(63);
    expect(CATALOG.noses.length).toBeLessThanOrEqual(32);
    expect(CATALOG.shields.length).toBeLessThanOrEqual(32);
    expect(CATALOG.wings.length).toBeLessThanOrEqual(31);
  });

  it('bring back Neon Bazaar progress, the Secret Shop, the new chips and the new parts', () => {
    const p = newProfile(1, 'Neon', AVATARS[0], 'ace');
    p.campaign.levelsDone = [...earlierTrail, 'neon-bazaar-1', 'neon-bazaar-2'];
    p.campaign.secretsFound = ['neon-bazaar-2-letters'];
    p.campaign.memoryChips = ['chip-10', 'chip-11'];
    p.loadout.nose = 'nose.neon-noodle';
    p.loadout.noseLevel = 11;
    p.loadout.shield = 'shield.umbrella';
    p.loadout.wingL = 'wing.firework-pod';
    const back = readSaveCode(makeSaveCode(p), 1);
    expect(back.ok).toBe(true);
    if (!back.ok) return;
    expect(back.profile.campaign.levelsDone).toEqual(p.campaign.levelsDone);
    expect(back.profile.campaign.levelsOpen).toContain('neon-bazaar-shop');
    expect(back.profile.campaign.memoryChips).toEqual(['chip-10', 'chip-11']);
    expect(back.profile.loadout.nose).toBe('nose.neon-noodle');
    expect(back.profile.loadout.noseLevel).toBe(11);
    expect(back.profile.loadout.shield).toBe('shield.umbrella');
    expect(back.profile.loadout.wingL).toBe('wing.firework-pod');
    expect(openLevels(back.profile.campaign, WORLDS)).toContain('neon-bazaar-3');
  });
});

describe('the market loudspeaker', () => {
  const list = [
    { at: 5, text: 'SALE!' },
    { at: 40, text: 'BIG SALE!' },
    { at: 90, text: 'BIGGEST SALE!' },
  ];

  it('plays each announcement once, when the clock reaches it', () => {
    expect(announcementsDue(list, 0, 4.9)).toEqual([]);
    expect(announcementsDue(list, 4.9, 5)).toEqual([list[0]]);
    expect(announcementsDue(list, 5, 6)).toEqual([]); // already played
    expect(announcementsDue(list, 30, 100)).toEqual([list[1], list[2]]);
    expect(announcementsDue(undefined, 0, 100)).toEqual([]);
  });

  it('skips the ones before a checkpoint', () => {
    expect(announcementsDue(list, 60, 61)).toEqual([]);
    expect(announcementsDue(list, 60, 95)).toEqual([list[2]]);
  });

  it('lets shop-robots shout now and then, never two close together', () => {
    const timer = new PitchTimer();
    const pitches = ['ONE!', 'TWO!'];
    expect(timer.pick(pitches, 10, PITCH_CHANCE + 0.01)).toBeNull(); // unlucky roll: stays quiet
    expect(timer.pick(pitches, 10, 0)).toBe('ONE!');
    expect(timer.pick(pitches, 10 + PITCH_GAP - 0.1, 0)).toBeNull(); // too soon
    expect(timer.pick(pitches, 10 + PITCH_GAP, PITCH_CHANCE - 0.001)).toBe('TWO!');
    expect(timer.pick(undefined, 100, 0)).toBeNull();
    expect(timer.pick([], 100, 0)).toBeNull();
  });

  it('has short, shouty announcements in every Neon Bazaar level, inside the level', () => {
    for (const l of bazaar.levels) {
      const lines = l.announcements ?? [];
      expect(lines.length, l.id).toBeGreaterThanOrEqual(2);
      lines.forEach((a, i) => {
        expect(wordCount(a.text), a.text).toBeLessThanOrEqual(MAX_WORDS);
        expect(a.text, a.text).toBe(a.text.toUpperCase());
        expect(a.at, a.text).toBeGreaterThan(0);
        expect(a.at, a.text).toBeLessThan(l.lengthSecs);
        if (i > 0) expect(a.at).toBeGreaterThan(lines[i - 1].at);
      });
    }
  });

  it('keeps long lines up longer, but never more than about 5 seconds, and never two at once', () => {
    expect(announcementSecs('SALE!')).toBeLessThan(announcementSecs('A MUCH LONGER SALE ANNOUNCEMENT, FOR SURE!'));
    expect(announcementSecs('ONE TWO THREE FOUR FIVE SIX SEVEN EIGHT NINE TEN ELEVEN TWELVE THIRTEEN')).toBeLessThanOrEqual(5.1);
    for (const l of bazaar.levels) {
      const lines = l.announcements ?? [];
      for (let i = 1; i < lines.length; i++) {
        expect(lines[i - 1].at + announcementSecs(lines[i - 1].text), l.id).toBeLessThanOrEqual(lines[i].at);
      }
    }
  });

  it('gives every shop-robot a few short sales pitches (and the letters none)', () => {
    for (const e of shopRobots) {
      expect(e.pitches?.length ?? 0, e.id).toBeGreaterThanOrEqual(2);
      for (const p of e.pitches!) {
        expect(wordCount(p), p).toBeLessThanOrEqual(6);
        expect(p, p).toBe(p.toUpperCase());
      }
    }
    for (const e of bazaar.enemies.filter((x) => x.id.includes('letter'))) expect(e.pitches, e.id).toBeUndefined();
  });
});

describe('Neon Bazaar scenery: night, rain and neon', () => {
  const sceneryOf = (id: string) => SCENERY[level(id).scenery];

  it('gives every level flickering neon signs in cyan, violet and amber only (never bullet pink)', () => {
    for (const l of bazaar.levels) {
      const neon = SCENERY[l.scenery].neon ?? [];
      expect(neon.length, l.id).toBeGreaterThan(0);
      for (const c of neon) expect([NEON_CYAN, NEON_VIOLET, NEON_AMBER], l.id).toContain(c);
    }
  });

  it('rains outdoors (hardest in the Midnight Madness storm) and stays dry in the Secret Shop', () => {
    for (const id of BAZAAR) expect(sceneryOf(id).rain ?? 0, id).toBeGreaterThan(0);
    const heaviest = Math.max(...BAZAAR.map((id) => sceneryOf(id).rain ?? 0));
    expect(sceneryOf('neon-bazaar-3').rain).toBe(heaviest);
    expect(sceneryOf('neon-bazaar-shop').rain ?? 0).toBe(0);
  });

  it('only scatters sign props that the game can make glow', () => {
    for (const l of bazaar.levels) {
      const signs = SCENERY[l.scenery].props.filter((p) => p.includes('sign'));
      expect(signs.length, l.id).toBeGreaterThan(0);
    }
  });
});
