/**
 * ASSET MANIFEST: the one list of every picture and sound in the game.
 *
 * How it works:
 *  - Every asset has a `key`. Game code asks for art by key, like 'enemy-rustfall-drone'.
 *  - The designer delivers a file at `file` (inside the /public folder).
 *    Drop it in, reload the game, and the new art shows up.
 *  - If the file isn't there yet, the game draws the `placeholder` shape instead,
 *    so the game is always playable, even with no art at all.
 *  - `npm run assets` turns this list into ASSETS.md, the file we hand to the designer.
 *
 * Sizes:
 *  - `size` is the picture size the designer delivers, in pixels.
 *  - `display` is how big it looks in the game, in game units.
 *    The game screen is 768 units wide and 1024 units tall.
 *
 * Priority says WHEN we need it:
 *   1 = M1–M2 (first playable)       2 = M3–M4 (Hangar + Rustfall complete)
 *   3 = M5 (story + galaxy map)      4 = M6 (worlds 2–6)       5 = M7 (Supernova)
 */
import { PALETTE, WORLD_ACCENT } from './palette';
import {
  type Asset,
  type ImageAsset,
  type Maker,
  type PlannedGroup,
  type View,
  bossPart,
  farLayer,
  img,
  music,
  prop,
  robot,
  section,
  sfx,
} from './assetKit';
import { WORLD_ASSETS } from './worlds';

export type { Asset, ImageAsset, Maker, PlaceholderShape, PlannedGroup, Priority, SoundAsset, View } from './assetKit';

// ---------------------------------------------------------------------------
// Helpers: small functions so each asset fits on one or two lines.
// The ones every world uses (robot, prop, farLayer, music...) are in src/data/assetKit.ts.
// ---------------------------------------------------------------------------

const hull = (id: string, look: 1 | 2 | 3 | 4, desc: string, color: number = PALETTE.heroEnamel) =>
  img(`hull-${id}-${look}`, 'ships', 512, [96, 96], 'top-down-up', desc, { shape: 'ship', color });

/** What each of the 4 ship looks means. The ship gets a cooler look as better parts go on it. */
const LOOKS = {
  2: 'LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider.',
  3: 'LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper.',
  4: 'LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet.',
} as const;

/** All 4 looks of one hull. Every look is an edit on the same canvas and center as look 1. */
/** `redo` lists the looks the last art review sent back: they work in the game, but need another pass. */
const hullLooks = (id: string, name: string, look1: string, color: number = PALETTE.heroEnamel, redo: number[] = []) => {
  const tag = (look: number) => (redo.includes(look) ? ` (${REDO_08})` : '');
  return [
    hull(id, 1, `${name}${tag(1)}, LOOK 1 "Junk": ${look1}`, color),
    hull(id, 2, `${name}${tag(2)}, ${LOOKS[2]}`, color),
    hull(id, 3, `${name}${tag(3)}, ${LOOKS[3]}`, color),
    hull(id, 4, `${name}${tag(4)}, ${LOOKS[4]}`, color),
  ];
};
/** The note on a hull look that review 08 sent back. */
const REDO_08 = 'REDO: see design/feedback-08.md';

/** Where shop icons show up, so the designer knows the sizes that matter. */
const ICON_USE = 'Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey.';

const wingbot = (id: string, desc: string) =>
  img(`wing-${id}`, 'ships', 256, [48, 48], 'top-down-up', `${desc} Also its own shop icon (about 104 units).`, {
    shape: 'ship',
    color: PALETTE.heroPatch,
  });

/**
 * A Paint Shop sticker. With the usual 10% padding, the sticker itself shows
 * 16 units wide on each wing (32 in the Hangar, and bigger on the Paint Shop's
 * buttons, so it's drawn at 128).
 */
const decal = (id: string, desc: string) =>
  img(`decal-${id}`, 'decals', 128, [20, 20], 'top-down', `${desc} Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship.`, {
    shape: 'circle',
    color: 0xffffff,
  });

/**
 * The paint guide for one hull picture (see src/game/paintLayer.ts). Optional:
 * until one arrives, the game finds the hull's amber enamel by itself.
 */
const paintGuide = (id: string, look: 1 | 2 | 3 | 4) =>
  img(`hull-${id}-${look}-paint`, 'ships', 512, [96, 96], 'top-down-up',
    `Only if hull-${id}-${look} paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed.`,
    { shape: 'ship', color: 0xff00ff }, { maker: 'code' });

/** A gun bolted onto the ship, so every weapon you buy shows. */
const mount = (id: string, display: number, desc: string) =>
  img(`mount-${id}`, 'ships', 256, [display, display], 'top-down-up', desc, { shape: 'dash', color: PALETTE.nullGunmetalLight });

const icon = (key: string, desc: string, maker: Maker = 'designer') =>
  img(key, 'icons', 256, [96, 96], 'three-quarter', `${desc} ${ICON_USE}`, { shape: 'diamond', color: PALETTE.heroEnamel }, {
    maker,
  });

const illustration = (key: string, desc: string, color: number) =>
  img(key, 'backgrounds', [1024, 1536], 'full-screen', 'illustration', desc, { shape: 'rect', color }, {
    transparent: false,
  });

const portrait = (who: string, mood: string, desc: string) =>
  img(`portrait-${who}-${mood}`, 'portraits', 1024, [320, 320], 'three-quarter', desc, {
    shape: 'circle',
    color: PALETTE.canopy,
  });

const pickup = (id: string, display: number, desc: string, color: number) =>
  img(`pickup-${id}`, 'pickups', 128, [display, display], 'top-down', desc, { shape: 'diamond', color });

const fx = (id: string, size: number, display: number, desc: string, view: View = 'top-down') =>
  img(`fx-${id}`, 'fx', size, [display, display], view, desc, { shape: 'circle', color: 0xffffff });

const debris = (id: string, desc: string) =>
  fx(`debris-${id}`, 128, 24, `Debris: ${desc}. Robots burst into these.`, 'top-down-round');

const hudIcon = (id: string, desc: string) =>
  img(`hud-${id}`, 'ui', 128, [36, 36], 'flat', desc, { shape: 'circle', color: 0xffffff });

