/**
 * SAVE CODES: a pilot's progress squeezed into a short code a grown-up can
 * write down, like  K7PQ-2M9X-H4TA-0RWE-8B3N-VZ6C-Q
 *
 * Why: Safari can clear a website's saved data, and iPads get replaced.
 * Type the code into another iPad (Parent area → Restore) and the pilot is back.
 *
 * What's in a code: name, picture, Cadet or Ace, scrap, the parts on the ship
 * (with power levels), cleared levels, secrets found, paint and stickers
 * (worn and owned), Memory Chips found, and Supernova progress (version 3:
 * beaten the campaign?, Supernova levels, secrets and chips, the Far Rift and
 * the true ending). Everything else is
 * worked out again when the code is read (what you paid for parts, which
 * story scenes you've seen...). Play time and checkpoints aren't kept.
 *
 * How it works:
 *  1. Every piece becomes a few bits (0s and 1s). An item is stored as its
 *     number in the catalog list below, so a code is tiny.
 *  2. A checksum is added, so a typo is caught instead of loading wrong data.
 *  3. The bits are written 5 at a time as letters and digits (Crockford base 32:
 *     no I, L, O or U, so nothing looks alike). Case and dashes don't matter.
 *
 * IMPORTANT for anyone adding content: new items, levels and secrets must go
 * at the END of their lists, or old codes will read wrong. The tests check this.
 */
import { DECALS, PAINTS, STARTER_PAINT } from '../data/cosmetics';
import { DIFFICULTY } from '../data/difficulty';
import { HULLS } from '../data/hulls';
import { ITEMS } from '../data/items';
import { LEVELS } from '../data/levels';
import { MEMORY_CHIPS } from '../data/memoryChips';
import { AVATARS, NAME_MAX } from '../data/names';
import { NOSE_CANNONS } from '../data/noseCannons';
import { POWER_CORES, SHIELD_CORES } from '../data/cores';
import { TAIL_GUNS } from '../data/tailGuns';
import type { PoweredWeapon } from '../data/types';
import { WINGBOTS } from '../data/wingbots';
import { WORLDS } from '../data/worlds';
import { powerLevelCost, shopPrice } from './economy';
import { secretSaveOrder } from './secrets';
import { SLOTS, equipped } from './hangar';
import { FIRST_LEVEL, newProfile, type Loadout, type Profile } from './save';
import { updateCampaignBeaten } from './unlocks';
import { supernovaOpenExtras } from './supernova';

/**
 * Bump this (and keep reading the old one) if the layout of a code ever changes.
 *  1: the first codes (M4).
 *  2: adds paint, stickers and Memory Chips, and room for more levels and secrets.
 *  3: adds Supernova (at the very end, so everything before reads like version 2):
 *       1 bit   campaign beaten?
 *       1 bit   Supernova unlocked?   ...and only if it is:
 *       1 bit   Far Rift unlocked?
 *       1 bit   true ending?
 *       flags   Supernova levels cleared (7-bit count), secrets (6), Memory Chips (6)
 *     A pilot without Supernova only adds 2 bits.
 */
export const CODE_VERSION = 3;
const ALPHABET = '0123456789ABCDEFGHJKMNPQRSTVWXYZ';
const MAX_SCRAP = 2 ** 20 - 1; // about a million: more than anyone will hold

/** The lists items, levels and secrets are numbered by. Only ever add to the end! */
export const CATALOG = {
  hulls: HULLS.map((i) => i.id),
  noses: NOSE_CANNONS.map((i) => i.id),
  tails: TAIL_GUNS.map((i) => i.id),
  shields: SHIELD_CORES.map((i) => i.id),
  powers: POWER_CORES.map((i) => i.id),
  wings: WINGBOTS.map((i) => i.id),
  levels: LEVELS.map((l) => l.id),
  // Numbered by the world each secret leads to, so new secrets hidden in old levels still go at the end
  secrets: secretSaveOrder(LEVELS, WORLDS),
  paints: PAINTS.map((c) => c.id),
  decals: DECALS.map((c) => c.id),
  chips: MEMORY_CHIPS.map((c) => c.id),
};

/**
 * How many bits hold the length of each yes/no list. Version 1 only had room
 * for 63 levels and 31 secrets; version 2 has room for 127 and 63.
 */
const COUNT_BITS = {
  1: { levels: 6, secrets: 5 },
  2: { levels: 7, secrets: 6, paints: 5, decals: 5, chips: 6 },
  3: { levels: 7, secrets: 6, paints: 5, decals: 5, chips: 6 },
} as const;

/** The code versions this game can write (the newest is the usual one; tests write the old ones too). */
export type CodeVersion = 1 | 2 | 3;

