/**
 * ASSETS: every picture and sound the Null Citadel needs, for the designer's list.
 * `npm run assets` turns this into ASSETS.md (under Priority 4).
 *
 * Until the real art arrives, the game draws placeholders by code
 * (src/data/worlds/null-citadel/looks/), so nothing is blocked.
 * Rules for every picture (canvas, ink, light, facing) are in ASSETS.md.
 *
 * THE CITADEL RULE: everything is polished and lined up perfectly, and it's
 * funny, never scary. Emperor Null is a misguided tidy-up robot, not a
 * villain. The middle lane is always a long DARK violet carpet, so the pink
 * robot shots stand out. No round pink lamps or dots anywhere.
 */
import { bossPart, bossStub, edgeLayer, farLayer, img, music, prop, robot, section, STORY_FRAME } from '../../assetKit';
import { groundArt } from '../groundArt';
import { PALETTE } from '../../palette';
import { BRASS, CARPET, FLOOR, STEEL, VIOLET } from './colors';

const p = (id: string, desc: string) => prop('null-citadel', id, desc, VIOLET);
const TIDY = 'Everything perfectly neat and lined up. Funny, never scary.';

// The shop items' pictures (the helpers for these live inside src/data/assets.ts, so they're written out here)
const icon = (key: string, desc: string) =>
  img(key, 'icons', 256, [96, 96], 'three-quarter', desc, { shape: 'diamond', color: PALETTE.heroEnamel });
const mount = (id: string, display: number, desc: string) =>
  img(`mount-${id}`, 'ships', 256, [display, display], 'top-down-up', desc, { shape: 'dash', color: PALETTE.nullGunmetalLight });
const wingbot = (id: string, desc: string) =>
  img(`wing-${id}`, 'ships', 256, [48, 48], 'top-down-up', desc, { shape: 'ship', color: PALETTE.heroPatch });
const roundShot = (id: string, display: [number, number], desc: string) =>
  img(`shot-${id}`, 'bullets', 128, display, 'top-down-round', desc, { shape: 'circle', color: PALETTE.playerShot }, { maker: 'code' });

/** NUL-1's portraits: Emperor Null after his reboot, in the ending. */
const nul1 = (mood: string, desc: string) =>
  img(`portrait-nul1-${mood}`, 'portraits', 1024, [320, 320], 'three-quarter', `${desc} ${STORY_FRAME}`, { shape: 'circle', color: PALETTE.canopy });

/** One of Emperor Null's five phase pictures. All five share the same canvas, so they line up exactly. */
const emperor = (key: string, desc: string) =>
  robot(key, 'boss', `${desc} Same canvas and size as the base picture, so they line up. ${TIDY}`);