const glyph = (key: string, desc: string) =>
  img(key, 'ui', 128, [48, 48], 'flat', `${desc} White symbol with a dark outline; sits on a round button.`, {
    shape: 'circle',
    color: 0xffffff,
  });

const slotIcon = (slot: string, desc: string) =>
  img(`slot-${slot}`, 'ui', 256, [72, 72], 'three-quarter', desc, { shape: 'diamond', color: PALETTE.heroPatch });

const ui = (key: string, size: [number, number], display: ImageAsset['display'], desc: string, nineSlice?: number) =>
  img(key, 'ui', size, display, 'flat', desc, { shape: 'rect', color: PALETTE.outline }, { nineSlice });

const shot = (id: string, display: [number, number], desc: string, color: number, maker: Maker = 'code') =>
  img(`shot-${id}`, 'bullets', 128, display, id === 'rocket' ? 'top-down-up' : 'top-down-round', desc, {
    shape: id.includes('disc') ? 'circle' : 'dash',
    color,
  }, { maker });

/** A shot with a front and a back, drawn nose UP: the game turns it to face the way it flies. */
const pointedShot = (id: string, display: [number, number], desc: string, maker: Maker = 'code') =>
  img(`shot-${id}`, 'bullets', 128, display, 'top-down-up', desc, { shape: 'dash', color: PALETTE.playerShot }, { maker });

const RF = WORLD_ACCENT.rustfall;
const LANE = PALETTE.rustfallLane;

// ---------------------------------------------------------------------------
// PRIORITY 1: first playable (M1–M2). Generate these first, top to bottom.
// ---------------------------------------------------------------------------

const priority1 = [
  ...section(1, 'Player ship', [
    hull('scrapper', 1,
      'Starter hull, LOOK 1 "Junk": a clear little starfighter (tapered nose, teal canopy, two wings, engine at the bottom center) told in scrap: patches, tape, one odd-colored wing panel. No flame.'),
    fx('thruster', 256, 40,
      'Thruster flame pointing DOWN: white-cyan core, amber edge. The game flickers and stretches it behind every ship.',
      'top-down-up'),
  ]),
  ...section(1, 'Rustfall robots', [
    robot('enemy-rustfall-drone', 'small',
      'Null Drone (from your concept). The basic robot: flies down, fires single pink discs. Symmetric, angular, one ring eye.'),
    robot('enemy-rustfall-swooper', 'small',
      'Swooper. Flies in V formations and swoops in curves. Arrowhead body, point facing down.'),
    robot('enemy-rustfall-crawler', 'medium',
      'Crawler. Tank-tread ground robot riding the dunes. Body only: its gun is the separate turret below.'),
    robot('enemy-rustfall-crawler-turret', 'small',
      'Crawler turret: round dome with one short barrel pointing DOWN. The game rotates it to aim at the player.',
      'top-down-round'),
    robot('enemy-rustfall-sawbot', 'medium',
      'Sawbot. Spinning buzz-saw robot that zig-zags and fires rings of discs. Must look right at any angle.',
      'top-down-round'),
    robot('enemy-rustfall-hauler', 'large',
      'Hauler. Big, slow, armored cargo robot. Fires 3-shot spreads and drops lots of scrap.'),
  ]),
  ...section(1, 'Rustfall background', [
    farLayer('bg-rustfall-far',
      'Rustfall ground (far layer). Dark clay #794638 center lane with low detail; lighter dunes #C78458 toward the edges. Must tile top-to-bottom.',
      LANE),
    prop('rustfall', 'tires', 'Stack of 3–4 old tires.', RF),
    prop('rustfall', 'gear', 'Giant gear half-buried in sand.', RF),
    prop('rustfall', 'wreck', 'Wrecked hover-truck seen from above.', RF),
    prop('rustfall', 'tower', 'Scrap tower: piled panels and pipes.', RF),
    prop('rustfall', 'pipes', 'Tangle of rusty pipes.', RF),
    prop('rustfall', 'rock', 'Sandstone rock with rust streaks.', RF),
  ]),
  ...section(1, 'Pickups', [
    pickup('scrap', 36, 'Scrap: a bolt and a nut. The most common drop.', PALETTE.heroEnamel),
    pickup('scrap-big', 52, 'Big scrap cache: a little crate bursting with parts.', PALETTE.heroEnamel),
    pickup('power', 44, 'Weapon power-up: a glowing cyan chip with an up arrow.', PALETTE.playerShot),
    pickup('shield', 44, 'Shield refill: a small blue dome.', 0x8fd8ff),
    pickup('repair', 44, 'Armor repair: a wrench crossed over a patch plate.', PALETTE.heroPatch),
    pickup('spark-shard', 44, 'Spark shard: warm gold-white crystal with a soft glow. Fills the Spark meter.', PALETTE.supernovaGold),
  ]),
  ...section(1, 'Effects', [
    debris('bolt', 'a bolt'),
    debris('nut', 'a hex nut'),
    debris('gear', 'a small gear'),
    debris('plate', 'a bent gunmetal plate'),
    debris('spring', 'a coiled spring'),
    fx('pop', 256, 96, 'Explosion pop: chunky comic star-burst flash with a white-yellow center. No fire or smoke.'),
    fx('spark', 128, 16, 'Tiny bright spark glint, used for hits and sparks.'),
  ]),
  ...section(1, 'HUD icons', [
    hudIcon('armor', 'Armor: a riveted hull plate.'),
    hudIcon('shield', 'Shield: a blue dome.'),
    hudIcon('energy', 'Energy: a lightning bolt.'),
    hudIcon('scrap', 'Scrap: a bolt and a nut.'),
    hudIcon('spark', 'Spark meter: a gold spark.'),
  ]),
  ...section(1, 'Touch buttons', [
    ui('ui-round-button', [256, 256], [96, 96], 'Round touch button base with a chunky rim. Symbols sit on top.'),
    ui('ui-round-button-pressed', [256, 256], [96, 96], 'The same button, pressed in (darker, rim lower).'),
    glyph('icon-btn-pause', 'Pause symbol.'),
    glyph('icon-btn-spark', 'Spark Burst symbol: a big spark.'),
    glyph('icon-tailmode-back', 'Tail Gun "shoot back" mode: an arrow pointing down.'),
    glyph('icon-tailmode-sides', 'Tail Gun "shoot sides" mode: arrows pointing left and right.'),
  ]),
  ...section(1, 'Shots (code draws these; art optional)', [
    shot('player-dash', [8, 28], 'Player shot: white core, cyan #43EDFF dash, thin dark edge.', PALETTE.playerShot),
    shot('enemy-disc', [18, 18], 'Enemy shot: white-hot center, pink #FF9FBD disc, hot-pink #FF428D rim, thin dark outer ring.', PALETTE.enemyShotRim),
  ]),
  ...section(1, 'App icon', [
    img('pwa-icon', 'pwa', 1024, 'full-screen', 'flat',
      'Home-screen app icon: the hero ship on Rustfall clay. NOT transparent: iOS needs a solid square. Keep it simple and bold.',
      { shape: 'ship', color: LANE }, { transparent: false, file: 'pwa/pwa-icon.png' }),
  ]),
];

