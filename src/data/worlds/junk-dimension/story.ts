/**
 * THE STORY, Secret Chapter: the Junk Dimension.
 *
 * Emperor Null tidies by throwing things "away". It turns out Away is a real
 * place: a pocket dimension full of odd socks, lone shoes, broken toys and
 * every bolt that fit nothing. The heroes find the door by finding secrets.
 *
 * Same rules as the other chapters (see src/data/worlds/rustfall/story.ts):
 *   - 12 words or fewer per line (the tests check).
 *   - Every scene has a joke.
 *   - Emperor Null talks in CAPITALS.
 *   - {pilot}, {droid} and {mentor} are swapped for their names.
 *   - place: 'junk-dimension' shows the void behind the talking, 'hangar' the hangar.
 */
import type { StoryScene } from '../../types';

const CH = 'Secret Chapter: The Junk Dimension';

export const JUNK_DIMENSION_STORY: StoryScene[] = [
  // --- The Lost Sock Nebula (and Sir Lintsalot) -----------------------------------------
  {
    id: 'junk-dimension-1-before',
    chapter: CH,
    title: 'A Place Called Away',
    place: 'junk-dimension',
    lines: [
      { who: 'droid', mood: 'worried', text: 'Where ARE we? Everything here is odd socks and lonely shoes.' },
      { who: 'mentor', text: 'This is where Null threw everything that did not match.' },
      { who: 'pilot', text: 'So THIS is where my other sock went!' },
      { who: 'droid', mood: 'panic', text: 'Something big is humming. It sounds like... a vacuum cleaner!' },
    ],
  },
  {
    id: 'junk-dimension-1-after',
    chapter: CH,
    title: 'Sir Lintsalot',
    place: 'junk-dimension',
    lines: [
      { who: 'null', mood: 'worried', text: 'WHO SCRAPPED SIR LINTSALOT? HE WAS MY BEST TIDY-UP KNIGHT.' },
      { who: 'droid', text: 'He tried to vacuum us up. And my left antenna.' },
      { who: 'mentor', text: 'Nobody tidied this place. Null just hid his mess here.' },
      { who: 'pilot', text: "Then let's look around. Lost things deserve visitors too." },
    ],
  },

  // --- The Odd Sock Drawer (secret: the Odd Drone in Junk Run) ---------------------------
  {
    id: 'junk-dimension-drawer-before',
    chapter: CH,
    title: 'The Odd Sock Drawer',
    place: 'junk-dimension',
    lines: [
      { who: 'droid', mood: 'happy', text: 'A giant drawer of odd socks! Not one pair matches!' },
      { who: 'pilot', text: 'And robots hiding in every sock. Scrap rush!' },
      { who: 'droid', text: "Don't lose a sock in here. You'll never find it." },
    ],
  },
  {
    id: 'junk-dimension-drawer-after',
    chapter: CH,
    title: 'Pairs',
    place: 'junk-dimension',
    lines: [
      { who: 'droid', mood: 'happy', text: 'I found a sock that matches mine! Wait. I have no feet.' },
      { who: 'mentor', text: 'Keep it anyway. Odd things are still good things.' },
    ],
  },

  // --- The Lost and Found (secret: the spark keys in Scrap Storm) ------------------------
  {
    id: 'junk-dimension-lost-found-before',
    chapter: CH,
    title: 'Lost and Found',
    place: 'junk-dimension',
    lines: [
      { who: 'droid', mood: 'happy', text: "It's the galaxy's Lost and Found! Look, my old bolt!" },
      { who: 'mentor', mood: 'worried', text: 'Fly fast. The doors close when the clock runs out.' },
      { who: 'pilot', text: 'Then we grab everything we can. Go, go, go!' },
    ],
  },
  {
    id: 'junk-dimension-lost-found-after',
    chapter: CH,
    title: 'Claimed',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'We claimed a mountain of scrap. Nobody asked for a receipt.' },
      { who: 'pilot', text: 'Null threw away so much. Some of it was nice.' },
    ],
  },

  // --- Topsy-Turvy Night (secret: the cracked wall in Scrapjaw's Den) --------------------
  {
    id: 'junk-dimension-night-before',
    chapter: CH,
    title: 'Topsy-Turvy',
    place: 'junk-dimension',
    lines: [
      { who: 'droid', mood: 'panic', text: 'Why is the ground going the wrong way?!' },
      { who: 'mentor', text: 'Up is down in here. Robots will come from below.' },
      { who: 'pilot', text: 'Flying backwards? Easy. I parked like this once.' },
    ],
  },
  {
    id: 'junk-dimension-night-after',
    chapter: CH,
    title: 'Found Away',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'worried', text: 'Is my head the right way up? Please say yes.' },
      { who: 'mentor', mood: 'happy', text: 'Null hid his mess, but he could not hide it from us.' },
      { who: 'null', mood: 'worried', text: 'YOU FOUND AWAY? NOBODY WAS SUPPOSED TO FIND AWAY.' },
    ],
  },
];
