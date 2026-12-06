/**
 * ASSETS: every picture and sound the Far Rift and Supernova mode need, for
 * the designer's list. `npm run assets` turns this into ASSETS.md (under Priority 5).
 *
 * Until the real art arrives, the game draws placeholders by code
 * (src/data/worlds/far-rift/looks/), so nothing is blocked.
 * Rules for every picture (canvas, ink, light, facing) are in ASSETS.md.
 * The big ideas are in design/notes/far-rift.md and design/notes/supernova.md.
 */
import { bossPart, bossStub, edgeLayer, farLayer, img, music, prop, robot, section, STORY_FRAME } from '../../assetKit';
import { groundArt } from '../groundArt';
import { PALETTE, WORLD_ACCENT } from '../../palette';

const FR = WORLD_ACCENT['far-rift'];
const VOID = 0x1a1238; // placeholder color for the darkest grounds
const p = (id: string, desc: string) => prop('far-rift', id, desc, FR);

/** A shop card picture, like the ones in src/data/assets.ts. */
const icon = (key: string, desc: string) =>
  img(key, 'icons', 256, [96, 96], 'three-quarter', desc, { shape: 'diamond', color: PALETTE.heroEnamel });

/** One of the legendary hull's 4 looks (same canvas and center for all 4). */
const hull = (look: 1 | 2 | 3 | 4, desc: string) =>
  img(`hull-rift-runner-${look}`, 'ships', 512, [96, 96], 'top-down-up', desc, { shape: 'ship', color: PALETTE.heroEnamel });

/** A Static Prime portrait for the story scenes. */
const portrait = (mood: string, desc: string) =>
  img(`portrait-static-prime-${mood}`, 'portraits', 1024, [320, 320], 'three-quarter', `${desc} ${STORY_FRAME}`, { shape: 'circle', color: PALETTE.canopy });