// ---------------------------------------------------------------------------
// PRIORITY 2: Hangar + Rustfall complete (M3–M4)
// ---------------------------------------------------------------------------

const priority2 = [
  ...section(2, 'Player hulls', [
    hull('scrapper', 2, `Starter hull (${REDO_08}). ${LOOKS[2]}`),
    hull('scrapper', 3, `Starter hull (${REDO_08}). ${LOOKS[3]}`),
    hull('scrapper', 4, `Starter hull (${REDO_08}). ${LOOKS[4]}`),
    ...hullLooks('dune-hopper', 'Dune Hopper (Rustfall shop, light and fast)', 'a slim, long sand-skimmer with thin swept wings and one engine, a bit scuffed.', 0xf2d36b, [1, 2, 3, 4]),
    ...hullLooks('tin-turtle', 'Tin Turtle (Rustfall shop, slow and very tough)', 'a wide, armored shell-shaped fighter with a stubby nose and two engines, dented.', 0x5fb08a, [2, 3, 4]),
  ]),
  ...section(2, 'Wingbots', [
    wingbot('buzz-drone', 'Buzz Drone: a tiny escort fighter that always fires straight ahead. Same style as the hero ship, not a ball. Fits either side.'),
    wingbot('rocket-pod', 'Rocket Pod: a sleek little launcher drone with a rack of rockets showing. Fits either side.'),
    mount('nose-scatter-pipe', 40, 'Scatter Pipe, bolted onto the ship\'s nose: a cluster of 3 short barrels fanned out. Sits over the nose tip (center of canvas = 10 units behind the tip).'),
    mount('nose-bolt-driver', 40, 'Bolt Driver, bolted onto the nose: one fat barrel on a coral block (like its shop icon), a glowing cyan ring at the muzzle. Sits over the nose tip.'),
    mount('tail-back-blaster', 36, 'Back Blaster, bolted onto the back of the ship: a small round turret with a barrel pointing DOWN (backwards).'),
    shot('rocket', [14, 32], 'Rocket from the Rocket Pod, nose up (the game rotates it as it homes).', PALETTE.playerShot, 'designer'),
  ]),
  ...section(2, 'Shop icons: Rustfall items', [
    icon('icon-nose-rivet-blaster', 'Nose Cannon "Rivet Blaster": starter cannon that fires straight rivets.'),
    icon('icon-nose-scatter-pipe', 'Nose Cannon "Scatter Pipe": fans shots out in a spread.'),
    icon('icon-tail-back-blaster', 'Tail Gun "Back Blaster": shoots behind you, or out to the sides.'),
    icon('icon-shield-tin-dome', 'Shield Core "Tin Dome": starter shield, small and slow to recharge.'),
    icon('icon-shield-hubcap', 'Shield Core "Hubcap": holds more and recharges faster.'),
    icon('icon-power-battery-can', 'Power Core "Battery Can": starter core, barely enough energy.'),
    icon('icon-power-dynamo', 'Power Core "Dynamo": more energy for bigger guns. Cadet pilots start with it.'),
    icon('icon-nose-bolt-driver', 'Nose Cannon "Bolt Driver": a chunky rivet gun that fires big bolts that punch through robots.'),
    icon('icon-power-turbo-kettle', 'Power Core "Turbo Kettle": a souped-up kettle-shaped reactor with a whistle. Lots of energy.'),
  ]),
  ...section(2, 'Rustfall robots: new for M3', [
    robot('enemy-rustfall-zapper', 'small',
      'Zapper. Fast, narrow dive robot: rushes down, stops, fires a quick double zap, rushes off. Twin prongs at the front.'),
    robot('enemy-rustfall-bunker', 'medium',
      'Bunker. A squat armored pillbox dug into the sand (ground robot). Body only: it uses the Crawler turret as its gun.'),
    robot('enemy-rustfall-glint', 'small',
      'Glint Drone (SECRET). A small, shiny GOLD drone with sparkles and little fins. It never shoots, just zig-zags away. Kids must spot it instantly: the shiniest thing on screen.',
      'top-down-down', 0xffd24a),
    shot('player-pellet', [14, 14], 'Scatter Pipe pellet: small round cyan pellet with a white center.', PALETTE.playerShot),
    shot('player-bolt', [12, 40], 'Bolt Driver bolt: long, thick cyan bolt with a white core.', PALETTE.playerShot),
  ]),
  ...section(2, 'Background layers (parallax: far layers scroll slowly, near ones fast)', [
    img('bg-rustfall-mid', 'backgrounds', [1024, 1536], [768, 1152], 'top-down',
      'Rustfall MIDDLE layer, transparent: dune ridges and half-buried scrap hugging both edges (outer 20% each side), the middle fully see-through. Must tile top-to-bottom. Scrolls faster than the ground.',
      { shape: 'rect', color: RF }),
    img('bg-rustfall-canyon', 'backgrounds', [1024, 1536], [768, 1152], 'top-down',
      'Rustfall CANYON layer, transparent: tall layered rock walls seen from above along both edges (outer 22% each side), with scrap stuck in them. Middle fully see-through. Tiles top-to-bottom.',
      { shape: 'rect', color: 0x8a4a3a }),
    fx('cloud', 512, 420, 'Soft cloud SHADOW seen from above: a fuzzy dark blob. The game makes it see-through and drifts it over the level.'),
  ]),
  ...section(2, 'Level looks: every Rustfall level is its own place', [
    farLayer('bg-canyon-far',
      'CRAWLER CANYON ground (level 2). Deep red-brown rock floor seen from above: cracked slabs, a dry riverbed of pebbles down the middle lane, mining-cart tracks. Cooler and darker than the dunes, with purple shadows. Must tile top-to-bottom; keep the middle lane low-detail.',
      0x6e3330),
    farLayer('bg-storm-far',
      'SCRAP STORM ground (level 3). Grey-olive storm flats seen from above: wet cracked mud, dark rain puddles with light rims, scattered metal shards, tire tracks. Gloomy and cold, NOT orange. Tiles top-to-bottom; calm middle lane.',
      0x55574c),
    farLayer('bg-foundry-far',
      "SCRAPJAW'S DEN ground (level 4). The floor of a huge junk foundry: dark riveted steel plates, floor grates, yellow-black hazard stripes near the edges, and glowing orange molten-metal channels running top to bottom along both sides (not the middle lane). Tiles top-to-bottom.",
      0x2e2a33),
    img('bg-foundry-mid', 'backgrounds', [1024, 1536], [768, 1152], 'top-down',
      "SCRAPJAW'S DEN middle layer, transparent: steel girders, catwalks and pipes along both edges (outer 20% each side) seen from above, middle fully see-through. Tiles top-to-bottom.",
      { shape: 'rect', color: 0x3a3440 }),
    prop('canyon', 'boulder', 'Canyon: a big red boulder with darker strata lines.', 0x8a4a3a),
    prop('canyon', 'drill', "Canyon: one of Null's mining drills, a robot rig with a big drill bit pointing down into the rock.", 0x8a4a3a),
    prop('canyon', 'minecart', 'Canyon: an old mine cart full of glowing ore, on a short piece of track.', 0x8a4a3a),
    prop('canyon', 'crystals', 'Canyon: a cluster of pale cyan crystals growing out of the rock.', 0x8a4a3a),
    prop('canyon', 'scaffold', 'Canyon: wooden-and-metal mining scaffold with a little ladder.', 0x8a4a3a),
    prop('storm', 'rod', 'Storm: a tall lightning-rod tower, with a little spark at the top.', 0x6a6e70),
    prop('storm', 'dish', 'Storm: a broken satellite dish tilted on its side.', 0x6a6e70),
    prop('storm', 'fence', 'Storm: a bent, broken chain-link fence section.', 0x6a6e70),
    prop('storm', 'heap', 'Storm: a soggy scrap heap with a puddle around it.', 0x6a6e70),
    prop('storm', 'tower', 'Storm: a wrecked radio tower lying on its side.', 0x6a6e70),
    prop('foundry', 'stack', 'Foundry: a smokestack seen from above (round opening, soot ring, a puff of grey smoke).', 0x4a4250),
    prop('foundry', 'crusher', 'Foundry: a car-crusher press with heavy jaws.', 0x4a4250),
    prop('foundry', 'conveyor', 'Foundry: a short conveyor belt carrying scrap.', 0x4a4250),
    prop('foundry', 'barrels', 'Foundry: a group of oil barrels, one glowing orange.', 0x4a4250),
    prop('foundry', 'warning', 'Foundry: a red warning beacon on a post (the game makes it blink).', 0x4a4250),
    prop('foundry', 'crane', 'Foundry: an overhead crane arm with a hook and a hanging crate.', 0x4a4250),
  ]),
  ...section(2, 'Cockpit dashboard', [
    ui('ui-cockpit', [1536, 320], [768, 160],
      'The cockpit dashboard along the bottom of the screen (see design/hud-cockpit.svg). Riveted dark console, amber trim, a raised screen housing in the middle. Leave the recessed panels plain: the game draws the bars, buttons and text on top.'),
  ]),
  ...section(2, 'Story characters (the story scenes start in M3)', [
    portrait('kestrel', 'neutral', 'Old Kestrel (name may change): gruff old junkyard owner and retired ace pilot. Goggles on the forehead, big gloves.'),
    portrait('kestrel', 'happy', 'Kestrel, secretly proud (trying not to smile).'),
    portrait('kestrel', 'worried', 'Kestrel, worried.'),
    portrait('null', 'neutral', 'Emperor Null, neutral: cold, sleek robot brain with a huge ring eye. Dramatic, not scary.'),
    portrait('null', 'happy', 'Emperor Null, smug.'),
    portrait('null', 'worried', 'Emperor Null, glitching and annoyed.'),
    portrait('scrapjaw', 'neutral', "Scrapjaw, Null's boss on Rustfall: a huge junk robot that is mostly jaw. Silly-menacing, matches the boss sprite."),
  ]),
  ...section(2, 'Hangar slot icons (each sets the shape family for its category)', [
    slotIcon('hull', 'Hull slot: a simple ship silhouette.'),
    slotIcon('nose', 'Nose Cannon slot: a stubby cannon barrel pointing up.'),
    slotIcon('tail', 'Tail Gun slot: a small turret with a backward arrow.'),
    slotIcon('shield', 'Shield Core slot: a domed emitter.'),
    slotIcon('power', 'Power Core slot: a glowing reactor cylinder.'),
    slotIcon('wing-left', 'Left Wingbot slot: a little drone with a left arrow.'),
    slotIcon('wing-right', 'Right Wingbot slot: a little drone with a right arrow.'),
  ]),
  ...section(2, 'Screens and UI', [
    illustration('bg-hangar', 'The Hangar: a cozy junkyard workbench full of parts (borrowing Tin Toy Turbo\'s idea). Keep the middle calm; UI sits on top.', LANE),
    illustration('bg-title', 'Title screen: the scrap ship launching from the Rustfall junkyard at dusk, Null drones on the horizon. Leave the top third clear for the logo.', LANE),
    ui('ui-logo', [1024, 512], [560, 280], 'SPARK RUNNERS title logo. Chunky, scrappy, junkyard-comic lettering with a spark.'),
    ui('ui-panel', [256, 256], 'stretch', 'Stretchable panel (9-slice) for windows and the results screen. Plain middle.', 48),
    ui('ui-card', [256, 256], 'stretch', 'Stretchable shop item card (9-slice). Plain middle.', 40),
    ui('ui-button', [256, 128], 'stretch', 'Stretchable text button (9-slice).', 40),
    ui('ui-button-pressed', [256, 128], 'stretch', 'The same text button, pressed in.', 40),
  ]),
  ...section(2, 'Rustfall bosses', [
    robot('miniboss-rustfall-magnet-crane', 'mini', 'Magnet Crane mini-boss: robot crane with a big electromagnet that pulls scrap (and you) toward it.'),
    robot('boss-rustfall-scrapjaw', 'boss', 'Scrapjaw: giant salvage crawler with huge scoop jaws. Base pose, jaws closed.'),
    robot('boss-rustfall-scrapjaw-attack', 'boss', 'Scrapjaw, jaws wide open. Make it as an edit of the base pose so it lines up exactly.'),
    robot('boss-rustfall-scrapjaw-damaged', 'boss', 'Scrapjaw, battered: dents, loose panels, sparks. Same pose and canvas as the base.'),
  ]),
  // Boss parts (D8, G2): separate pictures the game bolts onto a boss, or that a boss throws
  ...section(2, 'Rustfall boss parts', [
    bossPart('bosspart-rustfall-scrapjaw-plate', 88,
      "Scrapjaw's jaw armor plate (a WEAK POINT): a chunky steel plate shaped like a shield, bolted over his LEFT orange jaw, with caution stripes and rust. The game mirrors it for the right jaw. Shoot both off before his middle can be hurt."),
    bossPart('bosspart-rustfall-scrapjaw-chomper', 104,
      "Scrapjaw's chomper: a small pair of orange scoop jaws snapped shut (like his big ones), teeth in the middle, a steel ring at the TOP where the chain hooks on. He fires it at you on a chain and reels it back. Faces down."),
    bossPart('bosspart-rustfall-junk', 64,
      'A lump of junk Scrapjaw drops: a round ball of scrap and gears with a bent pipe, and a caution-yellow light on top (the game blinks it before it pops into shots). Round and evenly lit; NOT pink.'),
  ]),
  ...section(2, 'Rustfall secrets (clues should be noticeable, not obvious)', [
    robot('enemy-rustfall-drone-odd', 'small', 'Odd Drone: the normal drone in unusual teal and gold. Shoot it before it escapes to open a warp.', 'top-down-down', PALETTE.canopy),
    prop('rustfall', 'cracked-wall', 'Cracked scrap wall with a dark gap you could just fly through.', RF),
    fx('spark-glow', 256, 96, 'Faint Spark glow hinting at a secret: a very soft gold shimmer.'),
    pickup('spark-key', 44, 'Spark Key: one of 3 hidden keys. A gold key with a spark in its handle.', PALETTE.supernovaGold),
    { ...robot('enemy-secret-vacuum', 'mini', 'Sir Lintsalot: a GIANT round robot vacuum, the boss of the Junk Dimension. Dial on top, a dust hole at the front (bottom) and spinning side brushes at the lower left and right (his guns). Delivered at 256: a crisper 512 redraw is welcome.', 'top-down-round'), file: 'assets/enemies/enemy-secret-vacuum.png' },
    farLayer('bg-rustfall-night-far', 'Rustfall at night for the secret level (your Desert Signal look): indigo dunes, dark calm lane. Same tiling rules.', 0x221d33),
  ]),
  ...section(2, 'Droid sidekick (name to be decided)', [
    portrait('droid', 'neutral', 'Droid sidekick, neutral. Nervous-but-brave co-pilot. Must not look like any famous movie droid.'),
    portrait('droid', 'happy', 'Droid, happy.'),
    portrait('droid', 'worried', 'Droid, worried.'),
    portrait('droid', 'panic', 'Droid, full panic (for "WARP DETECTED!").'),
  ]),
  ...section(2, 'Hero avatars (6 choices; range of skin tones, hair, gender-neutral flight suits)', [
    ...[1, 2, 3, 4, 5, 6].map((n) =>
      portrait(`hero-${n}`, 'neutral', `Hero avatar ${n} of 6: junkyard kid in a patched flight suit, neutral face.`),
    ),
  ]),
];

