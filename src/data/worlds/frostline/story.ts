/**
 * THE STORY, Chapter 2: Frostline.
 *
 * After losing Rustfall, Emperor Null's giant robot brain is overheating.
 * His plan: turn the whole ice moon of Frostline into his personal ice pack.
 * The pilot, the droid and the mentor fly out to stop him.
 *
 * Same rules as Chapter 1 (see src/data/worlds/rustfall/story.ts):
 *   - 12 words or fewer per line (the tests check).
 *   - Every scene has at least one joke.
 *   - Emperor Null talks in CAPITALS.
 *   - {pilot}, {droid} and {mentor} are swapped for their names.
 *   - place: 'frostline' shows the ice moon behind the talking, 'hangar' the hangar.
 */
import type { StoryScene } from '../../types';

const CH2 = 'Chapter 2: Frostline';

export const FROSTLINE_STORY: StoryScene[] = [
  // --- Frostline 1: Crackle Plains ------------------------------------------------------
  {
    id: 'frostline-1-before',
    chapter: CH2,
    title: 'The Ice Moon',
    place: 'frostline',
    lines: [
      { who: 'droid', mood: 'worried', text: 'Frostline. Brr! I knew I should have packed a scarf.' },
      { who: 'mentor', text: "Null's robots are digging here. Something big is going on." },
      { who: 'mentor', text: 'Watch out for Frost Mines. They pop into rings of ice.' },
      { who: 'pilot', text: 'Rings of ice. Sounds like a very cold donut.' },
    ],
  },
  {
    id: 'frostline-1-after',
    chapter: CH2,
    title: 'Brain Freeze',
    place: 'hangar',
    lines: [
      { who: 'null', mood: 'worried', text: "WARNING. NULL'S BRAIN IS OVERHEATING. TOO MUCH LOSING." },
      { who: 'null', mood: 'happy', text: 'SOLUTION: FROSTLINE WILL BE MY ICE PACK. THE WHOLE MOON.' },
      { who: 'droid', text: "A moon-sized ice pack? That's one big headache." },
      { who: 'mentor', mood: 'worried', text: 'A cool Null is a clever Null. We have to stop him.' },
    ],
  },

  // --- Frostline 2: Frozen Lake ---------------------------------------------------------
  {
    id: 'frostline-2-before',
    chapter: CH2,
    title: 'Thin Ice',
    place: 'frostline',
    lines: [
      { who: 'mentor', text: "Next stop, the Frozen Lake. Null's Skaters train there." },
      { who: 'mentor', mood: 'worried', text: "Something's jamming my radio. Keep an eye on the shore." },
      { who: 'droid', mood: 'worried', text: "My teeth are chattering. Also, I don't have teeth." },
      { who: 'pilot', text: 'Eyes on the shore. Got it.' },
    ],
  },
  {
    id: 'frostline-2-after',
    chapter: CH2,
    title: 'A Big Wind',
    place: 'frostline',
    lines: [
      { who: 'null', mood: 'happy', text: 'YOU LIKE COLD? MEET THE BLIZZARD BLOWER. MY BIGGEST FAN.' },
      { who: 'droid', mood: 'panic', text: "A giant fan? I'm a big fan of NOT being blown away!" },
      { who: 'mentor', text: "It's hiding in the whiteout ahead. Stay sharp, {pilot}." },
    ],
  },

  // --- Frostline 3: Whiteout ------------------------------------------------------------
  {
    id: 'frostline-3-before',
    chapter: CH2,
    title: 'Whiteout',
    place: 'frostline',
    lines: [
      { who: 'mentor', mood: 'worried', text: "A whiteout. You won't see much past your own nose." },
      { who: 'mentor', text: "The Blower's wind pushes you back. Fly toward it and shoot." },
      { who: 'droid', mood: 'worried', text: 'Fly INTO the wind? My antenna is going to blow off.' },
      { who: 'pilot', text: 'Then hold on to it.' },
    ],
  },
  {
    id: 'frostline-3-after',
    chapter: CH2,
    title: 'The Sentinel',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'The Blower stopped blowing! Now it just... sits there.' },
      { who: 'mentor', text: 'Its map shows the Ice Fortress. The Cryo Sentinel guards it.' },
      { who: 'mentor', mood: 'worried', text: 'The Sentinel is old, tall and very, very cold.' },
      { who: 'droid', text: 'Tall and cold? Like a frozen giraffe? I love giraffes!' },
      { who: 'pilot', text: 'To the Ice Fortress!' },
    ],
  },

  // --- Frostline 4: The Ice Fortress ----------------------------------------------------
  {
    id: 'frostline-4-before',
    chapter: CH2,
    title: 'The Ice Fortress',
    place: 'frostline',
    music: 'ice-fortress',
    lines: [
      { who: 'null', mood: 'happy', text: 'SENTINEL! FREEZE THAT TAPE SHIP. NULL NEEDS HIS ICE PACK.' },
      { who: 'droid', mood: 'worried', text: 'If he freezes us, I call dibs on grape popsicle.' },
      { who: 'mentor', text: 'When its chest opens, it pulls you in. Fly back hard!' },
      { who: 'pilot', text: "Sorry, Null. This moon isn't your ice pack." },
    ],
  },
  {
    id: 'frostline-4-after',
    chapter: CH2,
    title: 'Frostline Thaws',
    place: 'hangar',
    music: 'title',
    lines: [
      { who: 'droid', mood: 'happy', text: 'The Sentinel is scrap! Frostline is free!' },
      { who: 'mentor', mood: 'happy', text: "Two worlds free, {pilot}. You're getting good at this." },
      { who: 'null', mood: 'worried', text: 'NO ICE PACK? NOW MY BRAIN IS EXTRA HOT. AND GRUMPY.' },
      { who: 'null', text: 'FINE. NULL HAS OTHER PLANETS. LOTS AND LOTS OF THEM.' },
      { who: 'droid', mood: 'worried', text: "Lots of planets? I'm going to need more scarves." },
      { who: 'mentor', text: "Then keep upgrading that ship. The galaxy's counting on us." },
    ],
    ending: 'End of Chapter 2\nMore planets coming soon!',
  },

  // --- Secret: the Crystal Cave ---------------------------------------------------------
  {
    id: 'frostline-cave-before',
    chapter: CH2,
    title: 'Secret: The Crystal Cave',
    place: 'frostline',
    lines: [
      { who: 'droid', mood: 'happy', text: 'All four jammers are down! I hear a secret signal!' },
      { who: 'mentor', text: "It's coming from under the lake. A crystal cave!" },
      { who: 'mentor', mood: 'happy', text: 'Null hid his shiny scrap down there. Go get it.' },
      { who: 'droid', text: 'A cave full of treasure? I knew my antenna was tingling.' },
    ],
  },
  {
    id: 'frostline-cave-after',
    chapter: CH2,
    title: 'Cool Treasure',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Look at all this scrap! It sparkles like snow!' },
      { who: 'mentor', text: "Null won't miss it. He's too busy with his headache." },
      { who: 'pilot', text: "Then let's give him another one. To the Hangar!" },
    ],
  },
];
