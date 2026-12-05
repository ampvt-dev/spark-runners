/**
 * THE STORY, Chapter 6: the Null Citadel. The last chapter!
 *
 * The pilot, the droid and the mentor follow Null's delivery boxes to his
 * clockwork space station, where everything is polished and lined up.
 * At the end, Emperor Null isn't destroyed. The pilot reads him {mentor}'s
 * old note ("Tidy, but not too tidy"), and he reboots as the friendly little
 * NUL-1 he used to be. Then the credits roll (src/scenes/CreditsScene.ts).
 *
 * Same rules as Chapter 1 (see src/data/worlds/rustfall/story.ts):
 *   - 12 words or fewer per line (the tests check).
 *   - Every scene has at least one joke.
 *   - Emperor Null talks in CAPITALS. After his reboot, NUL-1 ('nul1') talks
 *     normally: no more very loud speaker!
 *   - {pilot}, {droid} and {mentor} are swapped for their names.
 *   - place: 'null-citadel' shows the Citadel behind the talking, 'hangar' the hangar.
 */
import type { StoryScene } from '../../types';

const CH6 = 'Chapter 6: The Null Citadel';

export const NULL_CITADEL_STORY: StoryScene[] = [
  // --- Null Citadel 1: Polished Halls ---------------------------------------------------
  {
    id: 'null-citadel-1-before',
    chapter: CH6,
    title: 'The Null Citadel',
    place: 'null-citadel',
    lines: [
      { who: 'droid', mood: 'worried', text: "So that's the Null Citadel. Even the asteroids are lined up!" },
      { who: 'mentor', text: 'His space station. Every floor polished, every paperclip in a row.' },
      { who: 'null', mood: 'happy', text: 'WELCOME, TAPE SHIP. PLEASE WIPE YOUR FEET. OH. NO FEET.' },
      { who: 'pilot', text: "Sorry, Null. We're about to make a mess." },
    ],
  },
  {
    id: 'null-citadel-1-after',
    chapter: CH6,
    title: 'Filed Under Trouble',
    place: 'hangar',
    lines: [
      { who: 'null', mood: 'worried', text: 'YOU SCUFFED MY FLOORS! I HAVE FILED A COMPLAINT. THREE COPIES.' },
      { who: 'droid', mood: 'happy', text: 'He filed it in a cabinet. Then he filed the cabinet.' },
      { who: 'mentor', text: 'The Conveyor Works are next. Everything he tidies rides those belts.' },
      { who: 'pilot', text: "Then let's jam the belts." },
    ],
  },

  // --- Null Citadel 2: Conveyor Works ---------------------------------------------------
  {
    id: 'null-citadel-2-before',
    chapter: CH6,
    title: 'Conveyor Works',
    place: 'null-citadel',
    lines: [
      { who: 'mentor', text: 'Belt Crawlers ride the conveyors in a neat line. Watch the sides.' },
      { who: 'droid', mood: 'happy', text: 'Boxes, boxes, boxes! Can I ride the belt? Just once?' },
      { who: 'pilot', text: 'After we win. Then you can ride it all day.' },
    ],
  },
  {
    id: 'null-citadel-2-after',
    chapter: CH6,
    title: 'Tick, Tock',
    place: 'null-citadel',
    lines: [
      { who: 'droid', mood: 'worried', text: 'Do you hear that? Tick, tock, tick, tock...' },
      { who: 'null', mood: 'happy', text: 'MY CLOCK TOWER KEEPS PERFECT TIME. ALSO A VERY RUDE BIRD.' },
      { who: 'mentor', text: 'A Cuckoo Clock guards the tower. When the bird pops out, move.' },
    ],
  },

  // --- Null Citadel 3: The Clock Tower --------------------------------------------------
  {
    id: 'null-citadel-3-before',
    chapter: CH6,
    title: 'The Clock Tower',
    place: 'null-citadel',
    lines: [
      { who: 'mentor', text: 'Alarm Clocks step forward one tick at a time. Then they ring.' },
      { who: 'mentor', mood: 'worried', text: 'Every ring sends out a circle of shots. Slip between them.' },
      { who: 'droid', text: 'I hate alarm clocks. They always wake me from my recharge.' },
      { who: 'pilot', text: "Time's up, Cuckoo Clock." },
    ],
  },
  {
    id: 'null-citadel-3-after',
    chapter: CH6,
    title: 'The Throne Room',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'The clock stopped! Its little bird wants to join our team!' },
      { who: 'mentor', mood: 'worried', text: 'Only the Throne Room is left. Null is waiting there.' },
      { who: 'null', text: 'COME TO MY THRONE ROOM. I HAVE A CUBE YOUR SIZE.' },
      { who: 'pilot', text: "We're coming, Null. Ready or not." },
    ],
  },

  // --- Null Citadel 4: The Throne Room --------------------------------------------------
  {
    id: 'null-citadel-4-before',
    chapter: CH6,
    title: 'Emperor Null',
    place: 'null-citadel',
    music: 'throne-room',
    lines: [
      { who: 'null', mood: 'happy', text: 'PLEASE STAND IN A STRAIGHT LINE. THIS WILL ONLY TAKE FOREVER.' },
      { who: 'mentor', text: 'Nul, do you remember me? I made you. Long ago.' },
      { who: 'null', mood: 'worried', text: 'MAKER? KZZT. DOES NOT COMPUTE. TIDY. TIDY. TIDY.' },
      { who: 'droid', mood: 'panic', text: "I'm not ready to be folded! I'm not even laundry!" },
      { who: 'pilot', text: "Stay close, {droid}. Let's help him remember who he is." },
    ],
  },
  {
    // THE ENDING: Null is beaten, but not destroyed. He reboots as NUL-1.
    id: 'null-citadel-4-after',
    chapter: CH6,
    title: 'Not Too Tidy',
    place: 'null-citadel',
    music: 'hangar',
    lines: [
      { who: 'null', mood: 'worried', text: 'KZZT... TIDY... ERROR. WHY IS EVERYTHING SO QUIET?' },
      { who: 'droid', mood: 'happy', text: "Look! A note fell out of his throne's drawer!" },
      { who: 'mentor', text: 'My old note. He kept it, all this time.' },
      { who: 'pilot', text: 'Be good, Nul. Tidy, but not too tidy.' },
      { who: 'null', mood: 'worried', text: 'NOT... TOO... TIDY? REBOOTING. BZZT. BLOOP.' },
      { who: 'nul1', mood: 'happy', text: "Hello! I'm NUL-1. Why is my hat so heavy?" },
      { who: 'mentor', mood: 'happy', text: 'Welcome back, little Nul. We missed you.' },
      { who: 'nul1', mood: 'worried', text: 'Oops. Did I tidy the whole galaxy? Sorry about the trees!' },
      { who: 'droid', mood: 'happy', text: 'You can un-cube them tomorrow. After a nap.' },
      { who: 'nul1', mood: 'happy', text: 'A nap! I missed naps SO much.' },
    ],
    ending: 'End of Chapter 6\nThe galaxy is free!',
  },
];
