/**
 * ASSETS: every picture and sound Coral Deep needs, for the designer's list.
 * `npm run assets` turns this into ASSETS.md (under Priority 4).
 *
 * Until the real art arrives, the game draws placeholders by code
 * (src/data/worlds/coral-deep/looks/), so nothing is blocked.
 * Rules for every picture (canvas, ink, light, facing) are in ASSETS.md.
 */
import { edgeLayer, farLayer, img, music, prop, robot, section } from '../../assetKit';
import { PALETTE, WORLD_ACCENT } from '../../palette';

const CD = WORLD_ACCENT['coral-deep'];
const DEEP_WATER = 0x123a5a; // placeholder color for the darker grounds
const p = (id: string, desc: string) => prop('coral-deep', id, desc, CD);

/** A shop card picture, like the ones in src/data/assets.ts. */
const icon = (key: string, desc: string) =>
  img(key, 'icons', 256, [96, 96], 'three-quarter', desc, { shape: 'diamond', color: PALETTE.heroEnamel });

export const CORAL_DEEP_ASSETS = [
  ...section(4, 'Coral Deep robots', [
    robot('enemy-coral-deep-buffer', 'small',
      'Buffer Fish: a small robot fish facing down, with a round spinning polishing pad on its nose and tiny fins. Gunmetal with a ring eye. Swarms in formations; fires single shots.'),
    robot('enemy-coral-deep-rowbot', 'small',
      'Row Bot: a slim, neat robot fish with a little flag or ruler fin on its back. It swims across the screen nose-to-tail with its friends, so the code turns it to face where it swims. Draw it facing down.'),
    robot('enemy-coral-deep-jelly', 'medium',
      'Jelly Drone: a dome-shaped robot jellyfish with a ring eye, and feather-duster tentacles trailing behind it (toward the top of the canvas). Teal-glass dome over gunmetal. Swims in spurts.'),
    robot('enemy-coral-deep-puffer', 'medium',
      'Puffer Bot: a round, puffed-up robot puffer fish with stubby metal spines all around, small fins and a ring eye. Looks like it is about to POP (it does, when scrapped). Never pink.',
      'top-down-round'),
    robot('enemy-coral-deep-sub', 'medium',
      'Sweeper Sub: a chunky little submarine tank crawling on the sea floor on treads, with a wide vacuum brush at its front (the bottom of the canvas). Body only: the turret is a separate picture on top, so leave the middle plain.'),
    robot('enemy-coral-deep-sub-turret', 'small',
      'Sweeper Sub turret: a round dome with a short twin barrel. The code spins it to aim at you, so make it round and evenly lit.',
      'top-down-round'),
    robot('enemy-coral-deep-crab', 'large',
      'Stacker Crab: a big armored robot crab seen from above, two huge claws reaching down toward you, a little tower of neatly stacked pebbles on its back. Fires wide fans of shots.'),
  ]),
  ...section(4, 'Coral Deep bosses', [
    robot('miniboss-coral-deep-octo-mop', 'mini',
      'Octo-Mop mini-boss: a round robot head (one big ring eye) with eight long arms spreading out, each ending in a fluffy mop head. Silly, not scary. Two gun ports low on the body (about 31% out from the middle, near the bottom). Draw the arms swirling, like a whirlpool.'),
    robot('boss-coral-deep-tide-dredger', 'boss',
      'Tide Dredger: a huge dredging machine seen from above. A wide hull with a big round suction nozzle at the front (bottom, closed with a grate), two claw scoops on arms (about 29% out from the middle, a bit below center), pipes and a little smokestack. Base pose.'),
    robot('boss-coral-deep-tide-dredger-attack', 'boss',
      'Tide Dredger, nozzle grate swung open: a swirling teal whirlpool inside (it sucks you closer). Make it as an edit of the base pose so it lines up exactly.'),
    robot('boss-coral-deep-tide-dredger-damaged', 'boss',
      'Tide Dredger, clogged and leaky: dents, a bent claw, seaweed and old boots stuck in the nozzle, water spraying from cracked pipes. Same pose and canvas as the base.'),
  ]),
  ...section(4, 'Coral Deep backgrounds: every level is its own place', [
    farLayer('bg-coral-deep-far',
      'GLOW REEF ground (level 1, also behind the Coral Deep story scenes). An ocean floor seen from above through clear water: bright reefs in ORANGE, PURPLE, TEAL and YELLOW along both edges (never pink blobs: pink round things are robot bullets), sand ripples, and a dark, calm deep-blue lane down the middle. Must tile top-to-bottom.',
      CD),
    farLayer('bg-coral-deep-kelp-far',
      'KELP FOREST ground (level 2). Dark green-blue sea floor with kelp roots, mossy rocks and pebbles along the edges, a calm dark lane in the middle. Tiles top-to-bottom.',
      0x1f4a48),
    farLayer('bg-coral-deep-wreck-far',
      'SHIPWRECK SHOALS ground (level 3). Pale sandy shallows with ripples, scattered planks, coins and neat little stacks of stones (Null\'s helpers tidied them), slightly darker sand in the middle lane. Tiles top-to-bottom.',
      0xb8a888),
    farLayer('bg-coral-deep-vents-far',
      'BUBBLING VENTS ground (level 4). A deep, dark trench floor: black rock, cracks glowing warm teal, little vent holes along both edges, Null\'s steel dredge tracks. Very dark middle lane. Tiles top-to-bottom.',
      DEEP_WATER),
    edgeLayer('bg-coral-deep-mid',
      'Coral Deep MIDDLE layer, transparent: reef ledges hugging both edges (outer 20% each side), lumpy orange, purple and teal coral tops with a deep blue shadow under them. Middle fully see-through. Tiles top-to-bottom.',
      CD),
    edgeLayer('bg-coral-deep-kelp-mid',
      'KELP FOREST middle layer, transparent: long wavy kelp fronds seen from above, leaning in from both edges (outer 22% each side), with little floats on them. Middle fully see-through. Tiles top-to-bottom.',
      0x3f8a4a),
    edgeLayer('bg-coral-deep-trench-mid',
      'BUBBLING VENTS middle layer, transparent: steep dark trench walls along both edges (outer 20% each side), with glowing teal mineral streaks. Middle fully see-through. Tiles top-to-bottom.',
      0x24405a),
    p('brain-coral', 'Reef: a round, wrinkly brain coral, orange and yellow. Must not look like a bullet (lumpy, not a smooth disc).'),
    p('fan-coral', 'Reef: a purple sea fan, a lacy flat fan of branches.'),
    p('tube-coral', 'Reef: a cluster of teal tube corals, open tops glowing a little.'),
    p('shell', 'A big spiral sea shell, polished SO shiny it has sparkles (Null\'s helpers polished it twice).'),
    p('starfish', 'A cheerful yellow-orange starfish resting on the sand. Scenery only: never hurt.'),
    p('kelp', 'Kelp Forest: a clump of kelp seen from above, wavy green leaves with round floats.'),
    p('pebbles', 'Pebbles sorted by size into perfectly straight rows (a helper robot did it). Silly.'),
    p('wreck', 'Shipwreck: the broken front half of an old wooden sailing ship, lying on the sand.'),
    p('barrel', 'Shipwreck: an old barrel on its side, with metal hoops, half in the sand.'),
    p('chest', 'Shipwreck: a closed wooden treasure chest with gold trim and a padlock.'),
    p('anchor', 'Shipwreck: a big rusty anchor with a coil of rope.'),
    p('vent', 'Vents: a rocky chimney on the sea floor, bubbling, with a warm teal glow inside.'),
    p('pipe', "Vents: a section of Null's big dredge pipe with bolted rings, lying along the floor."),
    p('warning-buoy', 'Vents: a round warning buoy anchored to the floor, with a red beacon on top (the game makes it blink).'),
    p('pearl', 'Pearl Grotto: a giant open clam shell holding one big creamy pearl (the shell is scenery, the pearl glows).'),
  ]),
  ...section(4, 'Coral Deep secret (clues should be noticeable, not obvious)', [
    robot('enemy-coral-deep-peeker', 'small',
      "Periscope Peeker (SECRET): a round little spy submarine seen from above, a periscope sticking up from its middle, Null's purple and a ring eye. It sneaks UP from behind the player at the screen's edges and never shoots. Round, so it looks right going up. It must read as something to SHOOT.",
      'top-down-round', PALETTE.nullGunmetal),
  ]),
  ...section(4, 'Coral Deep shop (Bubble Wrap, Torpedo Pup, Back Splash)', [
    icon('icon-shield-bubble-wrap', 'Shield Core "Bubble Wrap": a shield generator wrapped in a big sheet of shiny bubble wrap, glowing cyan bubbles.'),
    icon('icon-tail-back-splash', 'Tail Gun "Back Splash": a chunky backwards-facing nozzle gun with a wide spray head, water splashing out.'),
    img('mount-tail-back-splash', 'ships', 256, [36, 36], 'top-down-up',
      'Back Splash, bolted onto the back of the ship: a short wide nozzle pointing DOWN (backwards), with a fan-shaped spray head.',
      { shape: 'dash', color: PALETTE.nullGunmetalLight }),
    img('wing-torpedo-pup', 'ships', 256, [48, 48], 'top-down-up',
      'Torpedo Pup (Wingbot): a little round robot-puppy submarine with floppy fin ears and a torpedo tube on its nose, nose up. Same style as the hero ship. Fits either side.',
      { shape: 'ship', color: PALETTE.heroPatch }),
  ]),
  ...section(4, 'Sounds: Coral Deep', [
    music('coral-deep', 'Glow Reef: bouncy, bubbly island adventure.'),
    music('kelp-forest', 'Kelp Forest (and the Pearl Grotto): dreamy and swaying, light through the water.'),
    music('shipwreck', 'Shipwreck Shoals: a jaunty sea-adventure tune.'),
    music('trench', 'The Bubbling Vents: a slow, deep march toward the boss.'),
    music('dredger', 'Tide Dredger boss fight: big, fast and heroic.'),
  ]),
];
