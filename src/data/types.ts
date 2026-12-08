/**
 * DATA SHAPES: what a hull, a weapon, a robot, a boss or a level is made of.
 *
 * These grow every milestone. The full list is in PLAN.md section 3.
 */
import type { Asset } from './assetKit';
import type { Song } from './musicKit';

// --- Shop items -----------------------------------------------------------------

/** The kinds of parts. Wingbots fit the left or right wing slot. */
export type ItemSlot = 'hull' | 'nose' | 'tail' | 'shield' | 'power' | 'wing';

/** When an item shows up in the Hangar shop. */
export type UnlockRule =
  | { kind: 'start' } // from the very beginning
  | { kind: 'level'; level: string } // after you clear this level
  | { kind: 'supernova' } // the Supernova Hangar tier: once Supernova mode is unlocked
  | { kind: 'trueEnding' }; // the legendary hull: once Static Prime is beaten (the true ending)

/** Every shop item has these. */
export interface BaseItem {
  id: string; // 'nose.rivet-blaster'
  slot: ItemSlot;
  name: string; // "Rivet Blaster"
  blurb: string; // one line for the shop card, 12 words or fewer
  icon: string; // picture for the shop card
  price: number; // scrap, before the difficulty discount
  unlock: UnlockRule;
}

// --- Hulls (Tyrian's "ship") -----------------------------------------------

export interface Hull extends BaseItem {
  slot: 'hull';
  armor: number; // max armor; does NOT regenerate during a level
  speed: number; // top speed, units per second
  hitRadius: number; // the real hitbox: much smaller than the picture, to be fair
  /** Looks 1–4, from junky to high-tech. Better parts = a cooler look (src/systems/shipLook.ts). */
  sprites: [string, string, string, string];
  muzzle: { x: number; y: number }; // where shots leave the nose, from the ship's center
  thruster: { x: number; y: number }; // the bottom of the engine, where the flame hangs from (from the ship's center)
  /** Where stickers go: one on each wing, `x` out from the middle and `y` down from the center. */
  decalSpot: { x: number; y: number };
}

// --- Weapons ------------------------------------------------------------------

/** One projectile in a volley. */
export interface Shot {
  angle: number; // degrees; 0 = straight ahead, 180 = straight back, 90 = right
  speed: number; // units per second
  offsetX: number; // where it starts, sideways from the gun
}

/** A weapon at one power level. */
export interface WeaponStats {
  fireRate: number; // volleys per second (if there's enough energy)
  energyPerShot: number; // energy one volley takes from the Power Core
  damage: number; // per projectile
  shots: Shot[];
  pierce?: number; // how many robots one shot can go through (1 if not set)
  /**
   * A SAW instead of a gun (the Wrench Saw). It has no shots: a blade spins in
   * front of the nose and bites every robot touching it. For a saw,
   * fireRate = bites per second, energyPerShot = energy per bite (only spent
   * when it bites something), damage = per bite. See src/systems/saw.ts.
   */
  saw?: SawStats;
  /**
   * The shots are MISSILES (the Boom Tube): they creep out slowly, then rocket
   * off at the shot's speed, and go boom. See src/systems/missiles.ts.
   */
  missile?: MissileStats;
}

/** A saw blade at one power level. */
export interface SawStats {
  reach: number; // how far in front of the nose the middle of the blade is
  radius: number; // how big the blade is: it bites anything touching this circle
  eatsShots?: boolean; // it also chews up robot bullets that touch it
}

/** How a missile flies and how big its bang is. */
export interface MissileStats {
  launchSpeed: number; // how fast it creeps out of the tube, units per second
  kickAfter: number; // seconds of creeping before its rocket kicks in
  blastRadius: number; // robots this close to the bang get hit too
  blastDamage: number; // what the blast does to each of them
}

/** Weapons you can power up in the Hangar, from level 1 to 11. */
export interface PoweredWeapon extends BaseItem {
  powerPrice: number; // power level costs = powerPrice × the curve in src/config/tuning.ts
  shotSprite: string; // what its shots look like
  mount?: string; // a picture of the gun, bolted onto the ship so you can see it
}

/** Tyrian's "front gun". */
export interface NoseCannon extends PoweredWeapon {
  slot: 'nose';
  levels: WeaponStats[]; // power levels 1–11: exactly 11
}

