import { describe, expect, it } from 'vitest';
import { getItem } from '../src/data/registry';
import type { PoweredWeapon } from '../src/data/types';
import { DIFFICULTY } from '../src/data/difficulty';
import { buyItem, buyPowerLevel, equipItem, gunLevel, ownsPart } from '../src/systems/hangar';
import { ITEMS } from '../src/data/items';
import { newProfile, type Profile } from '../src/systems/save';
import { CATALOG, cleanCode, codeLines, makeSaveCode, readSaveCode, type CodeVersion } from '../src/systems/saveCode';

/** A pilot who has played a while: bought parts, power levels, cleared levels. */
function veteran(): Profile {
  const p = newProfile(1, 'Ziggy', 'hero-4', 'ace');
  p.scrap = 99999;
  const mult = DIFFICULTY.ace.priceMult;
  buyItem(p, 'hull', getItem('hull.tin-turtle'), mult);
  buyItem(p, 'nose', getItem('nose.bolt-driver'), mult);
  buyItem(p, 'tail', getItem('tail.back-blaster'), mult);
  buyItem(p, 'power', getItem('power.turbo-kettle'), mult);
  buyItem(p, 'wingR', getItem('wing.rocket-pod'), mult);
  for (let i = 0; i < 4; i++) buyPowerLevel(p, 'nose', getItem('nose.bolt-driver') as PoweredWeapon, mult);
  buyPowerLevel(p, 'tail', getItem('tail.back-blaster') as PoweredWeapon, mult);
  p.loadout.tailMode = 1;
  p.campaign.levelsDone = ['rustfall-1', 'rustfall-2', 'rustfall-3'];
  return p;
}

function roundTrip(p: Profile, version?: CodeVersion): Profile {
  const result = readSaveCode(makeSaveCode(p, version), p.slot);
  if (!result.ok) throw new Error(`could not read: ${result.reason}`);
  return result.profile;
}