export const NULL_CITADEL_ASSETS = [
  ...section(4, 'Null Citadel robots (office robots: they keep everything tidy)', [
    robot('enemy-null-citadel-tidy', 'small',
      'Tidy-Bot: a small round cleaning robot with a feather duster for a tail and a little bow tie. Ring eye in the middle. Swarms in neat formations; fires single shots.'),
    robot('enemy-null-citadel-stapler', 'small',
      'Stapler: a flying office stapler, lid open like a beak, with two tiny jet nozzles and speed streaks. Ring eye on the lid. Lean and pointy so it reads as FAST. Fires two staples.'),
    robot('enemy-null-citadel-cabinet', 'medium',
      'Cabinet Tank: a grey filing cabinet on tank treads, seen from above, with neat drawer handles and little label tabs. Body only: the turret is a separate picture on top, so leave the top drawer plain.'),
    robot('enemy-null-citadel-cabinet-turret', 'small',
      'Cabinet Tank turret: a round desk-lamp dome with a short triple barrel. The code spins it to aim at you, so make it round and evenly lit.',
      'top-down-round'),
    robot('enemy-null-citadel-cog', 'medium',
      'Cog Spinner: a big brass gear with chunky teeth and a ring eye in its hub, three teeth fitted with little gun barrels. The code spins it, so it must look right at any angle.',
      'top-down-round', BRASS),
    robot('enemy-null-citadel-crawler', 'small',
      'Belt Crawler: a little cardboard-box robot on tiny treads, a neat label and tape on top, a ring eye peeking out of the flaps. They ride the conveyor belts in perfect lines.'),
    robot('enemy-null-citadel-alarm', 'large',
      'Alarm Clock: a big wind-up alarm clock robot: a round clock face (the ring eye is the middle of the hands), two brass bells on top with a striker between them, little feet. Tough; it moves in clockwork steps, and its bells RING out circles of shots.'),
  ]),
  ...section(4, 'Null Citadel ground targets (things on the ground to blow up)', groundArt('null-citadel', BRASS, {
    heap: ['cog-heap', 'Cog Pile: spare brass cogs swept into a perfectly neat cone. No eye: it is just spare parts.' + TIDY],
    turret: [
      'stamp-turret',
      'Stamp Turret body: a brass base shaped like the handle of a giant rubber stamp, one ring eye on its front edge (the bottom).' + TIDY,
      'Stamp Turret gun: a round brass dome with three short barrels in a fan.',
    ],
    base: ['pillbox', 'Clockwork Pillbox: a round brass bunker with a clock face on its roof (a ring eye where the hands meet), little gun slits all the way round.' + TIDY],
  })),
  ...section(4, 'Null Citadel bosses (Emperor Null gets one picture per phase)', [
    robot('miniboss-null-citadel-cuckoo-clock', 'mini',
      'Cuckoo Clock mini-boss: a giant carved clock seen from above: a pointy roof at the top, a big clock face with a ring eye in the middle, a little closed door above the face, and a brass pendulum hanging below (bottom middle, where its shots come from).'),
    robot('miniboss-null-citadel-cuckoo-clock-cuckoo', 'mini',
      'Cuckoo Clock, CUCKOO!: the same clock with the little door open and a silly wooden robot bird popping out on a spring, beak wide open. Make it as an edit of the base picture so it lines up exactly.'),
    emperor('boss-null-citadel-emperor-null',
      "Emperor Null, phase 1 TIDY UP: Null's huge body seen from above: a sleek gunmetal dome with his giant ring eye in the middle, a gold crown a bit too big for him, a violet cape, and two long arms holding a mop and a feather duster (about 130 units out from the middle)."),
    emperor('boss-null-citadel-emperor-null-snip',
      'Emperor Null, phase 2 SNIP SNIP: the same, but both arms hold giant hedge clippers, and little cube-trimmed leaves float around him (a Verdance joke).'),
    emperor('boss-null-citadel-emperor-null-helpers',
      'Emperor Null, phase 3 HELPERS: the same, with a big magnet glowing on his front and little hatches open all round his edge, where helper robots come out (a Coral Deep joke).'),
    emperor('boss-null-citadel-emperor-null-loud',
      'Emperor Null, phase 4 ATTENTION!: the same, with his VERY loud speaker raised on a pole and sound rings coming out of it (a Neon Bazaar joke).'),
    emperor('boss-null-citadel-emperor-null-glitch',
      'Emperor Null, phase 5 KZZT: the same, glitching: his crown slipped sideways, static stripes across him, a spring poking out, his ring eye flickering. Silly, not scary.'),
  ]),
  ...section(4, 'The ending: NUL-1 (Emperor Null after his reboot)', [
    nul1('happy', 'NUL-1, happy: a small, round, friendly tidy-up robot with a big curious eye that is a soft violet ring (not a scary one), a tiny feather duster, and Emperor Null\'s crown far too big for him, slipping over his eye.'),
    nul1('worried', 'NUL-1, worried and sorry: the same little robot, eye looking down, holding his duster shyly. Same canvas as the happy one.'),
  ]),
  ...section(4, 'Null Citadel backgrounds: a clockwork space station, everything lined up', [
    farLayer('bg-null-citadel-far',
      `POLISHED HALLS ground (level 1, also behind the Null Citadel story scenes). Shiny checker floor tiles in pale lavender along both edges, with reflections, and a long DARK violet carpet with a thin gold trim down the middle. ${TIDY} Must tile top-to-bottom.`,
      FLOOR),
    farLayer('bg-null-citadel-conveyor-far',
      'CONVEYOR WORKS ground (level 2). Conveyor belts running down both edges, loaded with neat boxes, rollers and yellow-and-black edge stripes. A dark metal walkway down the middle. Tiles top-to-bottom.',
      STEEL),
    farLayer('bg-null-citadel-clock-far',
      'THE CLOCK TOWER ground (level 3). Looking down through a glass floor at giant brass gears and clock springs along the edges. The middle is a dark violet carpet bridge over the clockwork. Tiles top-to-bottom.',
      BRASS),
    farLayer('bg-null-citadel-throne-far',
      `THE THRONE ROOM ground (level 4). A grand hall: marble floor with gold inlay squares along the edges, and the widest, darkest violet carpet of all down the middle, with gold trim. ${TIDY} Tiles top-to-bottom.`,
      CARPET),
    edgeLayer('bg-null-citadel-mid',
      'Null Citadel MIDDLE layer, transparent: rows of polished pillars and velvet-rope railings hugging both edges (outer 20% each side), seen from above, perfectly spaced. Middle fully see-through. Tiles top-to-bottom.',
      VIOLET),
    edgeLayer('bg-null-citadel-clock-mid',
      'THE CLOCK TOWER middle layer, transparent: huge brass gear edges and clock hands poking in from both sides (outer 20% each side). Middle fully see-through. Tiles top-to-bottom.',
      BRASS),
    p('cabinet', 'A tall grey filing cabinet from above, its drawers in a neat row, one drawer open showing tidy folders.'),
    p('potted-cube', 'A plant in a pot, trimmed into a PERFECT cube (a Verdance joke).'),
    p('sign-tidy', 'A sign with a big violet check mark in a box, lit by a violet tube (the game makes it glow).'),
    p('mop-bucket', 'A mop bucket on little wheels with a mop standing in it, perfectly straight.'),
    p('water-cooler', 'An office water cooler from above: a round blue bottle on a white stand, with a neat stack of cups.'),
    p('box', 'Conveyor Works: a cardboard box with tape and a label that just says BOX.'),
    p('robot-arm', 'Conveyor Works: a yellow factory robot arm from above, its claw holding a box.'),
    p('cog', 'A brass cog with chunky teeth (the game turns it slowly). Round, so it looks right at any angle.'),
    p('cog-big', 'A BIG brass cog with spokes and a bolt in the middle (the game turns it slowly). Round.'),
    p('sign-arrow', 'Conveyor Works: an arrow sign made of a violet tube, pointing along the belts (the game makes it glow).'),
    p('pendulum', 'The Clock Tower: a brass pendulum with a round weight, seen from above, on a long rod.'),
    p('bell', 'The Clock Tower: a big brass bell from above, with its clapper showing.'),
    p('banner', 'The Throne Room: a long violet banner on a pole with a gold crown stitched on it.'),
    p('statue', 'The Throne Room: a little statue of Emperor Null striking a grand pose, pointing at nothing in particular.'),
  ]),
  ...section(4, 'Null Citadel shop items (Brass Bell, Cog Cannon, Cuckoo)', [
    icon('icon-shield-brass-bell', 'Shield Core "Brass Bell": a shiny brass bell with a violet ribbon, little ring-ring lines around it. The quickest shield to refill.'),
    icon('icon-nose-cog-cannon', 'Nose Cannon "Cog Cannon": a chunky gun with a drum of brass cogs on top, one cog loaded at the muzzle.'),
    mount('nose-cog-cannon', 40, 'Cog Cannon, bolted onto the nose: a short brass barrel pointing UP with a little drum of cogs. Sits over the nose tip (center of canvas = 10 units behind the tip).'),
    roundShot('player-cog', [18, 18], 'Cog Cannon shot: a small cog with chunky teeth, bright cyan (like every player shot) with a white-hot middle. Goes through a couple of robots.'),
    wingbot('cuckoo', 'Cuckoo (Wingbot): the little wooden robot bird from the Cuckoo Clock, now on YOUR side, flapping, beak pointing up. Same style as the hero ship. Fits either side.'),
  ]),
  ...section(4, 'Sounds: Null Citadel', [
    music('null-citadel', 'Polished Halls: a neat, stately clockwork march.'),
    music('conveyor-works', 'Conveyor Works: busy machines rattling along, quick and bouncy.'),
    music('clock-tower', 'The Clock Tower: tick-tock, a little mysterious.'),
    music('throne-room', 'The Throne Room: a grand royal march.'),
    music('emperor-null', 'Emperor Null, the final fight: fast, heroic and huge.'),
  ]),
  ...section(4, 'Null Citadel boss parts', [
    bossPart('bosspart-null-citadel-mop', 96,
      "Emperor Null's LEFT arm mop (a WEAK POINT that shoots out on a chain), redrawn to sit exactly on the mop already painted on his left arm: a brown wooden handle, a gold band, and a fan of cream strands, at the same slant as on the boss. Left arm only (the right arm holds the feather duster)."),
    bossStub('bosspart-null-citadel-mop', 96,
      "What's left on his LEFT arm once the mop is gone: a snapped-off stub of the wooden handle in a bent gold band, splinters, a few loose cream strands and scorch marks."),
    bossPart('bosspart-null-citadel-duster', 96,
      "Emperor Null's RIGHT arm feather duster (a WEAK POINT that shoots out on a chain), redrawn to sit exactly on the duster already painted on his right arm: a violet handle, a gold band and three fluffy cream feather plumes, at the same slant as on the boss. Not mirrored."),
    bossStub('bosspart-null-citadel-duster', 96,
      "What's left on his RIGHT arm once the duster is gone: a snapped-off stub of the violet handle in a bent gold band, a few loose cream feathers and scorch marks."),
    bossPart('bosspart-null-citadel-megaphone', 120,
      "Emperor Null's megaphone (phase 4's WEAK POINT: his rings of sound come out of it), redrawn to sit exactly on the megaphone already painted on his chest: a brass horn pointing DOWN at you, a small brown neck at the top, widening to a round opening with a bright cyan rim and a dark inside."),
    bossStub('bosspart-null-citadel-megaphone', 120,
      "What's left of the megaphone once it's shot off: a crumpled, torn brass neck with the horn gone, a dark empty hole, a bent bracket and scorch marks. No cyan rim."),
    bossPart('bosspart-null-citadel-cuckoo', 96,
      "The Cuckoo Clock's bird (it springs out at you): a carved-wood robot bird on a yellow coiled spring (the spring at the TOP), wings out, bolt eyes and an open brass beak pointing DOWN. Silly, not scary."),
  ]),
];