/** One of a Tail Gun's two ways of shooting. */
export interface TailMode {
  label: string; // "Back" or "Sides"
  icon: string; // the symbol on the switch button
  levels: WeaponStats[]; // exactly 11
}

/** Tyrian's "rear gun": two modes you switch between while flying. */
export interface TailGun extends PoweredWeapon {
  slot: 'tail';
  modes: [TailMode, TailMode];
}

// --- Cores ---------------------------------------------------------------------

/** Soaks up hits before your armor does, and recharges from the Power Core. */
export interface ShieldCore extends BaseItem {
  slot: 'shield';
  capacity: number; // shield points
  rechargePerSec: number; // points per second, while energy allows
  energyPerPoint: number; // Power Core energy per shield point
  rechargeDelay: number; // seconds after a hit before it starts recharging
}

/** Makes the energy that guns and shield run on. */
export interface PowerCore extends BaseItem {
  slot: 'power';
  outputPerSec: number; // energy added each second
  capacity: number; // most energy it can store (the HUD energy bar)
  flame: number; // the color of the engine flame (a better core burns hotter)
}

// --- Wingbots ------------------------------------------------------------------

/** What a Wingbot does. Wingbots have their own little battery: they never use the Power Core. */
export type WingBehavior =
  /** Always shooting straight ahead. */
  | { kind: 'drone'; fireRate: number; damage: number; shotSpeed: number }
  /** Launches homing rockets at robots, until it runs out for this level. */
  | { kind: 'launcher'; ammo: number; fireEvery: number; damage: number; shotSpeed: number; turn: number; reload?: number } // reload: seconds to make one new rocket
  /** Spins a little saw next to your ship. It bites robots that touch it, `biteRate` times a second. */
  | { kind: 'saw'; biteRate: number; damage: number; radius: number }
  /** Fires a slow-start missile straight ahead every `fireEvery` seconds. It goes boom, too. */
  | { kind: 'boom'; fireEvery: number; damage: number; shotSpeed: number; missile: MissileStats }
  /** Fires a little V: two shots angled `angle` degrees out to each side. */
  | { kind: 'vee'; fireRate: number; damage: number; shotSpeed: number; angle: number };

export interface Wingbot extends BaseItem {
  slot: 'wing';
  sprite: string;
  behavior: WingBehavior;
}

/** Anything the Hangar sells. */
export type Item = Hull | NoseCannon | TailGun | ShieldCore | PowerCore | Wingbot;

// --- Cosmetics: paint jobs and stickers (just for looks) -------------------------

/** A paint job. It recolors the hull's amber enamel (see src/game/paintLayer.ts). */
export interface Paint {
  kind: 'paint';
  id: string; // 'paint.sky-blue'
  name: string; // "Sky Blue"
  blurb: string; // a short description for the Paint Shop, 12 words or fewer
  price: number; // scrap, before the difficulty discount (0 = free)
  color: number; // the paint color, 0xRRGGBB
  shimmer?: boolean; // the paint sparkles: it fades toward white and back
  /** A reward, never sold: it stays hidden in the Paint Shop until it's given to you (the true ending's gold paint). */
  reward?: 'trueEnding';
  /** Never sold: EARNED by playing (scrap 500 robots, find every secret...). See src/systems/milestones.ts. */
  earn?: Milestone;
}

/** Something a pilot counts up over all their play (src/systems/milestones.ts). */
export type MilestoneStat = 'robots' | 'scrap' | 'secrets' | 'chips' | 'closeCalls' | 'flawless' | 'bosses' | 'stars';

/** An earned paint or sticker's goal: reach `count` of `stat`. */
export interface Milestone {
  stat: MilestoneStat;
  count: number;
}

/** A sticker (also called a decal): a little picture stuck on each wing. */
export interface Decal {
  kind: 'decal';
  id: string; // 'decal.star'
  name: string;
  blurb: string;
  price: number;
  art: string; // the sticker's picture (a key in src/data/assets.ts)
  /** Never sold: EARNED by playing. See src/systems/milestones.ts. */
  earn?: Milestone;
}

export type Cosmetic = Paint | Decal;

// --- Robots -------------------------------------------------------------------