describe('save codes', () => {
  it('bring back a brand-new pilot', () => {
    const p = newProfile(2, 'Bolt', 'hero-3', 'cadet');
    const back = roundTrip(p);
    expect(back.name).toBe('Bolt');
    expect(back.avatar).toBe('hero-3');
    expect(back.difficulty).toBe('cadet');
    expect(back.slot).toBe(2);
    expect(back.loadout).toEqual(p.loadout);
  });

  it('bring back scrap, parts, power levels and cleared levels', () => {
    const p = veteran();
    const back = roundTrip(p);
    expect(back.scrap).toBe(p.scrap);
    expect(back.loadout).toEqual(p.loadout);
    expect(back.campaign.levelsDone).toEqual(p.campaign.levelsDone);
  });

  it('bring back the garage: every part owned, and the power levels of guns resting there', () => {
    const p = veteran();
    const mult = DIFFICULTY.ace.priceMult;
    buyItem(p, 'nose', getItem('nose.scatter-pipe'), mult);
    buyPowerLevel(p, 'nose', getItem('nose.scatter-pipe') as PoweredWeapon, mult);
    equipItem(p, 'nose', getItem('nose.bolt-driver')); // back to the Bolt Driver (power 5)
    buyItem(p, 'shield', getItem('shield.hubcap'), mult);
    equipItem(p, 'shield', getItem('shield.tin-dome'));
    const back = roundTrip(p);
    expect([...back.partsOwned].sort()).toEqual([...p.partsOwned].sort());
    expect(back.gunLevels).toEqual({ 'nose.scatter-pipe': 2 });
    expect(back.loadout).toEqual(p.loadout);
    expect(gunLevel(back, 'nose', 'nose.bolt-driver')).toBe(5);
  });

  it('mark the story of cleared levels as seen, and the shop as looked at', () => {
    const back = roundTrip(veteran());
    expect(back.storySeen).toContain('prologue');
    expect(back.storySeen).toContain('rustfall-3-after');
    expect(back.storySeen).not.toContain('rustfall-4-before');
    expect(back.shopSeen.length).toBeGreaterThan(5);
  });

  it('bring back secrets and the secret levels they open', () => {
    const p = veteran();
    const [secret] = CATALOG.secrets;
    p.campaign.secretsFound = [secret];
    const back = roundTrip(p);
    expect(back.campaign.secretsFound).toEqual([secret]);
    expect(back.campaign.levelsOpen).toContain('rustfall-vault');
  });

  it('bring back paint, stickers (worn and owned) and Memory Chips', () => {
    const p = veteran();
    p.cosmeticsOwned = ['paint.sky-blue', 'decal.zap', 'paint.robot-chrome'];
    p.loadout.paint = 'paint.robot-chrome';
    p.loadout.decal = 'decal.zap';
    p.campaign.memoryChips = ['chip-2'];
    const back = roundTrip(p);
    expect(back.loadout.paint).toBe('paint.robot-chrome');
    expect(back.loadout.decal).toBe('decal.zap');
    expect([...back.cosmeticsOwned].sort()).toEqual([...p.cosmeticsOwned].sort());
    expect(back.campaign.memoryChips).toEqual(['chip-2']);
  });

  it('bring back a pilot with no sticker on', () => {
    const p = veteran();
    p.loadout.decal = null;
    expect(roundTrip(p).loadout.decal).toBeNull();
  });

  it('are short enough to write down, even with the longest name', () => {
    // Codes grow a little with every world (one letter per 5 levels), so this
    // limit is "still easy to copy", not a hard rule of the format.
    const p = veteran();
    p.name = 'Abcdefghij';
    expect(cleanCode(makeSaveCode(p)).length).toBeLessThanOrEqual(40);
  });

  it('stay short for a new pilot (empty lists cost almost nothing)', () => {
    expect(cleanCode(makeSaveCode(newProfile(1, 'Bolt', 'hero-3', 'cadet'))).length).toBeLessThanOrEqual(30);
  });

  it('only use letters and digits that are easy to tell apart', () => {
    expect(makeSaveCode(veteran())).toMatch(/^[0-9A-HJKMNP-TV-Z-]+$/);
  });

  it("don't care about case, spaces, dashes, or O for zero", () => {
    const code = makeSaveCode(veteran());
    const messy = ` ${code.toLowerCase().replace(/-/g, ' ').replace(/0/g, 'o')} `;
    expect(readSaveCode(messy, 1).ok).toBe(true);
  });

  it('catch a typo instead of loading the wrong pilot', () => {
    const code = cleanCode(makeSaveCode(veteran()));
    for (let i = 0; i < code.length; i++) {
      const wrong = code.slice(0, i) + (code[i] === 'A' ? 'B' : 'A') + code.slice(i + 1);
      expect(readSaveCode(wrong, 1), `letter ${i}`).toEqual({ ok: false, reason: 'typo' });
    }
  });

  it('catch two letters swapped', () => {
    const code = cleanCode(makeSaveCode(veteran()));
    for (let i = 0; i < code.length - 1; i++) {
      if (code[i] === code[i + 1]) continue;
      const swapped = code.slice(0, i) + code[i + 1] + code[i] + code.slice(i + 2);
      expect(readSaveCode(swapped, 1).ok, `letters ${i} and ${i + 1}`).toBe(false);
    }
  });

  it('split a long code onto two or three lines for the screen', () => {
    expect(codeLines('ABCD-EFGH')).toBe('ABCD-EFGH');
    expect(codeLines('AAAA-BBBB-CCCC-DDDD-EEEE-FFFF-GGGG-HH')).toBe('AAAA-BBBB-CCCC-DDDD\nEEEE-FFFF-GGGG-HH');
    // A long late-game code (more than 16 groups) takes three lines of at most 8 groups
    const long = Array.from({ length: 19 }, (_, i) => 'ABCDEFGHJKMNPQRSTVW'[i].repeat(4)).join('-');
    const lines = codeLines(long).split('\n');
    expect(lines.map((line) => line.split('-').length)).toEqual([7, 7, 5]);
    expect(lines.join('-')).toBe(long);
  });

  it('say so when nothing was typed', () => {
    expect(readSaveCode(' - ', 1)).toEqual({ ok: false, reason: 'empty' });
  });

  it('keep the catalog order (new things must go at the END, or old codes break)', () => {
    expect(CATALOG.hulls.slice(0, 3)).toEqual(['hull.scrapper', 'hull.dune-hopper', 'hull.tin-turtle']);
    expect(CATALOG.noses.slice(0, 7)).toEqual([
      'nose.rivet-blaster', 'nose.scatter-pipe', 'nose.bolt-driver',
      'nose.wrench-saw', 'nose.boom-tube', 'nose.wishbone', 'nose.nail-gun',
    ]);
    expect(CATALOG.tails.slice(0, 1)).toEqual(['tail.back-blaster']);
    expect(CATALOG.shields.slice(0, 2)).toEqual(['shield.tin-dome', 'shield.hubcap']);
    expect(CATALOG.powers.slice(0, 3)).toEqual(['power.battery-can', 'power.dynamo', 'power.turbo-kettle']);
    expect(CATALOG.wings.slice(0, 5)).toEqual(['wing.buzz-drone', 'wing.rocket-pod', 'wing.saw-bot', 'wing.mini-boom', 'wing.wishbone-jr']);
    expect(CATALOG.levels.slice(0, 5)).toEqual(['rustfall-1', 'rustfall-2', 'rustfall-3', 'rustfall-4', 'rustfall-vault']);
    expect(CATALOG.secrets.slice(0, 1)).toEqual(['rustfall-2-glints']);
    expect(CATALOG.paints.slice(0, 2)).toEqual(['paint.amber', 'paint.rocket-red']);
    expect(CATALOG.decals.slice(0, 2)).toEqual(['decal.star', 'decal.zap']);
    expect(CATALOG.chips.slice(0, 3)).toEqual(['chip-1', 'chip-2', 'chip-3']);
  });

  it('still read a version 1 code (from M4), with the starter paint', () => {
    // A real code from the M4 game. If this test breaks, old codes are broken too!
    const result = readSaveCode('4E8J-0Q5S-G000-0000-0010-0200', 1);
    if (!result.ok) throw new Error(result.reason);
    expect(result.profile.name).toBe('Bolt');
    expect(result.profile.loadout.paint).toBe('paint.amber');
    expect(result.profile.loadout.decal).toBeNull();
    expect(result.profile.campaign.memoryChips).toEqual([]);
  });

  it('still read a version 2 code, letter for letter', () => {
    // Bolt in Sky Blue with a Lucky Star, Junk Run cleared, Memory Chip 1 found.
    const result = readSaveCode('8B8J-0Q5S-G000-0000-0010-00C0-4268-C3', 1);
    if (!result.ok) throw new Error(result.reason);
    expect(result.profile.name).toBe('Bolt');
    expect(result.profile.loadout.paint).toBe('paint.sky-blue');
    expect(result.profile.loadout.decal).toBe('decal.star');
    expect(result.profile.cosmeticsOwned).toEqual(['paint.sky-blue', 'decal.star']);
    expect(result.profile.campaign.levelsDone).toEqual(['rustfall-1']);
    expect(result.profile.campaign.memoryChips).toEqual(['chip-1']);
  });
});

