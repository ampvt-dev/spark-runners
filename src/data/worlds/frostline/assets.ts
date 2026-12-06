/**
 * ASSETS: every picture and sound Frostline needs, for the designer's list.
 * `npm run assets` turns this into ASSETS.md (under Priority 4).
 *
 * Until the real art arrives, the game draws placeholders by code
 * (src/data/worlds/frostline/looks.ts), so nothing is blocked.
 * Rules for every picture (canvas, ink, light, facing) are in ASSETS.md.
 */
import { bossPart, bossStub, farLayer, edgeLayer, music, prop, robot, section } from '../../assetKit';
import { groundArt } from '../groundArt';
import { PALETTE, WORLD_ACCENT } from '../../palette';

const FL = WORLD_ACCENT.frostline;
const ICE = 0x3a5a8a; // placeholder color for the darker grounds
const p = (id: string, desc: string) => prop('frostline', id, desc, FL);

export const FROSTLINE_ASSETS = [
  ...section(4, 'Frostline robots', [
    robot('enemy-frostline-flurry', 'small',
      'Flurry: a small six-armed snowflake drone, one ring eye in the middle, frosty white-blue tips on gunmetal arms. Swarms in formations; fires single ice pellets.'),
    robot('enemy-frostline-skater', 'small',
      'Skater: a sleek wedge-shaped robot riding on two long ice-skate blades. The fastest swooper on Frostline. Lean and pointy so it reads as FAST.'),
    robot('enemy-frostline-plow', 'medium',
      'Snowplow: a chunky ground tank with treads and a wide V-shaped plow blade at the front (the bottom of the canvas). Body only: the turret is a separate picture on top, so leave the middle plain.'),
    robot('enemy-frostline-plow-turret', 'small',
      'Snowplow turret: a round dome with a short twin barrel. The code spins it to aim at you, so make it round and evenly lit. No ring eye: the body underneath has it.',
      'top-down-round'),
    robot('enemy-frostline-icebreaker', 'large',
      'Icebreaker: a heavy hovering robot with a huge drill-shaped ice-breaker prow pointing down at you, frosted armor plates and side thrusters. Fires a wide fan of shots.'),
    robot('enemy-frostline-mine', 'medium',
      "Frost Mine: a round floating mine with stubby icicle spikes all around and a ring eye in the middle. The code spins it while it drifts, then it pops out a ring of ice shots. Round and evenly lit.",
      'top-down-round'),
  ]),
  ...section(4, 'Frostline ground targets (things on the ground to blow up)', groundArt('frostline', FL, {
    heap: ['ice-heap', 'Frozen Junk: a lump of blue-white ice with old scrap frozen inside it (a wheel, a pipe, a panel) and frosty edges. No eye: it is just junk.'],
    turret: [
      'ice-turret',
      'Icicle Turret body: a round turret base sitting in a ring of packed snow, icicles hanging off its rim, one ring eye on its front edge (the bottom).',
      'Icicle Turret gun: a round frosty dome with one long icicle-shaped barrel.',
    ],
    base: ['snow-fort', 'Snow Fort: a little round fort of stacked snow blocks, a robot gun peeking over the front wall (the bottom), one big ring eye on the roof.'],
  })),
  ...section(4, 'Frostline bosses', [
    robot('miniboss-frostline-blizzard-blower', 'mini',
      "Blizzard Blower mini-boss: a hovering robot built around ONE giant fan facing you (big round blades in a cage), with snow-cannon nozzles on both sides. Its wind pushes the player away. The code can't spin the blades, so draw them mid-spin with motion lines."),
    robot('boss-frostline-cryo-sentinel', 'boss',
      'Cryo Sentinel: a towering old ice-guard robot seen from above. Broad frosted shoulders with a cannon on each (about 27% out from the middle, a bit below center), a helmet with one big ring eye, a sealed chest plate. Base pose.'),
    robot('boss-frostline-cryo-sentinel-attack', 'boss',
      'Cryo Sentinel, chest plate swung open to show a glowing cyan frost core (it breathes in and pulls you closer). Make it as an edit of the base pose so it lines up exactly.'),
    robot('boss-frostline-cryo-sentinel-damaged', 'boss',
      'Cryo Sentinel, battered: cracked ice armor, a missing shoulder plate, frosty sparks. Same pose and canvas as the base.'),
  ]),
  ...section(4, 'Frostline backgrounds: every level is its own place', [
    farLayer('bg-frostline-far',
      'CRACKLE PLAINS ground (level 1, also behind the Frostline story scenes). Snowfields on an icy blue moon seen from above, split by long jagged canyon cracks that glow pale blue inside, near the edges. Wind ripples in the snow. Calm, darker blue-grey middle lane. Must tile top-to-bottom. The secret Crystal Cave reuses it tinted purple, with no mid layer.',
      0x6f86a8),
    farLayer('bg-frostline-lake-far',
      'FROZEN LAKE ground (level 2). Smooth dark-blue lake ice seen from above: white crack lines, frozen bubbles, snow dusting the edges, a snowy shore down both sides. A very calm, dark middle lane. Tiles top-to-bottom.',
      0x1f3358),
    farLayer('bg-frostline-storm-far',
      'WHITEOUT ground (level 3). The snowfield lost in a blizzard: blown snow streaks, half-buried rocks, soft drifts. Grey-white and low contrast, but keep the middle lane a bit darker so pink bullets still stand out. Tiles top-to-bottom.',
      0x9aa6b8),
    farLayer('bg-frostline-fortress-far',
      "ICE FORTRESS ground (level 4). The floor of Null's fortress carved from blue ice: big ice-brick tiles, metal grates, and glowing cyan coolant channels running top to bottom along both sides (not the middle lane). Tiles top-to-bottom.",
      ICE),
    edgeLayer('bg-frostline-mid',
      'Frostline MIDDLE layer, transparent: jagged ice-canyon cliff edges and snow ridges hugging both edges (outer 20% each side), deep blue shadow in the cracks. Middle fully see-through. Tiles top-to-bottom.',
      FL),
    edgeLayer('bg-frostline-fortress-mid',
      'ICE FORTRESS middle layer, transparent: ice walls, battlements and frozen pipes along both edges (outer 20% each side), seen from above. Middle fully see-through. Tiles top-to-bottom.',
      0x5a7aa8),
    p('ice-rock', 'A blue-grey boulder with a snowy cap and a few icicles.'),
    p('crystals', 'A cluster of pale blue ice crystals poking out of the snow.'),
    p('wreck', "A wrecked Null scout ship, frozen solid under the snow."),
    p('geyser', 'A frost geyser: a hole in the ice puffing cold white vapor.'),
    p('drift', 'A big wind-shaped snowdrift with a sharp crest and a blue shadow.'),
    p('hole', 'Lake: a round fishing hole in the ice, dark water inside, cracks around it.'),
    p('floe', 'Lake: a flat chunk of broken ice floating on dark water.'),
    p('snowbot', 'Lake: a snowman made to look like a robot (bucket head, bolt buttons, twig antenna). Silly.'),
    p('pylon', 'Whiteout: a tall marker pylon with a frozen orange flag, leaning in the wind.'),
    p('sled', 'Whiteout: an abandoned cargo sled with a tarp and crates, dusted with snow.'),
    p('pillar', 'Fortress: a thick six-sided ice pillar with a metal cap.'),
    p('cannon', 'Fortress: a frost cannon on the wall (just decoration, it never shoots).'),
    p('vent', 'Fortress: a coolant vent grate puffing cold cyan mist.'),
    p('warning', 'Fortress: a red warning beacon on an ice post (the game makes it blink).'),
  ]),
  ...section(4, 'Frostline secret (clues should be noticeable, not obvious)', [
    robot('enemy-frostline-jammer', 'medium',
      "Signal Jammer (SECRET): a squat radio tower on a little ice base, seen from above: an antenna mast with a red light on top, hazard stripes, Null's purple and a ring eye. It sits at the very edge of Frozen Lake and never shoots. It must read as something to SHOOT, not scenery.",
      'top-down-down', PALETTE.nullGunmetal),
  ]),
  ...section(4, 'Sounds: Frostline', [
    music('frostline', 'Crackle Plains: bright, chilly adventure with ringing arpeggios.'),
    music('frost-lake', 'Frozen Lake (and the Crystal Cave): calm and glittery, the northern lights.'),
    music('blizzard', 'Whiteout: fast and stormy, wind howling.'),
    music('ice-fortress', 'The Ice Fortress: a slow, cold march toward the boss.'),
    music('cryo', 'Cryo Sentinel boss fight: big, icy and heroic.'),
  ]),
  ...section(4, 'Frostline boss parts', [
    bossPart('bosspart-frostline-cryo-cannon', 126,
      "The Cryo Sentinel's LEFT shoulder cannon (a WEAK POINT), redrawn to sit exactly on the cannon already painted on the boss: a long violet-grey steel barrel hanging straight DOWN, a pale ice-blue ring near the end, and a glowing cyan mouth at the bottom. The game mirrors it for the right shoulder. Shoot both off before its middle can be hurt."),
    bossStub('bosspart-frostline-cryo-cannon', 126,
      "What's left of the LEFT shoulder cannon once it's shot off: a short, scorched, snapped-off stump of the barrel with a dark empty hole, bent bolts and a cracked frosty edge. The game mirrors it."),
  ]),
];
