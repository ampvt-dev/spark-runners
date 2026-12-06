/**
 * CALLSIGNS: the leaderboard's word lists are safe for kids.
 *
 *  - Every word is on the approved list below (so a word can't sneak in
 *    without someone changing this test too).
 *  - No word, and no adjective + noun pair, contains a blocked word.
 *  - No duplicates, sensible lengths, only plain letters.
 *  - The grown-ups' review file (design/callsign-pairs.md) is up to date.
 *  - Picking, stepping and re-rolling only ever give real words.
 *
 * The rude words in the blocklist are scrambled with ROT13 (every letter
 * moved 13 places along the alphabet), so nobody has to read them here.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { ADJECTIVES, NOUNS } from '../src/data/callsigns';
import {
  allCallsignNames,
  callsignName,
  isCallsign,
  listFingerprint,
  pairsReviewMarkdown,
  rerollCallsign,
  rollCallsign,
  stepWord,
} from '../src/systems/callsigns';

/** The words a grown-up has read. Change these only together with the lists, and re-read design/callsign-pairs.md. */
const APPROVED_ADJECTIVES = [
  'Turbo', 'Sunny', 'Happy', 'Lucky', 'Brave', 'Zippy', 'Speedy', 'Jolly', 'Cosmic', 'Super', 'Mighty', 'Clever',
  'Gentle', 'Shiny', 'Cheery', 'Plucky', 'Fluffy', 'Starry', 'Breezy', 'Peppy', 'Nimble', 'Rapid', 'Merry', 'Bold',
];
const APPROVED_NOUNS = [
  'Otter', 'Panda', 'Falcon', 'Penguin', 'Dolphin', 'Koala', 'Puffin', 'Zebra', 'Owl', 'Turtle', 'Llama', 'Parrot',
  'Narwhal', 'Comet', 'Rocket', 'Meteor', 'Bubble', 'Lantern', 'Kite', 'Acorn', 'Marble', 'Sparrow', 'Badger', 'Walrus',
];

/** ROT13: turns the scrambled words back into real ones (and real ones into scrambled ones). */
function rot13(text: string): string {
  return text.replace(/[a-z]/g, (ch) => String.fromCharCode(((ch.charCodeAt(0) - 97 + 13) % 26) + 97));
}

/**
 * BLOCKED anywhere inside a word or a pair (written together, no space).
 * Mean, scary or yucky words, in plain English:
 */
const BLOCKED_INSIDE_PLAIN = [
  'dumb', 'stupid', 'idiot', 'ugly', 'loser', 'hate', 'kill', 'dead', 'death', 'blood', 'gore', 'evil', 'scary',
  'creep', 'weird', 'freak', 'fool', 'moron', 'nerd', 'geek', 'lame', 'gross', 'smell', 'stink', 'poop', 'fart',
  'burp', 'snot', 'vomit', 'puke', 'toilet', 'butt', 'boob', 'nude', 'naked', 'sexy', 'weapon', 'bomb', 'ghost',
  'zombie', 'demon', 'devil', 'hell', 'witch', 'skull', 'grave', 'coffin', 'monster', 'vampire', 'beast', 'scream',
  'fear', 'panic', 'angry', 'rage', 'crazy', 'psycho', 'drunk', 'beer', 'drug', 'smoke', 'cigar', 'vape', 'poison',
  'knife', 'sword', 'shoot', 'stab', 'punch', 'slap', 'fight', 'wimp', 'nasty', 'sick', 'pimple', 'snore', 'lazy',
];
/** ...and rude words and slurs, scrambled with ROT13: */
const BLOCKED_INSIDE_SCRAMBLED = [
  'shpx', 'fuvg', 'cvff', 'phag', 'pbpx', 'qvpx', 'cevpx', 'gjng', 'jnax', 'ovgpu', 'onfgneq', 'fyhg', 'jube', 'gvgf',
  'pens', 'qnza', 'obyybpx', 'ohttre', 'snt', 'avtt', 'ergneq', 'fcnm', 'encr', 'cbea', 'cravf', 'intvan', 'nany',
  'nahf', 'anmv', 'uvgyre', 'wvmm', 'qvyqb', 'chor', 'gheq', 'xvyy', 'zhgvyng', 'betl', 'ubbxre', 'unaqwbo',
];
/** Short words that are only blocked as a WHOLE word (inside a longer word they're fine: "Speedy" has "pee" in it). */
const BLOCKED_WHOLE_PLAIN = ['pee', 'fat', 'bum', 'gun', 'war', 'hot', 'sad', 'mad', 'cry', 'die', 'poo', 'nut', 'pig', 'rat', 'cow', 'ape'];
const BLOCKED_WHOLE_SCRAMBLED = ['nff', 'gvg', 'frk', 'phz', 'ubzb'];

/** Real names, brands and characters that must never be part of a callsign. */
const BLOCKED_NAMES = [
  'mario', 'sonic', 'pikachu', 'pokemon', 'disney', 'lego', 'barbie', 'batman', 'elsa', 'minecraft', 'roblox',
  'fortnite', 'nike', 'apple', 'google', 'marvel', 'yoda', 'shrek', 'nemo', 'dora', 'peppa', 'bluey', 'olaf',
];