// ---------------------------------------------------------------------------
// NEW WEAPONS: the kids asked for "weird on-theme weapons" (design/notes/new-weapons.md).
// The Rustfall ones are needed now (priority 2); the Frostline ones with world 2 (priority 4).
// ---------------------------------------------------------------------------

const newWeapons = [
  ...section(2, 'New weapons: Rustfall shop (Wishbone, Wrench Saw)', [
    icon('icon-nose-wishbone', 'Nose Cannon "Wishbone": a Y-shaped twin-barrel gun, like a wishbone, its two barrels angled apart. Shoots a V of shots with a gap in the middle.'),
    icon('icon-nose-wrench-saw', 'Nose Cannon "Wrench Saw": a round buzzsaw blade made of wrenches (their jaws are the teeth) on a short arm. Spins in front of the ship and chews robots.'),
    mount('nose-wishbone', 40, 'Wishbone, bolted onto the nose: a Y-shaped fork, two short barrels angled out (about 12° each way) with cyan tips. Sits over the nose tip (center of canvas = 10 units behind the tip).'),
    mount('nose-wrench-saw', 40, 'Wrench Saw arm, bolted onto the nose: a stubby steel-grey boom pointing UP with a round axle hub at its top end (in the Hangar the blade sits on the hub; in levels it spins a short way ahead of the nose). Sits over the nose tip.'),
    img('blade-wrench-saw', 'bullets', 256, [72, 72], 'top-down-round',
      'Wrench Saw BLADE, seen from above: a round saw blade made of 8 wrenches arranged like spokes, their open jaws forming the teeth around the rim, with a bolt-head hub in the middle. Steel grey with pale gold #FFD277 trim and a few bright glints. The code spins it fast and makes it up to 96 units at full power, so keep it perfectly round and evenly lit.',
      { shape: 'circle', color: PALETTE.nullGunmetalLight }),
    pointedShot('player-chevron', [16, 20], 'Wishbone shot: a small cyan chevron (an arrowhead "^" shape) with a white core, pointing UP.'),
    sfx('saw-bite', '0.1', 'Wrench Saw bites a robot: a short metal grind, "rrzt". Plays several times a second, so keep it soft.'),
  ]),
  ...section(4, 'New weapons and the Thunder Toaster: Frostline shop (Boom Tube, Nail Gun, Saw Bot, Mini Boom, Wishbone Jr)', [
    icon('icon-nose-boom-tube', 'Nose Cannon "Boom Tube": a chunky launch tube with a fat missile peeking out of the front and a red-and-white striped tip.'),
    icon('icon-power-thunder-toaster', 'Power Core "Thunder Toaster": a chunky chrome toaster with a lightning bolt on the side and purple sparks crackling out of the bread slots. The most energy of all.'),
    icon('icon-nose-nail-gun', 'Nose Cannon "Nail Gun": a stubby, fast nail gun with a long strip of nails feeding into its side.'),
    mount('nose-boom-tube', 40, 'Boom Tube, bolted onto the nose: one wide round launch tube pointing UP, with a dark opening and a red-and-white hazard stripe around the rim. Sits over the nose tip.'),
    mount('nose-nail-gun', 40, 'Nail Gun, bolted onto the nose: a short square barrel pointing UP, a nail strip along one side, a tiny glowing cyan muzzle. Sits over the nose tip.'),
    pointedShot('player-missile', [16, 40], 'Boom Tube missile, nose UP: chunky white-and-red missile with little fins and a cyan flame at the back. It creeps out slowly, then zooms off. The Mini Boom Wingbot fires it too, shown at 70% (11 × 28 units).', 'designer'),
    pointedShot('player-nail', [6, 24], 'Nail Gun nail, point UP: a thin silver nail with a flat head at the bottom and a thin cyan glow around it.'),
    img('wing-saw-bot', 'ships', 256, [56, 56], 'top-down-round',
      'Saw Bot (Wingbot): a little round saw drone, seen from above: a small wrench-tooth saw blade around a round steel-grey body with one cyan eye in the middle. The code spins the whole picture, so keep it round. Fits either side. Also its own shop icon (about 104 units).',
      { shape: 'circle', color: PALETTE.heroPatch }),
    wingbot('mini-boom', 'Mini Boom (Wingbot): a stubby little launcher drone with one fat missile on top, nose up. Same style as the hero ship. Fits either side.'),
    wingbot('wishbone-jr', 'Wishbone Jr (Wingbot): a tiny drone with a Y-shaped twin barrel at its front. Same style as the hero ship. Fits either side.'),
    sfx('missile-launch', '0.3', 'Boom Tube fires: a soft "thunk" then a rising whoosh.'),
    sfx('boom', '0.3', 'A missile goes boom: a punchy pop, smaller than a robot bursting.'),
  ]),

  // --- The depth pass: every world's shop gets a hull, a Shield Core and a Power Core,
  // and Verdance and Coral Deep get a Nose Cannon (src/data/hulls.ts, cores.ts, noseCannons.ts)
  ...section(4, 'Depth pass: Frostline shop (Snow Owl hull, Snow Globe shield)', [
    ...hullLooks('snow-owl', 'Snow Owl (Frostline shop, tough and steady)', 'a round, fluffy-looking fighter with broad rounded wings like a snowy owl, two big round "eye" lights on the nose, icy white-blue plates, one engine.', 0xdfe9f5),
    icon('icon-shield-snow-globe', 'Shield Core "Snow Globe": a glass snow globe on a little wooden base, with a tiny ship and swirling snow inside.'),
  ]),
  ...section(4, 'Depth pass: Verdance shop (Tree Frog hull, Thistle Blaster, Firefly Jar)', [
    ...hullLooks('tree-frog', 'Tree Frog (Verdance shop, springy and tough)', 'a stubby, bright green fighter shaped a bit like a frog seen from above: wide head-shaped nose, round sticky toe-pads on its wingtips, two engines.', 0x6fcf5a),
    icon('icon-nose-thistle-blaster', 'Nose Cannon "Thistle Blaster": a green gun with a spiky purple thistle flower at the front and two thorny barrels leaning toward each other.'),
    mount('nose-thistle-blaster', 40, 'Thistle Blaster, bolted onto the nose: a leafy green base with two thorny barrels that lean IN toward each other (their shots cross in front of the ship), cyan tips. Sits over the nose tip.'),
    pointedShot('player-thorn', [10, 24], 'Thistle Blaster thorn, point UP: a slim green thorn with a pale tip and a thin cyan glow around it.'),
    icon('icon-power-firefly-jar', 'Power Core "Firefly Jar": a glass jar with a cork lid, full of happy glowing green fireflies.'),
  ]),
  ...section(4, 'Depth pass: Coral Deep shop (Reef Ray hull, Bubble Popper, Tide Turbine)', [
    ...hullLooks('reef-ray', 'Reef Ray (Coral Deep shop, smooth and swift)', 'a flat fighter with very wide, smooth wings like a stingray gliding, a long thin tail fin at the back, sea-teal plates, one engine.', 0x3fb6c8),
    icon('icon-nose-bubble-popper', 'Nose Cannon "Bubble Popper": a round brass bubble-blower gun with a cyan band, a cluster of shiny bubbles floating out of its mouth.'),
    mount('nose-bubble-popper', 40, 'Bubble Popper, bolted onto the nose: a short round blower pointing UP with a cyan band, a see-through bubble just coming out of the top. Sits over the nose tip.'),
    shot('player-bubble', [20, 20], 'Bubble Popper bubble: a see-through cyan bubble with a white shiny spot. It bobs out, zooms off and pops on a robot.', 0x7fe8ff),
    icon('icon-power-tide-turbine', 'Power Core "Tide Turbine": a little underwater turbine with sea-green blades spinning in a swirl of water and bubbles.'),
  ]),
  ...section(4, 'Depth pass: Neon Bazaar shop (Neon Moth hull, Arcade Reactor)', [
    ...hullLooks('neon-moth', 'Neon Moth (Neon Bazaar shop, dazzling)', 'a slim fighter with big swept moth wings edged in glowing pink and cyan neon tubes, two feathery antennae on the nose, two engines.', 0xd06bff),
    icon('icon-power-arcade-reactor', 'Power Core "Arcade Reactor": the glowing heart of an arcade machine: a chunky box with a joystick, two round buttons and a bright pink energy screen.'),
  ]),
  ...section(4, 'Depth pass: Null Citadel shop (Brass Beetle hull, Mighty Mainspring)', [
    ...hullLooks('brass-beetle', 'Brass Beetle (Null Citadel shop, the toughest shop hull)', 'a round clockwork beetle fighter with a polished brass shell split down the middle, a wind-up key on its back, little rivets, two engines.', 0xd9a441),
    icon('icon-power-mighty-mainspring', 'Power Core "Mighty Mainspring": a big coiled brass clock spring with a wind-up key, gold sparks of energy around it.'),
  ]),
];

