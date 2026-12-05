/**
 * THE NULL CITADEL (World 6, the finale): its levels, robots and bosses,
 * Emperor Null's five phases, the 'tick' path, the story and the reboot
 * ending, the credits, the shop items, Memory Chip 12, the trail into it,
 * and THE CAMPAIGN RULE (FINAL_LEVEL and campaignBeaten).
 *
 * Written so it still passes when more worlds come after it: it looks
 * things up by id instead of assuming the Citadel is the very last world.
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
import { ASSETS } from '../src/data/assets';
import { BOSSES, ENEMIES, LEVELS, SCENERY, STORY, WORLDS, WORLD_MODULES } from '../src/data/worlds';
import { SPARKLY_HINT, creditsRoll } from '../src/data/worlds/null-citadel/credits';
import { gunDrain } from '../src/systems/energy';
import { announcementSecs } from '../src/systems/loudspeaker';
import { TICK_HOP, TICK_SECS, pathOffset } from '../src/systems/paths';
import { newProfile, type Progress } from '../src/systems/save';
import { CATALOG, makeSaveCode, readSaveCode } from '../src/systems/saveCode';
import { MAX_WORDS, portraitKey, sideOf, wordCount } from '../src/systems/story';
import { FINAL_LEVEL, isLevelOpen, isWorldFinale, nextLevel, openLevels, updateCampaignBeaten } from '../src/systems/unlocks';

const level = (id: string): Level => {
  const found = LEVELS.find((l) => l.id === id);
  if (!found) throw new Error(`No level ${id}`);
  return found;
};
const progress = (levelsDone: string[], levelsOpen: string[] = []): Progress => ({ levelsDone, levelsOpen, secretsFound: [], memoryChips: [] });
const boss = (id: string) => BOSSES.find((b) => b.id === id)!;
const enemy = (id: string) => ENEMIES.find((e) => e.id === id)!;
const bossArmor = (id: string) => boss(id).phases.reduce((sum, p) => sum + p.armor, 0);

const CITADEL = ['null-citadel-1', 'null-citadel-2', 'null-citadel-3', 'null-citadel-4'];
const BAZAAR = ['neon-bazaar-1', 'neon-bazaar-2', 'neon-bazaar-3', 'neon-bazaar-4'];
const citadel = WORLD_MODULES.find((m) => m.world.id === 'null-citadel')!;
const place = WORLDS.findIndex((w) => w.id === 'null-citadel');
const earlierTrail = WORLDS.slice(0, place).flatMap((w) => w.levels);
const EMPEROR = 'null-citadel-emperor-null';
const CUCKOO = 'null-citadel-cuckoo-clock';

/** How much robot armor a level sends per minute: a rough "how hard is it" number. */
function armorPerMinute(l: Level): number {
  const armor = new Map(ENEMIES.map((e) => [e.id, e.armor]));
  const total = l.waves.reduce((sum, w) => sum + w.count * (w.mirror ? 2 : 1) * (armor.get(w.enemy) ?? 0), 0);
  return (total / l.lengthSecs) * 60;
}