/** Where a boss's shots come from, measured from its center. */
export type GunSpot = { x: number; y: number };

export type EnemyAttack =
  | { kind: 'none' }
  /** One shot straight at the player. */
  | { kind: 'aimed'; every: [number, number]; bulletSpeed: number; at?: GunSpot[] }
  /** A fan of shots centered on the player. */
  | { kind: 'spread'; every: [number, number]; bulletSpeed: number; count: number; angle: number; at?: GunSpot[] }
  /** A ring of shots in every direction. */
  | { kind: 'ring'; every: [number, number]; bulletSpeed: number; count: number };

export type PickupKind = 'scrap' | 'scrap-big' | 'power' | 'shield' | 'repair' | 'spark-shard' | 'memory-chip' | BoostKind;

export interface Enemy {
  id: string;
  name: string;
  sprite: string;
  armor: number; // hits it can take (a level-1 rivet does 1 damage)
  scrap: number; // scrap it drops, before difficulty
  speed: number; // units per second along its path
  hitRadius: number;
  wobble: number; // how far it sways or zig-zags sideways, in units
  attack: EnemyAttack;
  drops?: { kind: PickupKind; chance: number }[]; // extra pickups, chance 0–1
  ground?: boolean; // drives on the ground: drawn under flyers, can't crash into you
  turret?: string; // a separate gun sprite that turns to aim at you
  spin?: number; // degrees per second the sprite spins (sawbot)
  upright?: boolean; // never turns to face where it flies (the neon letters must stay readable)
  /** When it's scrapped, it pops into `count` smaller robots that tumble off sideways (Verdance's Cube Bot). See src/systems/split.ts. */
  split?: { enemy: string; count: number };
  /** When it's scrapped, it POPS into a ring of shots (the Puffer Bot). Scrap it from far away! */
  popRing?: { count: number; bulletSpeed: number };
  /** Sales pitches a shop-robot shouts as it flies in, like 'COLD SODA!' (Neon Bazaar). Keep them short. */
  pitches?: string[];
  /**
   * SUPERNOVA: how this robot's gold ELITE version differs. Every robot gets an
   * elite version by the general rule in src/systems/elites.ts (gold glow, more
   * armor, a tougher attack); fill these in only to change that for one robot.
   */
  elite?: EliteOverride;
}

/** One robot's own elite numbers (base numbers, before difficulty). Anything left out follows the general rule. */
export interface EliteOverride {
  armor?: number;
  attack?: EnemyAttack;
  scrap?: number;
  sprite?: string; // its own elite picture, if the designer draws one
}

// --- Bosses ---------------------------------------------------------------------

export type BossAttack =
  | EnemyAttack
  /** Streams of shots that turn like a sprinkler. */
  | { kind: 'spiral'; every: [number, number]; bulletSpeed: number; arms: number; turn: number }
  /** Calls in a formation of helper robots. */
  | { kind: 'summon'; every: [number, number]; enemy: string; count: number; formation: Formation; path: PathName }
  | SignatureMove;

/**
 * A boss's SIGNATURE MOVE: its own big trick, not just more bullets.
 * Every one WARNS first (a flash, a glow or a dotted line, about a second)
 * so there's always time to dodge. On Cadet the moves are slower and the
 * warnings longer. The rules are in src/systems/bossMoves.ts.
 * `say` is what the droid says the first time the move comes (12 words or fewer).
 */
export type SignatureMove =
  /** A piece shoots out on a chain toward you, then reels back in (Scrapjaw's jaw). As a part's own attack, the part itself shoots out. */
  | { kind: 'lunge'; every: [number, number]; reach: number; sprite?: string; from?: GunSpot; say?: string }
  /** A long beam sweeps down across every lane, with one gap to fly through. `gap` is how wide the gap is, in units. */
  | { kind: 'sweep'; every: [number, number]; gap: number; color: number; say?: string }
  /** The whole boss dives down the screen at you, then floats back up. */
  | { kind: 'charge'; every: [number, number]; say?: string }
  /** It drops slow mines (or junk). They land, blink, then pop into a ring of `shots` shots. */
  | { kind: 'drop'; every: [number, number]; sprite: string; count: number; shots: number; say?: string };