export const FAR_RIFT_ASSETS = [
  ...section(5, 'Far Rift robots (glitchy, spooky-silly, never scary)', [
    robot('enemy-far-rift-blip', 'small',
      'Blip: a little robot with an old TV set for a head, one bent antenna, the screen showing a ring eye through soft static. Skips sideways in glitchy jumps. Fires single shots.'),
    robot('enemy-far-rift-scrambler', 'small',
      'Scrambler: a robot made of jumbled square pixel blocks that never quite line up (a few blocks offset sideways, like a bad signal). Ring eye in the middle. Fast swooper; the code turns it to face where it flies, so draw it facing down.'),
    robot('enemy-far-rift-rabbit-ears', 'medium',
      'Rabbit Ears: a squat tank on treads, like the base of an old TV aerial, crawling over the crystal floor. Body only: the turret is a separate picture on top, so leave the middle plain.'),
    robot('enemy-far-rift-rabbit-ears-turret', 'small',
      'Rabbit Ears turret: a round dome with two long "rabbit ear" antennas making a V, and a short barrel between them. The code spins it to aim, so keep the dome round and evenly lit.',
      'top-down-round'),
    robot('enemy-far-rift-echo', 'medium',
      'Echo Bot: a round satellite-dish robot that spins, a ring eye in the middle of the dish, three little emitters on the rim (its shots come from them). The code spins the whole picture, so keep it round.',
      'top-down-round'),
    robot('enemy-far-rift-hum', 'large',
      'Big Hum: a big chunky old TV set on hover jets, screen full of fuzzy static with a ring eye peeking through, two knobs and a little antenna. Hums. Fires wide fans.'),
    robot('enemy-far-rift-spark-plug', 'small',
      'Spark Plug: a small friendly-ish robot hugging a big glowing gold spark plug (it drops a Spark shard when scrapped). Ring eye, but rounder and less grumpy than the others. Never shoots.'),
  ]),
  ...section(5, 'Far Rift ground targets (things on the ground to blow up)', groundArt('far-rift', FR, {
    heap: ['pixel-heap', 'Pixel Heap: a heap of big loose square pixels in rift blues and violets, a few slipping sideways like a glitch. No eye: it is just junk.'],
    turret: [
      'glitch-tower',
      'Glitch Tower body: a crooked little antenna tower on a slab, bits of it slipping sideways like a glitch, one ring eye on its front edge (the bottom).',
      'Glitch Tower gun: a round dome with three short barrels in a fan, with faint scanlines across it.',
    ],
    base: ['static-bunker', 'Static Bunker: a bunker built from old TV sets stacked together, every screen showing fuzzy grey static, one big ring eye on the middle screen. Spooky-silly, never scary.'],
  })),
  ...section(5, 'Far Rift bosses', [
    robot('miniboss-far-rift-loading-wheel', 'mini',
      'Loading Wheel mini-boss: a big round "please wait" wheel: a ring of 8 glowing dots getting brighter round the circle, on a gunmetal hub with one big ring eye. Two gun ports low on the hub (about 27% out, below center). Silly, not scary.'),
    robot('boss-far-rift-static-prime-1', 'boss',
      'STATIC PRIME, phase 1 "Tuning in": the final boss. A huge old-fashioned TV-set robot seen from above: a wide cabinet with a curved screen full of soft violet static, a giant ring eye glowing through it, two long rabbit-ear antennas in a V on top, a round speaker cone either side of the screen (gun spots, about 27% out from the middle and a little below it), a mouth-like speaker slot under the screen (gun spot, about 31% below the middle), knobs, little hover jets. Imposing but spooky-SILLY: think a grumpy old telly, not a monster. One form per phase, same canvas.'),
    robot('boss-far-rift-static-prime-2', 'boss',
      'Static Prime, phase 2 "Channel surfing": same pose. Its screen shows colorful test-card bars and the antennas spark at the tips.'),
    robot('boss-far-rift-static-prime-3', 'boss',
      'Static Prime, phase 3 "Full volume": same pose. Speaker grilles swung open, little sound rings coming out, the cabinet shaking, a dent or two.'),
    robot('boss-far-rift-static-prime-4', 'boss',
      'Static Prime, phase 4 "Spark shield": same pose, screen almost white with static, cracks of light at the edges. The game draws its crackly violet shield bubble on top (code), so do not draw one.'),
  ]),
  ...section(5, 'Far Rift backgrounds: a crackling tear in space', [
    farLayer('bg-far-rift-far',
      'THE TEAR ground (level 1, also behind the Far Rift story scenes). A deep violet-blue void seen from above, with floating crystal shards and faint zig-zag cracks of light along both edges, a few tiny stars, and a dark, calm lane down the middle. Never pink round blobs. Must tile top-to-bottom.',
      VOID),
    farLayer('bg-far-rift-snow-far',
      'CHANNEL SNOW ground (level 2): the void covered in pale TV-snow at the edges (grey-lavender speckle), fading to a darker calm middle lane. Tiles top-to-bottom.',
      0x3a3458),
    farLayer('bg-far-rift-buffer-far',
      'BUFFER ZONE ground (level 3): a pale blue void that "never finished loading": half-drawn crystal outlines, chunky blurry pixel blocks and dotted rings along the edges. Darker middle lane. Tiles top-to-bottom.',
      0x24305a),
    farLayer('bg-far-rift-signal-far',
      'THE SIGNAL ground (level 4): the heart of the rift. Darkest violet, with bright white-hot zig-zag cracks running down both edges and blue-violet glow around them. Very dark middle lane. Tiles top-to-bottom.',
      0x120c28),
    edgeLayer('bg-far-rift-mid',
      'Far Rift MIDDLE layer, transparent: big jagged crystal shards and broken rock floating along both edges (outer 20% each side), lit blue-violet. Middle fully see-through. Tiles top-to-bottom.',
      FR),
    p('crystal', 'A tall glowing rift crystal, blue-violet, with a bright white core. Sharp, not round.'),
    p('shards', 'A cluster of small floating crystal shards, scattered, catching the light.'),
    p('old-tv', 'A broken old TV set drifting in space, screen full of static, one bent antenna. Silly, not spooky.'),
    p('dish', 'A small old satellite dish on a rock, pointing at the sky, a tiny blinking light.'),
    p('pixels', 'A floating clump of big square "pixels" in blue, violet and white, like a glitch made real.'),
    p('mini-tear', 'A small zig-zag tear in space, white-hot in the middle with blue-violet edges and tiny sparks.'),
    p('loading-ring', 'Buffer Zone: a ring of 8 dots, half of them dim, like a "please wait" sign lying in space.'),
  ]),
  ...section(5, 'Far Rift story: Static Prime', [
    portrait('neutral', 'Static Prime, neutral: the giant old TV-set robot face, screen of soft static with a big ring eye through it, rabbit-ear antennas. Loud and lonely, not scary.'),
    portrait('happy', 'Static Prime, happy (after the true ending): the static clears to a bright smiling screen, antennas perked up.'),
    portrait('worried', 'Static Prime, worried: wobbly static lines, antennas drooping.'),
  ]),
  ...section(5, 'Supernova Hangar tier (Star Shower, Star Halo, Twinkle)', [
    icon('icon-nose-star-shower', 'Nose Cannon "Star Shower": a gold gun with a wide fan-shaped muzzle, little gold stars spilling out of it. Clearly better than normal gear.'),
    img('mount-nose-star-shower', 'ships', 256, [40, 40], 'top-down-up',
      'Star Shower, bolted onto the nose: a short gold barrel pointing UP with a wide fan-shaped muzzle and a star on top. Sits over the nose tip (center of canvas = 10 units behind the tip).',
      { shape: 'dash', color: PALETTE.nullGunmetalLight }),
    img('shot-player-star', 'bullets', 128, [22, 22], 'top-down-round',
      'Star Shower shot: a small 5-point gold star with a white core and a soft gold glow. Never pink, never a plain round disc (round discs are robot bullets).',
      { shape: 'dash', color: PALETTE.supernovaGold }, { maker: 'code' }),
    icon('icon-shield-halo', 'Shield Core "Star Halo": a glowing gold ring of light floating over a small shield generator, little stars around it.'),
    img('wing-twinkle', 'ships', 256, [48, 48], 'top-down-up',
      'Twinkle (Wingbot): a tiny five-point gold star robot with two little cyan eyes and a small twin barrel at its top point. Same style as the hero ship. Fits either side. Also its own shop icon (about 104 units).',
      { shape: 'ship', color: PALETTE.heroPatch }),
  ]),
  ...section(5, 'True ending: the Rift Runner (legendary hull)', [
    hull(1, 'Rift Runner, LOOK 1: the one-of-a-kind legendary hull, a sleek arrowhead with swept-forward wing tips and a split tail, amber enamel (it gets painted), a star-gold trim line. Already cool at look 1.'),
    hull(2, 'Rift Runner, LOOK 2: wingtip cannons and a second engine, the gold trim line now runs down both wings.'),
    hull(3, 'Rift Runner, LOOK 3: glowing blue-violet rift crystals set into the wings, longer, sharper outline.'),
    hull(4, 'Rift Runner, LOOK 4 "Legend": polished white-and-gold armor, three engines, crystal wingtip lights. The coolest ship in the whole game.'),
  ]),
  ...section(5, 'Sounds: Far Rift', [
    music('far-rift', 'The Tear: floaty and curious, twinkly arpeggios that skip like a glitchy TV.'),
    music('channel-snow', 'Channel Snow: fast and fizzy, a static-y gallop.'),
    music('buffer-zone', 'Buffer Zone: stop-start, like something that will not finish loading.'),
    music('the-signal', 'The Signal: a slow, big march toward the end of everything.'),
    music('static-prime', 'Static Prime boss fight: loud, heroic and a little silly. The last fight of the game.'),
  ]),
  ...section(5, 'Far Rift boss parts', [
    bossPart('bosspart-far-rift-knob', 72,
      "Static Prime's big LEFT volume knob (a WEAK POINT: turn it down!), bolted onto the lower left corner of his TV cabinet: a big version of the little knobs painted on his front, with a thick dark rim, grippy ridges, a pale blue-grey face and a yellow pointer turned all the way UP, on a small bracket. The game mirrors it for the right corner."),
    bossStub('bosspart-far-rift-knob', 72,
      "What's left once the big knob is shot off: the bare bracket with a snapped-off shaft sticking out of a dark hole, a cracked rim of tick marks and scorch marks. The game mirrors it."),
    bossPart('bosspart-far-rift-static', 64,
      'A blob of static Static Prime drops (it pops into shots): a grey blob with white static dashes and a caution-yellow light on top. Spooky-silly, NOT pink.'),
  ]),
];