export type CodeResult = { ok: true; profile: Profile } | { ok: false; reason: 'empty' | 'typo' | 'newer' };

// --- Making a code ---------------------------------------------------------------

/** Makes a pilot's save code. `version` is only changed by tests, to make old codes. */
export function makeSaveCode(p: Profile, version: CodeVersion = CODE_VERSION): string {
  const out = new BitWriter();
  const l = p.loadout;
  out.write(p.difficulty === 'ace' ? 1 : 0, 1);
  out.write(Math.max(0, AVATARS.indexOf(p.avatar)), 3);
  const letters = [...p.name.toUpperCase()].filter((ch) => ch >= 'A' && ch <= 'Z').slice(0, NAME_MAX);
  out.write(letters.length, 4);
  for (const ch of letters) out.write(ch.charCodeAt(0) - 65, 5);
  out.write(Math.min(MAX_SCRAP, Math.max(0, Math.floor(p.scrap))), 20);
  out.write(indexOf(CATALOG.hulls, l.hull), 5);
  out.write(indexOf(CATALOG.noses, l.nose), 5);
  out.write(l.noseLevel - 1, 4);
  out.write(l.tail ? indexOf(CATALOG.tails, l.tail) + 1 : 0, 5);
  out.write(l.tailLevel - 1, 4);
  out.write(l.tailMode, 1);
  out.write(indexOf(CATALOG.shields, l.shield), 5);
  out.write(indexOf(CATALOG.powers, l.power), 5);
  out.write(l.wingL ? indexOf(CATALOG.wings, l.wingL) + 1 : 0, 5);
  out.write(l.wingR ? indexOf(CATALOG.wings, l.wingR) + 1 : 0, 5);
  const bits = COUNT_BITS[version];
  writeFlags(out, CATALOG.levels, p.campaign.levelsDone, bits.levels);
  writeFlags(out, CATALOG.secrets, p.campaign.secretsFound, bits.secrets);
  if ('paints' in bits) {
    // Version 2: paint and sticker worn (sticker 0 = none), what's owned, and Memory Chips
    out.write(indexOf(CATALOG.paints, l.paint), 5);
    out.write(l.decal ? indexOf(CATALOG.decals, l.decal) + 1 : 0, 5);
    writeFlags(out, CATALOG.paints, p.cosmeticsOwned, bits.paints);
    writeFlags(out, CATALOG.decals, p.cosmeticsOwned, bits.decals);
    writeFlags(out, CATALOG.chips, p.campaign.memoryChips, bits.chips);
  }
  if (version >= 3) writeSupernova(out, p, COUNT_BITS[3]);

  // In front: the code version and a checksum of everything after it.
  // The total is padded to a whole number of letters (5 bits each).
  const body = out.bits;
  while ((3 + 10 + body.length) % 5 !== 0) body.push(0);
  const all = new BitWriter();
  all.write(version, 3);
  all.write(checksum(body), 10);
  all.bits.push(...body);
  return groups(toLetters(all.bits));
}

// --- Reading a code ----------------------------------------------------------------

export function readSaveCode(code: string, slot: 1 | 2): CodeResult {
  const clean = cleanCode(code);
  if (clean.length === 0) return { ok: false, reason: 'empty' };
  const bits = fromLetters(clean);
  if (!bits || bits.length < 13) return { ok: false, reason: 'typo' };
  const head = new BitReader(bits);
  const version = head.read(3);
  const sum = head.read(10);
  const body = bits.slice(13);
  if (version === 0 || checksum(body) !== sum) return { ok: false, reason: 'typo' };
  if (version > CODE_VERSION) return { ok: false, reason: 'newer' };

  try {
    const r = new BitReader(body);
    const difficulty = r.read(1) === 1 ? 'ace' : 'cadet';
    const avatar = AVATARS[r.read(3)] ?? AVATARS[0];
    const nameLength = r.read(4);
    let name = '';
    for (let i = 0; i < nameLength; i++) name += String.fromCharCode(65 + r.read(5));
    name = name.charAt(0) + name.slice(1).toLowerCase(); // "BOLT" → "Bolt", like the name keyboard
    const profile = newProfile(slot, name || 'Pilot', avatar, difficulty);
    profile.scrap = r.read(20);
    const l = profile.loadout;
    l.hull = pick(CATALOG.hulls, r.read(5));
    l.nose = pick(CATALOG.noses, r.read(5));
    l.noseLevel = range(r.read(4) + 1, 1, 11);
    l.tail = pickOrNone(CATALOG.tails, r.read(5));
    const tailLevel = r.read(4) + 1;
    l.tailLevel = l.tail ? range(tailLevel, 1, 11) : 1;
    l.tailMode = r.read(1);
    l.shield = pick(CATALOG.shields, r.read(5));
    l.power = pick(CATALOG.powers, r.read(5));
    l.wingL = pickOrNone(CATALOG.wings, r.read(5));
    l.wingR = pickOrNone(CATALOG.wings, r.read(5));
    const bits = COUNT_BITS[version === 1 ? 1 : version === 2 ? 2 : 3];
    profile.campaign.levelsDone = readFlags(r, CATALOG.levels, bits.levels);
    profile.campaign.secretsFound = readFlags(r, CATALOG.secrets, bits.secrets);
    if ('paints' in bits) {
      // Version 2 and up. (A version 1 code keeps a new pilot's paint: amber, no sticker.)
      l.paint = CATALOG.paints[r.read(5)] ?? STARTER_PAINT;
      l.decal = CATALOG.decals[r.read(5) - 1] ?? null;
      profile.cosmeticsOwned = [...readFlags(r, CATALOG.paints, bits.paints), ...readFlags(r, CATALOG.decals, bits.decals)];
      profile.campaign.memoryChips = readFlags(r, CATALOG.chips, bits.chips);
    }
    if (version >= 3) readSupernova(r, profile, COUNT_BITS[3]);
    fillInTheRest(profile);
    return { ok: true, profile };
  } catch {
    return { ok: false, reason: 'typo' }; // a number pointed past the end of a list
  }
}

