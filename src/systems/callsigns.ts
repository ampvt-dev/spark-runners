/**
 * CALLSIGNS: made-up leaderboard names like "Turbo Otter".
 *
 * A callsign is just two numbers: which word from ADJECTIVES and which from
 * NOUNS (src/data/callsigns.ts). Kids pick words with arrows, or re-roll for
 * a random pair. There's no text box anywhere, so a pilot's real name never
 * goes online.
 *
 * This file also writes the grown-ups' review list, every adjective + noun
 * pair, to design/callsign-pairs.md (scripts/gen-callsign-pairs.ts runs it).
 *
 * No Phaser here, so tests/callsigns.test.ts can check everything.
 */
import { ADJECTIVES, NOUNS } from '../data/callsigns';

/** A callsign: a word's place in each list (0 = the first word). */
export interface Callsign {
  adj: number;
  noun: number;
}

/** A random number from 0 up to (not including) 1. Tests pass in a predictable one. */
export type Rng = () => number;

/** True if both numbers point at real words (whole numbers, inside the lists). */
export function isCallsign(c: { adj: unknown; noun: unknown } | null | undefined): c is Callsign {
  if (!c) return false;
  const inList = (n: unknown, length: number) => Number.isInteger(n) && (n as number) >= 0 && (n as number) < length;
  return inList(c.adj, ADJECTIVES.length) && inList(c.noun, NOUNS.length);
}

/** The words, like "Turbo Otter". */
export function callsignName(c: Callsign): string {
  return `${ADJECTIVES[c.adj]} ${NOUNS[c.noun]}`;
}

/** A random callsign (the re-roll button). */
export function rollCallsign(rng: Rng = Math.random): Callsign {
  return { adj: Math.floor(rng() * ADJECTIVES.length), noun: Math.floor(rng() * NOUNS.length) };
}

/**
 * A re-roll that always changes something, so tapping it never seems to do nothing.
 * (Tries a few times; the chance of the same pair even twice is 1 in 576.)
 */
export function rerollCallsign(old: Callsign, rng: Rng = Math.random): Callsign {
  for (let i = 0; i < 5; i++) {
    const c = rollCallsign(rng);
    if (c.adj !== old.adj || c.noun !== old.noun) return c;
  }
  return { adj: (old.adj + 1) % ADJECTIVES.length, noun: old.noun };
}

/** The arrows: the next (step 1) or previous (step -1) word, going round the list. */
export function stepWord(index: number, step: 1 | -1, length: number): number {
  return (((index + step) % length) + length) % length;
}

/** Every pair, adjective by adjective: 'Turbo Otter', 'Turbo Panda'... */
export function allCallsignNames(): string[] {
  return ADJECTIVES.flatMap((adj) => NOUNS.map((noun) => `${adj} ${noun}`));
}

/**
 * A short "fingerprint" of both lists (FNV-1a, in hex). It changes if any
 * word changes, so the review file shows which lists a grown-up read.
 */
export function listFingerprint(): string {
  let hash = 0x811c9dc5;
  for (const ch of [...ADJECTIVES, '|', ...NOUNS].join(',')) {
    hash ^= ch.charCodeAt(0);
    hash = Math.imul(hash, 0x01000193) >>> 0;
  }
  return hash.toString(16).padStart(8, '0');
}

/**
 * The grown-ups' review list: every adjective + noun pair, one adjective per
 * section. scripts/gen-callsign-pairs.ts writes it to design/callsign-pairs.md,
 * and a test checks that file is up to date with the lists.
 */
export function pairsReviewMarkdown(): string {
  const lines = [
    '# Callsign pairs: please read once before the leaderboard goes online',
    '',
    `Every leaderboard name is one adjective + one noun. This lists all **${ADJECTIVES.length * NOUNS.length} pairs** ` +
      `(${ADJECTIVES.length} adjectives × ${NOUNS.length} nouns), so a grown-up can check that none reads rude, mean or scary by accident.`,
    '',
    'How to approve:',
    '',
    '1. Read every pair below.',
    '2. If a word should go, tell the developer: words can only be added to the end of a list, so a bad word gets swapped before launch, not after.',
    '3. When every pair is fine, copy the list fingerprint below into `APPROVED_PAIRS_FINGERPRINT` in `src/config/leaderboard.ts`. Until then (or if any word changes later) the leaderboard stays switched off in the game.',
    '',
    `List fingerprint: \`${listFingerprint()}\` (it changes whenever a word changes; this file is made by \`npx tsx scripts/gen-callsign-pairs.ts\`).`,
    '',
    `Adjectives: ${ADJECTIVES.join(', ')}`,
    '',
    `Nouns: ${NOUNS.join(', ')}`,
    '',
  ];
  for (const adj of ADJECTIVES) {
    lines.push(`## ${adj}`, '', NOUNS.map((noun) => `${adj} ${noun}`).join(' · '), '');
  }
  return lines.join('\n');
}
