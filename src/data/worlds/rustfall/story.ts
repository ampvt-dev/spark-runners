/**
 * THE STORY: the prologue and Chapter 1, Rustfall.
 * (Chapter 2 is in src/data/worlds/frostline/story.ts, and so on.)
 *
 * A junkyard kid (that's you!), a nervous droid and a grumpy old mentor
 * build a starfighter out of scrap to stop Emperor Null, a giant robot
 * brain who wants every bolt in the galaxy.
 *
 * Each scene plays once, at the right moment:
 *   prologue            → after you make a new pilot
 *   <level>-before      → the first time you launch that level
 *   <level>-after       → the first time you clear it
 *
 * Rules for writing lines (the tests check the first one):
 *   - 12 words or fewer per line.
 *   - Every scene has at least one joke.
 *   - Emperor Null and Scrapjaw talk in CAPITALS. They're robots. Loud ones.
 *   - {pilot}, {droid} and {mentor} are swapped for their names.
 */
import type { StoryScene } from '../../types';

const CH1 = 'Chapter 1: Rustfall';

export const RUSTFALL_STORY: StoryScene[] = [
  {
    id: 'prologue',
    chapter: CH1,
    title: 'The Raid',
    place: 'hangar',
    music: 'title',
    lines: [
      { who: 'mentor', mood: 'worried', text: "{pilot}! Wake up! Null's robots are raiding Rustfall again!", picture: 'scene-intro-1' },
      { who: 'droid', mood: 'panic', text: 'Raiding? With lasers? I am extremely allergic to lasers!' },
      { who: 'null', mood: 'happy', text: 'ATTENTION, JUNK PLANET. ALL YOUR SCRAP NOW BELONGS TO NULL.' },
      { who: 'null', text: 'ALSO, PLEASE SORT YOUR RECYCLING. I AM VERY TIDY.' },
      { who: 'mentor', mood: 'worried', text: "He'll melt every bolt in the galaxy. Even my teapot." },
      { who: 'mentor', text: "That old ship out back. It's time you finished it.", picture: 'scene-intro-2' },
      { who: 'droid', mood: 'worried', text: 'The one held together with tape and hope?' },
      { who: 'pilot', text: 'Tape and hope. My two favorite building supplies.' },
      { who: 'mentor', mood: 'happy', text: 'Scrap robots, grab their scrap, build a better ship. Go!', picture: 'scene-intro-3' },
    ],
  },

  // --- Rustfall 1: Junk Run -------------------------------------------------------------
  {
    id: 'rustfall-1-before',
    chapter: CH1,
    title: 'First Flight',
    place: 'rustfall',
    lines: [
      { who: 'droid', mood: 'worried', text: "Pre-flight check: wings, guns, courage... where's my courage?" },
      { who: 'mentor', text: 'Drag to fly. Your guns fire by themselves.' },
      { who: 'mentor', text: 'Grab the scrap. And dodge the pink stuff.' },
      { who: 'pilot', text: 'Got it. Pink stuff bad.' },
    ],
  },
  {
    id: 'rustfall-1-after',
    chapter: CH1,
    title: 'Somebody Noticed',
    place: 'hangar',
    lines: [
      { who: 'mentor', mood: 'happy', text: 'Not bad for a first flight, {pilot}.' },
      { who: 'null', mood: 'worried', text: 'WHO IS SCRAPPING MY DRONES? SCRAPPING THINGS IS MY JOB.' },
      { who: 'droid', mood: 'happy', text: 'He noticed us! Is that good? It feels bad.' },
      { who: 'mentor', text: 'Spend that scrap in the Hangar. Bigger guns, kid.' },
    ],
  },

  // --- Rustfall 2: Crawler Canyon ---------------------------------------------------------
  {
    id: 'rustfall-2-before',
    chapter: CH1,
    title: 'Into the Canyon',
    place: 'rustfall',
    lines: [
      { who: 'mentor', text: "Null's crawlers are digging in the canyon. Ground robots." },
      { who: 'droid', mood: 'worried', text: 'Robots on the ground AND in the sky? Rude.' },
      { who: 'pilot', text: 'Then we scrap both. Twice.' },
    ],
  },
  {
    id: 'rustfall-2-after',
    chapter: CH1,
    title: 'The Magnet Crane',
    place: 'rustfall',
    lines: [
      { who: 'null', mood: 'worried', text: 'A JUNKYARD KID IS BEATING MY ARMY? UNACCEPTABLE.' },
      { who: 'null', mood: 'happy', text: 'SEND THE MAGNET CRANE. IT LOVES SHINY SHIPS.' },
      { who: 'droid', mood: 'panic', text: 'We ARE a shiny ship! Why did we polish it?!' },
    ],
  },

  // --- Rustfall 3: Scrap Storm ------------------------------------------------------------
  {
    id: 'rustfall-3-before',
    chapter: CH1,
    title: 'Scrap Storm',
    place: 'rustfall',
    lines: [
      { who: 'mentor', mood: 'worried', text: "A scrap storm's coming. That crane is hiding inside it." },
      { who: 'mentor', text: "If it pulls you in, fly away hard. Don't argue." },
      { who: 'droid', text: 'I never argue with magnets. They always stick to their point.' },
    ],
  },
  {
    id: 'rustfall-3-after',
    chapter: CH1,
    title: 'A Clue',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'The crane is down! I take back every scream.' },
      { who: 'mentor', text: "Its chip says it takes orders from Scrapjaw's Den." },
      { who: 'mentor', mood: 'worried', text: "Scrapjaw is Null's boss on Rustfall. Big jaw. Bad manners." },
      { who: 'pilot', text: "Then that's where we're going." },
    ],
  },

  // --- Rustfall 4: Scrapjaw's Den ---------------------------------------------------------
  {
    id: 'rustfall-4-before',
    chapter: CH1,
    title: "Scrapjaw's Den",
    place: 'rustfall',
    music: 'den',
    lines: [
      { who: 'scrapjaw', text: 'CHOMP. I EAT SHIPS FOR BREAKFAST. AND LUNCH. AND SNACKS.' },
      { who: 'droid', mood: 'worried', text: 'Does he ever eat vegetables? That could be his weakness.' },
      { who: 'mentor', text: 'Fill your Spark meter, then tap Spark Burst. Kaboom.' },
      { who: 'pilot', text: "Rustfall is our home. Let's take it back." },
    ],
  },
  {
    id: 'rustfall-4-after',
    chapter: CH1,
    title: 'Rustfall Is Free',
    place: 'hangar',
    music: 'title',
    lines: [
      { who: 'droid', mood: 'happy', text: 'Scrapjaw is scrap! Rustfall is free!' },
      { who: 'mentor', mood: 'happy', text: "Proud of you, {pilot}. Don't tell anyone I said that." },
      { who: 'null', mood: 'worried', text: 'MY BEST JUNKYARD ROBOT... BEATEN BY A TAPE SHIP?' },
      { who: 'null', text: 'ENJOY YOUR LITTLE PLANET. THE REST OF THE GALAXY IS MINE.' },
      { who: 'droid', mood: 'worried', text: 'The REST of the galaxy? That sounds like a lot.' },
      { who: 'mentor', text: "Then we chase him. First stop: the ice moon, Frostline." },
      { who: 'droid', mood: 'worried', text: 'Ice moon? Nobody told me to pack a scarf!' },
    ],
    ending: 'End of Chapter 1\nNext stop: Frostline!',
  },
  {
    id: 'rustfall-vault-before',
    chapter: CH1,
    title: 'Secret: The Junk Vault',
    place: 'rustfall',
    lines: [
      { who: 'droid', mood: 'happy', text: 'All three gold drones! A secret door just opened!' },
      { who: 'mentor', text: 'The Junk Vault. I hid my best scrap in there.' },
      { who: 'mentor', mood: 'happy', text: 'Grab all you can carry. Then grab some more.' },
      { who: 'droid', text: "I'll keep it secret. My lips are sealed. I don't have lips." },
    ],
  },
  {
    id: 'rustfall-vault-after',
    chapter: CH1,
    title: 'Treasure!',
    place: 'hangar',
    lines: [
      { who: 'droid', mood: 'happy', text: 'So much scrap! Can I roll around in it?' },
      { who: 'mentor', text: "Spend it well, {pilot}. Null won't wait forever." },
      { who: 'pilot', text: 'First stop: the Hangar!' },
    ],
  },
];
