/**
 * MEMORY CHIPS: little glowing chips hidden in levels. Each one holds an old
 * log from Emperor Null's memory, and together they tell where he came from.
 *
 * A chip floats down at a set time in its level (`at` seconds in, `x` across
 * the screen, usually somewhere you have to go out of your way for). Grab it
 * and it's yours for good. Watch the ones you've found from the galaxy map (Chips).
 *
 * The big secret, told a chip at a time: Null started out as NUL-1, a small
 * tidy-up robot that {mentor} built long ago. Then something scrambled his
 * "keep things tidy" setting into "TIDY EVERYTHING. FOREVER." (See
 * design/notes/memory-chips.md for the whole story, world by world.)
 *
 * Same rules as the story (src/data/story.ts): 12 words or fewer a line,
 * a joke in every chip, and robots talk in CAPITALS.
 */
import type { StoryScene } from './types';

export interface MemoryChip {
  id: string; // also the id of its story scene, e.g. 'chip-1'
  levelId: string; // the level it's hidden in
  at: number; // seconds into the level when it floats in
  x: number; // where across the screen (0 = left edge, 768 = right edge)
  scene: StoryScene; // what plays when you watch it
}

const CHAPTER = 'Memory Chip';

/** Builds a chip. Its scene is played over the hangar picture. */
function chip(n: number, levelId: string, at: number, x: number, title: string, lines: StoryScene['lines']): MemoryChip {
  const id = `chip-${n}`;
  return { id, levelId, at, x, scene: { id, chapter: `${CHAPTER} ${n}`, title, place: 'hangar', lines } };
}

export const MEMORY_CHIPS: MemoryChip[] = [
  chip(1, 'rustfall-2', 95, 90, 'Log One: Hello', [
    { who: 'null', text: 'LOG ONE. I AM NUL-1, A VERY SMALL TIDY-UP ROBOT.' },
    { who: 'null', mood: 'happy', text: 'MY MAKER SAYS: KEEP THE JUNKYARD NEAT. I LOVE NEAT.' },
    { who: 'null', text: 'TODAY I SORTED 400 BOLTS. AND ONE VERY SURPRISED CAT.' },
    { who: 'droid', mood: 'worried', text: 'Wait. Emperor Null used to be a little cleaning bot?' },
    { who: 'pilot', text: 'A cleaning bot who wants the whole galaxy. Tidy.' },
  ]),
  chip(2, 'rustfall-4', 40, 680, 'Log Two: More Arms', [
    { who: 'null', text: 'LOG TWO. THE JUNKYARD GETS MESSIER EVERY SINGLE DAY.' },
    { who: 'null', mood: 'worried', text: 'IF I HAD MORE ARMS, I COULD TIDY FASTER.' },
    { who: 'null', mood: 'happy', text: 'I BUILT MYSELF TWELVE NEW ARMS. ALSO A MOP.' },
    { who: 'mentor', mood: 'worried', text: 'Twelve arms and a mop. I remember that little bot...' },
    { who: 'droid', text: 'You KNEW him? Were you friends? Was he ticklish?' },
  ]),
  chip(3, 'rustfall-vault', 35, 384, 'Log Three: The Note', [
    { who: 'null', text: 'LOG THREE. MY MAKER LEFT ME A NOTE TODAY.' },
    { who: 'null', mood: 'happy', text: "IT SAYS: 'BE GOOD, NUL. TIDY, BUT NOT TOO TIDY.'" },
    { who: 'null', mood: 'worried', text: 'HOW TIDY IS TOO TIDY? I WILL CALCULATE. FOREVER.' },
    { who: 'mentor', mood: 'worried', text: 'I wrote that note. A long, long time ago.' },
    { who: 'droid', mood: 'panic', text: 'YOU built Emperor Null?! I need to sit down.' },
    { who: 'mentor', text: "You don't have legs that bend." },
  ]),

  // --- Neon Bazaar (World 5): Null buys a crown and a very loud speaker ---
  // These are chips 10 and 11. Chips 4 to 9 (Frostline, Verdance, Coral Deep) are
  // written on other branches: when they're merged, keep the list in number order
  // (... 8, 9, 10, 11), because save codes count chips by their place in this list.
  chip(10, 'neon-bazaar-2', 125, 680, 'Log Ten: The Crown', [
    { who: 'null', text: 'LOG TEN. MY HELPERS TIDY. BUT NOBODY LISTENS TO ME.' },
    { who: 'null', mood: 'worried', text: 'NOBODY OBEYS A ROBOT WITHOUT A HAT.' },
    { who: 'null', mood: 'happy', text: 'SO I BOUGHT A CROWN AT THE NEON BAZAAR. SPARKLY!' },
    { who: 'droid', text: 'He bought his crown at a market? Was it on sale?' },
    { who: 'mentor', mood: 'worried', text: "A crown doesn't make a king. Just a robot in a hat." },
  ]),
  chip(11, 'neon-bazaar-shop', 40, 384, 'Log Eleven: Very Loud', [
    { who: 'null', text: 'LOG ELEVEN. THE CROWN WORKS. BUT NOBODY CAN HEAR ME.' },
    { who: 'null', mood: 'happy', text: 'SO I BOUGHT A VERY LOUD SPEAKER. THE LOUDEST ONE.' },
    { who: 'null', mood: 'happy', text: 'ATTENTION, GALAXY! I AM EMPEROR NULL! TIDY UP OR ELSE!' },
    { who: 'droid', mood: 'panic', text: "So THAT'S why he always talks in capital letters!" },
    { who: 'pilot', text: "Next time, I'm bringing earmuffs." },
  ]),
];

/** The chips hidden in one level. */
export function chipsInLevel(levelId: string): MemoryChip[] {
  return MEMORY_CHIPS.filter((c) => c.levelId === levelId);
}