/** Uppercase, no spaces or dashes, and the look-alikes fixed (O → 0, I and L → 1). */
export function cleanCode(code: string): string {
  return code
    .toUpperCase()
    .replace(/[\s-]/g, '')
    .replace(/O/g, '0')
    .replace(/[IL]/g, '1');
}

/**
 * Works out everything a code doesn't store:
 *  - what you paid for each part (for trade-in prices), at your difficulty's prices,
 *  - the secret levels you've opened,
 *  - the story scenes you've seen (the ones for levels you've cleared),
 *  - the shop: everything already seen (no wall of NEW badges).
 *  - whether the campaign is beaten (cleared the final level, so it isn't stored).
 *  - Supernova's open levels: its secret levels, and the Far Rift once unlocked.
 */
function fillInTheRest(p: Profile): void {
  const sn = p.supernova;
  const snFound = LEVELS.flatMap((l) => l.secrets ?? []).filter((s) => sn.secretsFound.includes(s.id));
  sn.levelsOpen = sn.unlocked ? [...supernovaOpenExtras(sn), ...snFound.map((s) => s.destination)] : [];
  p.paid = paidFor(p.loadout, p.difficulty);
  const found = LEVELS.flatMap((l) => l.secrets ?? []).filter((s) => p.campaign.secretsFound.includes(s.id));
  p.campaign.levelsOpen = [FIRST_LEVEL, ...found.map((s) => s.destination)];
  const done = LEVELS.filter((l) => p.campaign.levelsDone.includes(l.id) || sn.levelsDone.includes(l.id));
  p.storySeen = ['prologue', ...done.flatMap((l) => [l.story?.before, l.story?.after]).filter((s): s is string => !!s)];
  p.shopSeen = ITEMS.map((i) => i.id);
  updateCampaignBeaten(p);
}

/** What the parts on the ship would have cost. Parts every pilot starts with were free. */
export function paidFor(loadout: Loadout, difficulty: Profile['difficulty']): Record<string, number> {
  const mult = DIFFICULTY[difficulty].priceMult;
  const starter = newProfile(1, '', '', difficulty).loadout;
  const paid: Record<string, number> = {};
  for (const slot of SLOTS) {
    const id = equipped(loadout, slot);
    if (!id || id === equipped(starter, slot)) continue;
    const item = ITEMS.find((i) => i.id === id);
    if (item) paid[slot] = shopPrice(item.price, mult);
  }
  for (const slot of ['nose', 'tail'] as const) {
    const weapon = ITEMS.find((i) => i.id === loadout[slot]) as PoweredWeapon | undefined;
    const level = slot === 'nose' ? loadout.noseLevel : loadout.tailLevel;
    if (!weapon) continue;
    for (let n = 2; n <= level; n++) paid[`${slot}+${n}`] = powerLevelCost(weapon.powerPrice, n, mult);
  }
  return paid;
}

// --- Version 3: Supernova --------------------------------------------------------------

type FlagBits = { levels: number; secrets: number; chips: number };