// --- Version 4: the garage ---------------------------------------------------------------

/** Real version 3 codes, made by the game just before the garage (Dec 6, 2026). If these break, old codes are broken too! */
const VETERAN_V3 = 'D56T-WM33-C1E1-JH14-1302-020Z-0000-000'; // veteran() above
const LATE_V3 = 'CCWD-00H1-J2K3-M4GT-GRM4-7385-7998-FZZZ-ZZZ4-FY66-CZ4Y-CZZZ-2KZZ-ZW7S-W00W'; // latePilot() below, before the garage

/** A pilot near the end: the campaign beaten, Supernova on, the longest name, top parts powered up. */
function latePilot(): Profile {
  const p = newProfile(2, 'Abcdefghij', 'hero-2', 'cadet');
  p.scrap = 54321;
  const l = p.loadout;
  Object.assign(l, {
    hull: 'hull.brass-beetle', nose: 'nose.cog-cannon', noseLevel: 8, tail: 'tail.back-splash', tailLevel: 5,
    shield: 'shield.brass-bell', power: 'power.mighty-mainspring', wingL: 'wing.cuckoo', wingR: 'wing.cuckoo',
    paint: CATALOG.paints[3], decal: CATALOG.decals[2],
  });
  for (const id of [l.hull, l.nose, l.tail!, l.shield, l.power, l.wingL!]) p.partsOwned.push(id);
  p.campaign.levelsDone = CATALOG.levels.filter((id) => !id.startsWith('far-rift'));
  p.campaign.secretsFound = [...CATALOG.secrets];
  p.campaign.memoryChips = CATALOG.chips.slice(0, 12);
  p.cosmeticsOwned = [...CATALOG.paints.slice(1, 6), ...CATALOG.decals.slice(0, 4)];
  p.campaignBeaten = true;
  Object.assign(p.supernova, { unlocked: true, farRiftUnlocked: true });
  p.supernova.levelsDone = CATALOG.levels.slice(0, 20);
  p.supernova.secretsFound = CATALOG.secrets.slice(0, 3);
  p.supernova.memoryChips = CATALOG.chips.slice(12);
  return p;
}