// ---------------------------------------------------------------------------
// PRIORITY 3: story + galaxy map (M5)
// ---------------------------------------------------------------------------

const PLANETS: [string, string][] = [
  ['rustfall', 'Rustfall: orange desert planet with scrap-heap rings.'],
  ['frostline', 'Frostline: icy blue moon with canyon cracks.'],
  ['verdance', 'Verdance: green jungle planet with giant trees.'],
  ['coral-deep', 'Coral Deep: ocean planet with coral reef islands.'],
  ['neon-bazaar', 'Neon Bazaar: a rainy night-market city of rooftops and flickering cyan and violet neon signs.'],
  ['null-citadel', 'Null Citadel: Emperor Null\'s clockwork space station.'],
  ['junk-dimension', 'Junk Dimension: a swirling pile of "deleted" things (hidden world).'],
  ['far-rift', 'The Far Rift: a crackling tear in space (Supernova only).'],
];

const priority3 = [
  ...section(3, 'Galaxy map', [
    illustration('bg-galaxy-map', 'Galaxy map backdrop: deep space with soft nebulas. The game places planets and routes on top.', 0x1a1530),
    ...PLANETS.map(([id, desc]) =>
      img(`planet-${id}`, 'map', 512, [140, 140], 'three-quarter', desc, { shape: 'circle', color: WORLD_ACCENT[id as keyof typeof WORLD_ACCENT] }),
    ),
    img('map-node-level', 'map', 256, [112, 112], 'flat', 'Level stop on a world map. The game writes the number or LOCK on it.', { shape: 'circle', color: 0xffffff }),
    img('map-node-secret', 'map', 256, [96, 96], 'flat', 'Secret level stop: the game writes "???" on it until found.', { shape: 'circle', color: PALETTE.supernovaGold }),
    img('map-node-boss', 'map', 256, [148, 148], 'flat', 'Boss stop: a ring-eye badge. The game may write "!" on it.', { shape: 'circle', color: PALETTE.nullRingEye }),
  ]),
  ...section(3, 'Story pictures', [
    illustration('scene-intro-1', 'Intro 1: Null\'s drones swoop over the Rustfall junkyard at sunset.', LANE),
    illustration('scene-intro-2', 'Intro 2: the hero and the droid bolt the last panel onto the scrap ship.', LANE),
    illustration('scene-intro-3', 'Intro 3: the scrap ship blasts off through falling junk.', LANE),
  ]),
  ...section(3, 'Paint Shop stickers (decals): the same sticker goes on both wings', [
    decal('star', 'Lucky Star: a bold gold star.'),
    decal('zap', 'Zap Bolt: a yellow lightning bolt.'),
    decal('gear', 'Gear Head: a silver gear.'),
    decal('stripes', 'Speed Stripes: two slanted racing stripes.'),
    decal('checker', 'Finish Flag: a little black-and-white checkered flag.'),
    decal('happy-bolt', 'Happy Bolt: the hex head of a bolt, with a big smile and two dot eyes.'),
    decal('robo-pal', 'Robo Pal: a friendly robot face with round eyes, a smile and an antenna.'),
    decal('spark', 'Super Spark: the Spark Runners badge, a four-pointed gold spark with a white-hot middle.'),
  ]),
  ...section(3, 'Paint guides (optional: paint colors are made by code, which finds the amber enamel by itself)', [
    ...['scrapper', 'dune-hopper', 'tin-turtle'].flatMap((id) => ([1, 2, 3, 4] as const).map((look) => paintGuide(id, look))),
  ]),
  ...section(3, 'Memory Chips', [
    icon('icon-memory-chip', 'Memory Chip: a little data chip with a glowing label. Shown on the Chips screen (56 units), faded until found.'),
    pickup('memory-chip', 44, 'Memory Chip pickup, as it floats in a level.', PALETTE.nullRingEye),
  ]),
];