/** Writes the Supernova part of a version 3 code (see CODE_VERSION for the layout). */
function writeSupernova(out: BitWriter, p: Profile, bits: FlagBits): void {
  const sn = p.supernova;
  out.write(p.campaignBeaten ? 1 : 0, 1);
  out.write(sn.unlocked ? 1 : 0, 1);
  if (!sn.unlocked) return;
  out.write(sn.farRiftUnlocked ? 1 : 0, 1);
  out.write(sn.trueEnding ? 1 : 0, 1);
  writeFlags(out, CATALOG.levels, sn.levelsDone, bits.levels);
  writeFlags(out, CATALOG.secrets, sn.secretsFound, bits.secrets);
  writeFlags(out, CATALOG.chips, sn.memoryChips, bits.chips);
}

/** Reads it back. A restored pilot starts with the Supernova switch off. */
function readSupernova(r: BitReader, p: Profile, bits: FlagBits): void {
  const sn = p.supernova;
  p.campaignBeaten = r.read(1) === 1;
  sn.unlocked = r.read(1) === 1;
  if (!sn.unlocked) return;
  sn.farRiftUnlocked = r.read(1) === 1;
  sn.trueEnding = r.read(1) === 1;
  sn.levelsDone = readFlags(r, CATALOG.levels, bits.levels);
  sn.secretsFound = readFlags(r, CATALOG.secrets, bits.secrets);
  sn.memoryChips = readFlags(r, CATALOG.chips, bits.chips);
}

// --- Little helpers ------------------------------------------------------------------

const indexOf = (list: string[], id: string) => Math.max(0, list.indexOf(id));
const range = (n: number, min: number, max: number) => Math.min(max, Math.max(min, n));

function pick(list: string[], index: number): string {
  if (index >= list.length) throw new Error('No such item');
  return list[index];
}
const pickOrNone = (list: string[], n: number) => (n === 0 ? null : pick(list, n - 1));

/**
 * A count, then one yes/no bit for each entry in the list. The "no"s at the
 * end are left off (the count says where to stop), so a new pilot's code stays short.
 */
function writeFlags(out: BitWriter, list: string[], have: string[], countBits: number): void {
  let count = list.length;
  while (count > 0 && !have.includes(list[count - 1])) count--;
  out.write(count, countBits);
  for (const id of list.slice(0, count)) out.write(have.includes(id) ? 1 : 0, 1);
}
function readFlags(r: BitReader, list: string[], countBits: number): string[] {
  const count = r.read(countBits);
  const out: string[] = [];
  for (let i = 0; i < count; i++) if (r.read(1) === 1 && list[i]) out.push(list[i]); // unknown ones (from a newer game) are skipped
  return out;
}

/** A 10-bit checksum (CRC-10). Catches any single typo, and two letters swapped. */
function checksum(bits: number[]): number {
  let crc = 0;
  for (const bit of bits) {
    const top = (crc >> 9) & 1;
    crc = (crc << 1) & 0x3ff;
    if (top ^ bit) crc ^= 0x233;
  }
  return crc;
}

function toLetters(bits: number[]): string {
  let out = '';
  for (let i = 0; i < bits.length; i += 5) {
    const n = bits.slice(i, i + 5).reduce((v, b) => v * 2 + b, 0);
    out += ALPHABET[n];
  }
  return out;
}
function fromLetters(text: string): number[] | null {
  const bits: number[] = [];
  for (const ch of text) {
    const n = ALPHABET.indexOf(ch);
    if (n < 0) return null;
    for (let b = 4; b >= 0; b--) bits.push((n >> b) & 1);
  }
  return bits;
}

/** "ABCD-EFGH-JKMN-PQRS-TVWX-YZ01" → two shorter lines, so a long code fits on screen. */
export function twoLines(code: string): string {
  const groups = code.split('-');
  if (groups.length <= 5) return code;
  const half = Math.ceil(groups.length / 2);
  return `${groups.slice(0, half).join('-')}\n${groups.slice(half).join('-')}`;
}

/** "ABCDEFGHJ" → "ABCD-EFGH-J", easier to read out and copy. */
const groups = (text: string) => text.match(/.{1,4}/g)!.join('-');

class BitWriter {
  bits: number[] = [];
  write(value: number, width: number): void {
    if (value < 0 || value >= 2 ** width) throw new Error(`${value} doesn't fit in ${width} bits`);
    for (let b = width - 1; b >= 0; b--) this.bits.push(Math.floor(value / 2 ** b) % 2);
  }
}

class BitReader {
  private at = 0;
  constructor(private bits: number[]) {}
  read(width: number): number {
    let value = 0;
    for (let i = 0; i < width; i++) value = value * 2 + (this.bits[this.at++] ?? 0);
    return value;
  }
}
