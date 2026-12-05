# Verdance: notes for the designer

World 3. A warm jungle planet of giant leaves, vines, glowing mushrooms and
waterfalls. Emperor Null thinks it is far too messy, so his gardening robots
are "tidying" it by trimming every tree and bush into a neat cube. The jungle
does not want to be a cube.

Exact filenames, sizes and ink widths are in `ASSETS.md` (Priority 4, the
"Verdance" groups). This page is about the feel. The game already draws
code placeholders for everything, so you can compare against them in play.

## Mood and palette

- Lush, sunny and a bit silly, but still "Junkyard Comic": chunky ink lines, flat shading, top-left light.
- World accent: **#85BE6A** (leafy green). Bright leaf #6CBF4A, sunlit leaf #A8E070, shady leaf #2F6A34, moss #5A8A3A, bark #7A5232, mushroom glows #7AFFD8 (teal) and #D8FF7A (lime).
- The dark, calm middle lane is a deep green-teal (#1C3A3C, the river in level 1).
- Null's robots keep their gunmetal (#66557F), light top plane (#B3A3D3) and ring eye (#C59BF0). Add garden-tool shapes (blades, nozzles, mower decks) and a few stuck-on leaf clippings. Never pink: pink is only for enemy shots. (That includes flowers and mushrooms: keep them white, teal, lime or yellow.)
- **The running gag is the cube.** Trees, bushes, even piles of clippings, all trimmed into perfect cubes. The rounder and wilder the real jungle looks, the funnier the cubes get.

## Levels (one look each)

| Level | Place | Ground | Mid layer | Weather and light |
|---|---|---|---|---|
| 1 Canopy Run | The jungle roof | `bg-verdance-far`: round treetops and giant leaves at the edges, a few cube trees, a dark river winding down the middle | `bg-verdance-mid`: huge leaves and hanging vines reaching in from both edges | green-gold sunbeams, leaves twirling down |
| 2 Waterfall Gorge | The bottom of a deep gorge | `bg-verdance-falls-far`: mossy rocks at the edges, white foam where the falls land, a deep dark pool | `bg-verdance-falls-mid`: mossy cliff tops with waterfalls pouring over the lip | shady (a cool green tint), leaves twirling down |
| 3 The Hedge Maze | The "tidied" jungle | `bg-verdance-maze-far`: lawns mowed in light and dark stripes, rows of cube hedges, sandy paths, a darker mowed lane | none | pale sunbeams |
| 4 The Cube Factory | Null's factory | `bg-verdance-factory-far`: riveted plates, conveyor belts carrying cubes, glowing green sap channels at the very edges | `bg-verdance-factory-mid`: walls with hazard stripes, chutes, pipes | a green sap glow pulsing at the edges |
| Secret: Glowcap Grotto | A cave behind the waterfall | `bg-verdance-grotto-far`: dark cave floor, clusters of glowing mushrooms, damp rocks, a still dark pool | none | soft green shimmer, glowing spores floating up |

Props are scattered along the edges: giant leaves, mushroom patches, cube
trees, ferns and mossy logs (canopy); wet boulders, lily pads with a white
flower and foamy plunge pools (gorge); cube bushes, cube-shaped clipping piles
and little garden signs with a cube picture (maze); crates of cubes, saw
blades on stands and a blinking warning beacon (factory); big glowcaps
(grotto). Props must never look like robots: no ring eyes, no Null purple.

## Robots

| Robot | Size | Gimmick | Silhouette tip |
|---|---|---|---|
| Snipper | small | The basic swarmer: flies in formations, single shots | A pair of hedge clippers: two blades in a V pointing down, ring eye in the hinge |
| Leaf Blower | small | Fast swooper, puffs three shots at once | One big round nozzle pointing down, a motor pack on its back |
| Mower | medium | Ground tank, its turret aims at you | Chunky wheels + a wide mower deck at the front (bottom), cut-grass stripes behind. Turret is a separate round picture |
| Hedge Trimmer | large | Heavy hoverer, wide fan of shots | A long toothy trimmer bar across the front, leaf clippings stuck on |
| Cube Bot | medium | **The new trick**: scrap it and it pops into 4 Cubelets that tumble off sideways | A leafy cube with a gunmetal face plate peeking out. Faint 2×2 seams, so it looks like it could come apart |
| Cubelet | small | A quarter of a Cube Bot. One hit, never shoots | A tiny leafy cube with a tiny ring eye |
| Seed Snatcher | medium | **Secret** (see below). Never shoots | A quick little robot on legs carrying a big glowing golden seed. FACES UP the screen |

## Bosses

**Big Snip** (mini-boss, end of The Hedge Maze). A giant pair of garden shears
on a hovering robot body, seen from above. Two huge blades point down at the
player, slightly open; the round hinge hub has one big ring eye; the handles
curl back at the top like arms. Shots come from the **blade tips**, so keep
them about 18% out from the middle, near the bottom of the canvas. In phase 2
it trims hedges into Cube Bots. Two phases, same picture.

**Logger Walker** (world boss, end of The Cube Factory). A huge walking
tree-trimmer seen from above: two big stompy feet behind a boxy cab, one big
ring eye on the cab, a hopper of leafy cubes on its back, a chipper chute at
the front, and a long arm on each side ending in a round saw blade. Three
poses on the same canvas:

1. `boss-verdance-logger-walker`: stomping along, saws still.
2. `-attack`: saws spinning (motion arcs, sawdust flying), cab lights on.
3. `-damaged`: one leg bent and wobbly, a saw chipped, dents, leaves stuck in its gears, sparks.

Shot positions are fixed in code, so keep the saws about 29% out from the
middle and a bit below center, and the chipper chute low on the body
(phase 3 fires a wide fan from it).

**Signature moves and weak points.** Big Snip **charges** down its lane,
snipping. The Logger Walker's two **saw arms** are weak points in phase 1, and
each one shoots out on a chain toward you, then reels back in (a lunge). In
phase 2 a **log rolls down** the screen with one gap (a sweep), and in phase 3
it **tips over** at you (a charge). Weak points are separate pictures, drawn
on top of the boss at fixed spots (see "Verdance boss parts" in ASSETS.md).
When one is shot off it bursts into bolts, and the game draws a broken,
sparking stub where it was, so the boss's own pictures can keep showing it.

## The secret (noticeable, not obvious)

In Waterfall Gorge, three **Seed Snatchers** are running off with the jungle's
golden seeds. Each one sneaks up from **behind** the player (from below the
bottom of the screen) and runs away up the gorge. They never shoot, so a
player who only watches the top of the screen misses them. Scrap all three and
the droid spots where they were going: **Glowcap Grotto** opens. The mentor
drops a clue before the level ("I keep hearing tiny footsteps behind us.
Sneaky ones."), and the new Seed Spitter tail gun is a big help.

So the Snatcher must clearly read as **something to shoot** (ring eye on the
back of its head, Null's gunmetal), and the glowing golden seed should catch
the eye as it runs past the ship.

## New shop parts

| Part | Slot | Unlocked by | Look |
|---|---|---|---|
| Seed Spitter | Tail Gun | Canopy Run | A stubby green pod-launcher bolted on backwards, fat round muzzle, seeds spilling out |
| Bark Shield | Shield Core | The Hedge Maze | A dome made of thick tree-bark rings with a glowing cyan edge |
| Bumble Bot | Wingbot | Glowcap Grotto (the secret) | A round little bee-shaped drone, yellow and dark stripes, see-through wings, cyan eye |
| Firefly Jar | Power Core | Canopy Run (depth pass) | A glass jar with a cork lid, full of happy glowing green fireflies |
| Thistle Blaster | Nose Cannon | Waterfall Gorge (depth pass) | A green gun with a spiky purple thistle flower and two thorny barrels leaning toward each other: its thorns cross in front of the ship |
| Tree Frog | Hull | The Cube Factory (depth pass) | A stubby, bright green fighter shaped a bit like a frog seen from above, round sticky toe-pads on its wingtips |

These are the hero's parts: hero colors and cyan glows, no Null purple, no ring eyes.

*Depth pass: every world's shop is one **tier** stronger than the last, and its robots are tougher to match. Numbers: [new-weapons.md](new-weapons.md#the-power-curve-depth-pass).*
