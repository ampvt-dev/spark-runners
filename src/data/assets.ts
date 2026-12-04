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

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type View =
  | 'top-down-up' // seen from above, nose pointing UP the screen (the player's side)
  | 'top-down-down' // seen from above, facing DOWN the screen (Null's robots)
  | 'top-down-round' // seen from above, looks right at any angle (the code spins it)
  | 'top-down' // seen from above, direction doesn't matter (pickups, props, ground)
  | 'three-quarter' // 3/4 view (portraits, shop icons, planets)
  | 'flat' // flat graphic (UI)
  | 'illustration'; // a full-screen picture

/** Who makes it: the designer, the game (made from another picture), or code (art optional). */
export type Maker = 'designer' | 'auto' | 'code';
export type Priority = 1 | 2 | 3 | 4 | 5;
export type PlaceholderShape = 'ship' | 'robot' | 'circle' | 'diamond' | 'rect' | 'ring' | 'dash';

export interface ImageAsset {
  kind: 'image';
  key: string;
  file: string;
  size: [number, number];
  /** Size on screen in game units, or how it is shown. */
  display: [number, number] | 'full-screen' | 'stretch';
  view: View;
  transparent: boolean;
  desc: string;
  group: string;
  priority: Priority;
  maker: Maker;
  /** Bosses and mini-bosses get a thicker ink line (3 px on screen instead of 2). */
  big?: boolean;
  /** For stretchable UI: how many pixels of border stay un-stretched. */
  nineSlice?: number;
  placeholder: { shape: PlaceholderShape; color: number };
}

export interface SoundAsset {
  kind: 'sound';
  key: string;
  file: string;
  seconds: string;
  loop: boolean;
  desc: string;
  group: string;
  priority: Priority;
}

/** Art we know we'll need later, but whose exact names aren't decided yet. */
export interface PlannedGroup {
  priority: Priority;
  group: string;
  pattern: string;
  count: string;
  size: string;
  desc: string;
}

export type Asset = ImageAsset | SoundAsset;

// ---------------------------------------------------------------------------
// Helpers: small functions so each asset fits on one or two lines
// ---------------------------------------------------------------------------

type Base = Omit<ImageAsset, 'group' | 'priority'>;

/** Robot size classes: [delivered px, on-screen units, big ink?] */
const ROBOT = {
  small: { size: 256, display: 64, big: false },
  medium: { size: 512, display: 96, big: false },
  large: { size: 512, display: 128, big: false },
  mini: { size: 512, display: 224, big: true },
  boss: { size: 1024, display: 448, big: true },
} as const;

function img(
  key: string,
  folder: string,
  size: number | [number, number],
  display: ImageAsset['display'],
  view: View,
  desc: string,
  placeholder: ImageAsset['placeholder'],
  extra: Partial<Base> = {},
): Base {
  const sz: [number, number] = typeof size === 'number' ? [size, size] : size;
  return {
    kind: 'image',
    key,
    file: `assets/${folder}/${key}.png`,
    size: sz,
    display,
    view,
    transparent: true,
    desc,
    maker: 'designer',
    placeholder,
    ...extra,
  };
}

const hull = (id: string, look: 1 | 2 | 3 | 4, desc: string, color: number = PALETTE.heroEnamel) =>
  img(`hull-${id}-${look}`, 'ships', 512, [96, 96], 'top-down-up', desc, { shape: 'ship', color });

/** What each of the 4 ship looks means. The ship gets a cooler look as better parts go on it. */
const LOOKS = {
  2: 'LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider.',
  3: 'LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper.',
  4: 'LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet.',
} as const;

/** All 4 looks of one hull. Every look is an edit on the same canvas and center as look 1. */
const hullLooks = (id: string, name: string, look1: string, color: number = PALETTE.heroEnamel) => [
  hull(id, 1, `${name}, LOOK 1 "Junk": ${look1}`, color),
  hull(id, 2, `${name}, ${LOOKS[2]}`, color),
  hull(id, 3, `${name}, ${LOOKS[3]}`, color),
  hull(id, 4, `${name}, ${LOOKS[4]}`, color),
];

const wingbot = (id: string, desc: string) =>
  img(`wing-${id}`, 'ships', 256, [48, 48], 'top-down-up', desc, {
    shape: 'ship',
    color: PALETTE.heroPatch,
  });

