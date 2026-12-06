/**
 * CALLSIGN WORDS: the only words a pilot's leaderboard name can be made of.
 *
 * A callsign is one word from ADJECTIVES plus one from NOUNS, like
 * "Turbo Otter". Nobody ever types a name: kids pick words from these lists
 * (or re-roll), so a real name, or anything rude, can never go online.
 *
 * THIS ONE FILE IS SHARED. The game reads it, and so does the leaderboard
 * server (leaderboard/src/words.ts imports it). The server only ever stores
 * two numbers, a word's place in each list, and builds the name from its
 * copy of these lists. So the game and the server always agree.
 *
 * BEFORE CHANGING A WORD (a grown-up job):
 *  1. Only ever ADD to the END of a list. Scores already on the leaderboard
 *     point at words by their place, so moving or removing one would rename
 *     other pilots.
 *  2. Keep words short, friendly and easy for an 8-year-old to read. No real
 *     names, no brands, nothing that could pair into something rude, mean or
 *     scary.
 *  3. Add the word to the approved list in tests/callsigns.test.ts.
 *  4. Make the review list again: npx tsx scripts/gen-callsign-pairs.ts
 *  5. A grown-up reads every pair in design/callsign-pairs.md once more.
 *
 * No imports here on purpose: the server can use this file without pulling
 * in any of the game.
 */

/** Friendly describing words: the first half of a callsign. */
export const ADJECTIVES: readonly string[] = [
  'Turbo',
  'Sunny',
  'Happy',
  'Lucky',
  'Brave',
  'Zippy',
  'Speedy',
  'Jolly',
  'Cosmic',
  'Super',
  'Mighty',
  'Clever',
  'Gentle',
  'Shiny',
  'Cheery',
  'Plucky',
  'Fluffy',
  'Starry',
  'Breezy',
  'Peppy',
  'Nimble',
  'Rapid',
  'Merry',
  'Bold',
];

/** Friendly animals and things: the second half of a callsign. */
export const NOUNS: readonly string[] = [
  'Otter',
  'Panda',
  'Falcon',
  'Penguin',
  'Dolphin',
  'Koala',
  'Puffin',
  'Zebra',
  'Owl',
  'Turtle',
  'Llama',
  'Parrot',
  'Narwhal',
  'Comet',
  'Rocket',
  'Meteor',
  'Bubble',
  'Lantern',
  'Kite',
  'Acorn',
  'Marble',
  'Sparrow',
  'Badger',
  'Walrus',
];