describe('the Null Citadel, World 6', () => {
  it('comes right after Neon Bazaar, at the end of the worlds so far', () => {
    expect(WORLDS[place - 1].id).toBe('neon-bazaar');
    expect(WORLD_MODULES.indexOf(citadel)).toBe(place);
  });

  it('has four levels on the trail and no secret level (it is the finale)', () => {
    expect(citadel.world.levels).toEqual(CITADEL);
    expect(citadel.world.secretLevels ?? []).toEqual([]);
    expect(citadel.levels.map((l) => l.id)).toEqual(CITADEL);
  });

  it('builds up like the others: the Cuckoo Clock in level 3, Emperor Null in level 4', () => {
    expect(level('null-citadel-1').boss).toBeUndefined();
    expect(level('null-citadel-2').boss).toBeUndefined();
    expect(level('null-citadel-3').boss).toBe(CUCKOO);
    expect(level('null-citadel-4').boss).toBe(EMPEROR);
  });

  it('is about one world harder than Neon Bazaar, level for level', () => {
    CITADEL.forEach((id, i) => {
      const ratio = armorPerMinute(level(id)) / armorPerMinute(level(BAZAAR[i]));
      expect(ratio, id).toBeGreaterThanOrEqual(1.08);
      expect(ratio, id).toBeLessThanOrEqual(1.3);
    });
  });

  it('has bosses tougher than Neon Bazaar’s, but not wildly so', () => {
    expect(bossArmor(CUCKOO)).toBeGreaterThan(bossArmor('neon-bazaar-mega-register'));
    expect(bossArmor(EMPEROR)).toBeGreaterThan(bossArmor('neon-bazaar-ad-bot-blimp'));
    expect(bossArmor(EMPEROR)).toBeLessThanOrEqual(bossArmor('neon-bazaar-ad-bot-blimp') * 1.25);
  });

  it('has a checkpoint right before each boss', () => {
    for (const id of ['null-citadel-3', 'null-citadel-4']) {
      const l = level(id);
      expect(l.checkpoints[l.checkpoints.length - 1], id).toBe(l.lengthSecs - 1);
    }
  });

  it('only sends Citadel robots in its waves (the bosses borrow old friends on purpose)', () => {
    for (const l of citadel.levels) for (const w of l.waves) expect(w.enemy.startsWith('null-citadel-'), `${l.id}: ${w.enemy}`).toBe(true);
  });

  it('has its own songs, all different from the other worlds, and its own final-boss song', () => {
    const ids = ['null-citadel', 'conveyor-works', 'clock-tower', 'throne-room', 'emperor-null'];
    expect(citadel.songs?.map((s) => s.id)).toEqual(ids);
    const all = SONGS.map((s) => s.id);
    expect(new Set(all).size).toBe(all.length);
    for (const l of citadel.levels) expect(ids, l.id).toContain(l.music);
    expect(boss(EMPEROR).music).toBe('emperor-null');
  });

  it('has short, shouty loudspeaker announcements, one at a time, inside each level', () => {
    for (const l of citadel.levels) {
      const lines = l.announcements ?? [];
      expect(lines.length, l.id).toBeGreaterThanOrEqual(3);
      lines.forEach((a, i) => {
        expect(wordCount(a.text), a.text).toBeLessThanOrEqual(MAX_WORDS);
        expect(a.text, a.text).toBe(a.text.toUpperCase());
        expect(a.at).toBeGreaterThan(0);
        expect(a.at).toBeLessThan(l.lengthSecs);
        if (i > 0) expect(lines[i - 1].at + announcementSecs(lines[i - 1].text), l.id).toBeLessThanOrEqual(a.at);
      });
    }
  });
});

describe('the Citadel robots', () => {
  const robots = citadel.enemies;
  const get = (id: string) => enemy(`null-citadel-${id}`);

  it('has six office robots, each with its own trick', () => {
    expect(robots.map((e) => e.id.replace('null-citadel-', ''))).toEqual(['tidy', 'stapler', 'cabinet', 'cog', 'crawler', 'alarm']);
    expect(get('cabinet').ground && get('cabinet').turret).toBeTruthy(); // a tank with a turret
    expect(get('cog').spin ?? 0).toBeGreaterThan(0); // spins as it sprays rings
    expect(get('cog').attack.kind).toBe('ring');
    expect(get('stapler').speed).toBe(Math.max(...robots.map((e) => e.speed))); // the fast one
    expect(get('alarm').armor).toBe(Math.max(...robots.map((e) => e.armor))); // the toughest
    expect(get('alarm').attack.kind).toBe('ring'); // its bells ring out circles of shots
  });

  it('are a bit tougher than the Neon Bazaar robots they match', () => {
    const pairs: [string, string][] = [['tidy', 'tag'], ['stapler', 'courier'], ['cabinet', 'cart'], ['cog', 'spinner'], ['alarm', 'vendor']];
    for (const [mine, theirs] of pairs) expect(get(mine).armor, mine).toBeGreaterThan(enemy(`neon-bazaar-${theirs}`).armor);
  });

  it('sends Alarm Clocks on the clockwork tick path, and Belt Crawlers across from the side', () => {
    const waves = citadel.levels.flatMap((l) => l.waves);
    for (const w of waves.filter((x) => x.enemy === 'null-citadel-alarm')) expect(w.path).toBe('tick');
    for (const w of waves.filter((x) => x.enemy === 'null-citadel-crawler')) expect(w.path).toBe('cross');
  });

  it("warns Cadets about the first Alarm Clock", () => {
    const first = level('null-citadel-1').waves.find((w) => w.enemy === 'null-citadel-alarm')!;
    expect(first.tag).toBeDefined();
    const hint = level('null-citadel-1').tagHints?.[first.tag!];
    expect(hint).toMatch(/ring/i);
    expect(wordCount(hint!)).toBeLessThanOrEqual(MAX_WORDS);
  });
});

