/**
 * THE STORY, Chapter 7: The Far Rift (Supernova only), and the TRUE ENDING.
 *
 * Remember the crackly signal from Null's Memory Chips? The one that told
 * little NUL-1 to TIDY EVERYTHING? It comes from a tear in space past the
 * Citadel: the Far Rift. Inside lives Static Prime, a giant old TV-set robot
 * that has been shouting "HELLO?" into space for ages. Nobody answered, so it
 * turned its volume up, and up, until its noise scrambled everyone, NUL-1 too.
 * Break its static with a Spark Burst, and it can finally hear... and be heard.
 * Then the signal stops, and NUL-1 and every robot are free for good.
 *
 * Same rules as Chapter 1 (see src/data/worlds/rustfall/story.ts):
 *   - 12 words or fewer per line (the tests check).
 *   - Every scene has at least one joke.
 *   - Robots talk in CAPITALS. Static Prime talks in CAPITALS (and KZZT)
 *     while it's crackly, and in normal words once it's free.
 *   - {pilot}, {droid} and {mentor} are swapped for their names.
 *   - place: 'far-rift' shows the Rift behind the talking, 'hangar' the hangar.
 *
 * 'far-rift-opens' plays when Emperor Null is beaten in Supernova, and
 * 'far-rift-true-ending' after Static Prime (src/systems/supernova.ts, NEWS_SCENES).
 */
import type { StoryScene } from '../../types';

const CH7 = 'Chapter 7: The Far Rift';

