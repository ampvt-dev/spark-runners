/**
 * THE STORY, Chapter 4: Coral Deep.
 *
 * The pilot has just left Verdance, the jungle planet Null trimmed into cubes.
 * Next stop: an ocean planet. Null has filled it with helper robots that tidy
 * the reefs for him, and they follow his orders a little TOO well: shells
 * polished twice, fish lined up in rows, the sand vacuumed flat.
 *
 * Same rules as the other chapters (see src/data/worlds/rustfall/story.ts):
 *   - 12 words or fewer per line (the tests check).
 *   - Every scene has a joke.
 *   - Emperor Null talks in CAPITALS.
 *   - {pilot}, {droid} and {mentor} are swapped for their names.
 *   - place: 'coral-deep' shows the ocean planet behind the talking, 'hangar' the hangar.
 */
import type { StoryScene } from '../../types';

const CH4 = 'Chapter 4: Coral Deep';

export const CORAL_DEEP_STORY: StoryScene[] = [
  // --- Coral Deep 1: Glow Reef ------------------------------------------------------------
  {
    id: 'coral-deep-1-before',
    chapter: CH4,
    title: 'Splashdown',
    place: 'coral-deep',
    lines: [
      { who: 'droid', mood: 'worried', text: 'An ocean planet? I only just dried off from the jungle!' },
      { who: 'mentor', text: "Null's helper robots are tidying the reefs. Far too much." },
      { who: 'mentor', text: 'Careful with Puffer Bots. They pop when you scrap them.' },
      { who: 'pilot', text: 'So scrap them from far away. Got it.' },
    ],
  },
  {
    id: 'coral-deep-1-after',
    chapter: CH4,
    title: 'Too Tidy',
    place: 'hangar',
    lines: [
      { who: 'null', mood: 'happy', text: 'MY HELPERS POLISHED EVERY SHELL ON THIS PLANET. TWICE.' },
      { who: 'null', text: 'THE FISH ARE IN ROWS. THE SAND IS FLAT. PERFECT.' },
      { who: 'droid', text: 'The fish look so confused. One is swimming backwards.' },
      { who: 'mentor', mood: 'worried', text: 'His helpers follow orders too well. Nobody tells them stop.' },
    ],
  },

  // --- Coral Deep 2: Kelp Forest ----------------------------------------------------------
  {
    id: 'coral-deep-2-before',
    chapter: CH4,
    title: 'Kelp Forest',
    place: 'coral-deep',
    lines: [
      { who: 'mentor', text: 'Next, the Kelp Forest. Tall, wavy and full of robots.' },
      { who: 'mentor', mood: 'worried', text: 'My sonar keeps pinging behind you. Check your tail.' },
      { who: 'droid', mood: 'worried', text: "Something's behind us? I'm not looking. You look." },
      { who: 'pilot', text: 'Eyes in the back of my head. Sort of.' },
    ],
  },
  {
    id: 'coral-deep-2-after',
    chapter: CH4,
    title: 'Eight Mops',
    place: 'coral-deep',
    lines: [
      { who: 'null', mood: 'happy', text: 'MEET OCTO-MOP. EIGHT ARMS. EIGHT MOPS. ZERO MESS.' },
      { who: 'droid', mood: 'panic', text: "Eight mops? That's seven more than our whole hangar!" },
      { who: 'mentor', text: "It's scrubbing the old shipwrecks. Watch out for its whirlpool." },
    ],
  },

  // --- Coral Deep 3: Shipwreck Shoals -----------------------------------------------------
  {
    id: 'coral-deep-3-before',
    chapter: CH4,
    title: 'Shipwreck Shoals',
    place: 'coral-deep',
    lines: [
      { who: 'mentor', mood: 'worried', text: "Octo-Mop's whirlpool pulls you in. Then it rinses you out." },
      { who: 'mentor', text: 'Fight the current, {pilot}. And keep shooting.' },
      { who: 'droid', mood: 'worried', text: "A rinse cycle? I'm a droid, not a sock!" },
      { who: 'pilot', text: 'Then hang on tight, little sock.' },
    ],
  },
  {
    id: 'coral-deep-3-after',
    chapter: CH4,
    title: 'The Dredger',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Octo-Mop is all mopped up! Ha!' },
      { who: 'mentor', text: 'Its map shows a deep trench full of bubbling vents.' },
      { who: 'mentor', mood: 'worried', text: "Null's Tide Dredger is down there, vacuuming the sea floor." },
      { who: 'droid', text: 'Vacuuming the OCEAN? Where does all the water go?' },
      { who: 'pilot', text: "Let's go find out." },
    ],
  },

  // --- Coral Deep 4: The Bubbling Vents ---------------------------------------------------
  {
    id: 'coral-deep-4-before',
    chapter: CH4,
    title: 'The Bubbling Vents',
    place: 'coral-deep',
    music: 'trench',
    lines: [
      { who: 'null', mood: 'happy', text: 'TIDE DREDGER! SUCK UP THAT TAPE SHIP. NO CRUMBS.' },
      { who: 'droid', mood: 'worried', text: "We are NOT crumbs. Okay, maybe I'm a little crumby." },
      { who: 'mentor', text: 'When its nozzle opens, it pulls you in. Fly back!' },
      { who: 'pilot', text: 'Sorry, Null. The ocean likes being a bit messy.' },
    ],
  },
  {
    id: 'coral-deep-4-after',
    chapter: CH4,
    title: 'Coral Deep Sparkles',
    place: 'hangar',
    music: 'title',
    lines: [
      { who: 'droid', mood: 'happy', text: 'The Dredger is scrap! The fish are wiggling again!' },
      { who: 'mentor', mood: 'happy', text: 'Another world free, {pilot}. The reefs can grow wild again.' },
      { who: 'null', mood: 'worried', text: 'MY HELPERS FAILED. NULL MUST LOOK MORE IMPORTANT.' },
      { who: 'null', text: 'NULL NEEDS A CROWN. A BIG SHINY ONE. TO THE SHOPS!' },
      { who: 'droid', text: 'Null goes shopping? I hope he brings a coupon.' },
      { who: 'mentor', text: 'Then we follow him. Keep that ship shipshape.' },
    ],
    ending: 'End of Chapter 4\nNext stop: Neon Bazaar!',
  },

  // --- Secret: the Pearl Grotto -----------------------------------------------------------
  {
    id: 'coral-deep-grotto-before',
    chapter: CH4,
    title: 'Secret: The Pearl Grotto',
    place: 'coral-deep',
    lines: [
      { who: 'droid', mood: 'happy', text: 'We caught all three Peekers! They were carrying a map!' },
      { who: 'mentor', text: "It leads to a secret grotto, full of shiny scrap." },
      { who: 'mentor', mood: 'happy', text: "Null's helpers sorted it all into piles. How kind." },
      { who: 'droid', text: 'Neat piles of treasure? Finally, tidying I approve of!' },
    ],
  },
  {
    id: 'coral-deep-grotto-after',
    chapter: CH4,
    title: 'Pearly Treasure',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'So much scrap! It shines like a pearl!' },
      { who: 'mentor', text: "Null won't miss it. He's too busy counting fish." },
      { who: 'pilot', text: "Then let's go mess up his plans. To the Hangar!" },
    ],
  },
];