/**
 * A PART bolted onto a boss: an armor plate, an arm cannon, a shield maker...
 * It's a target of its own: shoot it and it flashes, cracks, then pops off in
 * a burst of bolts. Its armor is a SHARE of its phase's armor (the core gets
 * the rest), so a phase with parts takes about as long as it did without.
 * The rules are in src/systems/bossParts.ts.
 */
export interface BossPart {
  id: string; // its name on this boss, like 'plate-left'
  sprite: string; // its picture (a key in the asset list)
  x: number; // where it's bolted on, from the boss's middle (+y is down, toward you)
  y: number;
  hitRadius: number;
  share: number; // its share of the phase's armor: 0.2 = a fifth
  /** A WEAK POINT: while it's on, shots bounce off the boss's core. Shoot it off first! */
  weakPoint?: boolean;
  /** Draw the picture mirrored left-to-right (one picture makes a left AND a right plate). */
  flip?: boolean;
  /** Its own attack, from where it sits (gun spots `at` are measured from the part). It stops when the part pops off. */
  attack?: BossAttack;
  /**
   * When it pops off, a broken, sparking STUB stays where it was. Use it when
   * the boss's own picture shows this part too (the Logger Walker's saws), so
   * you can see it's really gone. Its picture is the part's key + '-stub'
   * (code draws a socket until the designer's picture arrives).
   */
  stub?: boolean;
}

/** A boss fight has phases. The health bar shows one segment per phase. */
export interface BossPhase {
  armor: number;
  sprite: string;
  move: { y: number; range: number; rate: number }; // sways side to side: how far, how fast
  attacks: BossAttack[];
  /** A magnet: drags your ship sideways toward the boss, units per second. Negative pushes you away (a giant fan). */
  pull?: number;
  line: string; // what the droid says when this phase starts (12 words or fewer)
  /** What the boss shouts over the loudspeaker when this phase starts, in CAPITALS (Emperor Null). */
  shout?: string;
  /** A color the boss glows in this phase (Supernova's extra phase glows star-gold). */
  glow?: number;
  /** Parts bolted on for this phase (armor plates, arm cannons...). Weak points must go before the core can be hurt. */
  parts?: BossPart[];
}

export interface Boss {
  id: string;
  name: string;
  hitRadius: number;
  scrap: number; // the big scrap shower when it's beaten
  intro: string; // the droid's warning (12 words or fewer)
  phases: BossPhase[];
  /** This fight's own song (see src/data/music.ts). Until the level scene reads it, every fight plays 'boss'. */
  music?: string;
  /**
   * SUPERNOVA: the extra phase this boss gets in Supernova mode. Leave it out and
   * the general rule makes one (src/systems/elites.ts). 'none' = no extra phase
   * (Static Prime only lives in Supernova, so its phases are already tough).
   */
  supernovaPhase?: BossPhase | 'none';
  /** Its LAST phase starts behind a crackly shield that only a Spark Burst can break (Static Prime). */
  needsSparkBurst?: boolean;
}

// --- Levels -------------------------------------------------------------------

/** Shapes a group of robots can fly in. See src/systems/formations.ts. */
export type Formation = 'single' | 'line' | 'v' | 'arc' | 'column' | 'box' | 'pincer' | 'circle';

/** How a robot moves. See src/systems/paths.ts. */
export type PathName = 'straight' | 'sway' | 'swoop' | 'hover' | 'zigzag' | 'cross' | 'ground' | 'dive'
  | 'pulse' // swims in spurts, like a jellyfish (Coral Deep)
  | 'rise' // sneaks UP from below the screen, behind you (Coral Deep)
  | 'tick' // moves in clockwork steps: a quick hop down, then stands still (Null Citadel)
  | 'parked' // sits still ON the ground and scrolls with it, exactly as fast (ground targets: src/systems/groundTargets.ts)
  | 'fork' // comes straight down, then turns off to its side at the fork, like a conveyor belt splitting
  | 'glitch'; // drifts down, then glitches: hops sideways in jumps (the Far Rift)

/**
 * The SET PIECES in src/data/setPieces.ts: situations a level throws at you,
 * like a crossfire or a wall with one gap. Each wave a set piece makes keeps
 * its name in `setPiece`, so the tests can count them.
 */