describe("the 'tick' path: clockwork steps", () => {
  const p = { speed: 100, wobble: 80, side: 1 as const };

  it('starts where the robot starts', () => {
    expect(pathOffset('tick', 0, p)).toEqual({ x: 0, y: 0 });
  });

  it('hops quickly, then stands perfectly still until the next tick', () => {
    const t0 = TICK_SECS * 2 + TICK_SECS * (TICK_HOP + 0.05);
    const t1 = TICK_SECS * 3 - 0.01;
    expect(pathOffset('tick', t1, p)).toEqual(pathOffset('tick', t0, p));
  });

  it('never moves backwards, and keeps the right speed on average', () => {
    let lastY = -1;
    for (let t = 0; t < 10; t += 0.05) {
      const y = pathOffset('tick', t, p).y;
      expect(y).toBeGreaterThanOrEqual(lastY);
      lastY = y;
    }
    expect(pathOffset('tick', TICK_SECS * 5, p).y).toBeCloseTo(100 * TICK_SECS * 5);
  });

  it('shuffles left, then right, like a pendulum, and a mirror copy shuffles the other way', () => {
    const after = (n: number, side: 1 | -1) => pathOffset('tick', TICK_SECS * n + TICK_SECS * 0.9, { ...p, side }).x;
    expect(after(0, 1)).toBeLessThan(0);
    expect(after(1, 1)).toBeGreaterThan(0);
    expect(after(0, -1)).toBeCloseTo(-after(0, 1));
    expect(Math.abs(after(3, 1))).toBeLessThanOrEqual(p.wobble);
  });
});

describe('the Cuckoo Clock (mini-boss)', () => {
  const clock = boss(CUCKOO);

  it('has two phases: tick-tock, then CUCKOO! with the bird out', () => {
    expect(clock.phases.map((ph) => ph.sprite)).toEqual(['miniboss-null-citadel-cuckoo-clock', 'miniboss-null-citadel-cuckoo-clock-cuckoo']);
  });

  it('calls Tidy-Bots first, then Alarm Clocks that tick in', () => {
    const summons = clock.phases.map((ph) => ph.attacks.find((a) => a.kind === 'summon'));
    expect(summons[0]?.kind === 'summon' && summons[0].enemy).toBe('null-citadel-tidy');
    expect(summons[1]?.kind === 'summon' && summons[1].enemy).toBe('null-citadel-alarm');
    expect(summons[1]?.kind === 'summon' && summons[1].path).toBe('tick');
  });
});

