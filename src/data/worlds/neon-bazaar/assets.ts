/**
 * ASSETS: every picture and sound Neon Bazaar needs, for the designer's list.
 * `npm run assets` turns this into ASSETS.md (under Priority 4).
 *
 * Until the real art arrives, the game draws placeholders by code
 * (src/data/worlds/neon-bazaar/looks.ts), so nothing is blocked.
 * Rules for every picture (canvas, ink, light, facing) are in ASSETS.md.
 *
 * THE NEON RULE: pink round dots are ONLY robot bullets. So Neon Bazaar's
 * neon is always LINES, letters, arrows and shapes in cyan and violet (a
 * little amber), never round pink lamps or dots. The middle lane is always
 * a dark street, so bullets stand out.
 */
import { bossPart, bossStub, farLayer, edgeLayer, img, music, prop, robot, section } from '../../assetKit';
import { groundArt } from '../groundArt';
import { PALETTE } from '../../palette';
import { NEON_CYAN, NEON_VIOLET, NIGHT, ROOF } from './colors';

const p = (id: string, desc: string) => prop('neon-bazaar', id, desc, NEON_CYAN);
const NEON_RULE = 'Neon as tubes and lines only (cyan, violet, a little amber), never round pink lamps.';

// The shop items' pictures (the helpers for these live inside src/data/assets.ts, so they're written out here)
const icon = (key: string, desc: string) =>
  img(key, 'icons', 256, [96, 96], 'three-quarter',
    `${desc} Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey.`,
    { shape: 'diamond', color: PALETTE.heroEnamel });
const mount = (id: string, display: number, desc: string) =>
  img(`mount-${id}`, 'ships', 256, [display, display], 'top-down-up', desc, { shape: 'dash', color: PALETTE.nullGunmetalLight });
const wingbot = (id: string, desc: string) =>
  img(`wing-${id}`, 'ships', 256, [48, 48], 'top-down-up', `${desc} Also its own shop icon (about 104 units).`, { shape: 'ship', color: PALETTE.heroPatch });
const pointedShot = (id: string, display: [number, number], desc: string) =>
  img(`shot-${id}`, 'bullets', 128, display, 'top-down-up', desc, { shape: 'dash', color: PALETTE.playerShot }, { maker: 'code' });

/** The four flying letters of the secret (they spell OPEN). */
const letter = (ch: string) =>
  robot(`enemy-neon-bazaar-letter-${ch}`, 'medium',
    `Neon Letter "${ch.toUpperCase()}" (SECRET): one big chunky letter ${ch.toUpperCase()} from a shop sign, made of thick bent cyan neon tube on a dark metal frame, with a small jet pod on each side and a small ring eye on the frame's top-right corner. It zips sideways across the screen and never shoots. The game keeps it upright, so draw the letter the right way up.${ch === 'o' ? ' Taller than it is wide, so it never looks like a ring eye.' : ' Make it as an edit of the O (same frame, eye and jets).'} Must read as the letter at a glance, and as something to SHOOT.`,
    'top-down', NEON_CYAN);