export type SetPieceName =
  | 'crossfire' // two streams of robots criss-cross the top of the screen
  | 'wall' // a row of robots right across the screen, with one gap
  | 'snipers' // tough robots park at both edges while a swarm swoops down the middle
  | 'rush' // robots sneak UP from behind you
  | 'minefield' // slow floating robots in a checkerboard: weave through
  | 'escort' // a big robot inside a ring of guards
  | 'ambush' // robots jump out from both side edges at once
  | 'conveyor' // a double line down the middle that splits left and right
  | 'bombing-run'; // divers drop in one after another across the screen

/** One group of robots arriving at a set time. */
export interface Wave {
  at: number; // seconds into the level
  enemy: string;
  count: number;
  formation: Formation;
  path: PathName;
  x: number; // center of the group, in game units (384 = middle)
  y?: number; // where it starts (default: just above the screen)
  spacing?: number; // gap between robots (default 90)
  mirror?: boolean; // also send a copy flipped left↔right
  tag?: string; // a name for these robots, so a secret can watch for them (see SecretTrigger)
  supernovaOnly?: boolean; // an extra wave that only comes in Supernova mode
  setPiece?: SetPieceName; // made by a set piece (src/data/setPieces.ts): you don't write this yourself
}

/** Loose robots that cross the screen on their own between waves. */
export interface Flyers {
  enemies: string[];
  every: [number, number]; // seconds between flyers
  quietNear: number; // no flyers this many seconds before or after a wave
}

export interface Level {
  id: string;
  name: string;
  world: string;
  /** Seconds of waves. The level ends after this, or the boss shows up now. */
  lengthSecs: number;
  checkpoints: number[]; // seconds; retry starts from the last one you passed
  waves: Wave[];
  flyers: Flyers;
  boss?: string; // a boss id: it arrives at lengthSecs, and beating it ends the level
  scenery: string; // the background layers and weather: see the world's scenery.ts
  music: string; // the song: see src/data/music.ts
  intro: string; // what the droid says as the level starts (12 words or fewer)
  clearLine: string; // what the droid says on the results screen (12 words or fewer)
  /** Story scenes (ids from the world's story.ts), each shown the first time only. */
  story?: { before?: string; after?: string };
  /** Hidden ways into secret levels. */
  secrets?: SecretTrigger[];
  /** Scrap from robots is multiplied by this until the level is cleared once (secret treasure levels). */
  scrapBonus?: number;
  /** What the droid says the first time a robot with this tag shows up (Cadet only: Aces get no help). */
  tagHints?: Record<string, string>;
  /** A loudspeaker that announces things at set times, like silly sales (12 words or fewer each). */
  announcements?: Announcement[];
  /**
   * A TIME LIMIT (Junk Dimension): a clock counts down to lengthSecs at the top of
   * the screen, and the level ends when it hits zero, even with robots still flying.
   */
  timeLimit?: boolean;
  /**
   * GROUND TARGETS: scrap heaps, gun turrets and little bases sitting on the
   * ground, and when each one scrolls in. See GroundSpot below, and
   * src/systems/groundTargets.ts for how they work.
   */
  ground?: GroundSpot[];
  /**
   * CARRIERS: robots that carry a rare power-up (Full Blast, Shimmer Shell or
   * Zoom Juice). A carrier glows and wears a little badge, and it always drops
   * its power-up. One or two per level. See src/systems/boosts.ts.
   */
  carriers?: Carrier[];
}

// --- Rare power-ups (src/data/boosts.ts) ------------------------------------------

/** The three rare, timed power-ups. Each one only changes your own ship. */
export type BoostKind = 'full-blast' | 'shimmer-shell' | 'zoom-juice';

/**
 * A robot that carries a power-up. Name it by its wave (the wave's time and
 * robot, like { at: 51, enemy: 'hauler' }) or by its wave's tag. The LAST
 * robot of that wave's formation carries it (in a mirrored wave, the one on
 * the wave's own side).
 */
export type Carrier = { at: number; enemy: string; boost: BoostKind } | { tag: string; boost: BoostKind };

// --- Ground targets -------------------------------------------------------------

/**
 * The three kinds of ground target:
 *   heap:   a heap of scrap. It can't shoot. Blast it and it bursts into scrap!
 *   turret: a gun on the ground. It turns to aim at you, and shoots.
 *   base:   a little base or bunker. Tough! It shoots, and always drops a power-up.
 */
