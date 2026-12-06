/**
 * ASSETS: every picture and sound Verdance needs, for the designer's list.
 * `npm run assets` turns this into ASSETS.md (under Priority 4).
 *
 * Until the real art arrives, the game draws placeholders by code
 * (src/data/worlds/verdance/looks.ts), so nothing is blocked.
 * Rules for every picture (canvas, ink, light, facing) are in ASSETS.md.
 * The feel of the world is in design/notes/verdance.md.
 */
import { bossPart, bossStub, edgeLayer, farLayer, img, music, prop, robot, section } from '../../assetKit';
import { groundArt } from '../groundArt';
import { PALETTE, WORLD_ACCENT } from '../../palette';

const VD = WORLD_ACCENT.verdance;
const p = (id: string, desc: string) => prop('verdance', id, desc, VD);

/** A shop card picture, like the other part icons (same size note as src/data/assets.ts). */
const icon = (key: string, desc: string) =>
  img(key, 'icons', 256, [96, 96], 'three-quarter',
    `${desc} Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey.`,
    { shape: 'diamond', color: PALETTE.heroEnamel });

export const VERDANCE_ASSETS = [
  ...section(4, 'Verdance robots', [
    robot('enemy-verdance-snipper', 'small',
      'Snipper: a small flying robot that is basically a pair of hedge clippers: two short blades in a V pointing down at you, a round hinge with one ring eye where they cross. Swarms in formations; single shots from between the blade tips. When it swoops or crosses the screen, the game turns it to face where it flies; no speed lines.'),
    robot('enemy-verdance-blower', 'small',
      'Leaf Blower: a fast swooping robot built around one big round blower nozzle pointing down at you, a little motor pack on its back and two stubby fins. Puffs three shots at once from the nozzle. The game turns it to face where it swoops, so the front (the bottom) must be obvious; no speed lines.'),
    robot('enemy-verdance-mower', 'medium',
      'Mower: a ride-on lawn mower turned into a ground tank: chunky wheels, a wide mower deck at the front (the bottom of the canvas) and a bulging grass-catcher bag at the back (no lawn stripes: the picture moves over the ground). Ring eye low on the body, between the middle and the deck. Body only: the turret sits exactly on the canvas center, so keep a plain round dark socket there.'),
    robot('enemy-verdance-mower-turret', 'small',
      'Mower turret: a round dome with a short twin barrel pointing down. The code spins it to aim at you, so make it round and evenly lit. No ring eye (the body has it).',
      'top-down-round'),
    robot('enemy-verdance-trimmer', 'large',
      'Hedge Trimmer: a heavy hovering robot with a long toothy trimmer bar across its front (the bottom of the canvas), armored plates with little leaf clippings stuck on, and side thrusters. Fires a wide fan of shots.'),
    robot('enemy-verdance-cube', 'medium',
      "Cube Bot (Verdance's new trick): a hedge trimmed into a perfect cube, seen from above at a slight angle so two faces show, with a gunmetal robot face plate and ring eye peeking out of the leaves. When scrapped it pops into 4 Cubelets, so it should look like it could come apart (faint seams in a 2×2 grid). When it crosses the screen, the game turns it to face where it flies; no speed lines."),
    robot('enemy-verdance-cubelet', 'small',
      'Cubelet: one quarter of a Cube Bot, a tiny leafy cube with a little ring eye. It flies off sideways at a slant and the game turns it to face where it flies, so it shows tipped on its side: keep it a simple cube that looks right at any tilt; no speed lines. It never fires, and one hit scraps it. Should read as "a piece of the Cube Bot".'),
  ]),
  ...section(4, 'Verdance ground targets (things on the ground to blow up)', groundArt('verdance', VD, {
    heap: ['clippings-heap', 'Clippings Heap: a heap of hedge clippings and leaves with robot scrap tangled in it (cogs, a bent trimmer blade). No eye: it is just junk.'],
    turret: [
      'stump-cannon',
      'Stump Cannon body: an old mossy tree stump with a metal ring bolted on top, one ring eye peeking out of the bark on its front edge (the bottom).',
      'Stump Cannon gun: a round wood-and-brass dome with one short cannon barrel.',
    ],
    base: ['hedge-bunker', 'Hedge Bunker: a square bunker clipped out of a thick, neat hedge, a metal door and a gun window at the front (the bottom), one big ring eye on the roof.'],
  })),
  ...section(4, 'Verdance bosses', [
    robot('miniboss-verdance-big-snip', 'mini',
      'Big Snip mini-boss: a giant pair of garden shears on a hovering robot body, seen from above: two huge blades pointing down at you (slightly open, tips about 18% out from the middle), a round hinge hub with one big ring eye, handles curling back at the top like arms. Shots come from the blade tips. Two phases, same picture.'),
    robot('boss-verdance-logger-walker', 'boss',
      'Logger Walker: a huge walking tree-trimmer robot seen from above: two big stompy feet, a boxy cab in the middle with one big ring eye, a hopper of leafy cubes on its back, and a long arm on each side ending in a round saw blade (saws about 29% out from the middle, a bit below center: phase 1 fires from them). A chipper chute low in the middle at the front (about 34% below center): phase 3 fires a wide fan from it. Base pose: saws still.'),
    robot('boss-verdance-logger-walker-attack', 'boss',
      'Logger Walker, saws spinning: both saw blades blurred with motion arcs inside the blade, chunky sawdust flakes joined to the edges, the cab lights on. Make it as an edit of the base pose so it lines up exactly: nothing reaches past its farthest point.'),
    robot('boss-verdance-logger-walker-damaged', 'boss',
      'Logger Walker, battered: one leg bent and wobbly, a saw blade chipped (its outer edge stays where it was), dents and a few leaves stuck in its gears, sparks. Same pose and canvas as the base; the chipper chute stays put.'),
  ]),
  ...section(4, 'Verdance backgrounds: every level is its own place', [
    farLayer('bg-verdance-far',
      'CANOPY RUN ground (level 1, also behind the Verdance story scenes). The jungle roof seen from above: giant overlapping leaves and treetops at both edges, a few trees trimmed into neat cubes, and a dark green-teal river winding down the middle (the calm lane). Must tile top-to-bottom.',
      0x2f5a34),
    farLayer('bg-verdance-falls-far',
      'WATERFALL GORGE ground (level 2). The bottom of a deep gorge seen from above: mossy rocks and ferns at both edges, white foam where waterfalls land, and a deep dark pool down the middle (a very calm lane). Tiles top-to-bottom.',
      0x163a3a),
    farLayer('bg-verdance-maze-far',
      'HEDGE MAZE ground (level 3). The "tidied" jungle: rows of neat cube hedges and square paths at both edges, lawns mowed in light and dark stripes, and a darker mowed path down the middle lane. Very neat, very silly. Tiles top-to-bottom.',
      0x3e6a38),
    farLayer('bg-verdance-factory-far',
      "CUBE FACTORY ground (level 4). The floor of Null's factory: metal plates with rivets, glowing green sap channels about 20–23% in from each side, and conveyor belts carrying leafy cubes about 23–29% in (the factory mid layer covers the outer 20%, so nothing important goes further out). Dark, calm middle lane. Tiles top-to-bottom.",
      0x2a3a30),
    farLayer('bg-verdance-grotto-far',
      'GLOWCAP GROTTO ground (secret level). A dark cave floor seen from above: clusters of glowing teal and lime mushrooms at both edges, damp rocks, and a still dark pool down the middle lane. Tiles top-to-bottom.',
      0x0f2424),
    edgeLayer('bg-verdance-mid',
      'Verdance MIDDLE layer, transparent: big jungle leaves and hanging vines reaching in from both edges (outer 20% each side), deep green shadow under them. Middle fully see-through. Tiles top-to-bottom.',
      VD),
    edgeLayer('bg-verdance-falls-mid',
      'WATERFALL GORGE middle layer, transparent: mossy cliff tops along both edges (outer 20% each side) with white waterfalls pouring over the lip toward the middle, and spray. Middle fully see-through. Tiles top-to-bottom.',
      0x5a8a6a),
    edgeLayer('bg-verdance-factory-mid',
      'CUBE FACTORY middle layer, transparent: factory walls with hazard stripes, chutes and big pipes along both edges (outer 20% each side), seen from above. Middle fully see-through. Tiles top-to-bottom.',
      0x6a7a6a),
    p('giant-leaf', 'A huge glossy jungle leaf with a bright middle vein, lying flat.'),
    p('mushrooms', 'A little cluster of round glowing mushrooms on a mossy patch.'),
    p('cube-tree', 'THE RUNNING GAG: a jungle tree trimmed into a perfect cube, seen from above. Neat and silly.'),
    p('fern', 'A big fern spreading out like a green star.'),
    p('log', 'A mossy fallen log with a little mushroom on it.'),
    p('rock', 'Gorge: a wet mossy boulder with water swirling past.'),
    p('lily', 'Gorge: three round lily pads, one with a white flower (never pink: pink is for robot shots).'),
    p('pool', 'Gorge: a round plunge pool where a waterfall lands, dark water with lumpy white foam around the rim (never a smooth ring: it must not look like a ring eye).'),
    p('cube-bush', 'Maze: a small bush trimmed into a cube, on a square of mowed lawn.'),
    p('clippings', 'Maze: a neat cube-shaped pile of leaf clippings, waiting to be taken away.'),
    p('sign', 'Maze: a little garden sign on a post, showing a cube picture (no words).'),
    p('crate', 'Factory: a metal crate full of leafy cubes.'),
    p('saw', 'Factory: a big round saw blade on a stand (just decoration, it never moves).'),
    p('warning', 'Factory: a red warning beacon on a post. Put the red dome on the exact canvas center: the game blinks its light there. Flat red, one small white highlight, no painted glow.'),
    p('glowcap', 'Grotto: one big glowing mushroom with a spotted cap, seen from above, soft glow around it.'),
  ]),
  ...section(4, 'Verdance secret (clues should be noticeable, not obvious)', [
    robot('enemy-verdance-snatcher', 'medium',
      "Seed Snatcher (SECRET): a small, quick ground robot on little legs, carrying a big glowing GOLDEN seed on its back. FACES UP the screen: it sneaks up from behind the player and runs away. The game never turns it. Null's gunmetal, a ring eye at its back end (the side toward you), peeking back down at the player. It never shoots, but it must read as something to SHOOT, not scenery.",
      'top-down-up', PALETTE.nullGunmetal),
  ]),
  ...section(4, 'New parts: Verdance shop (Seed Spitter, Bark Shield, Bumble Bot)', [
    icon('icon-tail-seed-spitter', 'Tail Gun "Seed Spitter": a stubby green pod-launcher with a fat round muzzle and seeds spilling out of it.'),
    img('mount-tail-seed-spitter', 'ships', 256, [36, 36], 'top-down-up',
      'Seed Spitter, bolted onto the back of the ship: a round green seed pod with a wide muzzle pointing DOWN (backwards), and a few seeds showing.',
      { shape: 'dash', color: PALETTE.nullGunmetalLight }),
    icon('icon-shield-bark-shield', 'Shield Core "Bark Shield": a round shield dome made of thick tree bark rings, with a glowing cyan edge.'),
    img('wing-bumble-bot', 'ships', 256, [48, 48], 'top-down-up',
      'Bumble Bot (Wingbot): a round little bee-shaped drone with pale gold (not amber) and dark stripes, two glassy wings painted solid, and a cyan eye, nose up. Fires tiny homing darts. Same style as the hero ship. Fits either side. Also its own shop icon (about 104 units).',
      { shape: 'ship', color: PALETTE.heroPatch }),
  ]),
  ...section(4, 'Sounds: Verdance', [
    music('verdance', 'Canopy Run: a sunny, bouncy jungle hop.'),
    music('falls', 'Waterfall Gorge (and Glowcap Grotto): flowing and calm, like falling water.'),
    music('hedge-maze', 'The Hedge Maze: a neat, plinky robot march. Very tidy.'),
    music('cube-factory', 'The Cube Factory: clanky and serious, machines thumping.'),
    music('logger', 'Logger Walker boss fight: big, stompy and heroic.'),
  ]),
  ...section(4, 'Verdance boss parts', [
    bossPart('bosspart-verdance-saw-arm', 118,
      "The Logger Walker's LEFT saw (a WEAK POINT that shoots out on a chain), redrawn to sit exactly on the saw already painted on the boss: a round pale-steel tree-trimming blade seen flat from above, chunky blunt teeth, and a violet hexagon hub with a slotted bolt. No arm and no chain (the game draws the chain). The game mirrors it for the right arm. Friendly tool, not scary."),
    bossStub('bosspart-verdance-saw-arm', 118,
      "What's left on the LEFT arm once the saw is gone: the bare, bent axle mount where the blade was, a dark empty round socket, a snapped bolt and scorch marks. The game mirrors it."),
  ]),
];