/** A gun bolted onto the ship, so every weapon you buy shows. */
const mount = (id: string, display: number, desc: string) =>
  img(`mount-${id}`, 'ships', 256, [display, display], 'top-down-up', desc, { shape: 'dash', color: PALETTE.nullGunmetalLight });

function robot(
  key: string,
  cls: keyof typeof ROBOT,
  desc: string,
  view: View = 'top-down-down',
  color: number = PALETTE.nullGunmetal,
): Base {
  const r = ROBOT[cls];
  const folder = cls === 'boss' || cls === 'mini' ? 'bosses' : 'enemies';
  return img(key, folder, r.size, [r.display, r.display], view, desc, { shape: 'robot', color }, {
    big: r.big,
  });
}

const icon = (key: string, desc: string, maker: Maker = 'designer') =>
  img(key, 'icons', 256, [96, 96], 'three-quarter', desc, { shape: 'diamond', color: PALETTE.heroEnamel }, {
    maker,
  });

const prop = (world: string, id: string, desc: string, color: number) =>
  img(`prop-${world}-${id}`, 'props', 512, [192, 192], 'top-down', desc, { shape: 'rect', color });

const farLayer = (key: string, desc: string, color: number) =>
  img(key, 'backgrounds', [1024, 1536], [768, 1152], 'top-down', desc, { shape: 'rect', color }, {
    transparent: false,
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

const sfx = (id: string, seconds: string, desc: string): Omit<SoundAsset, 'group' | 'priority'> => ({
  kind: 'sound',
  key: `sfx-${id}`,
  file: `assets/audio/sfx-${id}.mp3`,
  seconds,
  loop: false,
  desc,
});

const music = (id: string, desc: string): Omit<SoundAsset, 'group' | 'priority'> => ({
  kind: 'sound',
  key: `music-${id}`,
  file: `assets/audio/music-${id}.mp3`,
  seconds: '60–120, loops',
  loop: true,
  desc,
});

/** Stamps a priority and group name onto a list of assets. */
function section<T extends object>(priority: Priority, group: string, items: T[]) {
  return items.map((item) => ({ ...item, priority, group }) as T & { priority: Priority; group: string });
}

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
    hull('scrapper', 2, `Starter hull (REDO: today's look 2 is too close to look 1). ${LOOKS[2]}`),
    hull('scrapper', 3, `Starter hull (REDO). ${LOOKS[3]}`),
    hull('scrapper', 4, `Starter hull (NEW). ${LOOKS[4]}`),
    ...hullLooks('dune-hopper', 'Dune Hopper (Rustfall shop, light and fast)', 'a slim, long sand-skimmer with thin swept wings and one engine, a bit scuffed.', 0xf2d36b),
    ...hullLooks('tin-turtle', 'Tin Turtle (Rustfall shop, slow and very tough)', 'a wide, armored shell-shaped fighter with a stubby nose and two engines, dented.', 0x5fb08a),
  ]),
  ...section(2, 'Wingbots', [
    wingbot('buzz-drone', 'Buzz Drone: a tiny escort fighter that always fires straight ahead. Same style as the hero ship, not a ball. Fits either side.'),
    wingbot('rocket-pod', 'Rocket Pod: a sleek little launcher drone with a rack of rockets showing. Fits either side.'),
    mount('nose-scatter-pipe', 40, 'Scatter Pipe, bolted onto the ship\'s nose: a cluster of 3 short barrels fanned out. Sits over the nose tip (center of canvas = 10 units behind the tip).'),
    mount('nose-bolt-driver', 40, 'Bolt Driver, bolted onto the nose: twin rail prongs with a glowing cyan core between them. Sits over the nose tip.'),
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
  ...section(2, 'Rustfall secrets (clues should be noticeable, not obvious)', [
    robot('enemy-rustfall-drone-odd', 'small', 'Odd Drone: the normal drone in unusual teal and gold. Shoot it before it escapes to open a warp.', 'top-down-down', PALETTE.canopy),
    prop('rustfall', 'cracked-wall', 'Cracked scrap wall with a dark gap you could just fly through.', RF),
    fx('spark-glow', 256, 96, 'Faint Spark glow hinting at a secret: a very soft gold shimmer.'),
    pickup('spark-key', 44, 'Spark Key: one of 3 hidden keys. A gold key with a spark in its handle.', PALETTE.supernovaGold),
    robot('enemy-secret-vacuum', 'small', 'Robo-Vac: a round robot vacuum cleaner. They come in a silly swarm in a secret level.', 'top-down-round'),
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
// PRIORITY 3: story + galaxy map (M5)
// ---------------------------------------------------------------------------

const PLANETS: [string, string][] = [
  ['rustfall', 'Rustfall: orange desert planet with scrap-heap rings.'],
  ['frostline', 'Frostline: icy blue moon with canyon cracks.'],
  ['verdance', 'Verdance: green jungle planet with giant trees.'],
  ['coral-deep', 'Coral Deep: ocean planet with coral reef islands.'],
  ['neon-bazaar', 'Neon Bazaar: asteroid market city covered in signs.'],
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
    img('map-node-level', 'map', 128, [40, 40], 'flat', 'Level stop on a route.', { shape: 'circle', color: 0xffffff }),
    img('map-node-secret', 'map', 128, [40, 40], 'flat', 'Secret level stop: shows "???" until found.', { shape: 'circle', color: PALETTE.supernovaGold }),
    img('map-node-boss', 'map', 128, [48, 48], 'flat', 'Boss stop: a ring-eye badge.', { shape: 'circle', color: PALETTE.nullRingEye }),
  ]),
  ...section(3, 'Story pictures', [
    illustration('scene-intro-1', 'Intro 1: Null\'s drones swoop over the Rustfall junkyard at sunset.', LANE),
    illustration('scene-intro-2', 'Intro 2: the hero and the droid bolt the last panel onto the scrap ship.', LANE),
    illustration('scene-intro-3', 'Intro 3: the scrap ship blasts off through falling junk.', LANE),
  ]),
  ...section(3, 'Cosmetics (paint colors are made by code, no art needed)', [
    ...[
      ['star', 'a star'], ['lightning', 'a lightning bolt'], ['flames', 'racing flames'],
      ['smile', 'a smiley face'], ['checker', 'a checkered stripe'], ['heart', 'a heart'],
    ].map(([id, what]) =>
      img(`decal-${id}`, 'decals', 128, [24, 24], 'top-down', `Decal sticker: ${what}. Placed on the hull.`, { shape: 'diamond', color: 0xffffff }),
    ),
  ]),
  ...section(3, 'Memory Chips', [
    icon('icon-memory-chip', 'Memory Chip: a little data chip with a glowing label. Shown in the Secrets log.'),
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
  ]),
];

// ---------------------------------------------------------------------------
// PRIORITY 4 + 5: planned (exact names decided when we get there)
// ---------------------------------------------------------------------------

export const PLANNED: PlannedGroup[] = [
  {
    priority: 4, group: 'Worlds 2–6: robots',
    pattern: 'enemy-{world}-{role}.png',
    count: '5 per world × 5 worlds',
    size: '256–512, as Rustfall',
    desc: 'You name them and give each a one-line gimmick (your deliverable 4). Cover the same roles as Rustfall: swarmer, swooper, ground turret, spinner, heavy. One new trick per world.',
  },
  {
    priority: 4, group: 'Worlds 2–6: mini-bosses and bosses',
    pattern: 'miniboss-{world}-{name}.png, boss-{world}-{name}[-attack|-damaged].png',
    count: '1 mini-boss + 3 boss poses per world',
    size: '512 / 1024',
    desc: 'Bosses: Cryo Sentinel (Frostline), Logger Walker (Verdance), Tide Dredger (Coral Deep), Ad-Bot Blimp (Neon Bazaar). Emperor Null gets one sprite per phase instead of poses.',
  },
  {
    priority: 4, group: 'Worlds 2–6: backgrounds and props',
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

export const ASSETS: Asset[] = [...priority1, ...priority2, ...priority3, ...sounds];

/** Finds an asset by key. Throws if the key is misspelled, so typos are caught early. */
export function getAsset(key: string): Asset {
  const found = ASSETS.find((a) => a.key === key);
  if (!found) throw new Error(`No asset called "${key}" in src/data/assets.ts`);
  return found;
}