export type GroundTargetKind = 'heap' | 'turret' | 'base';

/**
 * A GROUND TARGET: something sitting ON the ground, like a heap of scrap, a gun
 * turret or a little base. It scrolls past with the ground, exactly as fast.
 * Your shots hit it, but robot bullets and ships fly right over it, so it can
 * never hurt you by touching. Each world lists its own in its enemies.ts.
 */
export interface GroundTarget {
  id: string; // 'rustfall-junk-heap'
  name: string; // "Junk Heap"
  kind: GroundTargetKind;
  sprite: string; // its picture
  gun?: string; // turrets: a separate gun picture on top, which turns to aim at you
  armor: number; // hits it can take (a level-1 rivet does 1 damage)
  scrap: number; // scrap it bursts into, before difficulty
  hitRadius: number; // how big it is to hit
  attack?: EnemyAttack; // turrets and bases: how it shoots (a heap never shoots)
}

/**
 * Where a ground target sits in a level. At `at` seconds it scrolls in at the
 * top of the screen, `x` across. Write them with your world's shortcut, like
 * g(20, 'junk-heap', 150) (see src/data/worlds/ground.ts).
 */
export interface GroundSpot {
  at: number; // seconds into the level
  target: string; // a ground target id, like 'rustfall-junk-heap'
  x: number; // across the screen (0 = left edge, 768 = right edge, 384 = the middle)
}

/** One loudspeaker line: at `at` seconds into the level, `text` pops up at the top of the screen. */
export interface Announcement {
  at: number;
  text: string; // in CAPITALS: it's a robot voice
}

/**
 * A SECRET: do something special in a level, and a secret level opens on the map.
 *
 * Every secret is a list of `tags` (clues) to get during ONE go at the level.
 * Checkpoint retries keep the clues you already got. The kind says how you get a clue:
 *
 *   destroyTagged: scrap the robot carrying the tag (from waves with `tag`).
 *   sparkKeys:     grab the glowing spark key with the tag. Each key floats in at
 *                  its spot (see `spots`): grab them all in one go.
 *   flyThrough:    fly your ship into the spot with the tag, like a cracked wall at
 *                  the edge of the level. It scrolls past at its spot's time.
 *
 * More kinds can be added later (beat the boss fast...).
 */
export interface SecretTrigger {
  id: string;
  kind: 'destroyTagged' | 'sparkKeys' | 'flyThrough';
  tags: string[];
  /** sparkKeys and flyThrough: where each key (or wall) shows up, one spot per tag. */
  spots?: SecretSpot[];
  destination: string; // the secret level it opens
  /** Shown on the Missions map: a clear hint for Cadets, a riddle for Aces. */
  hint: { cadet: string; ace: string };
}

/** Where a spark key floats in, or where a spot to fly through scrolls past. */
export interface SecretSpot {
  tag: string; // the clue you get there (one of its secret's tags)
  at: number; // seconds into the level when it shows up at the top of the screen
  x: number; // across the screen (0 = left edge, 768 = right edge)
  /** flyThrough only: the picture of the thing to fly through, like 'prop-rustfall-cracked-wall'. */
  art?: string;
}

// --- The story -------------------------------------------------------------------------

/** Who's talking. Friends stand on the left of the screen, baddies on the right. */
export type Speaker = 'pilot' | 'droid' | 'mentor' | 'null' | 'scrapjaw'
  | 'nul1' // Emperor Null after his reboot: the friendly little NUL-1 (the Null Citadel ending)
  | 'static'; // Static Prime, the crackly signal from the Far Rift
export type StoryMood = 'neutral' | 'happy' | 'worried' | 'panic';

export interface StoryLine {
  who: Speaker;
  mood?: StoryMood; // neutral if left out
  /** 12 words or fewer. {pilot}, {droid} and {mentor} become their names. */
  text: string;
  /** From this line on, a big story picture fills the background (once the designer's art has arrived). */
  picture?: string;
}