export const NEON_BAZAAR_ASSETS = [
  ...section(4, 'Neon Bazaar robots (shop-robots: they shout sales as they fly in)', [
    robot('enemy-neon-bazaar-tag', 'small',
      'Price Tag: a flying price tag robot, a pointed tag shape with a round hole (the eye socket holds a ring eye) and a string tail flapping behind. A "%" sign drawn on it as a cyan neon line (a symbol, one of the few allowed bits of text). Swarms in formations; fires single shots from the point. When it swoops or crosses the screen, the game turns it to face where it flies; no speed lines.'),
    robot('enemy-neon-bazaar-courier', 'small',
      'Rush Courier: a fast delivery drone carrying a box with a cyan arrow sticker, and two little rotor pods. Lean and pointy so it reads as FAST: show speed with two short cyan stripes painted on its body, inside the outline. The game turns it to face where it swoops, so the front (the bottom) must be obvious; no speed lines behind it. Fires a pair of shots.'),
    robot('enemy-neon-bazaar-cart', 'medium',
      'Cart Tank: a hover food-cart on a tank base: a striped violet-and-white awning over the back, steaming soup pots at the front, chunky treads. Ring eye low in the middle, between the middle and the pots. Body only: the turret sits exactly on the canvas center, so keep a plain round dark socket there.'),
    robot('enemy-neon-bazaar-cart-turret', 'small',
      'Cart Tank turret: a round ladle-dome with a short triple barrel pointing down. The code spins it to aim at you, so make it round and evenly lit. No ring eye (the body has it).',
      'top-down-round'),
    robot('enemy-neon-bazaar-spinner', 'medium',
      `Sign Spinner: a hovering drone holding a long arrow sign (like the ones people twirl on street corners) that it spins round and round. Ring eye in the hub. The code spins it, so it must look right at any angle. Draw the sign lying left to right across the canvas: its shots fly out along the sign, from both ends. ${NEON_RULE}`,
      'top-down-round'),
    robot('enemy-neon-bazaar-vendor', 'large',
      'Vending Bot: a big boxy flying vending machine: a glass front with rows of little cans and snacks, a coin slot, a prize chute at the bottom, a ring eye in the top panel, cyan trim lines. Tough; scrapping it pays out prizes.'),
    robot('enemy-neon-bazaar-auctioneer', 'large',
      'Auctioneer: a broad hovering robot behind a podium, banging a gavel, with a megaphone horn on each shoulder and a bow tie. Very loud. Fires quick fans of shots. The toughest shop-robot.'),
  ]),
  ...section(4, 'Neon Bazaar ground targets (things on the ground to blow up)', groundArt('neon-bazaar', NEON_CYAN, {
    heap: ['crate-stack', 'Crate Stack: three or four shipping crates stacked up, lids popped and robot parts spilling out, a price tag in a cyan neon tube. No eye: it is just junk.' + NEON_RULE],
    turret: [
      'sign-turret',
      'Sign Turret body: a small rooftop sign (an arrow in cyan neon tubes) on a metal box, one ring eye on its front edge (the bottom).' + NEON_RULE,
      'Sign Turret gun: a round violet dome with two short barrels side by side.',
    ],
    base: ['robo-stall', 'Robo Stall: a robot market stall seen from above, a striped cyan-and-violet awning over a counter, a gun poking out under the counter at the front (the bottom), one big ring eye on the awning.' + NEON_RULE],
  })),
  ...section(4, 'Neon Bazaar bosses', [
    robot('miniboss-neon-bazaar-mega-register', 'mini',
      'Mega Register mini-boss: a giant flying cash register seen from above: a big number display along the top (showing "999": numbers are fine here), rows of chunky keys, a cash drawer sliding out at the bottom (the coin cannon, at the bottom middle) and a coin chute on each side lower down. A ring eye in the display.'),
    robot('boss-neon-bazaar-ad-bot-blimp', 'boss',
      `Ad-Bot Blimp: Null's huge advertising blimp seen from above: a fat violet balloon with tail fins at the top of the canvas, a big screen on each side showing Null's face (about 29% out from the middle, a bit below center), and a gondola with the ring eye hanging under the front, poking out past the balloon's bottom end so you can see it from above (bottom middle: it fires from there). ${NEON_RULE} Base pose.`),
    robot('boss-neon-bazaar-ad-bot-blimp-attack', 'boss',
      'Ad-Bot Blimp, loudspeakers swung out on arms all around it, blasting sound rings (they push you away). Make it as an edit of the base pose so it lines up exactly.'),
    robot('boss-neon-bazaar-ad-bot-blimp-damaged', 'boss',
      'Ad-Bot Blimp, leaking: patched with tape, one screen cracked and fuzzy, the balloon a bit saggy, a puff of air hissing out. Same pose and canvas as the base.'),
  ]),
  ...section(4, 'Neon Bazaar backgrounds: every level is its own place, always at night', [
    farLayer('bg-neon-bazaar-far',
      `ROOFTOP RUN ground (level 1, also behind the Neon Bazaar story scenes). A night-market city seen from above: flat rooftops with vents and skylights along both edges, roof trim lit by cyan and violet neon LINES, and a DARK street far below down the middle. Wet and shiny from drizzle. ${NEON_RULE} Must tile top-to-bottom.`,
      ROOF),
    farLayer('bg-neon-bazaar-lanes-far',
      'MARKET LANES ground (level 2, and the Secret Shop with a warm tint). Crowded market lanes from above: rows of striped stall awnings and crates down both edges, painted lane lines and neon reflections in puddles. A dark street in the middle. Tiles top-to-bottom.',
      NIGHT),
    farLayer('bg-neon-bazaar-plaza-far',
      'MIDNIGHT MADNESS ground (level 3). The big market plaza in a rainstorm: wet tiles in a big pattern, giant screens glowing on the plaza edges (static stripes or simple shapes, no words), rain ripples everywhere. The middle stays a dark wet street so bullets stand out. Tiles top-to-bottom.',
      0x221c3a),
    farLayer('bg-neon-bazaar-towers-far',
      'BILLBOARD SKY ground (level 4). Looking far down between tall towers: tower tops with aircraft-warning stripes, rooftop billboards (pictures, no words) and helipads (a plain ring and cross, no letters), the city street a tiny dark canyon in the middle. A violet glow rising from below. Tiles top-to-bottom.',
      0x18142c),
    edgeLayer('bg-neon-bazaar-mid',
      `Neon Bazaar MIDDLE layer, transparent: building edges and rooftop parapets hugging both edges (outer 20% each side), with zig-zag neon tube trim and hanging sign boxes showing simple pictures (no words). Middle fully see-through. ${NEON_RULE} Tiles top-to-bottom.`,
      NEON_VIOLET),
    edgeLayer('bg-neon-bazaar-towers-mid',
      'BILLBOARD SKY middle layer, transparent: the tops of skyscrapers along both edges (outer 20% each side), with ladders, antenna masts and big billboard frames showing simple pictures (no words), seen from above. Middle fully see-through. Tiles top-to-bottom.',
      0x4a3f6a),
    p('ac-unit', 'Rooftop: a big air-conditioner box with a round fan grille, dripping a little.'),
    p('water-tank', 'Rooftop: a round wooden water tank on stilts, seen from above, with a ladder.'),
    p('antenna', 'Rooftop: a TV antenna mast with crossbars and a cyan tip line.'),
    p('sign-arrow', `A neon ARROW sign on a pole: a bent cyan tube arrow (the game makes it glow and flicker). ${NEON_RULE}`),
    p('sign-soda', `A neon sign shaped like a soda bottle, violet tube outline on a dark box (the game makes it glow and flicker). ${NEON_RULE}`),
    p('stall', 'Lanes: a market stall with a striped violet-and-white awning, a counter of fruit-shaped robot parts.'),
    p('umbrella', 'Lanes: a big square stall umbrella from above, stripes in cyan and dark blue, wet and shiny.'),
    p('crates', 'Lanes: a stack of crates stamped with silly brand-free labels (arrows, bolts, a fish).'),
    p('handcart', 'Lanes: a parked handcart full of glowing jars, two wheels and long handles.'),
    p('sign-gear', `A neon sign shaped like a gear, amber and violet tube outline (the game makes it glow and flicker). ${NEON_RULE}`),
    p('puddle', 'A rain puddle with cyan and violet neon reflections as wobbly LINES (not dots), and a ripple ring.'),
    p('screen', 'Plaza: a giant outdoor screen on legs, seen from above at an angle, showing static stripes.'),
    p('billboard', 'Billboard Sky: a rooftop billboard frame from above, its panel showing a giant price tag.'),
    p('dish', 'Billboard Sky: a satellite dish on a tower top, pointing up and away.'),
    p('shelf', 'Secret Shop: a dusty wooden shelf from above with old jars, a teapot and one tiny crown-shaped box.'),
    p('cushion', 'Secret Shop: a round rug with a cushion and a sleeping robot cat (eyes closed as two little curves, no ring eye).'),
  ]),
  ...section(4, 'Neon Bazaar secret (clues should be noticeable, not obvious)', [
    letter('o'),
    letter('p'),
    letter('e'),
    letter('n'),
  ]),
  ...section(4, 'Neon Bazaar shop items (Umbrella, Neon Noodle, Firework Pod)', [
    icon('icon-shield-umbrella', 'Shield Core "Umbrella": a neon umbrella with cyan and violet panels and a hooked handle, glowing softly, with raindrops bouncing off. The biggest, fastest-refilling shield so far. Must look nothing like Bubble Wrap (Coral Deep): tall and pointed, with a J handle.'),
    icon('icon-nose-neon-noodle', 'Nose Cannon "Neon Noodle": a long gun made from a bent cyan neon tube, coiled like a noodle around a dark barrel, with a short violet neon band just behind a white-cyan muzzle glint.'),
    mount('nose-neon-noodle', 40, 'Neon Noodle, bolted onto the nose: a slim barrel pointing UP wrapped in a coil of cyan neon tube, a white-cyan glowing muzzle with a violet band just behind it (like every gun, the muzzle glints cyan). Sits over the nose tip (center of canvas = 10 units behind the tip).'),
    pointedShot('player-noodle', [8, 44], 'Neon Noodle shot, pointing UP: a long, thin cyan neon tube with a white-hot core and rounded ends. Goes through several robots.'),
    wingbot('firework-pod', 'Firework Pod (Wingbot): a little drone with a bundle of striped firework rockets on its back, nose up. Same style as the hero ship. Fits either side.'),
  ]),
  ...section(4, 'Sounds: Neon Bazaar', [
    music('neon-bazaar', 'Rooftop Run: bouncy night-market city pop with jazzy chords.'),
    music('bazaar-lanes', 'Market Lanes (and the Secret Shop): a laid-back walking-bass shuffle, like haggling.'),
    music('midnight-sale', 'Midnight Madness: fast and frantic, rain and a ticking clock.'),
    music('billboard-sky', 'Billboard Sky: a big bright march high above the city.'),
    music('ad-bot', 'Ad-Bot Blimp boss fight: a catchy advert jingle gone wrong, big and loud.'),
  ]),
  ...section(4, 'Neon Bazaar boss parts', [
    bossPart('bosspart-neon-bazaar-drawer', 96,
      "The Mega Register's cash drawer (KA-CHING! it shoots out on a chain): a dark box with neon cyan trim, four trays of gold coins and a handle at the front (bottom), with a steel ring at the TOP for the chain."),
    bossPart('bosspart-neon-bazaar-coin-bag', 64,
      "A coin bag that falls and pops into shots (the Register's sale, the Blimp's bargain bags): a tied canvas money sack with a gold star on the front and a caution-yellow light on the knot. NOT pink."),
    bossPart('bosspart-neon-bazaar-screen', 126,
      "The Ad-Bot Blimp's LEFT side screen (a WEAK POINT), redrawn to sit exactly on the screen already painted on the boss: a dark navy screen in a lilac frame showing a gold crown over a violet hexagon badge with a lilac ring in it (Emperor Null's ad). No real words. The game mirrors it for the right side."),
    bossStub('bosspart-neon-bazaar-screen', 126,
      "What's left of the LEFT screen once it's shot off: the bent lilac frame with the screen smashed out (dark, with a few glass corners left), dangling wires and scorch marks. No crown. The game mirrors it."),
  ]),
];