describe('Emperor Null (the final boss)', () => {
  const null_ = boss(EMPEROR);
  const summonsOf = (i: number) => null_.phases[i].attacks.flatMap((a) => (a.kind === 'summon' ? [a.enemy] : []));

  it('has five phases, each with its own picture', () => {
    expect(null_.phases).toHaveLength(5);
    const sprites = null_.phases.map((ph) => ph.sprite);
    expect(new Set(sprites).size).toBe(5);
    for (const s of sprites) expect(s.startsWith('boss-null-citadel-emperor-null'), s).toBe(true);
  });

  it('nods to a past world in every phase: Rustfall, Verdance, Coral Deep, Neon Bazaar, then Frostline', () => {
    const worlds = ['rustfall', 'verdance', 'coral-deep', 'neon-bazaar', 'frostline'];
    worlds.forEach((world, i) => {
      const helpers = summonsOf(i);
      expect(helpers.length, `phase ${i + 1}`).toBeGreaterThan(0);
      for (const id of helpers) {
        expect(id.startsWith(`${world}-`), `phase ${i + 1}: ${id}`).toBe(true);
        expect(enemy(id).speed, id).toBeGreaterThan(0); // a helper that actually flies in
      }
    });
    expect(summonsOf(1)).toContain('verdance-cube'); // trimmed into cubes (they split!)
  });

  it('pulls you in with his helpers, then blasts you back with his very loud speaker', () => {
    const pulls = null_.phases.map((ph) => ph.pull ?? 0);
    expect(pulls[2]).toBeGreaterThan(0);
    expect(pulls[3]).toBeLessThan(0);
    expect(pulls[0]).toBe(0);
  });

  it('shouts each phase over the loudspeaker, in short CAPITALS', () => {
    for (const ph of null_.phases) {
      expect(ph.shout, ph.sprite).toBeDefined();
      expect(ph.shout!, ph.shout).toBe(ph.shout!.toUpperCase());
      expect(wordCount(ph.shout!), ph.shout).toBeLessThanOrEqual(6);
    }
    expect(null_.phases[4].shout).toMatch(/KZZT/); // the crackly signal from Frostline
  });

  it('keeps the droid’s lines short and kind (Null is misguided, not evil)', () => {
    expect(wordCount(null_.intro)).toBeLessThanOrEqual(MAX_WORDS);
    for (const ph of null_.phases) expect(wordCount(ph.line), ph.line).toBeLessThanOrEqual(MAX_WORDS);
    const words = [null_.intro, ...null_.phases.map((ph) => ph.line)].join(' ');
    expect(words).not.toMatch(/kill|die|dead|destroy/i);
  });
});

describe('the campaign rule: FINAL_LEVEL and campaignBeaten', () => {
  it("is exactly 'null-citadel-4', the Citadel's last level, where Emperor Null waits", () => {
    expect(FINAL_LEVEL).toBe('null-citadel-4');
    expect(citadel.world.levels[citadel.world.levels.length - 1]).toBe(FINAL_LEVEL);
    expect(level(FINAL_LEVEL).boss).toBe(EMPEROR);
    expect(isWorldFinale(FINAL_LEVEL, WORLDS)).toBe(true);
  });

  it('is not beaten until the final level is cleared', () => {
    const pilot = { campaign: progress([...earlierTrail, 'null-citadel-1', 'null-citadel-2', 'null-citadel-3']), campaignBeaten: false };
    expect(updateCampaignBeaten(pilot)).toBe(false);
    expect(pilot.campaignBeaten).toBe(false);
  });

  it('is beaten when the final level is cleared, and says so only the first time', () => {
    const pilot = { campaign: progress([...earlierTrail, ...CITADEL]), campaignBeaten: false };
    expect(updateCampaignBeaten(pilot)).toBe(true);
    expect(pilot.campaignBeaten).toBe(true);
    expect(updateCampaignBeaten(pilot)).toBe(false); // the credits roll once
    expect(pilot.campaignBeaten).toBe(true);
  });

  it('never un-beats the campaign', () => {
    const pilot = { campaign: progress([]), campaignBeaten: true };
    expect(updateCampaignBeaten(pilot)).toBe(false);
    expect(pilot.campaignBeaten).toBe(true);
  });

  it('comes back from a save code (worked out from the cleared levels; the code format is unchanged)', () => {
    const p = newProfile(1, 'Nova', AVATARS[0], 'cadet');
    p.campaign.levelsDone = [...earlierTrail, ...CITADEL];
    p.campaignBeaten = true;
    const back = readSaveCode(makeSaveCode(p), 1);
    expect(back.ok).toBe(true);
    if (back.ok) expect(back.profile.campaignBeaten).toBe(true);

    const q = newProfile(2, 'Zip', AVATARS[1], 'ace');
    q.campaign.levelsDone = [...earlierTrail, 'null-citadel-1'];
    const back2 = readSaveCode(makeSaveCode(q), 2);
    expect(back2.ok).toBe(true);
    if (back2.ok) expect(back2.profile.campaignBeaten).toBe(false);
  });
});

