/**
 * WORDS: the leaderboard's callsign word lists.
 *
 * These are the very same lists the game uses: this file reads them straight
 * from the game's own file (src/data/callsigns.ts), so the two can never be
 * different. A name on the leaderboard is always built here, on the server,
 * from two numbers. Nobody can send a name, so nobody can send a rude one.
 */
import { ADJECTIVES, NOUNS } from '../../src/data/callsigns';

export { ADJECTIVES, NOUNS };

/** True when (adj, noun) points at a real word in each list. */
export function isWordPair(adj: unknown, noun: unknown): boolean {
  return (
    typeof adj === 'number' &&
    typeof noun === 'number' &&
    Number.isInteger(adj) &&
    Number.isInteger(noun) &&
    adj >= 0 &&
    adj < ADJECTIVES.length &&
    noun >= 0 &&
    noun < NOUNS.length
  );
}

/** The callsign for two word numbers: 0 and 0 → "Turbo Otter". */
export function nameOf(adj: number, noun: number): string {
  return `${ADJECTIVES[adj]} ${NOUNS[noun]}`;
}