const BLOCKED_INSIDE = [...BLOCKED_INSIDE_PLAIN, ...BLOCKED_INSIDE_SCRAMBLED.map(rot13), ...BLOCKED_NAMES];
const BLOCKED_WHOLE = [...BLOCKED_WHOLE_PLAIN, ...BLOCKED_WHOLE_SCRAMBLED.map(rot13)];

/** Every word, lowercase. */
const words = [...ADJECTIVES, ...NOUNS].map((w) => w.toLowerCase());

describe('the callsign word lists', () => {
  it('are exactly the approved lists, in order', () => {
    expect([...ADJECTIVES]).toEqual(APPROVED_ADJECTIVES);
    expect([...NOUNS]).toEqual(APPROVED_NOUNS);
  });

  it('are about 24 × 24 words', () => {
    expect(ADJECTIVES.length).toBe(24);
    expect(NOUNS.length).toBe(24);
    expect(allCallsignNames()).toHaveLength(576);
  });

  it('have no duplicates (in a list, or between the lists)', () => {
    expect(new Set(words).size).toBe(words.length);
  });

  it('are short, plain words starting with a capital (easy to read)', () => {
    for (const word of [...ADJECTIVES, ...NOUNS]) {
      expect(word, word).toMatch(/^[A-Z][a-z]+$/);
      expect(word.length, word).toBeGreaterThanOrEqual(3);
      expect(word.length, word).toBeLessThanOrEqual(7);
    }
    // The longest callsign still fits on one line of the leaderboard
    for (const name of allCallsignNames()) expect(name.length, name).toBeLessThanOrEqual(15);
  });

  it('the blocklist is decoded right (a quick sanity check on ROT13)', () => {
    expect(rot13('uryyb')).toBe('hello');
    expect(BLOCKED_INSIDE.length).toBeGreaterThan(100);
  });

  it('have no blocked word inside any word', () => {
    for (const word of words) {
      for (const bad of BLOCKED_INSIDE) expect(word.includes(bad), `"${word}" contains a blocked word`).toBe(false);
      expect(BLOCKED_WHOLE.includes(word), `"${word}" is a blocked word`).toBe(false);
    }
  });

  it('make no blocked word in any pair, even written together with no space', () => {
    for (const name of allCallsignNames()) {
      const together = name.toLowerCase().replace(' ', '');
      for (const bad of BLOCKED_INSIDE) expect(together.includes(bad), `"${name}" makes a blocked word`).toBe(false);
      for (const part of name.toLowerCase().split(' ')) expect(BLOCKED_WHOLE.includes(part)).toBe(false);
    }
  });
});

describe('the grown-ups review file', () => {
  const file = readFileSync(join(import.meta.dirname, '..', 'design', 'callsign-pairs.md'), 'utf8');

  it('is up to date with the lists (run: npx tsx scripts/gen-callsign-pairs.ts)', () => {
    expect(file).toBe(pairsReviewMarkdown());
  });

  it('lists every single pair and the lists fingerprint', () => {
    for (const name of allCallsignNames()) expect(file.includes(name), name).toBe(true);
    expect(file.includes(listFingerprint())).toBe(true);
  });
});

describe('picking a callsign', () => {
  it('builds the name from the two numbers', () => {
    expect(callsignName({ adj: 0, noun: 0 })).toBe('Turbo Otter');
    expect(callsignName({ adj: 23, noun: 23 })).toBe('Bold Walrus');
  });

  it('only accepts whole numbers inside the lists', () => {
    expect(isCallsign({ adj: 0, noun: 23 })).toBe(true);
    expect(isCallsign({ adj: -1, noun: 0 })).toBe(false);
    expect(isCallsign({ adj: 24, noun: 0 })).toBe(false);
    expect(isCallsign({ adj: 0, noun: 24 })).toBe(false);
    expect(isCallsign({ adj: 1.5, noun: 0 })).toBe(false);
    expect(isCallsign({ adj: '1', noun: 0 })).toBe(false);
    expect(isCallsign(null)).toBe(false);
  });

  it('re-rolls to real words, and always to a different pair', () => {
    let seed = 1;
    const rng = () => {
      seed = (seed * 16807) % 2147483647;
      return seed / 2147483647;
    };
    let c = rollCallsign(rng);
    for (let i = 0; i < 500; i++) {
      const next = rerollCallsign(c, rng);
      expect(isCallsign(next)).toBe(true);
      expect(next.adj !== c.adj || next.noun !== c.noun).toBe(true);
      c = next;
    }
    // Even an rng stuck on one number still changes the pair
    const stuck = () => 0;
    expect(rerollCallsign({ adj: 0, noun: 0 }, stuck)).not.toEqual({ adj: 0, noun: 0 });
    expect(rollCallsign(() => 0.9999)).toEqual({ adj: 23, noun: 23 });
  });

  it('steps round the list with the arrows', () => {
    expect(stepWord(0, 1, 24)).toBe(1);
    expect(stepWord(23, 1, 24)).toBe(0);
    expect(stepWord(0, -1, 24)).toBe(23);
  });
});