/** A short talking scene, like a page of a comic. Tap to go to the next line. */
export interface StoryScene {
  id: string;
  chapter: string; // shown at the top, e.g. "Chapter 1: Rustfall"
  title: string; // e.g. "The Raid"
  /** The picture behind the talking: 'hangar', or a world id like 'frostline' (shows that world's backdrop). */
  place: string;
  music?: string; // a song id; keeps the current song if left out
  lines: StoryLine[];
  ending?: string; // a big closing card, e.g. "End of Chapter 1"
}

/**
 * A level's background, built from layers that scroll at different speeds
 * (far things slowly, near things fast). That's called parallax, and it
 * makes a flat screen feel deep.
 */
export interface Scenery {
  ground: string; // the far layer: tiles top to bottom
  tint?: number; // colors the ground and props, for a different time of day
  mid?: string; // a see-through layer above the ground that scrolls faster (ridges, canyon walls)
  props: string[]; // scenery scattered along the edges
  propTint?: number;
  clouds?: number; // how dark the drifting cloud shadows are, 0–1 (0 = none)
  weather?: 'dust' | 'storm' | 'embers' | 'snow' | 'blizzard' // little bits flying past, nearest of all
    | 'bubbles' // underwater: bubbles wobbling up from the sea floor (Coral Deep)
    | 'static'; // TV-snow specks and glitchy lines, under the robots (the Far Rift)
  shade?: { color: number; alpha: number }; // a see-through color over everything, for mood
  /** Moving light: sunbeams in a canyon, lightning in a storm, a furnace glow, the northern lights. */
  light?: 'sunbeams' | 'lightning' | 'furnace' | 'aurora';
  /** Changes the moving light's color (sunbeams, furnace glow or aurora), like a cyan furnace glow. */
  lightColor?: number;
  /** Floaty bits that drift past slowly, like weather: green leaves falling, or glowing spores rising (Verdance). */
  drift?: 'leaves' | 'spores'
    | 'papers'; // sheets of paper fluttering down from the filing cabinets (Null Citadel)
  /** Rain streaking down, nearest of all: 0 = none, 0.4 = a light drizzle, 1 = a downpour. Mixes with any weather. */
  rain?: number;
  /** Neon signs: props with 'sign' in their name glow in these colors and flicker now and then. */
  neon?: number[];
  /** Clockwork: props with 'cog' in their name turn slowly, this many degrees a second (Null Citadel). */
  cogs?: number;
  /** Upside-down: the ground, props and clouds scroll UP the screen, so it feels like flying backwards (Junk Dimension). */
  reverse?: boolean;
}

/**
 * A planet: its levels, in the order they open.
 * The trail runs through every world in turn: clear a world's last level
 * and the next world's first level opens (see src/systems/unlocks.ts).
 */
export interface World {
  id: string;
  name: string;
  blurb: string;
  /** The ground picture behind this world's story scenes. */
  backdrop: string;
  levels: string[];
  /** Secret levels: not on the trail. They open when you find their secret (see SecretTrigger). */
  secretLevels?: string[];
  /**
   * A HIDDEN world (the Junk Dimension) isn't on the trail. It's a "???" planet on
   * the galaxy map until you've found `secretsNeeded` secrets, anywhere in the
   * galaxy. Then its own levels open, one after another. See src/systems/unlocks.ts.
   */
  hidden?: { secretsNeeded: number };
  /** Only in Supernova mode (the Far Rift): hidden on the campaign map, and its first level opens by a special rule (src/systems/supernova.ts). */
  supernovaOnly?: boolean;
}

/**
 * EVERYTHING ONE WORLD ADDS to the game. Each world has its own folder in
 * src/data/worlds/, and that folder's index.ts exports one of these.
 * src/data/worlds/index.ts puts all the worlds together, in the order you play them.
 */
export interface WorldModule {
  world: World;
  /** The trail levels and the secret levels. Only ever add to the END: save codes number levels by their place. */
  levels: Level[];
  enemies: Enemy[];
  bosses: Boss[];
  story: StoryScene[];
  scenery: Record<string, Scenery>;
  /** Songs for this world's levels and bosses. */
  songs?: Song[];
  /** Pictures and sounds for the designer's list (ASSETS.md). */
  assets?: Asset[];
  /** Scrap heaps, gun turrets and little bases on this world's ground (see GroundTarget). */
  groundTargets?: GroundTarget[];
}