/** Puts every part of every list in the garage (Supernova parts too), with some guns powered up. */
function ownEverything(p: Profile): void {
  const all = [CATALOG.hulls, CATALOG.noses, CATALOG.tails, CATALOG.shields, CATALOG.powers, CATALOG.wings].flat();
  for (const id of all) if (!p.partsOwned.includes(id)) p.partsOwned.push(id);
  p.gunLevels = { 'nose.rivet-blaster': 6, 'nose.nail-gun': 7, 'nose.neon-noodle': 5, 'tail.back-blaster': 4 };
}

/** Every part a pilot owns (free parts count, like the Battery Can for a Cadet). */
const ownedParts = (p: Profile) => ITEMS.filter((item) => ownsPart(p, item)).map((item) => item.id);

/** A tiny repeatable random number maker, so the random test is the same every run. */
function seeded(seed: number): () => number {
  let x = seed;
  return () => {
    x = (x * 1103515245 + 12345) % 2 ** 31;
    return x / 2 ** 31;
  };
}

describe('save codes, version 4: the garage', () => {
  it('bring back a new pilot with just the starter ship in the garage', () => {
    const p = newProfile(1, 'Bolt', 'hero-3', 'cadet');
    const back = roundTrip(p);
    expect([...back.partsOwned].sort()).toEqual([...p.partsOwned].sort());
    expect(back.gunLevels).toEqual({});
  });

  it('cost about one letter for a pilot whose garage holds only the starter ship and what is on the ship', () => {
    const p = veteran();
    const grew = cleanCode(makeSaveCode(p, 4)).length - cleanCode(makeSaveCode(p, 3)).length;
    expect(grew).toBeLessThanOrEqual(2);
  });

  it('bring back a garage with everything in it, and each gun at its own power level', () => {
    const p = latePilot();
    ownEverything(p);
    const back = roundTrip(p);
    expect([...back.partsOwned].sort()).toEqual([...p.partsOwned].sort());
    expect(back.gunLevels).toEqual(p.gunLevels);
    expect(back.loadout).toEqual(p.loadout);
  });

  it('stay short enough to copy for a late-game pilot (measured Dec 6, 2026)', () => {
    const p = latePilot();
    const before = cleanCode(makeSaveCode(p, 3)).length; // 60 letters before the garage
    ownEverything(p);
    const after = cleanCode(makeSaveCode(p)).length; // 74 letters with the garage
    expect(after - before).toBeLessThanOrEqual(15);
    expect(after).toBeLessThanOrEqual(80); // the restore screen takes up to 96 letters
  });

  it('bring back any garage (200 random pilots)', () => {
    const random = seeded(42);
    const pickFrom = <T,>(list: T[]): T => list[Math.floor(random() * list.length)];
    const lists = { hull: CATALOG.hulls, nose: CATALOG.noses, tail: CATALOG.tails, shield: CATALOG.shields, power: CATALOG.powers, wing: CATALOG.wings };
    for (let n = 0; n < 200; n++) {
      const p = newProfile(1, 'Rando', 'hero-1', random() < 0.5 ? 'ace' : 'cadet');
      const owned = Object.values(lists).flat().filter(() => random() < 0.4);
      for (const id of owned) if (!p.partsOwned.includes(id)) p.partsOwned.push(id);
      const mine = (list: string[]) => list.filter((id) => p.partsOwned.includes(id));
      const l = p.loadout;
      l.hull = pickFrom(mine(lists.hull));
      l.nose = pickFrom(mine(lists.nose));
      l.shield = pickFrom(mine(lists.shield));
      l.power = pickFrom(mine(lists.power));
      l.tail = random() < 0.3 ? null : (pickFrom(mine(lists.tail)) ?? null);
      l.wingL = random() < 0.3 ? null : (pickFrom(mine(lists.wing)) ?? null);
      l.wingR = random() < 0.3 ? null : (pickFrom(mine(lists.wing)) ?? null);
      l.noseLevel = 1 + Math.floor(random() * 11);
      l.tailLevel = l.tail ? 1 + Math.floor(random() * 11) : 1;
      for (const id of [...mine(lists.nose), ...mine(lists.tail)]) {
        const level = 1 + Math.floor(random() * 11);
        if (id !== l.nose && id !== l.tail && level > 1) p.gunLevels[id] = level;
      }
      const back = roundTrip(p);
      expect(ownedParts(back), `pilot ${n}`).toEqual(ownedParts(p));
      expect(back.gunLevels, `pilot ${n}`).toEqual(p.gunLevels);
      expect(back.loadout, `pilot ${n}`).toEqual(p.loadout);
    }
  });

  it('still read a version 3 code letter for letter, and its parts become owned', () => {
    const result = readSaveCode(VETERAN_V3, 1);
    if (!result.ok) throw new Error(result.reason);
    const p = result.profile;
    expect(p.name).toBe('Ziggy');
    expect(p.loadout.nose).toBe('nose.bolt-driver');
    expect(p.loadout.noseLevel).toBe(5);
    expect(p.loadout.tailLevel).toBe(2);
    expect(p.partsOwned).toEqual(expect.arrayContaining([
      'hull.tin-turtle', 'nose.bolt-driver', 'tail.back-blaster', 'power.turbo-kettle', 'wing.rocket-pod', // on the ship
      'hull.scrapper', 'nose.rivet-blaster', 'shield.tin-dome', 'power.battery-can', // the starter ship
    ]));
    expect(p.partsOwned).not.toContain('nose.scatter-pipe');
    expect(p.gunLevels).toEqual({});
  });

  it('still read a late-game version 3 code, Supernova and all', () => {
    const result = readSaveCode(LATE_V3, 2);
    if (!result.ok) throw new Error(result.reason);
    const p = result.profile;
    const want = latePilot();
    expect(p.name).toBe('Abcdefghij');
    expect(p.scrap).toBe(54321);
    expect(p.loadout).toEqual(want.loadout);
    expect([...p.partsOwned].sort()).toEqual([...want.partsOwned].sort());
    expect(p.supernova.farRiftUnlocked).toBe(true);
    expect(p.campaign.levelsDone).toEqual(want.campaign.levelsDone);
  });

  it('turn the parts on the ship into owned parts for version 1 and 2 codes too', () => {
    for (const version of [1, 2] as const) {
      const back = roundTrip(veteran(), version);
      expect(back.partsOwned, `v${version}`).toEqual(expect.arrayContaining(['hull.tin-turtle', 'nose.bolt-driver', 'wing.rocket-pod']));
      expect(back.loadout.noseLevel).toBe(5);
    }
  });
});

