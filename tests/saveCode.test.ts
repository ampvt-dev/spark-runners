import { describe, expect, it } from 'vitest';
import { getItem } from '../src/data/registry';
import type { PoweredWeapon } from '../src/data/types';
import { DIFFICULTY } from '../src/data/difficulty';
import { buyItem, buyPowerLevel } from '../src/systems/hangar';
import { newProfile, type Profile } from '../src/systems/save';
import { CATALOG, cleanCode, makeSaveCode, readSaveCode, twoLines } from '../src/systems/saveCode';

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

function roundTrip(p: Profile): Profile {
  const result = readSaveCode(makeSaveCode(p), p.slot);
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

  it('work out what the parts cost, so trade-ins stay fair', () => {
    const p = veteran();
    expect(roundTrip(p).paid).toEqual(p.paid);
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

  it('split a long code onto two lines for the screen', () => {
    expect(twoLines('ABCD-EFGH')).toBe('ABCD-EFGH');
    expect(twoLines('AAAA-BBBB-CCCC-DDDD-EEEE-FFFF-GGGG-HH')).toBe('AAAA-BBBB-CCCC-DDDD\nEEEE-FFFF-GGGG-HH');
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
