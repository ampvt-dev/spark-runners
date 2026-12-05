/**
 * THE STORY, Chapter 3: Verdance.
 *
 * After Frostline, Emperor Null's brain is extra hot and extra grumpy.
 * Now he has found Verdance, a wild jungle planet, and it is MESSY: leaves
 * everywhere, and not one straight line. So his gardening robots are
 * "tidying" it, trimming every tree and bush into a neat cube.
 *
 * Same rules as Chapter 1 (see src/data/worlds/rustfall/story.ts):
 *   - 12 words or fewer per line (the tests check).
 *   - Every scene has at least one joke.
 *   - Emperor Null talks in CAPITALS.
 *   - {pilot}, {droid} and {mentor} are swapped for their names.
 *   - place: 'verdance' shows the jungle behind the talking, 'hangar' the hangar.
 */
import type { StoryScene } from '../../types';

const CH3 = 'Chapter 3: Verdance';

export const VERDANCE_STORY: StoryScene[] = [
  // --- Verdance 1: Canopy Run ---------------------------------------------------------
  {
    id: 'verdance-1-before',
    chapter: CH3,
    title: 'The Jungle Planet',
    place: 'verdance',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Warm air! Green trees! No snow! I could hug this planet.' },
      { who: 'mentor', text: 'Verdance. Giant leaves, glowing mushrooms, waterfalls everywhere.' },
      { who: 'mentor', mood: 'worried', text: 'But look down there. Why are some trees square?' },
      { who: 'pilot', text: "Square trees? That's not how trees work." },
    ],
  },
  {
    id: 'verdance-1-after',
    chapter: CH3,
    title: 'Null Tidies Up',
    place: 'hangar',
    lines: [
      { who: 'null', mood: 'worried', text: 'THIS JUNGLE IS A MESS. LEAVES EVERYWHERE. NOT ONE STRAIGHT LINE.' },
      { who: 'null', mood: 'happy', text: 'MY ROBOTS WILL TRIM EVERY TREE INTO A CUBE. SO TIDY.' },
      { who: 'droid', mood: 'worried', text: 'Cube trees? Where will the birds sit? On the corners?' },
      { who: 'mentor', text: "A tidy jungle isn't a jungle. Let's stop those trimmers." },
    ],
  },

  // --- Verdance 2: Waterfall Gorge ------------------------------------------------------
  {
    id: 'verdance-2-before',
    chapter: CH3,
    title: 'Footsteps',
    place: 'verdance',
    lines: [
      { who: 'mentor', text: 'Next stop, Waterfall Gorge. Mist, rainbows, and lots of robots.' },
      { who: 'mentor', mood: 'worried', text: 'I keep hearing tiny footsteps behind us. Sneaky ones.' },
      { who: 'droid', mood: 'worried', text: 'Behind us? Somebody please give me eyes in the back.' },
      { who: 'pilot', text: "I'll keep one eye on my tail." },
    ],
  },
  {
    id: 'verdance-2-after',
    chapter: CH3,
    title: 'Snip Snap',
    place: 'verdance',
    lines: [
      { who: 'null', mood: 'happy', text: 'YOU MADE A MESS OF MY ROBOTS. BIG SNIP WILL TIDY YOU.' },
      { who: 'droid', mood: 'panic', text: 'Big Snip? But I just had my antenna trimmed!' },
      { who: 'mentor', text: 'It guards the Hedge Maze. Null trimmed half the jungle into it.' },
    ],
  },

  // --- Verdance 3: The Hedge Maze -------------------------------------------------------
  {
    id: 'verdance-3-before',
    chapter: CH3,
    title: 'The Hedge Maze',
    place: 'verdance',
    lines: [
      { who: 'mentor', mood: 'worried', text: 'The Hedge Maze. Every bush cut into a perfect cube.' },
      { who: 'mentor', text: 'Watch out for Cube Bots. Scrap one and it pops apart!' },
      { who: 'droid', mood: 'worried', text: 'Robots that turn into MORE robots? That is not fair.' },
      { who: 'pilot', text: 'More robots, more scrap. Sounds fair to me.' },
    ],
  },
  {
    id: 'verdance-3-after',
    chapter: CH3,
    title: 'The Logger Walker',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Big Snip got snipped! I would like that on a T-shirt.' },
      { who: 'mentor', text: 'Its map shows the Cube Factory. Trees in, cubes out.' },
      { who: 'mentor', mood: 'worried', text: 'The Logger Walker runs it. It stomps around on giant legs.' },
      { who: 'droid', text: "Giant legs? Mine don't even bend. I'm so jealous." },
      { who: 'pilot', text: 'To the Cube Factory!' },
    ],
  },

  // --- Verdance 4: The Cube Factory -----------------------------------------------------
  {
    id: 'verdance-4-before',
    chapter: CH3,
    title: 'The Cube Factory',
    place: 'verdance',
    music: 'cube-factory',
    lines: [
      { who: 'null', mood: 'happy', text: 'LOGGER WALKER! TRIM THAT TAPE SHIP INTO A NICE NEAT CUBE.' },
      { who: 'droid', mood: 'worried', text: "I don't want to be a cube! I'm round-ish!" },
      { who: 'mentor', text: 'When its saws start spinning, back off and keep shooting!' },
      { who: 'pilot', text: 'Sorry, Null. Jungles are supposed to be messy.' },
    ],
  },
  {
    id: 'verdance-4-after',
    chapter: CH3,
    title: 'Verdance Grows Back',
    place: 'hangar',
    music: 'title',
    lines: [
      { who: 'droid', mood: 'happy', text: 'The Logger Walker is scrap! Verdance is free!' },
      { who: 'mentor', mood: 'happy', text: 'Look. The cube trees are already growing their branches back.' },
      { who: 'null', mood: 'worried', text: 'MY BEAUTIFUL CUBES! NOW THEY HAVE TWIGS. AND LEAVES. UGH.' },
      { who: 'null', text: 'FINE. NULL WILL FIND A PLANET THAT LIKES BEING TIDY.' },
      { who: 'droid', text: 'Good luck. Planets love being messy. So do I.' },
      { who: 'mentor', text: 'Three worlds free, {pilot}. Keep that ship flying.' },
    ],
    ending: 'End of Chapter 3\nMore planets coming soon!',
  },

  // --- Secret: Glowcap Grotto -----------------------------------------------------------
  {
    id: 'verdance-grotto-before',
    chapter: CH3,
    title: 'Secret: Glowcap Grotto',
    place: 'verdance',
    lines: [
      { who: 'droid', mood: 'happy', text: 'We caught all three seed thieves! The seeds are glowing!' },
      { who: 'mentor', text: 'They were running to a cave behind the waterfall.' },
      { who: 'mentor', mood: 'happy', text: 'Null hid his stolen scrap in there. Go get it.' },
      { who: 'droid', text: "A glowing mushroom cave? It's a disco for plants!" },
    ],
  },
  {
    id: 'verdance-grotto-after',
    chapter: CH3,
    title: 'Mush-Room for Treasure',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'So much scrap! And my bolts glow in the dark now.' },
      { who: 'mentor', text: 'The golden seeds are safe. The jungle can grow messy again.' },
      { who: 'pilot', text: 'Messy and happy. Just how it should be.' },
    ],
  },
];
