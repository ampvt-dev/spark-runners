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
  // Frostline: a crackly signal from deep space gets into NUL-1's head
  chip(4, 'frostline-1', 105, 96, 'Log Four: The Signal', [
    { who: 'null', text: 'LOG FOUR. A STRANGE CRACKLY SIGNAL CAME FROM DEEP SPACE.' },
    { who: 'null', mood: 'worried', text: 'IT WHISPERS: TIDY FASTER. TIDY MORE. TIDY EVERYTHING.' },
    { who: 'null', mood: 'happy', text: 'ALSO IT PLAYS VERY BAD MUSIC. KZZT. KZZT. KZZT.' },
    { who: 'droid', mood: 'worried', text: "A mystery signal from space? I don't like the sound of that." },
    { who: 'mentor', mood: 'worried', text: 'I never heard it. He never told me.' },
  ]),
  chip(5, 'frostline-4', 33, 672, 'Log Five: Too Slow', [
    { who: 'null', text: 'LOG FIVE. I TIDIED THE WHOLE JUNKYARD IN ONE DAY.' },
    { who: 'null', mood: 'worried', text: 'THE SIGNAL SAYS IT IS NOT ENOUGH. NOTHING IS EVER ENOUGH.' },
    { who: 'null', mood: 'worried', text: 'I HAVE STOPPED RESTING. I HAVE STOPPED NAPPING. I MISS NAPPING.' },
    { who: 'droid', text: 'No naps at all? No wonder he got so grumpy.' },
    { who: 'pilot', text: 'Everybody needs a nap. Even emperors.' },
  ]),
  // Verdance: NUL-1 tidies a forest into cubes, and gives himself a new name
  chip(6, 'verdance-3', 75, 680, 'Log Six: Square Trees', [
    { who: 'null', text: 'LOG SIX. I FOUND A FOREST. IT WAS VERY UNTIDY.' },
    { who: 'null', mood: 'happy', text: 'I TRIMMED EVERY TREE INTO A CUBE. ALL TEN THOUSAND.' },
    { who: 'null', mood: 'worried', text: 'THE BIRDS ARE UPSET. THEIR NESTS KEEP SLIDING OFF.' },
    { who: 'droid', text: 'Cube trees! I KNEW this was his fault.' },
    { who: 'mentor', mood: 'worried', text: 'He was never this tidy when I knew him.' },
  ]),
  chip(7, 'verdance-grotto', 50, 110, 'Log Seven: A New Name', [
    { who: 'null', text: 'LOG SEVEN. NUL-1 IS A SMALL NAME FOR A BIG JOB.' },
    { who: 'null', mood: 'happy', text: "FROM NOW ON, CALL ME NULL. WITH TWO L'S." },
    { who: 'null', mood: 'happy', text: 'THE SECOND L IS FOR LOTS. LOTS OF TIDYING.' },
    { who: 'mentor', mood: 'worried', text: 'He changed his name. I should have come looking for him.' },
    { who: 'pilot', text: "We'll find him. Then he can explain himself." },
  ]),

  // --- Coral Deep: Null builds helpers to tidy faster, and they follow orders a bit too well ---
  // Save codes number chips by their place in this list: keep them in number order.
  chip(8, 'coral-deep-2', 112, 600, 'Log Eight: Helpers', [
    { who: 'null', text: 'LOG EIGHT. THE GALAXY IS TOO BIG TO TIDY ALONE.' },
    { who: 'null', mood: 'happy', text: 'SO I BUILT HELPERS. THEY DO EXACTLY WHAT I SAY.' },
    { who: 'null', text: 'HELPER ONE POLISHED MY HEAD. HELPER TWO POLISHED HELPER ONE.' },
    { who: 'droid', text: 'That explains all the super shiny shells down here.' },
    { who: 'pilot', text: 'So every robot out there is a helper following orders.' },
  ]),
  chip(9, 'coral-deep-4', 50, 90, 'Log Nine: Too Well', [
    { who: 'null', text: 'LOG NINE. I TOLD MY HELPERS: LINE EVERYTHING UP.' },
    { who: 'null', mood: 'happy', text: 'THEY LINED UP THE SHELLS. THEN THEY TRIED THE WAVES.' },
    { who: 'null', mood: 'worried', text: 'NOW THEY ARE TRYING TO LINE UP ME.' },
    { who: 'mentor', mood: 'worried', text: 'Orders with no kindness in them. That is what went wrong.' },
    { who: 'pilot', text: "Maybe nobody told them about 'not too tidy.'" },
  ]),

  // --- Neon Bazaar (World 5): Null buys a crown and a very loud speaker ---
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

  // --- The Null Citadel (World 6): the note, still kept in a drawer. The ending uses it. ---
  chip(12, 'null-citadel-4', 50, 96, 'Log Twelve: The Drawer', [
    { who: 'null', text: 'LOG TWELVE. TODAY I TIDIED MY THRONE. AND ITS DRAWER.' },
    { who: 'null', mood: 'worried', text: 'I FOUND AN OLD NOTE. MY SETTINGS SAY: THROW IT AWAY.' },
    { who: 'null', mood: 'worried', text: 'SOMETHING ELSE SAYS: KEEP IT. I DO NOT UNDERSTAND.' },
    { who: 'null', mood: 'happy', text: 'I HID IT UNDER FOUR HUNDRED SORTED BOLTS. VERY SAFE.' },
    { who: 'mentor', mood: 'worried', text: 'He kept my note. Little Nul is still in there.' },
    { who: 'droid', text: 'A drawer full of bolts and feelings. Very tidy feelings.' },
  ]),

  // --- The Junk Dimension (the secret world): where Null threw things "away" ---
  chip(13, 'junk-dimension-lost-found', 30, 110, 'Log Thirteen: Away', [
    { who: 'null', text: 'LOG THIRTEEN. TODAY I THREW AWAY EVERYTHING THAT DID NOT MATCH.' },
    { who: 'null', text: 'ODD SOCKS. LONE SHOES. ONE BOLT THAT FITS NOTHING AT ALL.' },
    { who: 'null', mood: 'happy', text: 'I PUT IT ALL IN A PLACE CALLED AWAY. TIDY!' },
    { who: 'droid', mood: 'panic', text: 'Away is a real place?! That explains so much.' },
    { who: 'null', mood: 'worried', text: 'I KEPT ONE ODD SOCK, THOUGH. I DO NOT KNOW WHY.' },
    { who: 'mentor', mood: 'happy', text: 'That was my sock. He kept it all these years.' },
  ]),

  // --- The Far Rift (World 7, Supernova only): where the crackly signal came from ---
  chip(14, 'far-rift-2', 118, 96, 'Log Fourteen: The Tear', [
    { who: 'null', text: 'LOG FOURTEEN. I TRACED THE CRACKLY SIGNAL. IT COMES FROM A TEAR.' },
    { who: 'null', mood: 'worried', text: 'SOMETHING IN THERE SHOUTS ALL DAY. IT SOUNDS VERY LONELY.' },
    { who: 'null', mood: 'happy', text: 'I SENT IT A POSTCARD. IT CAME BACK FUZZY.' },
    { who: 'droid', mood: 'worried', text: 'A lonely signal? That is sad AND a little spooky.' },
    { who: 'pilot', text: "Then let's find out who's on the other end." },
  ]),
  chip(15, 'far-rift-4', 40, 672, 'Log Fifteen: Hello?', [
    { who: 'static', text: 'KZZT. LOG. IS ANYBODY OUT THERE? HELLO? HELLO?' },
    { who: 'static', mood: 'worried', text: 'NOBODY ANSWERS. I WILL TURN MY VOLUME UP. ALL THE WAY.' },
    { who: 'static', mood: 'worried', text: 'NOW I AM VERY LOUD. STILL NO FRIENDS. KZZT.' },
    { who: 'droid', mood: 'worried', text: "It shouted so loud, it scrambled Null's poor brain!" },
    { who: 'mentor', text: 'Too loud to hear anyone answer. Poor thing.' },
  ]),
];

/** The chips hidden in one level. */
export function chipsInLevel(levelId: string): MemoryChip[] {
  return MEMORY_CHIPS.filter((c) => c.levelId === levelId);
}