// --- Version 4 (still): Star levels --------------------------------------------------------

/** Every level this progress has beaten, at `stars` stars. */
function starEverything(progress: Profile['campaign'], stars: number): void {
  progress.stars = Object.fromEntries(progress.levelsDone.map((id) => [id, stars]));
}

describe('save codes, version 4: Star levels', () => {
  it('bring back the stars cleared in the campaign and in Supernova', () => {
    const p = latePilot();
    p.campaign.stars = { 'rustfall-1': 3, 'rustfall-2': 1, 'frostline-cave': 2, 'junk-dimension-night': 1 };
    p.supernova.stars = { 'rustfall-1': 2, [CATALOG.levels[19]]: 3 };
    const back = roundTrip(p);
    expect(back.campaign.stars).toEqual(p.campaign.stars);
    expect(back.supernova.stars).toEqual(p.supernova.stars);
  });

  it('bring back a veteran with a few Star levels', () => {
    const p = veteran();
    p.campaign.stars = { 'rustfall-1': 2, 'rustfall-3': 1 };
    expect(roundTrip(p).campaign.stars).toEqual(p.campaign.stars);
  });

  it('cost just 1 bit for a pilot without Star levels', () => {
    const p = newProfile(1, 'Bolt', 'hero-3', 'cadet');
    expect(cleanCode(makeSaveCode(p)).length).toBe(30); // the same 30 letters as before Star levels
    expect(roundTrip(p).campaign.stars).toEqual({});
  });

  it('stay short for a late-game pilot with every level at Star 3 (measured Dec 6, 2026)', () => {
    const p = latePilot();
    ownEverything(p);
    p.supernova.levelsDone = [...CATALOG.levels]; // every Supernova level too
    const before = cleanCode(makeSaveCode(p)).length; // 79 letters
    starEverything(p.campaign, 3);
    starEverything(p.supernova, 3);
    const after = cleanCode(makeSaveCode(p)).length; // 82 letters
    expect(after - before).toBeLessThanOrEqual(4);
    const back = roundTrip(p);
    expect(back.campaign.stars).toEqual(p.campaign.stars);
    expect(back.supernova.stars).toEqual(p.supernova.stars);
  });

  it('still fit the restore screen for the longest code there is: everything owned, every level, mixed stars', () => {
    const p = latePilot();
    ownEverything(p);
    p.supernova.levelsDone = [...CATALOG.levels];
    p.campaign.stars = Object.fromEntries(p.campaign.levelsDone.map((id, i) => [id, 1 + (i % 3)]));
    p.supernova.stars = Object.fromEntries(p.supernova.levelsDone.map((id, i) => [id, 1 + (i % 3)]));
    const code = makeSaveCode(p);
    expect(cleanCode(code).length).toBeLessThanOrEqual(128); // 110 letters (src/scenes/SaveCodeScene.ts takes 128)
    expect(codeLines(code).split('\n').length).toBeLessThanOrEqual(4);
    expect(roundTrip(p).supernova.stars).toEqual(p.supernova.stars);
  });

  it("leave Supernova's stars out until Supernova is unlocked", () => {
    const p = veteran();
    p.campaign.stars = { 'rustfall-1': 1 };
    p.supernova.levelsDone = ['rustfall-1'];
    p.supernova.stars = { 'rustfall-1': 3 }; // can't really happen, and isn't written
    const back = roundTrip(p);
    expect(back.campaign.stars).toEqual({ 'rustfall-1': 1 });
    expect(back.supernova.stars).toEqual({});
  });

  it('read version 1–3 codes with no stars', () => {
    for (const code of [VETERAN_V3, LATE_V3, '8B8J-0Q5S-G000-0000-0010-00C0-4268-C3', '4E8J-0Q5S-G000-0000-0010-0200']) {
      const result = readSaveCode(code, 1);
      if (!result.ok) throw new Error(result.reason);
      expect(result.profile.campaign.stars, code).toEqual({});
      expect(result.profile.supernova.stars, code).toEqual({});
    }
  });

  it('bring back any stars (300 random pilots, the garage and everything else too)', () => {
    const random = seeded(7);
    for (let n = 0; n < 300; n++) {
      const p = newProfile(1, 'Rando', 'hero-1', random() < 0.5 ? 'ace' : 'cadet');
      const beaten = (chance: number) => CATALOG.levels.filter(() => random() < chance);
      const someStars = (done: string[]) => Object.fromEntries(done.filter(() => random() < 0.6).map((id) => [id, 1 + Math.floor(random() * 3)]));
      p.campaign.levelsDone = beaten(random());
      p.campaign.stars = random() < 0.15 ? Object.fromEntries(p.campaign.levelsDone.map((id) => [id, 3])) : someStars(p.campaign.levelsDone);
      if (random() < 0.5) {
        p.supernova.unlocked = true;
        p.supernova.levelsDone = beaten(random());
        p.supernova.stars = someStars(p.supernova.levelsDone);
      }
      for (const id of CATALOG.noses.filter(() => random() < 0.3)) if (!p.partsOwned.includes(id)) p.partsOwned.push(id);
      p.scrap = Math.floor(random() * 100000);
      const back = roundTrip(p);
      expect(back.campaign.stars, `pilot ${n}`).toEqual(p.campaign.stars);
      expect(back.supernova.stars, `pilot ${n}`).toEqual(p.supernova.stars);
      expect(back.campaign.levelsDone, `pilot ${n}`).toEqual(p.campaign.levelsDone);
      expect(ownedParts(back), `pilot ${n}`).toEqual(ownedParts(p));
      expect(back.scrap, `pilot ${n}`).toBe(p.scrap);
    }
  });

  it('split the very longest codes onto four lines', () => {
    const longest = Array.from({ length: 28 }, () => 'ABCD').join('-'); // 112 letters
    const lines = codeLines(longest).split('\n');
    expect(lines.map((line) => line.split('-').length)).toEqual([7, 7, 7, 7]);
  });
});