export const FAR_RIFT_STORY: StoryScene[] = [
  // --- The Far Rift opens (after beating Emperor Null in Supernova) --------------------
  {
    id: 'far-rift-opens',
    chapter: CH7,
    title: 'A Rip in Space',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'panic', text: 'WARP DETECTED! No, wait. RIP DETECTED! Space has a rip!' },
      { who: 'mentor', mood: 'worried', text: 'A tear in space, past the Citadel. It crackles.' },
      { who: 'null', mood: 'worried', text: 'THAT SOUND. IT IS THE SIGNAL FROM MY OLD LOGS.' },
      { who: 'null', text: 'IT STILL MAKES MY BOLTS ITCH.' },
      { who: 'pilot', text: "Then let's go find who's sending it." },
    ],
  },

  // --- Far Rift 1: The Tear --------------------------------------------------------------
  {
    id: 'far-rift-1-before',
    chapter: CH7,
    title: 'The Tear',
    place: 'far-rift',
    lines: [
      { who: 'mentor', text: 'The Far Rift. Nobody has flown in here. Not even me.' },
      { who: 'droid', mood: 'worried', text: 'Everything looks fuzzy. Do I need glasses? I have no eyes!' },
      { who: 'static', text: 'KZZT... WHO... IS... THERE... KZZT...' },
      { who: 'pilot', text: 'Someone is out there. Hang on, we are coming!' },
    ],
  },
  {
    id: 'far-rift-1-after',
    chapter: CH7,
    title: 'Make Up Your Mind',
    place: 'far-rift',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Those Blips skip around like a scratched song!' },
      { who: 'mentor', text: 'Watch where they land, not where they are.' },
      { who: 'static', mood: 'worried', text: 'KZZT. GO AWAY. NO. WAIT. COME BACK. KZZT.' },
      { who: 'droid', text: 'Make up your mind, mystery voice!' },
    ],
  },

  // --- Far Rift 2: Channel Snow ------------------------------------------------------------
  {
    id: 'far-rift-2-before',
    chapter: CH7,
    title: 'Channel Snow',
    place: 'far-rift',
    lines: [
      { who: 'mentor', text: 'Channel Snow. A storm of static, like an old TV.' },
      { who: 'droid', mood: 'happy', text: 'Static snow! Can I build a static snowman?' },
      { who: 'pilot', text: 'Later. And it gets a static carrot.' },
    ],
  },
  {
    id: 'far-rift-2-after',
    chapter: CH7,
    title: 'The Loudest Thing in Space',
    place: 'far-rift',
    lines: [
      { who: 'static', mood: 'happy', text: 'KZZT! I AM STATIC PRIME! THE LOUDEST THING IN SPACE!' },
      { who: 'droid', mood: 'panic', text: "Too loud! My ears are ringing, and I don't have ears!" },
      { who: 'mentor', mood: 'worried', text: 'Static Prime. So that is who sent the signal.' },
    ],
  },

  // --- Far Rift 3: Buffer Zone -------------------------------------------------------------
  {
    id: 'far-rift-3-before',
    chapter: CH7,
    title: 'Please Wait',
    place: 'far-rift',
    lines: [
      { who: 'mentor', text: 'Something huge is loading up ahead. A wheel, spinning.' },
      { who: 'droid', mood: 'worried', text: 'Loading... loading... I always hate this part.' },
      { who: 'pilot', text: "Then let's help it finish. Fast." },
    ],
  },
  {
    id: 'far-rift-3-after',
    chapter: CH7,
    title: 'Why Are You Here?',
    place: 'far-rift',
    lines: [
      { who: 'static', mood: 'worried', text: 'KZZT. NOBODY EVER COMES THIS FAR. WHY ARE YOU HERE?' },
      { who: 'pilot', text: 'To answer you. You kept calling.' },
      { who: 'static', text: 'ANSWER? NOBODY ANSWERS. KZZT. COME CLOSER, IF YOU DARE.' },
      { who: 'droid', mood: 'worried', text: 'I do not dare. But I am coming anyway.' },
    ],
  },

  // --- Far Rift 4: The Signal --------------------------------------------------------------
  {
    id: 'far-rift-4-before',
    chapter: CH7,
    title: 'The Signal',
    place: 'far-rift',
    music: 'static-prime',
    lines: [
      { who: 'mentor', mood: 'worried', text: 'Static Prime has a shield made of pure static.' },
      { who: 'mentor', text: 'Bullets bounce off. Only a Spark Burst can break it.' },
      { who: 'droid', text: 'Scrap its Spark Plugs! They always drop Spark shards!' },
      { who: 'droid', mood: 'happy', text: 'Fill the meter, then tap SPARK. Easy! Probably!' },
      { who: 'pilot', text: "Spark ready. Let's clear up that static." },
    ],
  },
  {
    id: 'far-rift-4-after',
    chapter: CH7,
    title: 'Hello?',
    place: 'far-rift',
    lines: [
      { who: 'static', mood: 'worried', text: 'KZZT... my static. It is gone. I can hear!' },
      { who: 'static', mood: 'happy', text: 'Hello? Hello! Oh, you can hear me. Finally!' },
      { who: 'droid', text: 'Wait. It was just shouting "hello" this whole time?' },
      { who: 'static', mood: 'worried', text: 'Nobody answered. So I got louder. And louder. And crackly.' },
      { who: 'static', mood: 'worried', text: 'My noise scrambled a little tidy robot. I am so sorry.' },
      { who: 'mentor', text: 'NUL-1. Your signal is what changed him.' },
    ],
  },

  // --- The TRUE ENDING ----------------------------------------------------------------------
  {
    id: 'far-rift-true-ending',
    chapter: 'The True Ending',
    title: 'Everyone Free',
    place: 'hangar',
    music: 'victory',
    lines: [
      { who: 'null', mood: 'happy', text: 'MY HEAD IS QUIET. NO MORE KZZT. SO QUIET!' },
      { who: 'null', mood: 'happy', text: 'I MAY EVEN TURN MY SPEAKER DOWN. A LITTLE.' },
      { who: 'droid', mood: 'happy', text: 'Every robot in the galaxy stopped tidying. And waved!' },
      { who: 'static', mood: 'happy', text: 'Can I stay? I know lots of songs. Good ones now.' },
      { who: 'mentor', mood: 'happy', text: 'Tidy, but not too tidy. And never too loud.' },
      { who: 'pilot', text: 'Welcome to the crew, Static. Everyone is free!' },
    ],
    ending: 'The True End\nThanks for flying!',
  },
];