// ---------------------------------------------------------------------------
// Sounds (not for the ChatGPT designer; code makes beep placeholders first)
// ---------------------------------------------------------------------------

const sounds = [
  ...section(1, 'Sounds: first playable', [
    sfx('shot', '0.1', 'Player cannon shot (soft, plays very often).'),
    sfx('hit', '0.1', 'Bullet hits a robot.'),
    sfx('explode', '0.4', 'Robot bursts into scrap: clanky pop, not scary.'),
    sfx('pickup-scrap', '0.2', 'Scrap collected: a bright clink.'),
    sfx('pickup-power', '0.4', 'Power-up collected.'),
    sfx('shield-hit', '0.2', 'Shield takes a hit.'),
    sfx('armor-hit', '0.3', 'Armor takes a hit (clunk).'),
    sfx('ui-tap', '0.1', 'Button tap.'),
  ]),
  ...section(2, 'Sounds: Hangar + Rustfall', [
    sfx('ui-buy', '0.4', 'Bought an item: ka-ching with clanks.'),
    sfx('ui-sell', '0.3', 'Sold an item.'),
    sfx('ui-error', '0.3', 'Not enough scrap / can\'t do that.'),
    sfx('droid-blip-1', '0.3', 'Droid "voice" blip, used on every dialogue line (variation 1).'),
    sfx('droid-blip-2', '0.3', 'Droid voice blip (variation 2).'),
    sfx('droid-blip-3', '0.3', 'Droid voice blip, panicky (variation 3).'),
    sfx('warp-detected', '1.0', 'WARP DETECTED! alarm, exciting not scary.'),
    sfx('spark-burst', '1.0', 'Spark Burst whoosh that clears the screen.'),
    sfx('boss-warning', '2.0', 'Boss incoming siren.'),
    sfx('level-clear', '2.0', 'Level complete fanfare.'),
    music('hangar', 'Hangar: chill junkyard workshop groove.'),
    music('rustfall', 'Rustfall levels: upbeat desert adventure.'),
    music('boss', 'Boss fight: big and heroic.'),
    music('canyon', 'Crawler Canyon: echoing, galloping desert chase.'),
    music('storm', 'Scrap Storm: fast and windy.'),
    music('den', "Scrapjaw's Den: tense, sneaking up on the boss."),
    { ...music('victory', 'Level clear jingle (about 6 seconds, does not loop).'), seconds: '6', loop: false },
  ]),
  ...section(3, 'Sounds: story + map', [
    music('title', 'Title theme: epic and fun.'),
    music('map', 'Galaxy map: wonder and adventure.'),
    music('story', 'Cutscenes: light, comic.'),
    sfx('power-stall', '0.5', 'Power Core runs dry: a sad engine sputter going down (plays rarely).'),
  ]),
  ...section(3, 'Sounds: boss parts and signature moves', [
    sfx('boss-clink', '0.1', 'A shot bounces off a boss whose weak points are still on: a tiny bright metal "clink!" (plays a lot, so keep it quiet).'),
    sfx('boss-move', '0.4', 'A boss winds up its signature move: a rising "here it comes!" whoop. Exciting, not scary.'),
  ]),
];