describe('Chapter 6 and the ending', () => {
  const chapter6 = STORY.filter((s) => s.chapter === 'Chapter 6: The Null Citadel');
  const scene = (id: string) => STORY.find((s) => s.id === id)!;
  const ending = scene('null-citadel-4-after');

  it('has a scene before and after every Citadel level', () => {
    for (const l of citadel.levels) {
      for (const id of [l.story?.before, l.story?.after]) {
        expect(STORY.find((s) => s.id === id)?.chapter, `${l.id}: ${id}`).toBe('Chapter 6: The Null Citadel');
      }
    }
    expect(chapter6).toHaveLength(8);
  });

  it(`keeps every line to ${MAX_WORDS} words or fewer, Null in CAPITALS, and NUL-1 talking normally`, () => {
    for (const s of chapter6) {
      for (const line of s.lines) {
        expect(wordCount(line.text), line.text).toBeLessThanOrEqual(MAX_WORDS);
        if (line.who === 'null') expect(line.text, line.text).toBe(line.text.toUpperCase());
        if (line.who === 'nul1') expect(line.text, line.text).not.toBe(line.text.toUpperCase());
      }
    }
    for (const l of citadel.levels) for (const text of [l.intro, l.clearLine]) expect(wordCount(text), text).toBeLessThanOrEqual(MAX_WORDS);
  });

  it('only lets the heroes, Emperor Null and (after the reboot) NUL-1 talk', () => {
    const cast = new Set(['pilot', 'droid', 'mentor', 'null', 'nul1']);
    for (const s of chapter6) for (const line of s.lines) expect(cast.has(line.who), `${s.id}: ${line.who}`).toBe(true);
    for (const s of chapter6.filter((x) => x !== ending)) expect(s.lines.some((l) => l.who === 'nul1'), s.id).toBe(false);
  });

  it('starts inside the Citadel, just after Neon Bazaar pointed the way there', () => {
    expect(scene('neon-bazaar-4-after').lines.some((l) => /citadel/i.test(l.text))).toBe(true);
    const first = scene('null-citadel-1-before');
    expect(first.place).toBe('null-citadel');
    expect(first.lines[0].text).toMatch(/Null Citadel/);
  });

  it('ends kindly: the pilot reads the note, and Null reboots as NUL-1 (not destroyed)', () => {
    const lines = ending.lines;
    const read = lines.findIndex((l) => l.who === 'pilot' && /tidy, but not too tidy/i.test(l.text));
    const reboot = lines.findIndex((l) => l.who === 'null' && /REBOOT/.test(l.text));
    const firstNul1 = lines.findIndex((l) => l.who === 'nul1');
    expect(read).toBeGreaterThanOrEqual(0);
    expect(reboot).toBeGreaterThan(read);
    expect(firstNul1).toBeGreaterThan(reboot);
    expect(lines.slice(reboot + 1).some((l) => l.who === 'null')).toBe(false); // Emperor Null is gone; NUL-1 is back
    expect(lines.some((l) => /note/i.test(l.text) && /drawer/i.test(l.text))).toBe(true);
    expect(lines.map((l) => l.text).join(' ')).not.toMatch(/destroy|dead|die/i);
    expect(ending.ending).toMatch(/^End of Chapter 6/);
  });

  it('gives NUL-1 his own name, color, side of the stage and portraits', () => {
    expect(sideOf('nul1')).toBe('right'); // where Emperor Null stood
    expect(portraitKey('nul1', 'happy', 'hero-1')).toBe('portrait-nul1-happy');
    expect(portraitKey('nul1', 'neutral', 'hero-1')).toBe('portrait-nul1-happy'); // NUL-1 is always cheerful
    expect(portraitKey('nul1', 'worried', 'hero-1')).toBe('portrait-nul1-worried');
    expect(portraitKey('nul1', 'panic', 'hero-1')).toBe('portrait-nul1-worried');
    const keys = new Set(ASSETS.map((a) => a.key));
    expect(keys.has('portrait-nul1-happy')).toBe(true);
    expect(keys.has('portrait-nul1-worried')).toBe(true);
  });
});

