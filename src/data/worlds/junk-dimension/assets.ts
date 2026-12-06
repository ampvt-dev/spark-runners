/**
 * ASSETS: every NEW picture and sound the Junk Dimension needs, for the
 * designer's list. `npm run assets` turns this into ASSETS.md (under Priority 4).
 *
 * Six pictures are real already and listed with Rustfall's secrets in
 * src/data/assets.ts: the Odd Drone, the cracked wall, the spark glow, the
 * spark key, Sir Lintsalot (enemy-secret-vacuum) and the Rustfall night ground.
 *
 * Until the rest arrives, the game draws them by code
 * (src/data/worlds/junk-dimension/looks/), so nothing is blocked.
 * Rules for every picture (canvas, ink, light, facing) are in ASSETS.md.
 */
import { bossPart, bossStub, edgeLayer, farLayer, img, music, prop, robot, section } from '../../assetKit';
import { groundArt } from '../groundArt';
import { PALETTE, WORLD_ACCENT } from '../../palette';

const JD = WORLD_ACCENT['junk-dimension'];
const p = (id: string, desc: string) => prop('junk-dimension', id, desc, JD);

/** A shop card picture, like the ones in src/data/assets.ts. */
const icon = (key: string, desc: string) =>
  img(key, 'icons', 256, [96, 96], 'three-quarter', desc, { shape: 'diamond', color: PALETTE.heroEnamel });

export const JUNK_DIMENSION_ASSETS = [
  ...section(4, 'Junk Dimension robots (the secret world)', [
    robot('enemy-junk-dimension-sock', 'small',
      'Sock Bot: a little gunmetal robot snug inside a striped odd sock (teal with orange and gold stripes, never pink), its round face and ring eye peeking out of the toe at the bottom. Two stubby thruster arms. Silly, not scary.'),
    robot('enemy-junk-dimension-dust-bunny', 'small',
      'Dust Bunny Bot: a fluffy grey ball of lint with two antenna "ears" tipped with gold balls, and a ring eye in the middle. A robot, not an animal. Comes in big swarms; never shoots.',
      'top-down-round'),
    robot('enemy-junk-dimension-windup', 'medium',
      'Wind-Up Bot: a boxy old tin toy robot with a big gold wind-up key in its back (top of the canvas), little claw hands out to the sides, an orange painted stripe and a ring eye.'),
    robot('enemy-junk-dimension-boot', 'large',
      'Boot Tank: one lonely old brown boot rebuilt as a tank: tank treads down both sides, the toe pointing down at you, laces criss-crossing with the two ends sticking up like antennas, a gunmetal robot core in the opening and a ring eye on the toe.'),
  ]),
  ...section(4, 'Junk Dimension ground targets (things on the ground to blow up)', groundArt('junk-dimension', JD, {
    heap: ['toy-heap', 'Lost Things Heap: a heap of lost odds and ends (buttons, keys, a spring, a sock, a marble) with purple and gold glints. No eye: it is just junk.'],
    turret: [
      'toybox-turret',
      'Toy Box Turret body: a wind-up toy box with a key on its side and its lid open, one ring eye on its front edge (the bottom).',
      'Toy Box Turret gun: a round dome on a spring, popping out of the box, with one short barrel. A robot, not a clown: no face.',
    ],
    base: ['cushion-fort', 'Cushion Fort: a little fort built from lost couch cushions leaning together, a gun in the doorway at the front (the bottom), one big ring eye on the top cushion.'],
  })),
  ...section(4, 'Junk Dimension backgrounds: a purple-and-gold void of lost things', [
    farLayer('bg-junk-dimension-far',
      'THE VOID ground (The Lost Sock Nebula and the Lost and Found, also behind the Junk Dimension story scenes). Deep purple space with slow purple and gold swirls and tiny gold sparkles at the edges, faint floating junk shapes (socks, bolts), and a very dark, calm purple lane down the middle. Must tile top-to-bottom.',
      0x241a40),
    farLayer('bg-junk-dimension-drawer-far',
      'THE ODD SOCK DRAWER ground. Looking down into a giant wooden drawer: long wooden boards with grain and knots along both edges, dark side walls, and a dark purple felt lining down the middle (calm, for bullets). A few soft fluff specks. Tiles top-to-bottom.',
      0x9a6a3e),
    edgeLayer('bg-junk-dimension-mid',
      'Junk Dimension MIDDLE layer, transparent: dim heaps of lost things hugging both edges (outer 18% each side): crates, balls, books, hats, broken toys, with a thin gold rim of light on their inner side. Middle fully see-through. Tiles top-to-bottom.',
      JD),
    p('sock', 'An odd sock: teal with orange and gold stripes, a pale cuff, and a little hole in the toe.'),
    p('shoe', 'A single old brown shoe seen from above, laces undone and flopping out.'),
    p('teapot', 'A teal teapot with no lid (you can see it is empty), a gold band, a spout and a handle.'),
    p('duck', 'A bright yellow rubber duck toy with an orange beak and a simple dot eye (a toy, never a ring eye). Floating along, happy as ever.'),
    p('bolt', 'A big steel bolt that fits nothing: a six-sided head and a threaded shaft, lying at an angle.'),
    p('blocks', 'Three toy blocks in a little heap: red-orange, sky blue and gold, each with a chunky letter.'),
    p('cushion', 'A squashed purple couch cushion with gold piping and four button dimples.'),
  ]),
  ...section(4, 'Junk Dimension shop (Vac Pup, Couch Cushion)', [
    icon('icon-shield-couch-cushion',
      'Shield Core "Couch Cushion": a big puffy purple couch cushion with gold piping and button dimples, with a soft gold shield glow around it.'),
    img('wing-vac-pup', 'ships', 256, [48, 48], 'top-down-up',
      'Vac Pup (Wingbot): a little round robot-vacuum puppy in the hero\'s amber paint, floppy ears, a cockpit-glass face (no ring eye: it\'s on your side), and a gold sweeping brush at its front, nose up. Same style as the hero ship. It spins as it nibbles robots.',
      { shape: 'ship', color: PALETTE.heroPatch }),
  ]),
  ...section(4, 'Sounds: the Junk Dimension', [
    music('junk-dimension', 'The Lost Sock Nebula: floaty and curious, like a toy box tipped over in space.'),
    music('junk-drawer', 'The Odd Sock Drawer and the Lost and Found: a fast, bouncy scrap rush.'),
    music('junk-night', 'Topsy-Turvy Night: sneaky and silly, in a minor key. Never scary.'),
    music('lintsalot', "Sir Lintsalot's boss fight: big, fast and heroic, with a bit of a wink."),
  ]),
  ...section(4, 'Junk Dimension boss parts', [
    bossPart('bosspart-junk-dimension-brush', 56,
      "Sir Lintsalot's LEFT side brush (a WEAK POINT), redrawn to sit exactly on the brush already painted on him: a dark violet hub with a slotted bolt and four grey bristle tufts in an X, like a robot vacuum's. The game mirrors it for the right side."),
    bossStub('bosspart-junk-dimension-brush', 56,
      "What's left of the LEFT brush once it's shot off: the bare dark hub with a snapped bolt, four short broken bristle stumps and a puff of dust. The game mirrors it."),
    bossPart('bosspart-junk-dimension-lint', 64,
      "A lint ball that falls out of Sir Lintsalot's burst dust bag and pops into shots: a fluffy grey-lilac ball with fluff bumps all round and a caution-yellow light on top. NOT pink."),
  ]),
];