// ---------------------------------------------------------------------------
// PRIORITY 4 + 5: planned (exact names decided when we get there)
// ---------------------------------------------------------------------------

export const PLANNED: PlannedGroup[] = [
  {
    priority: 4, group: 'Worlds 3–6: robots',
    pattern: 'enemy-{world}-{role}.png',
    count: '5 per world × 4 worlds',
    size: '256–512, as Rustfall',
    desc: 'You name them and give each a one-line gimmick (your deliverable 4). Cover the same roles as Rustfall: swarmer, swooper, ground turret, spinner, heavy. One new trick per world.',
  },
  {
    priority: 4, group: 'Worlds 3–6: mini-bosses and bosses',
    pattern: 'miniboss-{world}-{name}.png, boss-{world}-{name}[-attack|-damaged].png',
    count: '1 mini-boss + 3 boss poses per world',
    size: '512 / 1024',
    desc: 'Bosses: Logger Walker (Verdance), Tide Dredger (Coral Deep), Ad-Bot Blimp (Neon Bazaar). Emperor Null gets one sprite per phase instead of poses.',
  },
  {
    priority: 4, group: 'Worlds 3–6: backgrounds and props',
    pattern: 'bg-{world}-far.png, prop-{world}-{name}.png, bg-{world}-secret-far.png',
    count: '1 far + 6 props + 1–2 secret backgrounds per world',
    size: '1024×1536 / 512',
    desc: 'Dark, calm center lane in every world; bright color at the edges. Include one secret clue prop per world.',
  },
  {
    priority: 4, group: 'Worlds 2–6: hulls and shop icons',
    pattern: 'hull-{name}-{1|2|3}.png, icon-{slot}-{name}.png, wing-{name}.png',
    count: '4 hulls × 3 stages, ~15 item icons, ~4 Wingbots',
    size: '512 / 256',
    desc: 'One new hull each for Frostline, Verdance, Coral Deep and Neon Bazaar. Names come from your deliverable 8.',
  },
  {
    priority: 4, group: 'Junk Dimension and endings',
    pattern: 'bg-junk-dimension-far.png, prop-junk-dimension-{name}.png, enemy-junk-dimension-{role}.png, scene-ending-{1-3}.png',
    count: '1 far + 6 props + 3 robots + 3 story pictures',
    size: 'as above',
    desc: 'Where Null dumps "deleted" things. Ending: the hero reboots Null; every robot wakes up free.',
  },
  {
    priority: 4, group: 'Hero avatar expressions',
    pattern: 'portrait-hero-{1-6}-{happy|worried}.png',
    count: '12',
    size: '1024',
    desc: 'Nice to have. Edits of each neutral avatar.',
  },
  {
    priority: 5, group: 'Supernova: elite robots',
    pattern: '{enemy key}-elite.png',
    count: 'one per robot (~35)',
    size: 'same as the original',
    desc: 'Same silhouette, star-gold-and-violet scheme, extra armor pieces.',
  },
  {
    priority: 5, group: 'Supernova: gear and UI',
    pattern: 'hull-nova-{name}-{1|2|3}.png, icon-{slot}-nova-{name}.png, ui-*-gold.png',
    count: '3 hulls × 3 stages, ~12 icons, gold UI set',
    size: '512 / 256 / as UI',
    desc: 'Clearly more powerful than normal gear.',
  },
  {
    priority: 5, group: 'World 7: The Far Rift',
    pattern: 'bg-far-rift-far.png, prop-far-rift-{name}.png, enemy-far-rift-{role}.png, boss-far-rift-static-prime-{1-4}.png',
    count: '1 far + 6 props + 5 robots + 4 boss phases',
    size: 'as above',
    desc: 'Static Prime: the most imposing design in the game, still not scary for a 7-year-old. One form per phase.',
  },
  {
    priority: 5, group: 'True ending',
    pattern: 'hull-legend-{1|2|3}.png, scene-true-ending-{1-3}.png',
    count: '3 + 3',
    size: '512 / 1024×1536',
    desc: 'The one-of-a-kind legendary hull (with gold paint) and the true-ending pictures.',
  },
];

// ---------------------------------------------------------------------------
// The full list
// ---------------------------------------------------------------------------

// Rustfall's art came first, so it lives above with the shared art. Newer worlds
// keep their own list in their folder (e.g. src/data/worlds/frostline/assets.ts).
export const ASSETS: Asset[] = [...priority1, ...priority2, ...newWeapons, ...priority3, ...sounds, ...WORLD_ASSETS];

/** Finds an asset by key. Throws if the key is misspelled, so typos are caught early. */
export function getAsset(key: string): Asset {
  const found = ASSETS.find((a) => a.key === key);
  if (!found) throw new Error(`No asset called "${key}" in src/data/assets.ts`);
  return found;
}