describe('the credits', () => {
  const roll = creditsRoll(WORLDS, LEVELS, BOSSES, FINAL_LEVEL);
  const text = roll.map((l) => l.text);

  it('says The End first, and ends with the sparkly hint', () => {
    expect(roll[0]).toEqual({ text: 'The End', style: 'title' });
    expect(roll[roll.length - 1]).toEqual({ text: SPARKLY_HINT, style: 'sparkle' });
    expect(SPARKLY_HINT).toMatch(/sparkly/i);
  });

  it('thanks the player, and credits NUL-1 (formerly Emperor Null)', () => {
    expect(text.some((t) => /thank/i.test(t) && /\{pilot\}/.test(t))).toBe(true);
    expect(text).toContain('NUL-1 (formerly Emperor Null)');
  });

  it('lists every world up to the Citadel, and every boss on the way, rebuilt', () => {
    const upToCitadel = WORLDS.slice(0, place + 1).map((w) => w.name);
    for (const name of upToCitadel) expect(text, name).toContain(name);
    for (const w of WORLDS.slice(place + 1)) expect(text, w.name).not.toContain(w.name); // nothing after the finale
    for (const id of ['neon-bazaar-ad-bot-blimp', 'coral-deep-tide-dredger', CUCKOO]) expect(text).toContain(boss(id).name);
    expect(text).not.toContain('Emperor Null'); // he's thanked as NUL-1
  });

  it('keeps every line short', () => {
    for (const t of text) expect(wordCount(t), t).toBeLessThanOrEqual(MAX_WORDS);
  });
});

describe('Memory Chip 12: the note in the drawer', () => {
  const ids = MEMORY_CHIPS.map((c) => c.id);
  const chip = MEMORY_CHIPS.find((c) => c.id === 'chip-12')!;

  it('comes right after chip 11 (save codes number chips by their place)', () => {
    expect(ids.indexOf('chip-12')).toBe(ids.indexOf('chip-11') + 1);
  });

  it('is hidden in the Throne Room, before Emperor Null arrives', () => {
    expect(chip.levelId).toBe(FINAL_LEVEL);
    expect(chip.at).toBeLessThan(level(FINAL_LEVEL).lengthSecs);
    expect(chip.x).toBeGreaterThan(0);
    expect(chip.x).toBeLessThan(768);
  });

  it('tells how Null kept the old note in a drawer, in short lines', () => {
    const all = chip.scene.lines.map((l) => l.text).join(' ');
    expect(all).toMatch(/NOTE/);
    expect(all).toMatch(/DRAWER/);
    for (const line of chip.scene.lines) {
      expect(wordCount(line.text), line.text).toBeLessThanOrEqual(MAX_WORDS);
      if (line.who === 'null') expect(line.text).toBe(line.text.toUpperCase());
    }
  });
});

describe('the Null Citadel shop', () => {
  const bell = SHIELD_CORES.find((s) => s.id === 'shield.brass-bell')!;
  const cogCannon = NOSE_CANNONS.find((n) => n.id === 'nose.cog-cannon')!;
  const cuckoo = WINGBOTS.find((w) => w.id === 'wing.cuckoo')!;
  const best = Math.max(...POWER_CORES.map((c) => c.outputPerSec));

  it('adds three items at the END of their lists (save codes number them by place)', () => {
    expect(CATALOG.shields.indexOf(bell.id)).toBe(CATALOG.shields.indexOf('shield.umbrella') + 1);
    expect(CATALOG.noses.indexOf(cogCannon.id)).toBe(CATALOG.noses.indexOf('nose.neon-noodle') + 1);
    expect(CATALOG.wings.indexOf(cuckoo.id)).toBe(CATALOG.wings.indexOf('wing.firework-pod') + 1);
  });

  it('unlocks them by clearing Citadel levels, plus one hull and one power core (from the depth pass)', () => {
    for (const item of [bell, cogCannon, cuckoo]) {
      expect(item.unlock.kind, item.id).toBe('level');
      if (item.unlock.kind === 'level') expect(CITADEL, item.id).toContain(item.unlock.level);
    }
    const fromCitadel = (item: { unlock: { kind: string; level?: string } }) => item.unlock.kind === 'level' && CITADEL.includes(item.unlock.level ?? '');
    expect(HULLS.filter(fromCitadel).map((h) => h.id)).toEqual(['hull.brass-beetle']);
    expect(POWER_CORES.filter(fromCitadel).map((c) => c.id)).toEqual(['power.mighty-mainspring']);
  });

  it('makes the Brass Bell the quickest campaign shield to refill (but not the biggest)', () => {
    // (Supernova's Star Halo is a tier above, so it's allowed to be quicker.)
    for (const other of SHIELD_CORES.filter((s) => s !== bell && s.unlock.kind !== 'supernova')) {
      expect(bell.rechargePerSec, other.id).toBeGreaterThan(other.rechargePerSec);
      expect(bell.rechargeDelay, other.id).toBeLessThan(other.rechargeDelay);
    }
    expect(bell.capacity).toBeLessThan(SHIELD_CORES.find((s) => s.id === 'shield.umbrella')!.capacity);
    expect(bell.energyPerPoint).toBeGreaterThan(0);
  });

  it('gives the Cog Cannon 11 power levels the best Power Core can always run, fanning wider as it grows', () => {
    expect(cogCannon.levels).toHaveLength(11);
    cogCannon.levels.forEach((w, i) => expect(gunDrain(w.fireRate, w.energyPerShot), `power ${i + 1}`).toBeLessThanOrEqual(best));
    expect(gunDrain(cogCannon.levels[0].fireRate, cogCannon.levels[0].energyPerShot)).toBeLessThanOrEqual(13.5);
    expect(gunDrain(cogCannon.levels[10].fireRate, cogCannon.levels[10].energyPerShot)).toBeGreaterThan(40);
    for (const w of cogCannon.levels) expect(w.pierce ?? 1).toBeGreaterThanOrEqual(2); // cogs go right through
    expect(cogCannon.levels[10].shots.length).toBeGreaterThan(cogCannon.levels[0].shots.length);
  });

  it('makes the Cuckoo a stronger Buzz Drone', () => {
    const buzz = WINGBOTS.find((w) => w.id === 'wing.buzz-drone')!.behavior;
    const bird = cuckoo.behavior;
    if (buzz.kind !== 'drone' || bird.kind !== 'drone') throw new Error('wrong kinds');
    expect(bird.fireRate * bird.damage).toBeGreaterThan(buzz.fireRate * buzz.damage);
  });

  it('keeps short blurbs, and has a picture for every part', () => {
    const keys = new Set(ASSETS.map((a) => a.key));
    for (const item of [bell, cogCannon, cuckoo]) {
      expect(wordCount(item.blurb), item.id).toBeLessThanOrEqual(12);
      expect(keys.has(item.icon), item.icon).toBe(true);
    }
    for (const key of [cogCannon.shotSprite, cogCannon.mount!, cuckoo.sprite]) expect(keys.has(key), key).toBe(true);
  });
});

describe('the Citadel scenery', () => {
  const sceneryOf = (id: string) => SCENERY[level(id).scenery];

  it('gives every level its own place, with props from the Citadel', () => {
    const grounds = CITADEL.map((id) => sceneryOf(id).ground);
    expect(new Set(grounds).size).toBe(4);
    for (const id of CITADEL) for (const prop of sceneryOf(id).props) expect(prop.startsWith('prop-null-citadel-'), prop).toBe(true);
  });

  it('turns cogs where there are cogs, and flutters papers in the Throne Room', () => {
    for (const id of CITADEL) {
      const s = sceneryOf(id);
      if (s.cogs) expect(s.props.some((p) => p.includes('cog')), id).toBe(true);
    }
    expect(sceneryOf('null-citadel-2').cogs ?? 0).toBeGreaterThan(0);
    expect(sceneryOf('null-citadel-3').cogs ?? 0).toBeGreaterThan(0);
    expect(sceneryOf('null-citadel-4').drift).toBe('papers');
  });
});

describe('the trail into the Null Citadel, and save codes', () => {
  it('stays closed until Neon Bazaar is beaten, then opens level 1 only', () => {
    expect(isLevelOpen(progress([]), WORLDS, 'null-citadel-1')).toBe(false);
    expect(isLevelOpen(progress(earlierTrail.slice(0, -1)), WORLDS, 'null-citadel-1')).toBe(false);
    const open = openLevels(progress(earlierTrail), WORLDS);
    expect(open).toContain('null-citadel-1');
    expect(open).not.toContain('null-citadel-2');
  });

  it('sends the Next level button from the Ad-Bot Blimp into the Citadel, and through it', () => {
    expect(nextLevel('neon-bazaar-4', WORLDS)).toBe('null-citadel-1');
    expect(nextLevel('null-citadel-3', WORLDS)).toBe('null-citadel-4');
  });

  it('numbers the Citadel after the worlds before it, and everything still fits in its bits', () => {
    const start = WORLD_MODULES.slice(0, place).reduce((sum, m) => sum + m.levels.length, 0);
    expect(CATALOG.levels.slice(start, start + 4)).toEqual(CITADEL);
    expect(CATALOG.levels.length).toBeLessThanOrEqual(127);
    expect(CATALOG.secrets.length).toBeLessThanOrEqual(63);
    expect(CATALOG.chips.length).toBeLessThanOrEqual(63);
    expect(CATALOG.noses.length).toBeLessThanOrEqual(32);
    expect(CATALOG.shields.length).toBeLessThanOrEqual(32);
    expect(CATALOG.wings.length).toBeLessThanOrEqual(31);
  });

  it('brings back Citadel progress, chip 12 and the new parts from a code', () => {
    const p = newProfile(1, 'Gizmo', AVATARS[2], 'ace');
    p.campaign.levelsDone = [...earlierTrail, 'null-citadel-1', 'null-citadel-2', 'null-citadel-3'];
    p.campaign.memoryChips = ['chip-11', 'chip-12'];
    p.loadout.nose = 'nose.cog-cannon';
    p.loadout.noseLevel = 11;
    p.loadout.shield = 'shield.brass-bell';
    p.loadout.wingR = 'wing.cuckoo';
    const back = readSaveCode(makeSaveCode(p), 1);
    expect(back.ok).toBe(true);
    if (!back.ok) return;
    expect(back.profile.campaign.levelsDone).toEqual(p.campaign.levelsDone);
    expect(back.profile.campaign.memoryChips).toEqual(['chip-11', 'chip-12']);
    expect(back.profile.loadout.nose).toBe('nose.cog-cannon');
    expect(back.profile.loadout.noseLevel).toBe(11);
    expect(back.profile.loadout.shield).toBe('shield.brass-bell');
    expect(back.profile.loadout.wingR).toBe('wing.cuckoo');
    expect(back.profile.campaignBeaten).toBe(false);
    expect(openLevels(back.profile.campaign, WORLDS)).toContain(FINAL_LEVEL);
  });
});
