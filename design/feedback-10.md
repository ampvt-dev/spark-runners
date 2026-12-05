# Art brief 10: Verdance, Coral Deep and Neon Bazaar

**Here's the next order.** The game has grown three more worlds since brief 09:

- **Verdance** (World 3): a warm jungle planet. Null's gardening robots are "tidying" it by trimming every tree and bush into a neat cube. The jungle does not want to be a cube.
- **Coral Deep** (World 4): an ocean planet, seen from above through clear water. Null's helper robots polish shells until they sparkle and sort pebbles into rows.
- **Neon Bazaar** (World 5): a night-market city in the rain. This is where Null bought his crown and his very loud speaker. Now he's buying up every robot part in the market.

Each world also adds three parts to the shop. This brief orders **every picture still missing for these three worlds and their shop parts**, so you can make them in one go. The game already draws a code placeholder for each one, so nothing is blocked. Your pictures replace them. At the very end there's **one redo**: the Neon Bazaar planet on the galaxy map, which was drawn for an older plan.

If brief 09 (Frostline and the new weapons) isn't finished yet, send it first: Frostline comes before these worlds in the game.

**How to read this brief**
- Canvas sizes are in pixels (**px**) on the picture you deliver. On-screen sizes are in game **units**: the iPad screen is 768 units wide and 1024 tall.
- Every number below comes from `ASSETS.md`. In a few places an older `ASSETS.md` described a picture a little differently from how the game uses it (for example, a robot the game turns, or a gun spot on a boss). We've fixed `ASSETS.md` to match the game, and this brief follows the game too. If anything here ever seems to disagree with `ASSETS.md`, this brief wins.
- Positions like "(215, 718)" are measured on **your** canvas, from its top-left corner, at the listed canvas size.
- "Match" names a picture you already delivered (in `public/assets/`). Use it for ink weight, shading and colors so the new one looks like part of the same game.
- Work through the batches in order. Each batch ends with its file count. All the new files are Priority 4. The planet redo (Batch 19) is Priority 3, from the galaxy map.

## The count

| World | Batch | What | Files |
|---|---|---|---|
| Verdance | 1 | Robots | 7 |
| | 2 | Bosses | 4 |
| | 3 | Grounds and layers | 7 |
| | 4 | Props | 14 |
| | 5 | The secret: Seed Snatcher and Glowcap Grotto | 3 |
| | 6 | Shop parts | 4 |
| | | **Verdance total** | **39** |
| Coral Deep | 7 | Robots | 7 |
| | 8 | Bosses | 4 |
| | 9 | Grounds and layers | 7 |
| | 10 | Props | 14 |
| | 11 | The secret: Periscope Peeker and Pearl Grotto | 2 |
| | 12 | Shop parts | 4 |
| | | **Coral Deep total** | **38** |
| Neon Bazaar | 13 | Robots | 7 |
| | 14 | Bosses | 4 |
| | 15 | Grounds and layers | 6 |
| | 16 | Props | 14 |
| | 17 | The secret: the OPEN letters and the Secret Shop | 6 |
| | 18 | Shop parts | 4 |
| | 19 | Redo: the Neon Bazaar planet | 1 |
| | | **Neon Bazaar total** | **42** |
| | | **Total in this order** | **119** |

**Not in this order:**
- The one row marked *"Code draws it; art optional"*: the Neon Noodle shot `shot-player-noodle`. Skip it.
- **Sounds.** `ASSETS.md` lists 15 songs for these worlds (`music-verdance` through `music-ad-bot`), but under "Sounds (not for the ChatGPT designer)". They come from somewhere else.
- **No new story pictures or portraits.** Each world's story uses the portraits you already made, shown over that world's level 1 ground (#12, #51 and #89).
- **No new hulls.** None of these three worlds adds a ship.
- **Brief 09 and the 10 hull redos from review 08** are still open. They aren't repeated here.
- **Phone screens.** The game now also runs on tall phone screens. Grounds and mid layers already repeat top to bottom, so a taller screen just shows more of them. Nothing extra is needed from you.

## Rules that still stand (from briefs 01–09)

These come from the reviews of your past deliveries. Check every file against them.

1. **Style: Junkyard Comic.** Chunky ink outlines in `#211A2B`, flat cel shading (a base tone plus one shadow tone, small highlights), light always from the **top-left**, no cast shadows (the game adds drop shadows), glows kept tight inside or right at the outline.
2. **Ink is measured on screen:** 2 units for normal pictures (3 for bosses). Each file below gives the exact width in px on your canvas. If you work at 1024 px instead, multiply by 1024 ÷ the delivered width.
3. **Facing.** The player's ship, Wingbots and gun mounts face **UP**. Null's robots face **DOWN**, toward the player, still lit from the top-left. "Any angle" means the game spins it, so make it round and evenly lit (light rim all the way around). The game never flips anything. Besides "any angle" pictures, it only turns robots that swing to face where they fly (see "How the game uses these pictures"), and props (a small tilt).
4. **Robots:** gunmetal `#66557F`, a light top plane `#B3A3D3` on the upper-left faces (so they show on dark lanes), one ring eye `#C59BF0`.
5. **Pink is for enemy shots.** Nothing in a level may look like a round pink disc except an enemy shot. In these three worlds that means: no pink flowers, no pink coral, no pink pearls, no pink neon. See "Pink, in every world" below.
6. **Backgrounds:** far layers are 1024 × 1536 and **must tile top to bottom**. Keep the **middle 40% dark and low-detail**, so bullets are easy to see. Bright color and detail go at the edges.
7. **No animation frames.** The game does bobbing, pulsing, spinning, flicker and explosions.
8. **Sets are edits of the first picture**, on the same canvas with the same center (here: the Logger Walker, Tide Dredger and Ad-Bot Blimp poses, and the four letters).
9. **Guns and Wingbots never use the hull enamel amber `#F6A436`.** Paint jobs don't recolor them, so amber would clash with a blue ship. Pale gold `#FFD277` trim is fine.
10. **Player gear never looks like Null's.** No gunmetal-with-lavender, no ring eyes, no pink on guns, shots or Wingbots. Friendly eyes and lenses are cyan.
11. **Stay original.** No look-alikes of famous movie or game spaceships, robots, characters or logos.
12. **Real transparency.** No checkerboard painted in, no white fringe or halo, no background color. Our prep script rejects a "transparent" file whose corners are solid.
13. **Kid-friendly.** Only Null's robots are ever enemies, and nothing gets hurt: robots burst into bolts and gears. No blood, no fire on people, nothing scary for a 7-year-old. Sea creatures and jungle plants are scenery, never enemies.
14. **Keep a set's face.** Each later picture in a set is an edit of the first. It adds to it and never replaces what makes it that thing.
15. **Fixed spots stay where the brief puts them.** Turret sockets, boss gun spots, the warning lights and the nose-tip line on gun mounts are exact. Keep other details out of them.
16. **If the brief names it, make it big enough to see.** Check each picture at its on-screen size before you send it.
17. **The squint test.** Fill each robot solid black and shrink it to its on-screen size. A kid should still name it, and tell it apart from every other robot, including Rustfall's and Frostline's.

### Pink, in every world

Pink round shapes are **only** enemy shots (white-hot center, pink `#FF9FBD`, rim `#FF428D`). These worlds are full of things that are pink in real life, so:
- **Verdance:** flowers are white, cream or pale yellow. Mushrooms glow teal `#7AFFD8` or lime `#D8FF7A`.
- **Coral Deep:** reefs are orange `#FF8A3A`, purple `#9A6AE0`, teal `#3FD8C0` and yellow `#FFD24A`. Pearls are cream. Jellyfish are teal glass.
- **Neon Bazaar:** neon is cyan `#4FF3FF`, violet `#B46CFF` and a little amber `#FFC85A`. It is always **lines, letters, arrows and shapes**: never dots, round lamps or strings of bulbs.
- Red warning lights stay a true red `#E8443A`, as in brief 09.

### Nothing in the scenery may look like a ring eye

A dark round hole with a light ring around it reads as a robot eye. Our placeholders taught us that dark round leaves with outlines look like eyes too. So pools, holes, tube-coral openings, portholes, puddles and price-tag holes get a **lumpy rim**, a **light inside**, or **no rim at all**. Never a smooth lavender or white ring around a dark center.

---

## How the game uses these pictures (all three worlds)

**Robots that turn.** The game turns a robot to face where it flies when it swoops, or when it crosses the screen at a slant. Most small robots also cross the screen now and then as "flyers". So every robot needs an **obvious front at the bottom of the canvas**, and must still look right turned up to about 70° either way. No painted speed lines: a turned robot would drag them sideways.

| Turned often | Turned now and then | Never turned |
|---|---|---|
| Leaf Blower, Row Bot, Rush Courier, Cubelet | Snipper, Cube Bot, Buffer Fish, Puffer Bot, Price Tag | Ground tanks (their turrets aim), Hedge Trimmer, Stacker Crab, Vending Bot, Auctioneer, Jelly Drone, Seed Snatcher, Periscope Peeker, the four Neon Letters (the game keeps them upright) |

The Sign Spinner spins all the time (it's "any angle").

**Where robot shots come out.** A robot without a turret fires from a spot straight below its middle. Each robot below gives that spot as "shots leave from about y …". Put the muzzle, nozzle or mouth there.

**Turrets.** The three ground tanks (Mower, Sweeper Sub, Cart Tank) are a body plus a separate turret picture. The game places the turret **exactly on the body's canvas center** and turns it to aim at the player. The turret's barrels point DOWN in your picture, and the shots come out just past their tips.

**Bosses and fixed spots.** Bosses fire from exact spots in the code. Our prep script keeps your canvas center and scales the picture until its farthest point touches the 10% padding. So:
- Make each boss **reach the padding line** (51 px in from the edge on a 512 canvas, 102 px on a 1024 canvas) on at least one side.
- In a set of poses, **the farthest point must be the same in every pose**, or the poses won't line up. Nothing new in a later pose (speakers, sawdust, spray) may reach past it.
- Then the gun spots below land where the code fires from. Rings and spirals of shots always come out of the canvas center.
- The game draws no wind, whirlpool or sound effect for "pull" and "push" fights. Your picture is what tells the kid.

**Grounds and mid layers.** The game stacks layers: ground (slowest), a see-through mid layer, edge props, cloud shadows, weather, a color shade and moving light. You make the ground and mid layers. The game adds the rest.
- Grounds: **1024 × 1536**, solid, **tile top to bottom** (test by stacking two copies). The **middle 40% (x 307–717) stays dark and calm**.
- Mid layers cover the **outer 20% on each side** (x 0–205 and x 819–1024), except the Kelp Forest's, which covers 22% (x 0–225 and x 799–1024). Their middle is fully see-through: alpha 0, no haze.
- On a level with a mid layer, put the ground features that matter (rivers' banks, foam, conveyors, glowing cracks, neon trim) **just inside the mid layer's line**, about 20–27% in from each side (x 205–276 and x 748–819). Further out, the mid layer hides them.
- Some grounds are also **used alone**: behind the story scenes (with a dark veil over them), or in a secret level with a color tint and no mid layer. Those are marked. Finish their outer 20% and give them strong light-against-dark contrast.

**Props.** Specs for every prop: **512 × 512 canvas · 192 × 192 on screen · ink 5 px · top-down · transparent**.
- Each prop's **center sits only 10–60 units from the screen edge**, so **about half of every prop hangs off-screen**. Put the part that tells you what it is **in the middle** of the canvas. It must read when only its left half or only its right half shows.
- The game gives each one a **small random tilt (up to 12° either way)** and a size between 85% and 110%. It never flips them.
- Draw them like the Rustfall props: seen from above at a slight angle so height reads, chunky ink, flat shading, top-left light, no cast shadow.
- Props are scenery. **No ring eyes, no Null gunmetal-and-lavender**, nothing that looks like a robot to shoot.
- **Mist, spray, steam and splashes are chunky comic puffs, opaque and inked**, like the smoke on `prop-foundry-stack.png`. No soft see-through haze, and no loose round blobs (they'd look like bullets).
- **Warning lights:** any prop with "warning" in its name gets a blinking red glow that the game lays **exactly on the canvas center (256, 256)**. Put the red dome there, drawn flat red `#E8443A` with one small white highlight and no painted glow. (Your `prop-foundry-warning.png` has its dome near the top, so the blink lands on its post. Please don't copy that part.)
- **Neon signs:** any prop with "sign" in its name, in Neon Bazaar, gets a soft glow behind it in one of the level's neon colors, picked at random. Every few seconds the sign "flickers off": the game tints the whole picture dark grey-violet for a moment. So draw sign tubes **lit**, and let the tube colors carry the look. Don't paint a big halo.

**Shop parts.** Specs:
- **Shop icons:** 256 × 256 · 96 × 96 in `ASSETS.md`, but the game really shows them at **104 × 104** on the shop card and **64 × 64** on the results screen ("New in the shop!") · ink **5 px** · 3/4 view · transparent. **Locked items show as a dark grey silhouette**, so the outline alone must say what it is.
- **Nose mount:** 256 × 256 · 40 × 40 on screen (80 × 80 in the Hangar) · ink **13 px** · top-down, faces UP · transparent. The canvas center sits 10 units behind the ship's nose tip, so **the nose tip falls at canvas y ≈ 64**. Muzzles go at or just above that line. Keep it inside about x 65–190, y 45–200, so it fits every hull's nose.
- **Tail mounts:** 256 × 256 · 36 × 36 on screen (72 × 72 in the Hangar) · ink **14 px** · top-down, the ship faces UP, so **the muzzle points DOWN** (backwards). The game places it 22 units behind the ship's middle, and the shots start just below your canvas center (about y 156). Keep it inside the Back Blaster's footprint: about x 60–196, y 60–228. Match: `ships/mount-tail-back-blaster.png`.
- **Wingbots:** 256 × 256 · 48 × 48 on screen · ink **11 px** · top-down, faces UP · transparent. **The Wingbot picture is also its shop icon** (shown at 104 units, dark grey when locked). They **fit either side**, so make them left-right symmetric. The game adds no flame to Wingbots, so paint any nozzle mouth glowing white-cyan, inside the outline. Their shots leave from the top.

**Robot size classes** (from `ASSETS.md`):

| Class | Canvas | On screen | Ink |
|---|---|---|---|
| Small robot, turret | 256 × 256 | 64 × 64 | 8 px |
| Medium robot | 512 × 512 | 96 × 96 | 11 px |
| Large robot | 512 × 512 | 128 × 128 | 8 px |
| Mini-boss | 512 × 512 | 224 × 224 | 7 px |
| Boss | 1024 × 1024 | 448 × 448 | 7 px |

---

# World 3: Verdance

## Verdance at a glance (Batches 1–6)

- **Mood:** lush, sunny and a bit silly, still Junkyard Comic.
- **Palette:** world accent leafy green `#85BE6A`. Bright leaf `#6CBF4A`, sunlit leaf `#A8E070`, shady leaf `#2F6A34`, moss `#5A8A3A`, bark `#7A5232` (dark bark `#4E3220`), waterfall foam `#CFF4F0`, mushroom glows teal `#7AFFD8` and lime `#D8FF7A`. The planet on the galaxy map (`map/planet-verdance.png`) already uses these.
- **The running gag is the cube.** Trees, bushes, even piles of clippings, all trimmed into perfect cubes. The rounder and wilder the real jungle looks, the funnier the cubes get.
- **Null's robots on Verdance** keep gunmetal, the lavender top plane and the ring eye (rule 4). Then add garden-tool shapes (blades, nozzles, mower decks) and a few stuck-on leaf clippings.

| Level | Ground (far layer) | Mid layer | Props along the edges | The game adds |
|---|---|---|---|---|
| 1 Canopy Run | `bg-verdance-far` | `bg-verdance-mid` | giant leaf, mushrooms, cube tree, fern, log | green-gold sunbeams, leaves twirling down |
| 2 Waterfall Gorge | `bg-verdance-falls-far` | `bg-verdance-falls-mid` | rock, lily, pool, fern, mushrooms | a cool green shade, leaves twirling down. **The secret Seed Snatchers run up from behind.** |
| 3 The Hedge Maze | `bg-verdance-maze-far` | none | cube bush, cube tree, clippings, sign | pale sunbeams. **Big Snip waits at the end.** |
| 4 The Cube Factory | `bg-verdance-factory-far` | `bg-verdance-factory-mid` | crate, saw, warning beacon, clippings | a dark green shade, a green sap glow pulsing at the edges. **The Logger Walker waits at the end.** |
| Secret: Glowcap Grotto | `bg-verdance-grotto-far` | none | glowcap, mushrooms, pool | a dark teal shade, a soft shimmer, glowing spores floating up |

---

## Batch 1: Verdance robots (7 files)

All face **DOWN** unless they say otherwise. The jungle edges are bright green, so the ink and the lavender top plane do the work.

**1. `enemies/enemy-verdance-snipper.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Snipper**: the basic Verdance robot. It flies in formations and fires single shots. Snip snip!
- **A flying pair of hedge clippers.** Two short, wide blades in a **V pointing down** at you, slightly open, crossing at a **round hinge hub** in the middle. The hub holds the ring eye.
- Two stubby handles stick up and out at the top, wrapped in green grip tape, like rabbit ears.
- Blades in steel `#C4CCD8` / `#8A90A0` with a pale sharp edge. Hub and handle roots in gunmetal with the lavender top plane.
- Shots leave from about y 190, between the blade tips.
- Squint test: an X with a ball in the middle. The open V at the bottom is what tells it apart from the Rustfall Drone and the Frostline Flurry.
- Match: `enemies/enemy-rustfall-drone.png` (ink, gunmetal, size).

**2. `enemies/enemy-verdance-blower.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Leaf Blower**: a fast swooper that puffs three shots at once, like blowing leaves off a path.
- **The game swings it to face the way it flies**, so the front (the bottom of the canvas) must be obvious.
- Built around **one big round blower nozzle pointing down**: a fat tube with its wide mouth at the bottom. Shots leave from about y 186, so the mouth sits there.
- A round motor pack on its back (top) with a pull-cord handle, and two stubby swept fins at the sides.
- The ring eye sits on the body, above the nozzle.
- One leaf stuck to its side is a nice touch. No loose leaves flying out of the nozzle: they'd read as shots.
- Match: `enemies/enemy-rustfall-swooper.png`.

**3. `enemies/enemy-verdance-mower.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces DOWN · transparent
- **Mower**: a ride-on lawn mower turned into a ground tank. It drives a little faster than the ground scrolls. Its turret turns to aim at you.
- **Body only.** The turret (#4) is placed **exactly on the canvas center (256, 256)**. Keep a plain, round, dark turret socket about 210 px across there, with no eye, lights or hatches in it.
- Four chunky tires: two big ones at the back corners (top), two smaller ones at the front corners (bottom).
- A **wide mower deck across the front** (the bottom of the canvas), reaching both sides, with a hazard-yellow `#F2C230` edge and ink stripes. From above you see the round blade covers on the deck.
- A **bulging grass-catcher bag** at the back (top), stuffed with green clippings, a few poking out.
- The **ring eye** sits low on the body, between the socket and the deck (around y 370).
- Match: `enemies/enemy-rustfall-crawler.png` (the same "body plus separate turret" build). It must look different: the mower deck and the grass bag are the giveaway.

**4. `enemies/enemy-verdance-mower-turret.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, any angle · transparent
- The Mower's turret. The game turns it to aim at the player.
- A **round dome** in the middle with a **short twin barrel pointing DOWN**. The barrel tips reach the bottom padding line (y ≈ 230): the shots come out just past there.
- Evenly lit dome with a light rim all the way around. A little fuel-cap knob on top.
- **No ring eye** on the turret: the body has it (#3).
- Match: `enemies/enemy-rustfall-crawler-turret.png`.

**5. `enemies/enemy-verdance-trimmer.png`**: 512 × 512 · 128 × 128 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Hedge Trimmer**: big, slow and armored. It hovers and fires a wide fan of five shots. Lots of scrap when it pops.
- A heavy armored body at the top, with leaf clippings stuck on its plates.
- A **long toothy trimmer bar across the front** (the bottom), wider than the body, reaching both side paddings. Big chunky teeth along its lower edge: 8–10 of them, so they read at 128 units.
- Two round side thrusters with a small lime `#D8FF7A` glow kept inside the outline.
- The ring eye on the body, just above the bar. Shots leave from about y 390, so a small dark slot in the middle of the bar is fine.
- It fills its canvas: it's the biggest normal robot on Verdance.
- Match: `enemies/enemy-rustfall-hauler.png` (the same size and weight).

**6. `enemies/enemy-verdance-cube.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces DOWN · transparent
- **Cube Bot: Verdance's new trick.** A hedge trimmed into a perfect cube, with a robot inside. It floats down slowly, shooting. Scrap it and it **pops into 4 Cubelets** that tumble off left and right.
- Seen from above at a slight angle, so **two faces show**: the leafy top face and a darker front face toward the bottom.
- A **gunmetal face plate with the ring eye** peeking out of the leaves in the middle of the top face.
- **Faint seams in a 2 × 2 grid** across both faces, so it looks like it could come apart into four. Each quarter should look like a Cubelet (#7).
- Leaves in bright leaf `#6CBF4A`, shady `#2F6A34` on the front face, sunlit tips `#A8E070`. Neat trimmed edges, with a few leaves poking out.
- Shots leave from about y 371, just below the face plate.
- Squint test: the only square robot in the game. It must never look like a cube-tree prop: those have no face plate and no eye.
- Match: `enemies/enemy-rustfall-bunker.png` (size and ink).

**7. `enemies/enemy-verdance-cubelet.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Cubelet**: one quarter of a Cube Bot. It never shoots, and one hit scraps it.
- It pops out of a Cube Bot and flies off sideways at a slant. **The game turns it to face where it flies**, so it shows tipped on its side. A cube looks fine at any tilt, so keep it simple.
- A tiny leafy cube with the same two-face view and colors as #6, a tiny gunmetal plate and a small ring eye. One corner has a fresh-cut, lighter edge, where it broke off.
- It must read as "a piece of the Cube Bot".
- Match: your #6.

**Batch 1 total: 7 files.**

---

## Batch 2: Verdance bosses (4 files)

**8. `bosses/miniboss-verdance-big-snip.png`**: 512 × 512 · 224 × 224 on screen · ink **7 px** · top-down, faces DOWN · transparent
- **Big Snip**, the mini-boss at the end of The Hedge Maze: a giant pair of garden shears on a hovering robot body. "Keep your wings away from those blades!"
- **Two huge blades point down** at you, slightly open (a narrow V). Steel with a pale sharp edge.
- **Gun spots**, measured on your 512 canvas: shots come from the two **blade tips, at (165, 462) and (347, 462)**. That's right at the bottom padding line, so the tips are the farthest point at the bottom.
- A **round hinge hub at the canvas center (256, 256)** with one big ring eye. Rings of clippings come out of there.
- The **handles curl back at the top like arms**, wrapped in green grip tape, reaching toward the top corners.
- Two small hover pods at the hub's left and right.
- It fights in two phases with the same picture. In phase 2 it trims hedges into Cube Bots (the game adds those).
- The game's hit circle is about 194 px from the center, so the robot fills most of the canvas.
- Match: `bosses/miniboss-rustfall-magnet-crane.png` (mini-boss size, ink and detail level).

**The Logger Walker (#9–11).** The world boss, at the end of The Cube Factory. "It's as tall as a tree!" A huge walking tree-trimmer seen from above. It runs the factory where trees become cubes. Three poses, one per phase.

**Specs for all three:** 1024 × 1024 canvas · 448 × 448 on screen · ink **7 px** · top-down, faces DOWN · transparent.

**The layout, the same in all three poses** (measured on your 1024 canvas, center = 512, 512):

| Part | Where | Why |
|---|---|---|
| Boxy **cab** with one big ring eye | the middle, eye at about (512, 470) | It's the face. Windows on the cab's top edge. |
| Two big **stompy feet** | behind the cab, upper left and upper right | It walks. They show above the cab, since it faces down. |
| A **hopper of leafy cubes** | on its back, top middle | The factory's work. |
| Two long **arms ending in round saw blades** | saw centers at **(215, 718)** and **(809, 718)** | Phase 1 fires from here. The blades' outer edges reach the side padding: they're the farthest point. |
| A **chipper chute** | low in the middle, its mouth at **(512, 855)** | Phase 3 fires a wide fan from here. |

- Rings and spirals of shots come from the center (512, 512).
- The game's hit circle is about 343 px from the center, so the body fills most of the canvas.
- Gunmetal with lavender top planes, a few leaves stuck in the joints, saw blades in steel `#C4CCD8` / `#8A90A0`.
- Match: `bosses/boss-rustfall-scrapjaw.png`, and its `-attack` and `-damaged` poses as the example of a set built as edits.

**9. `bosses/boss-verdance-logger-walker.png`**: base pose
- Stomping along, **saws still**: clean, chunky teeth (10–12 per blade).
- Dramatic, not scary: a big clumsy lumberjack machine.

**10. `bosses/boss-verdance-logger-walker-attack.png`**: attack pose
- **Make it as an edit of #9**, so it lines up exactly.
- **Saws spinning.** The game can't spin them, so draw them mid-spin: blurred teeth with curved motion arcs inside each blade's circle. Sawdust as chunky inked flakes joined to the blade edges, never loose round crumbs.
- The cab lights on: windows glowing lime `#D8FF7A`, the glow kept inside.
- The saw blades stay the same size and place: nothing reaches past #9's farthest point.

**11. `bosses/boss-verdance-logger-walker-damaged.png`**: damaged pose
- **Make it as an edit of #9**, same pose and canvas.
- **One leg bent and wobbly** (the right foot, on the right of the canvas), dents, leaves stuck in its gears.
- **The right saw is chipped**: a gap of missing teeth on its lower, inner edge. Keep its outer edge where it was, and **keep the left saw exactly as in #9**, so the farthest point doesn't change.
- A few white and pale lime four-pointed sparks. No fire.
- Phase 3 fires from the chipper chute (512, 855), so keep the chute where it was.

**Batch 2 total: 4 files.**

---

## Batch 3: Verdance grounds and layers (7 files)

**Specs for the four grounds (#12–15):** 1024 × 1536 canvas · 768 × 1152 on screen · ink — (no outline width set; small painted marks are fine) · top-down · **solid** (no transparency). Tile top to bottom; the middle 40% (x 307–717) stays dark and calm.

**Specs for the three mid layers (#16–18):** 1024 × 1536 · 768 × 1152 on screen · ink **3 px** · top-down · **transparent**. Only the outer 20% on each side (x 0–205 and x 819–1024). The middle is fully see-through. Tile top to bottom.

Match for the grounds: `backgrounds/bg-canyon-far.png` and `backgrounds/bg-foundry-far.png` (painterly flat style, calm lane, how far edge detail reaches in). Match for the mid layers: `backgrounds/bg-rustfall-canyon.png` (the "edges only" build and 3 px ink).

**12. `backgrounds/bg-verdance-far.png`**: CANOPY RUN ground (level 1)
- The jungle roof seen from above: giant overlapping leaves and round treetops at both edges, and **a dark green-teal river winding down the middle**: that's the calm lane.
- Lane: the river `#1C3A3C`, never lighter, with only a few soft ripples.
- The river winds gently, but its banks **never come inside x 307–717**. Put the bank lines at about x 230–300 on the left and x 724–794 on the right, just inside the mid layer.
- Edges: treetops in bright leaf `#6CBF4A`, sunlit `#A8E070`, shady `#2F6A34`. **A few trees trimmed into neat cubes** among the round ones (the running gag).
- **This ground is also used alone:** behind Verdance's story scenes, with a dark veil over it. So finish the outer 20% too, and give it strong light-against-dark contrast.
- No dark round leaves with outlines: they look like eyes.

**13. `backgrounds/bg-verdance-falls-far.png`**: WATERFALL GORGE ground (level 2)
- The bottom of a deep gorge seen from above: mossy rocks and ferns at both edges, **white foam where the waterfalls land**, and a **deep dark pool** down the middle: a very calm lane.
- Lane: deep pool `#10302E`, never lighter.
- Foam patches `#CFF4F0`, chunky and inked, at about 20–27% in from each side, just inside the mid layer. They don't need to line up with the mid layer's waterfalls (the two layers scroll at different speeds).
- Mossy rocks `#5A8A3A` on grey-green stone, ferns, wet shines.
- The secret Seed Snatchers run up this ground, so keep the foam patches small: the dark robots and their gold seeds must pop.

**14. `backgrounds/bg-verdance-maze-far.png`**: THE HEDGE MAZE ground (level 3)
- The "tidied" jungle: rows of **neat cube hedges** and square sandy paths `#C8B48A` at both edges, lawns mowed in light and dark stripes, and **a darker mowed path down the middle lane**. Very neat, very silly. **No mid layer** on this level.
- Lane: mowed lawn in two close greens, `#2E5A32` and `#28502C`, never lighter. The **mowed stripes run top to bottom**, very low contrast.
- Edges: brighter lawn and cube hedges in bright leaf `#6CBF4A` with sunlit tops, each hedge showing a top face and a front face.
- Big Snip fights over this ground. Keep the lane quiet.

**15. `backgrounds/bg-verdance-factory-far.png`**: THE CUBE FACTORY ground (level 4)
- The floor of Null's factory, seen from above: riveted metal plates, **conveyor belts carrying leafy cubes** down both sides, and **glowing green sap channels**.
- Lane: dark green-grey plates `#24302A` with low-contrast seams, never lighter. No bright spots in the lane.
- **A glowing sap channel at about 20–23% in from each side**, right where the mid layer ends: a dark trench, lime-green sap `#7AFF6A`, a pale core. The glow stays tight to the channel. (Not "at the very edges", as an older `ASSETS.md` said: the factory mid layer covers the outer 20% and would hide them.)
- **A conveyor belt at about 23–29% in from each side**, carrying leafy cubes, its rollers as cross lines.
- Under the mid layer (the outer 20%): more plates and floor grates.
- Match: `backgrounds/bg-foundry-far.png` (the same layout, in green sap instead of molten metal).

**16. `backgrounds/bg-verdance-mid.png`**: Verdance middle layer (Canopy Run)
- **Huge jungle leaves and hanging vines** reaching in from both edges, with deep green shadow `#0A2010` under them.
- Leaves point in toward the middle but stop at the 20% line. Vines hang top to bottom, with little leaves.
- Glossy leaves: bright leaf with a pale middle vein, a darker shadow tone, ink edges.

**17. `backgrounds/bg-verdance-falls-mid.png`**: WATERFALL GORGE middle layer
- **Mossy cliff tops** along both edges, with **white waterfalls pouring over the lip** toward the middle. Three or four falls a side.
- Seen from above, a waterfall is a band of white-and-aqua foam streaks sticking out from the cliff edge, ending in a chunky, opaque, inked spray puff. Everything stays inside the 20% line.
- Cliff rock `#5A6A62`, moss `#5A8A3A` on top, foam `#CFF4F0` with white.

**18. `backgrounds/bg-verdance-factory-mid.png`**: THE CUBE FACTORY middle layer
- **Factory walls** with hazard stripes (`#F2C230` and ink) along their inner edge, **chutes** where leafy cubes slide out, and **big pipes** with bolted joints, seen from above.
- Walls in dark green-grey metal with a lighter top face. Nothing crosses the 20% line.
- Match: `backgrounds/bg-foundry-mid.png` (the same build).

**Batch 3 total: 7 files.**

---

## Batch 4: Verdance props (14 files)

Specs, placement and rules: see **Props** in "How the game uses these pictures". Lots of these are green on green, so the ink and a darker shadow tone carry them.

### Canopy Run

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 19 | `props/prop-verdance-giant-leaf.png` | A huge glossy jungle leaf lying flat, with a bright middle vein and side veins | Leaf `#6CBF4A` / `#3E8A34`, vein `#D8F0A0`, a white shine | `prop-canyon-boulder.png` (volume) |
| 20 | `props/prop-verdance-mushrooms.png` | A little cluster of 4–5 round glowing mushrooms of different sizes on a mossy patch. Spotted caps, stems peeking out. Also used in the Gorge and the Grotto. | Caps `#7AFFD8` and `#D8FF7A` with white spots, moss `#5A8A3A` | `prop-canyon-crystals.png` (a glowing cluster) |
| 21 | `props/prop-verdance-cube-tree.png` | **The running gag:** a jungle tree trimmed into a perfect cube, seen from above at a slight angle so its top and front faces show, a stubby trunk and roots peeking out below. Neat and silly. Also used in the Maze. | Leaves `#6CBF4A` / `#2F6A34`, sunlit `#A8E070`, trunk `#7A5232` | `prop-canyon-boulder.png` |
| 22 | `props/prop-verdance-fern.png` | A big fern spreading out like a green star: 6–7 feathery fronds from one middle. Also used in the Gorge. | `#6CBF4A` / `#3E8A34`, pale frond tips | `prop-canyon-crystals.png` |
| 23 | `props/prop-verdance-log.png` | A mossy fallen log, its cut end showing tree rings, with one little mushroom on top | Bark `#7A5232` / `#4E3220`, moss `#5A8A3A`, mushroom cap `#D8FF7A` | `prop-canyon-scaffold.png` (wood) |

### Waterfall Gorge

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 24 | `props/prop-verdance-rock.png` | A wet mossy boulder with water swirling past it: white foam lines curling around its sides | Rock `#6A7A72` / `#4A5650`, moss `#5A8A3A`, foam `#CFF4F0` | `prop-canyon-boulder.png` |
| 25 | `props/prop-verdance-lily.png` | Three round lily pads, each with a notch, one with a **white flower** in the middle (never pink) | Pads `#6CBF4A` / `#3E8A34`, flower white with a pale yellow `#FFE79A` center | `prop-storm-heap.png` (things lying flat on water) |
| 26 | `props/prop-verdance-pool.png` | A round plunge pool where a waterfall lands: dark water inside, **lumpy white foam** around the rim and a few foam swirls. Never a smooth ring (it must not look like a ring eye). Also used in the Grotto. | Water `#10302E`, foam `#CFF4F0` and white, rocks `#6A7A72` | `prop-storm-heap.png` (a dark puddle with a light rim) |

### The Hedge Maze

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 27 | `props/prop-verdance-cube-bush.png` | A small bush trimmed into a cube, on a neat square of striped mowed lawn | Bush `#6CBF4A` / `#2F6A34`, lawn `#4E8A3E` / `#3E7432` | `prop-canyon-boulder.png` |
| 28 | `props/prop-verdance-clippings.png` | A neat **cube-shaped pile of leaf clippings**, waiting to be taken away. A few loose leaves at its foot. Also used in the Factory. | `#6CBF4A`, `#A8E070`, `#3E8A34` | `prop-canyon-boulder.png` |
| 29 | `props/prop-verdance-sign.png` | A little garden sign on a wooden post, showing a **picture of a cube** (no words) | Board cream `#F4F1EA`, cube picture green, post `#7A5232` | `prop-foundry-warning.png` (a thing on a post) |

### The Cube Factory

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 30 | `props/prop-verdance-crate.png` | A metal crate with riveted edges, open at the top, full of four leafy cubes | Crate `#6A7A70` / `#4A5650`, cubes `#6CBF4A` | `prop-foundry-barrels.png` |
| 31 | `props/prop-verdance-saw.png` | A big round saw blade on a stand, just decoration (it never moves). Chunky teeth, a bolt hub, a hazard-striped base. No eye anywhere. | Blade `#C4CCD8` / `#8A90A0`, base `#4A5650`, stripes `#F2C230` and ink | `prop-rustfall-gear.png` (a round metal thing) |
| 32 | `props/prop-verdance-warning.png` | A red warning beacon on a post. **Put the red dome on the exact canvas center (256, 256)**: the game lays its blinking light there. Flat red `#E8443A`, one small white highlight, no painted glow. A hazard collar around the post. | Post `#6A7A70`, dome `#E8443A`, collar `#F2C230` and `#211A2B` | `prop-foundry-warning.png` (style only: move the dome to the center) |

**Batch 4 total: 14 files.**

---

## Batch 5: The secret: Seed Snatcher and Glowcap Grotto (3 files)

**The secret.** In Waterfall Gorge, three **Seed Snatchers** are running off with the jungle's golden seeds. Each one sneaks up from **behind** the player (from below the bottom of the screen) and runs away up the gorge. They never shoot, so a player who only watches the top of the screen misses them. Scrap all three and **Glowcap Grotto**, a cave behind the waterfall, opens. Before the level, the mentor says: "I keep hearing tiny footsteps behind us. Sneaky ones."

**33. `enemies/enemy-verdance-snatcher.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, **faces UP** · transparent
- **Seed Snatcher**: a small, quick ground robot on little legs. **It faces UP the screen**, because it runs up past you. The game never turns it.
- A pointy head at the top (it runs that way), little scurrying legs out to both sides.
- A **big glowing GOLDEN seed** strapped on its back, in the middle: gold `#FFD24A` with a white shine, a tiny green sprout on top. It should catch the eye as it runs past the ship, like the Glint Drone.
- The **ring eye on its back end** (the lower half of the canvas, the side toward you), peeking back down at the player.
- Null's gunmetal with the lavender top plane, so it reads as **a robot to shoot**, not scenery.
- A small inked dust puff at its back feet is fine. No loose round blobs.
- Match: `enemies/enemy-rustfall-glint.png` (the gold shine of a secret robot) and `enemies/enemy-rustfall-bunker.png` (size and ink).

**34. `backgrounds/bg-verdance-grotto-far.png`**: GLOWCAP GROTTO ground (secret level) · 1024 × 1536 · 768 × 1152 on screen · ink — · top-down · **solid**
- A dark cave floor seen from above: **clusters of glowing teal and lime mushrooms** at both edges, damp rocks with wet shines, and **a still, dark pool** down the middle lane. **No mid layer** on this level.
- Lane: the pool `#081818`, never lighter. Only faint, soft reflections.
- Edges: dark rock `#1E3E38`, mushrooms glowing teal `#7AFFD8` and lime `#D8FF7A`, their glow kept tight.
- Mushroom caps are spotted and lumpy, never smooth dark discs with a light rim.
- Tiles top to bottom. Match: `backgrounds/bg-rustfall-night-far.png` (a dark, calm lane).

**35. `props/prop-verdance-glowcap.png`**: 512 × 512 · 192 × 192 on screen · ink **5 px** · top-down · transparent
- **One big glowing mushroom** seen from above: a wide spotted cap in glowing teal `#7AFFD8` with white spots, a lime `#D8FF7A` rim, a soft glow kept right at the outline.
- A few tiny mushrooms at its foot. It sits in the Grotto (twice as often as the other props).
- Match: `props/prop-canyon-crystals.png` (a glowing prop, glow kept tight).

**Batch 5 total: 3 files.**

---

## Batch 6: Verdance shop parts (4 files)

**What the new parts do**, so the pictures tell the story:

| Part | Slot | Unlocked by | How it plays |
|---|---|---|---|
| **Seed Spitter** | Tail Gun | Canopy Run | Sprays a fan of seeds behind you, or out to the sides. "Surprise, sneaky robots!" |
| **Bark Shield** | Shield Core | The Hedge Maze | "Tough as an old tree. Soaks up lots of hits." |
| **Bumble Bot** | Wingbot | Glowcap Grotto (the secret) | Buzzes out lots of tiny homing darts. |

| Part | Family color (plus one shadow tone) |
|---|---|
| Seed Spitter | leaf green `#5DB04A`, shadow `#3A7E32`, seeds cream `#F4F1EA` with cyan glints |
| Bark Shield | bark brown `#8A5E3A`, shadow `#5E3E24`, ring lines `#B58A5A`, a cyan `#43EDFF` glowing edge |
| Bumble Bot | pale gold `#FFD277` (shadow `#D6AE5A`) and dark `#2A2338` stripes, wings `#DFF4FF` |

**36. `icons/icon-tail-seed-spitter.png`**: 256 × 256 · 96 × 96 (104 in the shop, 64 on results) · ink **5 px** · 3/4 view · transparent
- A **stubby green pod-launcher**: a fat round seed pod, like a giant pea pod, on the same round base puck as the Back Blaster icon (its band in leaf green).
- A **fat round muzzle** angled back and down, with 3–4 seeds spilling out of it. The seeds have cyan glints: its shots are cyan seed pellets in the game.
- Silhouette when locked: a puck with a fat round pod on top.
- Match: `icons/icon-tail-back-blaster.png` (the Tail Gun family, angle and ink).

**37. `ships/mount-tail-seed-spitter.png`**: 256 × 256 · 36 × 36 (72 in the Hangar) · ink **14 px** · top-down, ship faces UP · transparent
- The Seed Spitter bolted on the back of the ship, seen from above: a **round green seed pod** with a **wide muzzle pointing DOWN** (backwards), and two or three seeds showing in the muzzle.
- Keep it inside about x 60–196, y 60–228. The shots start just below the center.
- Match: `ships/mount-tail-back-blaster.png`.

**38. `icons/icon-shield-bark-shield.png`**: 256 × 256 · 96 × 96 (104 in the shop, 64 on results) · ink **5 px** · 3/4 view · transparent
- The same **dome-on-a-riveted-base** shape as your Tin Dome and Hubcap icons, so it reads as a Shield Core.
- But the dome is built from **thick rings of rough tree bark**, stacked like the rings of an old tree: a big ring at the bottom, smaller ones up top. A tiny sprout with two leaves on the very top.
- A **glowing cyan edge** where the dome meets the base.
- Match: `icons/icon-shield-tin-dome.png` and `icons/icon-shield-hubcap.png`.

**39. `ships/wing-bumble-bot.png`**: 256 × 256 · 48 × 48 on screen (104 as its shop icon) · ink **11 px** · top-down, faces UP · transparent
- **Bumble Bot**: a round little bee-shaped drone, nose up. It fires tiny homing darts from its front.
- A round striped body: **pale gold `#FFD277` and dark `#2A2338` stripes** across it. (Pale gold, not amber: rule 9.)
- **Two wings**, one each side, in pale glassy `#DFF4FF` with a white shine and two vein lines. Paint them solid: they read as see-through without real transparency.
- **One cyan `#43EDFF` lens** at the front (top), two little antennae, a tiny dart point at the nose, and a glowing white-cyan nozzle at the bottom center.
- It's a friend: a cyan lens, never a ring eye. Left-right symmetric.
- Match: `ships/wing-buzz-drone.png` (Wingbot ink and shading).

**Batch 6 total: 4 files.**

---

# World 4: Coral Deep

## Coral Deep at a glance (Batches 7–12)

- **Mood:** bright, bubbly and friendly, still Junkyard Comic. The ship skims low over the sea floor, seen from above through clear water.
- **Palette:** world accent sea teal `#49B4A7`. Deep water `#0D2A4A`, shallow water `#2A7A8E`, sand `#D8C8A0` (shade `#A8987A`), vent glow `#5FFFF0`, kelp `#2F7A3A` (light `#7AC850`), shipwreck wood `#8A5A32`, gold `#F2C230`.
- **The coral rule:** reefs are ORANGE `#FF8A3A`, PURPLE `#9A6AE0`, TEAL `#3FD8C0` and YELLOW `#FFD24A`. **Never pink blobs.** Brain coral is lumpy and wrinkly, never a smooth disc.
- **Null's robots on Coral Deep** keep gunmetal, the lavender top plane and the ring eye. Then add sea touches: teal fins, yellow trim, glass domes.
- Sea creatures are scenery only (a starfish, shells, kelp). They're never enemies and never get hurt. Robot fish are fine.

| Level | Ground (far layer) | Mid layer | Props along the edges | The game adds |
|---|---|---|---|---|
| 1 Glow Reef | `bg-coral-deep-far` | `bg-coral-deep-mid` | brain coral, fan coral, tube coral, shell, starfish | bubbles, light rays, wave shadows, a sea-teal shade |
| 2 Kelp Forest | `bg-coral-deep-kelp-far` | `bg-coral-deep-kelp-mid` | kelp, pebbles, shell, starfish, brain coral | bubbles, green light rays. **The secret Periscope Peekers rise at the edges.** |
| 3 Shipwreck Shoals | `bg-coral-deep-wreck-far` (tinted a little grey-blue) | `bg-coral-deep-mid` (tinted the same) | wreck, barrel, chest, anchor, pebbles | bubbles, light rays. **Octo-Mop waits at the end.** |
| 4 The Bubbling Vents | `bg-coral-deep-vents-far` | `bg-coral-deep-trench-mid` | vent, pipe, warning buoy, tube coral | bubbles, a dark blue shade, a teal glow pulsing at the edges. **The Tide Dredger waits at the end.** |
| Secret: Pearl Grotto | `bg-coral-deep-far`, **tinted pearly purple** | none | pearl, shell, chest, fan coral | bubbles, a purple shade, a soft shimmer |

---

## Batch 7: Coral Deep robots (7 files)

All face **DOWN** unless they say otherwise.

**40. `enemies/enemy-coral-deep-buffer.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Buffer Fish**: the basic Coral Deep robot. It swims in formations and fires single shots. It polishes everything, even you.
- A **chubby robot fish, nose down**, with a forked tail at the top and tiny teal `#3FD8C0` fins at the sides.
- A **fat polishing wheel on its nose**. Seen from above, it's a short, wide drum across the nose (wider than the head), fuzzy cream `#F4F1EA` with stitch lines. **Never a smooth round disc**: a pale disc at the front would look like a shot.
- The ring eye in the middle of the body. Shots leave from about y 190, at the wheel.
- Match: `enemies/enemy-rustfall-drone.png`.

**41. `enemies/enemy-coral-deep-rowbot.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Row Bot**: a slim, neat robot fish. It swims across the screen in tidy conga lines, nose to tail. **The game always turns it to face where it swims**, so its nose (the bottom) must be obvious.
- Long and slim, nose down, a tail at the top, small teal side fins.
- Its back fin is a **yellow ruler** `#FFD24A` with ink tick marks, running down its spine. That's the joke: it keeps the line straight.
- The ring eye near the nose. Shots leave from about y 186.
- Slimmer and longer than the Buffer Fish, so kids tell them apart.
- Match: `enemies/enemy-rustfall-swooper.png`.

**42. `enemies/enemy-coral-deep-jelly.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces DOWN · transparent
- **Jelly Drone: Coral Deep's new trick.** It swims in spurts (push, pause, push), so it's hard to aim at, and fires small fans of three.
- A **round teal-glass dome** `#3FD8C0` (glassy, with a white shine) over a gunmetal rim with a scalloped edge. The ring eye shows through the glass in the middle.
- **Feather-duster tentacles** trailing behind it, toward the **top** of the canvas: 4–5 bendy gunmetal arms ending in fluffy pale-yellow `#FFE79A` duster tufts.
- Shots leave from about y 358, at the dome's lower rim.
- Never pink: it's a robot jellyfish, not a real one.
- Match: `enemies/enemy-rustfall-bunker.png` (size and ink) and `icons/icon-shield-tin-dome.png` (the glass dome).

**43. `enemies/enemy-coral-deep-puffer.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, any angle · transparent
- **Puffer Bot: Coral Deep's other trick.** When you scrap it, it **POPS into a ring of 10 slow shots**. Scrap it from far away!
- A **round, puffed-up robot puffer fish**, about 60–65% of the canvas across, with **10–12 stubby yellow `#FFD24A` spines** evenly spaced all around, reaching the padding.
- Small teal fins, the ring eye in the middle, a small round "o" mouth just below it. Puffed cheeks and tight rivets: it looks like it's about to POP.
- The game doesn't spin it, but it turns it when it crosses the screen, and its pop ring goes out in every direction. So light it **evenly**: a light rim all the way around.
- Shots leave from about y 365. Never pink.
- Squint test: spines, not gear teeth (not the Sawbot), and yellow spines with fins and a mouth (not Frostline's pale Frost Mine).
- Match: `enemies/enemy-rustfall-sawbot.png` (an evenly lit round robot).

**44. `enemies/enemy-coral-deep-sub.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces DOWN · transparent
- **Sweeper Sub**: a chunky little submarine tank crawling on the sea floor on treads, a little faster than the floor scrolls. Its turret aims at you.
- **Body only.** The turret (#45) is placed **exactly on the canvas center (256, 256)**. Keep a plain, round, dark turret socket about 210 px across there.
- Treads down both sides. A **wide vacuum brush across the front** (the bottom): a long yellow `#FFD24A` bar with dense, chunky bristles, like a street sweeper, reaching both sides.
- Two small teal lights at the back corners. Any portholes are teal glass with a white shine, never dark holes with light rims.
- The **ring eye** low on the body, between the socket and the brush (around y 370).
- Match: `enemies/enemy-rustfall-crawler.png`.

**45. `enemies/enemy-coral-deep-sub-turret.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, any angle · transparent
- The Sweeper Sub's turret. The game turns it to aim at the player.
- A **round dome** with a **short twin barrel pointing DOWN**, its tips at the bottom padding line (y ≈ 230).
- Evenly lit, a light rim all the way around. A small hatch on top.
- **No ring eye**: the body has it.
- Match: `enemies/enemy-rustfall-crawler-turret.png`.

**46. `enemies/enemy-coral-deep-crab.png`**: 512 × 512 · 128 × 128 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Stacker Crab**: big and armored. It hovers and fires wide fans of six shots. Lots of scrap.
- A wide, round armored shell with three legs on each side, and **two huge claws reaching down** toward you, pincers open.
- A **neat little tower of stacked pebbles** on its back: 4–5 flat stones, biggest at the bottom. Null's helpers stack everything.
- **One** ring eye at the front of the shell, between the claws. (The placeholder has two eyes on stalks: draw one.)
- Shots leave from about y 395, between the claws.
- It fills its canvas: it's the biggest normal robot on Coral Deep.
- Match: `enemies/enemy-rustfall-hauler.png`.

**Batch 7 total: 7 files.**

---

## Batch 8: Coral Deep bosses (4 files)

**47. `bosses/miniboss-coral-deep-octo-mop.png`**: 512 × 512 · 224 × 224 on screen · ink **7 px** · top-down, faces DOWN · transparent
- **Octo-Mop**, the mini-boss at the end of Shipwreck Shoals: a giant robot with eight mop arms, scrubbing the old shipwreck. In phase 1 its whirlpool **pulls you in**; in phase 2 (the rinse cycle) it **pushes you away**. One picture for both.
- A **round robot head at the center** with one big ring eye and a yellow `#FFD24A` scrub band around it.
- **Eight long arms swirling out like a whirlpool**, all curving the same way. Six end in **fluffy cream mop heads**. **The two lower arms end in teal squirt nozzles.** (An older `ASSETS.md` said eight mop heads; the code fires from the arm tips. See Decisions.)
- **Gun spots**, measured on your 512 canvas:
  - aimed shots from the two **squirt nozzles at (96, 439) and (416, 439)**, pointing down,
  - a spread of shots from a small **spray nozzle under the head at (256, 379)**.
- The mops reach the padding all around.
- Silly, never scary: a very keen cleaner, not an octopus monster. No suckers, no beak, no teeth.
- No loose bubbles: the game adds those.
- The game's hit circle is about 206 px from the center.
- Match: `bosses/miniboss-rustfall-magnet-crane.png`.

**The Tide Dredger (#48–50).** The world boss, at the end of The Bubbling Vents. "It's vacuuming the whole sea floor!" A huge dredging machine seen from above. Three poses, one per phase.

**Specs for all three:** 1024 × 1024 canvas · 448 × 448 on screen · ink **7 px** · top-down, faces DOWN · transparent.

**The layout, the same in all three poses** (measured on your 1024 canvas):

| Part | Where | Why |
|---|---|---|
| **Cockpit dome** with Null's ring eye | upper middle, eye at about (512, 400) | It's the face. Teal glass over the eye. |
| Wide **hull** with two tall **side floats** | the floats run down the left and right edges | They reach the side padding: they're the farthest point. |
| Two big **pipes** and a little **smokestack** | pipes down the hull, the smokestack upper right | The smokestack puffs chunky, inked bubble-puffs, joined to it. |
| Two **claw scoops** on arms | scoop mouths at **(215, 763)** and **(809, 763)**, pointing down | Phases 1 and 3 fire from here. |
| Big round **suction nozzle** | front middle, its mouth at **(512, 855)** | Phase 2 fires from here. |

- Rings and spirals of shots come from the center (512, 512).
- The game's hit circle is about 354 px from the center.
- Gunmetal with lavender top planes, yellow `#F2C230` trim, teal glass.
- Match: `bosses/boss-rustfall-scrapjaw.png` and its `-attack` and `-damaged` poses.

**48. `bosses/boss-coral-deep-tide-dredger.png`**: base pose
- Working away, **the nozzle closed with a grate**.

**49. `bosses/boss-coral-deep-tide-dredger-attack.png`**: attack pose
- **Make it as an edit of #48**, so it lines up exactly.
- The **grate swung open** (hinged to one side, still inside the outline), showing a **swirling teal whirlpool** inside the nozzle: spiral bands of teal `#3FD8C0` and white, a deep blue center. In this phase it sucks you closer.
- Everything else exactly as in #48.

**50. `bosses/boss-coral-deep-tide-dredger-damaged.png`**: damaged pose
- **Make it as an edit of #48**, same pose and canvas.
- Clogged and leaky: dents, **a bent claw** (the right one, bent inward, so the farthest point doesn't change), **seaweed and one old boot stuck in the nozzle**, and **water spraying from a cracked pipe** as chunky white inked spray, joined to the crack and inside the outline.
- Keep both side floats exactly as in #48.
- A few white and pale teal four-pointed sparks. No fire.

**Batch 8 total: 4 files.**

---

## Batch 9: Coral Deep grounds and layers (7 files)

**Specs for the four grounds (#51–54):** 1024 × 1536 canvas · 768 × 1152 on screen · ink — · top-down · **solid**. Tile top to bottom; the middle 40% (x 307–717) stays dark and calm.

**Specs for the three mid layers (#55–57):** 1024 × 1536 · 768 × 1152 on screen · ink **3 px** · top-down · **transparent**. Only the outer 20% on each side (22% for the Kelp Forest). The middle is fully see-through. Tile top to bottom.

The game lays a see-through sea-teal shade over every Coral Deep level, so make the colors a little brighter than you'd think.

**51. `backgrounds/bg-coral-deep-far.png`**: GLOW REEF ground (level 1)
- An ocean floor seen from above through clear water: **bright reefs in orange, purple, teal and yellow** along both edges, sand ripples, and **a dark, calm deep-blue lane** down the middle.
- Lane: deep water `#0D2A4A`, never lighter. A few faint sand ripples are fine.
- Edges: shallow water `#2A7A8E` over sand `#D8C8A0`, with lumpy reef clumps. Bright reef color at about 20–27% in from each side and further out.
- **Never pink blobs**, and no smooth round discs in any color: reefs are lumpy, branching and wrinkly.
- **This ground is also used alone, twice:** as the **Pearl Grotto** (secret level, **tinted pearly purple**, no mid layer) and behind Coral Deep's story scenes (with a dark veil). So finish the outer 20% too, and give it **strong light-against-dark contrast**, so it still reads when tinted.
- Match: `backgrounds/bg-canyon-far.png`.

**52. `backgrounds/bg-coral-deep-kelp-far.png`**: KELP FOREST ground (level 2)
- A dark green-blue sea floor with **kelp roots**, mossy rocks and pebbles along the edges, and a calm dark lane in the middle.
- Lane: `#0C2630`, never lighter.
- Edges: green-blue floor `#2F5A48`, root clumps in kelp green `#2F7A3A`, mossy rocks `#4E5A60`.
- This level's mid layer covers 22%, so put the root clumps at about 22–28% in (x 225–287 and x 737–799) and further out.
- The secret Periscope Peekers rise up the far edges (around x 107 and x 917). They're gunmetal: keep the floor there a little lighter than they are.

**53. `backgrounds/bg-coral-deep-wreck-far.png`**: SHIPWRECK SHOALS ground (level 3)
- Pale **sandy shallows** with ripples, scattered planks, a few half-buried gold coins and **neat little stacks of stones** (Null's helpers tidied them). The game tints this ground a little grey-blue.
- Lane: **a channel of deeper water over the sand**, dusky blue-grey `#5E6E78`, **never lighter**. (Not "slightly darker sand", as an older `ASSETS.md` said: pale sand would hide the bullets.)
- Edges: sand `#D8C8A0` with ripples in `#A8987A`, planks `#8A5A32`.
- Coins are small tilted ovals in gold `#F2C230` with an ink edge, only at the edges.
- In the game, the reef mid layer (#55, tinted the same) covers the outer 20%.
- Match: `backgrounds/bg-storm-far.png` (scattered junk, a calm lane).

**54. `backgrounds/bg-coral-deep-vents-far.png`**: THE BUBBLING VENTS ground (level 4)
- A deep, dark trench floor: black rock, **cracks glowing warm teal**, little vent holes along both edges, and **Null's steel dredge tracks**.
- Lane: very dark `#080E16`, the darkest Coral Deep lane. No glow in the lane.
- Edges: dark rock `#24303E`, glowing cracks (dark trench, teal `#1A8A80`, a bright `#5FFFF0` core, glow kept tight), vent holes with a lumpy rock rim.
- Put the glowing cracks and the dredge tracks at about 20–27% in from each side, so the trench mid layer doesn't hide them.
- Match: `backgrounds/bg-foundry-far.png` (glowing channels kept tight).

**55. `backgrounds/bg-coral-deep-mid.png`**: Coral Deep middle layer (Glow Reef and Shipwreck Shoals)
- **Reef ledges hugging both edges**: lumpy orange, purple, teal and yellow coral tops with a deep blue shadow `#0D2A4A` under their inner edge.
- **No rows of round coral beads.** The placeholder draws round discs; please make the corals branching, wrinkly and lumpy.
- Also used on Shipwreck Shoals with a grey-blue tint, so give it light-against-dark contrast.
- Match: `backgrounds/bg-rustfall-canyon.png`.

**56. `backgrounds/bg-coral-deep-kelp-mid.png`**: KELP FOREST middle layer
- **Long wavy kelp fronds** seen from above, leaning in from both edges, **only in the outer 22% on each side** (x 0–225 and x 799–1024).
- Kelp `#2F7A3A` with lighter `#7AC850` edges, and small oval floats `#C8D850` on the fronds.

**57. `backgrounds/bg-coral-deep-trench-mid.png`**: THE BUBBLING VENTS middle layer
- **Steep, dark trench walls** along both edges, with **glowing teal mineral streaks** (`#5FFFF0`, glow kept tight).
- Wall tops `#1C2C40` with a lighter top edge, deep shadow `#14202E` below, a dark shadow line along the inner edge.

**Batch 9 total: 7 files.**

---

## Batch 10: Coral Deep props (14 files)

Specs, placement and rules: see **Props** in "How the game uses these pictures". **No pink. No smooth round discs.**

### Glow Reef (and the Kelp Forest)

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 58 | `props/prop-coral-deep-brain-coral.png` | A round, wrinkly brain coral: deep winding grooves all over. **Lumpy, never a smooth disc**, so it can't look like a bullet. | Orange `#FF8A3A` and yellow `#FFD24A`, grooves darker orange | `prop-canyon-boulder.png` |
| 59 | `props/prop-coral-deep-fan-coral.png` | A purple sea fan: a lacy, flat fan of branches from one stem | Purple `#9A6AE0` / `#6E48B0`, pale tips | `prop-canyon-crystals.png` |
| 60 | `props/prop-coral-deep-tube-coral.png` | A cluster of 6–8 teal tube corals of different heights. **Their open tops glow pale teal inside**, never dark holes with a light ring (they'd look like eyes). | Teal `#3FD8C0` / `#2A9A88`, glow `#BFFFF4` | `prop-canyon-crystals.png` |
| 61 | `props/prop-coral-deep-shell.png` | A big spiral sea shell, polished **so** shiny it has white four-pointed sparkles (Null's helpers polished it twice) | Cream `#F4E8D0` / `#D8C0A0`, white shine | `prop-canyon-boulder.png` |
| 62 | `props/prop-coral-deep-starfish.png` | A cheerful yellow-orange starfish resting on a little patch of sand. No face. Scenery only: never hurt. | `#FFB84A` / `#E08A3A`, dots `#FFE79A`, sand `#D8C8A0` | `prop-canyon-boulder.png` |

### Kelp Forest

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 63 | `props/prop-coral-deep-kelp.png` | A clump of kelp seen from above: wavy green leaves spreading from one root, with small oval floats | `#2F7A3A` / `#7AC850`, floats `#C8D850` | `prop-canyon-crystals.png` |
| 64 | `props/prop-coral-deep-pebbles.png` | Pebbles **sorted by size into perfectly straight rows** (a helper robot did it): three rows, biggest on the left. Silly. Also used on Shipwreck Shoals. | Grey `#8A949A` / `#5E686E`, sand `#D8C8A0` | `prop-rustfall-rock.png` |

### Shipwreck Shoals

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 65 | `props/prop-coral-deep-wreck.png` | The broken front half of an old wooden sailing ship lying on the sand: the bow, broken planks at the back, a stump of mast | Wood `#8A5A32` / `#5E3E24`, sand `#D8C8A0` | `prop-rustfall-wreck.png` |
| 66 | `props/prop-coral-deep-barrel.png` | An old barrel on its side, half in the sand, with metal hoops | Wood `#8A5A32`, hoops `#6A7488` | `prop-foundry-barrels.png` |
| 67 | `props/prop-coral-deep-chest.png` | A closed wooden treasure chest with gold trim and a padlock. Also used in the Pearl Grotto. | Wood `#8A5A32`, trim `#F2C230` | `prop-canyon-scaffold.png` (wood) |
| 68 | `props/prop-coral-deep-anchor.png` | A big rusty anchor lying on the sand with a coil of rope | Rust `#9A5A3A` / `#6A3A2A`, rope `#D8C08A` | `prop-rustfall-pipes.png` (rusty metal) |

### The Bubbling Vents

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 69 | `props/prop-coral-deep-vent.png` | A rocky chimney on the sea floor with a warm teal glow inside, bubbling: a short column of chunky inked bubbles joined to the top | Rock `#3A4656` / `#24303E`, glow `#5FFFF0` | `prop-foundry-stack.png` |
| 70 | `props/prop-coral-deep-pipe.png` | A section of Null's big dredge pipe lying along the floor, with bolted rings. Plain steel and rust: no lavender. | Steel `#6A7488` / `#4E566A`, rings `#8A94A0`, rust spots | `prop-rustfall-pipes.png` |
| 71 | `props/prop-coral-deep-warning-buoy.png` | A round warning buoy anchored to the floor, yellow-and-black striped, with a red beacon on top. **Put the red dome on the exact canvas center (256, 256)**: flat red `#E8443A`, one small white highlight, no painted glow. A short chain to the floor. | Buoy `#F2C230` and `#211A2B`, dome `#E8443A`, chain `#6A7488` | `prop-foundry-warning.png` (style only: dome on the center) |

**Batch 10 total: 14 files.**

---

## Batch 11: The secret: Periscope Peeker and Pearl Grotto (2 files)

**The secret.** In the Kelp Forest, three **Periscope Peekers** sneak UP from behind the player, right at the left and right edges of the screen. They never shoot, so they're easy to miss: you have to check behind you. Scrap all three and the **Pearl Grotto** opens. Before the level, the mentor says: "My sonar keeps pinging behind you. Check your tail."

The Pearl Grotto has no ground of its own: it's the Glow Reef ground (#51), tinted pearly purple.

**72. `enemies/enemy-coral-deep-peeker.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down · transparent
- **Periscope Peeker**: a round little spy submarine seen from above.
- **The game never turns or spins it.** It rises **up** the screen exactly as you draw it. So give it a front at the **top**: the periscope and the nose point UP. (An older `ASSETS.md` said "any angle"; see Decisions.) Light from the top-left as usual.
- A round gunmetal hull with the lavender top plane. **A periscope** sticks up from the middle and bends forward, its head pointing up the screen, with a white glint on dark glass. Seen from above at a slight angle, so you can tell it stands up.
- The **ring eye** on the hull, just below the periscope's base, looking up at you.
- Little fins at the back (bottom) and a small propeller.
- It must read as **a robot to shoot**, over green kelp at the screen's edges.
- Match: `enemies/enemy-secret-vacuum.png` (a small secret robot) and `enemies/enemy-rustfall-drone.png` (ink).

**73. `props/prop-coral-deep-pearl.png`**: 512 × 512 · 192 × 192 on screen · ink **5 px** · top-down · transparent
- A **giant open clam shell** holding **one big creamy pearl**. The shell is scenery; the pearl glows.
- The pearl: cream-white `#FFF6E0` with a pale gold `#FFD277` sheen and a white shine, a soft glow kept right at its edge. **Never pink**, even though real pearls can be.
- The shell: ridged, lavender-grey `#B8A8D8` outside, pearly white inside. It must not look like an eye: the pearl sits low in the open shell, and the shell's ridges and scalloped edge break up the ring.
- It shows twice as often as the other props in the Pearl Grotto.
- Match: `props/prop-canyon-crystals.png` (glow kept tight).

**Batch 11 total: 2 files.**

---

## Batch 12: Coral Deep shop parts (4 files)

| Part | Slot | Unlocked by | How it plays |
|---|---|---|---|
| **Bubble Wrap** | Shield Core | Glow Reef | "Wraps your ship in tough bubbles. Please do not pop!" Holds more, refills sooner, drinks more energy. |
| **Torpedo Pup** | Wingbot | Kelp Forest | "Fetches robots with homing torpedoes. Good pup!" A few slow torpedoes that hit hard. |
| **Back Splash** | Tail Gun | Shipwreck Shoals | "Sprays a wide splash of pellets behind you. Sploosh!" |

| Part | Family color (plus one shadow tone) |
|---|---|
| Bubble Wrap | clear aqua bubbles `#BFF4FF` (shadow `#7FC8D8`), white shines, cream tape `#F4F1EA` |
| Back Splash | sea aqua `#3AA8C8`, shadow `#26789A`, white water `#F4FBFF` |
| Torpedo Pup | cream-white `#F4F1EA` (shadow `#CFC6B4`), with sea-aqua ears `#3AA8C8` / `#26789A` |

**74. `icons/icon-shield-bubble-wrap.png`**: 256 × 256 · 96 × 96 (104 in the shop, 64 on results) · ink **5 px** · 3/4 view · transparent
- The shield-dome on its riveted base, **wrapped in a big sheet of shiny bubble wrap**: a clear sheet with a neat grid of round bubbles, each pale aqua with a white shine and a soft cyan glow inside.
- The sheet's corners stick out and flop, and a strip of cream tape holds it shut.
- Silhouette when locked: a dome with a **bumpy outline** and floppy corners.
- **It must look nothing like the Umbrella (#115).** No handle, no pointed panels, no violet. See Decisions.
- Match: `icons/icon-shield-tin-dome.png`.

**75. `icons/icon-tail-back-splash.png`**: 256 × 256 · 96 × 96 (104 in the shop, 64 on results) · ink **5 px** · 3/4 view · transparent
- A **chunky backwards-facing nozzle gun** on the round base puck (band in sea aqua), with a **wide, fan-shaped spray head** like a garden hose sprayer.
- A chunky, inked splash of white and aqua water fanning out of it: a solid comic splash shape, not loose drops.
- Match: `icons/icon-tail-back-blaster.png`.

**76. `ships/mount-tail-back-splash.png`**: 256 × 256 · 36 × 36 (72 in the Hangar) · ink **14 px** · top-down, ship faces UP · transparent
- The Back Splash bolted on the back of the ship, seen from above: a **short, wide nozzle pointing DOWN** (backwards), with a **fan-shaped spray head** at its end.
- Body in sea aqua, the spray head steel grey with white-cyan slots.
- Keep it inside about x 60–196, y 60–228. The shots start just below the center.
- Different from the Seed Spitter mount at a glance: a fan shape, not a round pod.
- Match: `ships/mount-tail-back-blaster.png`.

**77. `ships/wing-torpedo-pup.png`**: 256 × 256 · 48 × 48 on screen (104 as its shop icon) · ink **11 px** · top-down, faces UP · transparent
- **Torpedo Pup**: a little round robot-puppy submarine, nose up.
- A round cream-white body, **two floppy fin-ears** hanging out at the sides in sea aqua, and a **torpedo tube on its nose** (top), steel grey with a dark opening.
- **One cyan lens** like a happy eye, a little stubby tail and a small propeller at the bottom, with a glowing white-cyan nozzle.
- A friend: cute, never a ring eye. Left-right symmetric.
- Different from the Buzz Drone (a coral fighter) and the Rocket Pod (grey with a rack of rockets): round, cream, floppy ears.
- Match: `ships/wing-buzz-drone.png`.

**Batch 12 total: 4 files.**

---

# World 5: Neon Bazaar

## Neon Bazaar at a glance (Batches 13–19)

- **Mood:** night, wet streets, buzzing signs, still Junkyard Comic.
- **Palette:** neon cyan `#4FF3FF` and neon violet `#B46CFF`, with a little amber `#FFC85A` so the market isn't all blue. Night `#1A1530`, street `#14121F`, rooftops `#3A3352`.
- **The neon rule:** neon is **lines, letters, arrows and shapes**: tubes, outlines, trim, zig-zags. Never dots, never round lamps, never strings of bulbs. **No pink at all.**
- **How to draw a neon tube:** a white core line, the bright tube color around it, then the ink outline. A soft glow only right at the tube.
- **Null's robots on Neon Bazaar** keep gunmetal, the lavender top plane and the ring eye. They're **shop-robots**: add shop things like price tags, parcels, awnings, glass fronts and megaphones. They shout sales as they fly in ("COLD SODA! 99 BOLTS!"), but the game draws that text. Don't put words on them.
- **Every ground keeps a dark street down the middle**, so bullets stay easy to see. Neon belongs at the edges.

| Level | Ground (far layer) | Mid layer | Props along the edges | The game adds |
|---|---|---|---|---|
| 1 Rooftop Run | `bg-neon-bazaar-far` | `bg-neon-bazaar-mid` | AC unit, water tank, antenna, arrow sign, soda sign | drizzle, a night shade, signs glowing and flickering |
| 2 Market Lanes | `bg-neon-bazaar-lanes-far` | none | stall, umbrella, crates, handcart, gear sign, puddle, soda sign | drizzle, night shade, signs. **The secret letters zip across the top.** |
| 3 Midnight Madness | `bg-neon-bazaar-plaza-far` | none | screen, puddle, arrow sign, umbrella, gear sign | heavy rain, lightning, a darker shade. **The Mega Register waits at the end.** |
| 4 Billboard Sky | `bg-neon-bazaar-towers-far` | `bg-neon-bazaar-towers-mid` | billboard, dish, antenna, soda sign | drizzle, a violet glow pulsing at the edges. **The Ad-Bot Blimp waits at the end.** |
| Secret: The Secret Shop | `bg-neon-bazaar-lanes-far`, **tinted warm and dusty** | none | crates, shelf, cushion, gear sign (**all props tinted warm**) | no rain, warm amber lamplight |

---

## Batch 13: Neon Bazaar robots (7 files)

All face **DOWN** unless they say otherwise.

**78. `enemies/enemy-neon-bazaar-tag.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Price Tag**: the basic shop-robot. It flies in formations and fires single shots. "SALE!"
- A **flying price tag**: a five-sided tag shape with its **point aimed down** at you.
- The tag's round hole, near the top, **holds the ring eye**. A short string tail loops out of the top and flaps behind it.
- A big cyan **"%"** sign on the tag, drawn as a neon line. (It's a symbol, not words; see Decisions.)
- Gunmetal tag with the lavender top plane. Shots leave from about y 190, at the point.
- Match: `enemies/enemy-rustfall-drone.png`.

**79. `enemies/enemy-neon-bazaar-courier.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Rush Courier**: the fastest swooper. It fires a pair of shots. "SPECIAL DELIVERY!"
- **The game swings it to face the way it flies**, so the front (the bottom) must be obvious.
- A **lean, pointy wedge drone pointing down**, with a cardboard parcel `#C8A070` strapped on its back (a cyan arrow sticker on the box) and **two round rotor pods** on short arms at the sides.
- The ring eye low on the wedge. Shots leave from about y 186.
- Speed comes from the shape, plus two short cyan stripes painted **on the body**, inside the outline. No loose speed lines behind it.
- Match: `enemies/enemy-rustfall-swooper.png`.

**80. `enemies/enemy-neon-bazaar-cart.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces DOWN · transparent
- **Cart Tank**: a hover food-cart on a tank base. It zooms down the street and its turret fires fans of three. "HOT SOUP! VERY HOT!"
- **Body only.** The turret (#81) is placed **exactly on the canvas center (256, 256)**. Keep a plain, round, dark turret socket about 210 px across there.
- Chunky treads down both sides. A **striped violet-and-white awning** over the back (top), with a scalloped edge.
- **Two steaming soup pots** at the front corners (bottom), with chunky, opaque, inked steam puffs joined to them.
- The **ring eye** low in the middle, between the socket and the pots (around y 370).
- Match: `enemies/enemy-rustfall-crawler.png`.

**81. `enemies/enemy-neon-bazaar-cart-turret.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, any angle · transparent
- The Cart Tank's turret. The game turns it to aim at the player.
- A **round dome made from an upside-down soup-pot lid**, with a knob on top, and a **short triple barrel** (three barrels side by side) pointing DOWN, tips at the bottom padding line (y ≈ 230).
- Evenly lit, a light rim all the way around.
- **No ring eye**: the body has it.
- Match: `enemies/enemy-rustfall-crawler-turret.png`.

**82. `enemies/enemy-neon-bazaar-spinner.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, any angle · transparent
- **Sign Spinner**: a hovering drone that twirls a long arrow sign round and round, like a street-corner sign twirler. "THIS WAY!"
- **The game spins it all the time**, so light it **evenly**: a light rim all the way around the hub.
- A small round hub drone in the middle with the **ring eye**. It holds **one long arrow sign lying left to right across the canvas**, reaching both side paddings: the arrowhead at the right end, a flat tail at the left.
- The sign is a dark board with a **cyan neon arrow tube** on it and a thin violet edge line.
- **Its little rings of shots fly out along the sign's length**, from both ends. That's why the sign must lie left to right.
- Match: `enemies/enemy-rustfall-sawbot.png` (an evenly lit spinning robot).

**83. `enemies/enemy-neon-bazaar-vendor.png`**: 512 × 512 · 128 × 128 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Vending Bot**: a big, tough, slow flying vending machine. **Scrapping it pays out prizes** (power-ups, shields, repairs). "COLD SODA! 99 BOLTS!"
- A tall boxy machine flying face-up, so you see its **glass front** full of rows of little cans and snacks (cyan, amber, lime and violet cans: no pink).
- A coin slot and a keypad strip on the right side, cyan trim lines, a small thruster on each side.
- The **ring eye in the top panel**.
- A **prize chute flap low on the front**, around y 370–410: shots leave from about y 371.
- Squint test: a tall rectangle with a grid inside. Different from the Mega Register (a wide register with a keypad and a number display).
- Match: `enemies/enemy-rustfall-hauler.png`.

**84. `enemies/enemy-neon-bazaar-auctioneer.png`**: 512 × 512 · 128 × 128 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Auctioneer**: the toughest shop-robot. Very loud. It fires quick fans of three. "GOING ONCE! GOING TWICE!"
- A broad robot **behind a wooden podium** (the podium across the front, at the bottom), a **megaphone horn on each shoulder** (big flared cones pointing down and out), a violet bow tie, and a **raised gavel** in one hand.
- The ring eye in its head, in the middle.
- Shots leave from about y 395: put a small brass speaker grille on the podium's front there.
- Match: `enemies/enemy-rustfall-hauler.png`.

**Batch 13 total: 7 files.**

---

## Batch 14: Neon Bazaar bosses (4 files)

**85. `bosses/miniboss-neon-bazaar-mega-register.png`**: 512 × 512 · 224 × 224 on screen · ink **7 px** · top-down, faces DOWN · transparent
- **Mega Register**, the mini-boss at the end of Midnight Madness: a giant flying cash register. "It wants exact change. In bullets!" Phase 1 spits fans of coins. Phase 2 is a CLEARANCE SALE: a whirl of shots, and it calls in Vending Bots. One picture for both.
- Seen from above at a slight angle, so its front shows.
- A **big number display** along the top showing **"999"** in chunky cyan seven-segment digits, with the **ring eye** in the display.
- **Rows of chunky keys** in the middle: big square keys in cream, amber and cyan.
- **Gun spots**, measured on your 512 canvas:
  - a **cash drawer** sliding out at the bottom middle, its open mouth at **(256, 462)**: the coin cannon,
  - a **coin chute** low on each side, mouths at **(96, 393)** and **(416, 393)**, pointing down.
- Coins only inside the drawer: gold tilted ovals with ink. No loose coins.
- Neon trim lines along its edges. Two small hover jets.
- The game's hit circle is about 206 px from the center.
- Match: `bosses/miniboss-rustfall-magnet-crane.png`.

**The Ad-Bot Blimp (#86–88).** The world boss, at the end of Billboard Sky: Null's huge advertising blimp, covered in screens and loudspeakers. "It's one giant flying advertisement!" Three poses, one per phase.

**Specs for all three:** 1024 × 1024 canvas · 448 × 448 on screen · ink **7 px** · top-down, faces DOWN · transparent.

**The layout, the same in all three poses** (measured on your 1024 canvas):

| Part | Where | Why |
|---|---|---|
| A **fat violet balloon** | fills the middle; **tail fins at the top** of the canvas | It flies down toward you, so its tail is at the top. |
| **Neon stripes** | cyan and violet tube **lines** along the balloon, top to bottom | Neon as lines only. |
| Two **side screens on arms** | screen centers at **(215, 718)** and **(809, 718)** | Phase 1 fires from here. They reach the side padding: they're the farthest point. Each shows Null's face. |
| The **gondola** with the ring eye | hangs under the front of the balloon and pokes out past its bottom end; its gun mouth at **(512, 855)** | Phases 1 and 3 fire from here. From above, you'd only see it if it pokes out. |

- Rings and spirals of shots come from the center (512, 512).
- Null's face on the screens: a simple cartoon of his face from `portraits/portrait-null-neutral.png`, crown and ring eye.
- The game's hit circle is about 366 px from the center.
- Match: `bosses/boss-rustfall-scrapjaw.png` and its poses (a set built as edits), `portraits/portrait-null-neutral.png` (Null's face).

**86. `bosses/boss-neon-bazaar-ad-bot-blimp.png`**: base pose
- The ad break: balloon full and round, screens showing Null, neon stripes lit.

**87. `bosses/boss-neon-bazaar-ad-bot-blimp-attack.png`**: attack pose
- **Make it as an edit of #86**, so it lines up exactly.
- **Loudspeakers swung out on arms** all around the balloon (five or six), blasting **sound rings**, drawn as curved inked arcs in white-cyan, never round dots. In this phase the blast **pushes you away**.
- **The speakers stay inside the side screens' reach.** Nothing goes past #86's farthest point.

**88. `bosses/boss-neon-bazaar-ad-bot-blimp-damaged.png`**: damaged pose
- **Make it as an edit of #86**, same pose and canvas.
- Leaking: **patched with grey tape** in a few X's, **one screen cracked and fuzzy** (static stripes), the **balloon a bit saggy** (a dented top edge), and a chunky inked puff of air hissing out, joined to a hole. In this phase the leak **pulls you in**.
- Keep both side screens exactly where they were, so the farthest point doesn't change.

**Batch 14 total: 4 files.**

---

## Batch 15: Neon Bazaar grounds and layers (6 files)

**Specs for the four grounds (#89–92):** 1024 × 1536 canvas · 768 × 1152 on screen · ink — · top-down · **solid**. Tile top to bottom; the middle 40% (x 307–717) is a **dark street**, `#14121F`, never lighter.

**Specs for the two mid layers (#93–94):** 1024 × 1536 · 768 × 1152 on screen · ink **3 px** · top-down · **transparent**. Only the outer 20% on each side. The middle is fully see-through. Tile top to bottom.

All four grounds are at night, wet from drizzle: show wetness as long thin reflection **lines** of neon on the ground, never dots. Match for all: `backgrounds/bg-rustfall-night-far.png` (a dark, calm night lane) and `backgrounds/bg-foundry-far.png` (glowing lines kept tight).

**89. `backgrounds/bg-neon-bazaar-far.png`**: ROOFTOP RUN ground (level 1)
- A night-market city seen from above: **flat rooftops** with vents and skylights along both edges, and a **dark street far below** down the middle.
- Rooftops `#3A3352` with lighter top-left edges. **Roof trim lit by cyan and violet neon lines** at about 20–27% in from each side, so the mid layer doesn't hide them.
- The street: dark, with faint low-contrast lane dashes and long wet reflection lines.
- **This ground is also used alone:** behind Neon Bazaar's story scenes, with a dark veil over it. Finish the outer 20% and give it strong light-against-dark contrast.

**90. `backgrounds/bg-neon-bazaar-lanes-far.png`**: MARKET LANES ground (level 2)
- Crowded market lanes from above: **rows of striped stall awnings** (violet-and-white and cyan-and-white) and crates down both edges, painted lane lines, and **puddles with neon reflections as lines**. A dark street in the middle. **No mid layer** on this level.
- **This ground is also the Secret Shop**, tinted warm and dusty brown, with no rain. So give it **strong light-against-dark contrast**: it must still read when tinted.
- Cart Tanks drive up the street in the lane. Keep it quiet there.

**91. `backgrounds/bg-neon-bazaar-plaza-far.png`**: MIDNIGHT MADNESS ground (level 3)
- The big market plaza in a rainstorm: **big diamond-pattern wet tiles**, **giant screens glowing on the plaza edges**, rain ripples everywhere. **No mid layer.**
- The middle stays a dark wet street, so bullets stand out. Rain ripples there are thin, faint, broken arcs.
- The game adds heavy rain and lightning on top.
- Screens show soft static stripes or simple shapes, never words.

**92. `backgrounds/bg-neon-bazaar-towers-far.png`**: BILLBOARD SKY ground (level 4)
- Looking **far down between tall towers**: tower tops with red-and-white aircraft-warning stripes, rooftop billboards and helipads (a plain ring and a cross, no letters), and **the city street, a tiny dark canyon in the middle**.
- Car lights far below are tiny short streaks of white and amber, very dim, never dots.
- A violet glow rising from below at the edges. The game adds a violet glow pulsing there too, so keep yours soft.
- Tower tops at about 20–27% in from each side and further out.

**93. `backgrounds/bg-neon-bazaar-mid.png`**: Neon Bazaar middle layer (Rooftop Run)
- **Building edges and rooftop parapets** hugging both edges, with a **zig-zag neon tube trim** in cyan and violet along their inner edge, and **hanging sign boxes** that show simple pictures (an arrow, a star, a cup), no words.

**94. `backgrounds/bg-neon-bazaar-towers-mid.png`**: BILLBOARD SKY middle layer
- **The tops of skyscrapers** along both edges, with ladders, antenna masts and **big billboard frames**, seen from above.
- Billboard panels show simple pictures (a price tag, an arrow, a soda bottle), no words.

**Batch 15 total: 6 files.**

---

## Batch 16: Neon Bazaar props (14 files)

Specs, placement and rules: see **Props** in "How the game uses these pictures". The four props with **"sign"** in their name get a glow behind them and flicker, so draw their tubes lit on a dark box. **No pink, no dots, no round lamps.**

### Rooftop Run (and Billboard Sky)

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 95 | `props/prop-neon-bazaar-ac-unit.png` | A big air-conditioner box with a round fan grille (fan blades showing, never a dark hole with a ring), dripping a little: two teardrop drips | Box `#8A8AA0` / `#5E5E74`, drips `#BCD0FF` | `prop-foundry-crusher.png` (a machine box from above) |
| 96 | `props/prop-neon-bazaar-water-tank.png` | A round wooden water tank on stilts, seen from above at a slight angle, with metal hoops and a ladder | Wood `#8A5A32` / `#5E3E24`, hoops `#6A7488` | `prop-canyon-scaffold.png` (wood, ladder) |
| 97 | `props/prop-neon-bazaar-antenna.png` | A TV antenna mast with crossbars, seen from above at an angle so its height reads, with a cyan neon tip line. Also used on Billboard Sky. | Steel `#8A94A0` / `#5E686E`, tip `#4FF3FF` | `prop-storm-tower.png` (a mast) |
| 98 | `props/prop-neon-bazaar-sign-arrow.png` | A neon **arrow** sign on a short pole: a bent cyan tube arrow on a dark box. Also used on Midnight Madness. | Box `#1A1530`, tube `#4FF3FF` | `prop-foundry-crusher.png` (the box) |
| 99 | `props/prop-neon-bazaar-sign-soda.png` | A neon sign shaped like a **soda bottle**: a violet tube outline of a bottle, with a little zig-zag label line, on a dark box. Also used on Market Lanes and Billboard Sky. | Box `#1A1530`, tube `#B46CFF` | `prop-foundry-crusher.png` |

### Market Lanes (and Midnight Madness)

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 100 | `props/prop-neon-bazaar-stall.png` | A market stall with a **striped violet-and-white awning** over a counter of fruit-shaped robot parts (a gear-apple, a bolt-banana, a pear-shaped bulb housing) | Awning `#B46CFF` and white, counter `#8A5A32`, parts in lime, amber and cyan | `prop-canyon-minecart.png` (a cart with goods) |
| 101 | `props/prop-neon-bazaar-umbrella.png` | A big **square** stall umbrella seen from above: four triangle panels in cyan and dark blue stripes, wet and shiny, a small knob in the middle. A flat market parasol, not the Umbrella shield. Also used on Midnight Madness. | Cyan `#4FC8E0`, dark blue `#2A2E5A`, white shines | `prop-storm-dish.png` (a round-ish thing from above) |
| 102 | `props/prop-neon-bazaar-crates.png` | A stack of 3 crates stamped with silly **picture** labels: an arrow, a bolt, a fish. No words, no brands. Also in the Secret Shop. | Wood `#A07A4A` / `#6E5030`, stamps `#3A2A20` | `prop-foundry-barrels.png` |
| 103 | `props/prop-neon-bazaar-handcart.png` | A parked handcart full of **glowing jars** (cyan and amber, lids on), two wheels and long handles | Wood `#8A5A32`, jars `#4FF3FF` and `#FFC85A` | `prop-canyon-minecart.png` |
| 104 | `props/prop-neon-bazaar-sign-gear.png` | A neon sign shaped like a **gear**: an amber tube outline of a gear with a violet tube ring in the middle, on a dark box. Also on Midnight Madness and in the Secret Shop. | Box `#1A1530`, tubes `#FFC85A` and `#B46CFF` | `prop-foundry-crusher.png` |
| 105 | `props/prop-neon-bazaar-puddle.png` | A rain puddle with cyan and violet neon reflections as **wobbly lines** (not dots), and one thin ripple ring, broken in two places | Water `#1A1530`, lines `#4FF3FF` and `#B46CFF`, edge `#3A3352` | `prop-storm-heap.png` |

### Midnight Madness

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 106 | `props/prop-neon-bazaar-screen.png` | A giant outdoor screen on two legs, seen from above at an angle, showing violet and cyan static stripes | Frame `#3A3352`, stripes `#4FF3FF` / `#B46CFF` | `prop-storm-fence.png` (a panel on posts) |

### Billboard Sky

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 107 | `props/prop-neon-bazaar-billboard.png` | A rooftop billboard frame seen from above, its panel showing a **giant price tag** as an amber tube outline. The tag's hole is a plain small circle with a string, no rim, no eye. | Frame `#5E5E74`, panel `#1A1530`, tag `#FFC85A` | `prop-storm-fence.png` |
| 108 | `props/prop-neon-bazaar-dish.png` | A satellite dish on a tower top, pointing up and away (its open face toward the top of the canvas) | Dish `#D8DCE4` / `#9AA0AC`, base `#3A3352` | `prop-storm-dish.png` |

**Batch 16 total: 14 files.**

---

## Batch 17: The secret: the OPEN letters and the Secret Shop (6 files)

**The secret.** On Market Lanes, a hidden shop's sign has come loose: its four **neon letters**, O, P, E and N, zip sideways across the top of the screen one at a time. They never shoot, but they're quick and tough for a sign. Scrap all four (in any order) and **The Secret Shop** opens. Before the level, the droid says: "There's a secret shop here. Its sign keeps flying away!"

In the Secret Shop, the heroes find an old receipt: one crown, one very loud speaker, paid for by NUL-1. It has no ground of its own: it's the Market Lanes ground (#90), tinted warm, and the game tints its props warm too.

**The four letters (#109–112) are a set.** Make P, E and N as edits of the O: the same frame, eye and jets, only the letter changes.

**Specs for all four:** 512 × 512 canvas · 96 × 96 on screen · ink **11 px** · top-down · transparent.
- **One big chunky letter of bent cyan neon tube** `#4FF3FF` (white core, ink outline), filling most of a **dark metal sign frame**: a rounded square backplate `#1A1530` with a gunmetal border and the lavender top plane on its upper-left edge, so it reads as one of Null's robots.
- The tube is **at least 36 px thick** on your canvas, so the letter reads at 96 units.
- Plain sign letters with no serifs, centered on the frame.
- A **small ring eye** on the frame's top-right corner.
- **Two small jet pods** at the frame's left and right sides, their nozzles glowing pale cyan inside the outline.
- **Draw each letter upright.** The game now keeps the letters upright as they zip across the screen: it never turns them, so each letter always reads the right way up.
- Never pink, no glow past the tube.
- Match: `enemies/enemy-rustfall-bunker.png` (size and ink) and `enemies/enemy-rustfall-glint.png` (a secret robot kids must spot).

**109. `enemies/enemy-neon-bazaar-letter-o.png`**
- The letter **O**: a tall rounded oval of tube, **taller than it is wide**, so it reads as a letter and never as a big ring eye.

**110. `enemies/enemy-neon-bazaar-letter-p.png`**
- The letter **P**: an edit of #109.

**111. `enemies/enemy-neon-bazaar-letter-e.png`**
- The letter **E**: an edit of #109. Three clear arms.

**112. `enemies/enemy-neon-bazaar-letter-n.png`**
- The letter **N**: an edit of #109. A clear diagonal.

**113. `props/prop-neon-bazaar-shelf.png`**: 512 × 512 · 192 × 192 on screen · ink **5 px** · top-down · transparent
- A dusty old wooden shelf seen from above, with old jars, a teapot and **one tiny crown-shaped box**. The box is a story clue: this is where Null bought his crown.
- Wood `#8A5A32` / `#5E3E24`, dust as pale soft patches with ink edges, the crown box in pale gold `#FFD277`.
- It shows twice as often as the other props here.
- Match: `props/prop-canyon-scaffold.png` (wood).

**114. `props/prop-neon-bazaar-cushion.png`**: 512 × 512 · 192 × 192 on screen · ink **5 px** · top-down · transparent
- A round rug with a cushion on it, and a **sleeping robot cat** curled up on the cushion.
- The cat is asleep, so its eyes are **two little closed curves**. No ring eye.
- Rug in warm amber and violet bands with a fringe, cushion `#B46CFF`, the cat in soft grey `#9A9AB0`.
- Silly and cozy.
- Match: `props/prop-storm-heap.png` (something flat on the ground).

**Batch 17 total: 6 files.**

---

## Batch 18: Neon Bazaar shop parts (4 files)

| Part | Slot | Unlocked by | How it plays |
|---|---|---|---|
| **Umbrella** | Shield Core | Rooftop Run | The biggest shield so far, and the quickest to refill. "Pops open over your ship. Rain or robots, stay dry!" |
| **Neon Noodle** | Nose Cannon | Midnight Madness | Long neon tubes that zap through rows of robots. The hungriest cannon. |
| **Firework Pod** | Wingbot | The Secret Shop | A stronger Rocket Pod: 16 homing fireworks, and it builds more. |

| Part | Family color (plus one shadow tone) |
|---|---|
| Umbrella | neon cyan `#4FF3FF` and violet `#B46CFF` panels, night-blue frame `#2A2350` |
| Neon Noodle | cyan tube `#4FF3FF` with a white core, a night-blue block `#2A2350` with a cyan edge line, a violet band `#B46CFF` |
| Firework Pod | night blue `#2E3A66`, shadow `#1F2848`, rockets white with cyan or violet stripes, pale gold `#FFD277` ribbon |

**115. `icons/icon-shield-umbrella.png`**: 256 × 256 · 96 × 96 (104 in the shop, 64 on results) · ink **5 px** · 3/4 view · transparent
- **Umbrella**: an **open neon umbrella**, tilted at the icon angle. Its canopy has 6 pointed panels, alternating cyan and violet, each edge traced with a lit neon tube.
- A long shaft and a **hooked handle** (a J) at the bottom, and a little tip on top.
- **Raindrops bouncing off** the canopy: three or four teardrops in pale blue-white `#BCD0FF`, never round dots.
- A soft glow, kept right at the tubes.
- Silhouette when locked: a pointed canopy on a stick with a J hook. Nothing else in the shop has that shape.
- **It must look nothing like Bubble Wrap (#74)**: tall and pointed with a handle, where Bubble Wrap is a squat, bumpy dome on a base. See Decisions.
- Match: `icons/icon-power-turbo-kettle.png` (a funny everyday object as a part: angle and ink).

**116. `icons/icon-nose-neon-noodle.png`**: 256 × 256 · 96 × 96 (104 in the shop, 64 on results) · ink **5 px** · 3/4 view · transparent
- **Neon Noodle**: a long gun on a chunky night-blue block (with a cyan edge line), barrel pointing up and to the right like your other Nose Cannon icons.
- A **slim dark barrel** with a **cyan neon tube coiled around it like a noodle**, 4–5 loops.
- A short **violet neon band** just behind the muzzle. The muzzle itself glints white-cyan.
- Silhouette when locked: a long barrel with a bumpy coil.
- Match: `icons/icon-nose-bolt-driver.png`.

**117. `ships/mount-nose-neon-noodle.png`**: 256 × 256 · 40 × 40 (80 in the Hangar) · ink **13 px** · top-down, faces UP · transparent
- The Neon Noodle bolted on the nose, seen from above: **a slim barrel pointing UP**, wrapped in a coil of cyan neon tube.
- The **muzzle on the nose-tip line** (x 128, y ≈ 56–64), glowing white-cyan, with a violet band ring just behind it. (An older `ASSETS.md` said "a violet glowing muzzle"; see Decisions.)
- A small night-blue clamp block just below the center.
- At higher power it fires up to four tubes side by side. The game handles that; the mount stays one barrel.
- Keep it inside about x 65–190, y 45–200.
- Match: `ships/mount-nose-bolt-driver.png`.

**118. `ships/wing-firework-pod.png`**: 256 × 256 · 48 × 48 on screen (104 as its shop icon) · ink **11 px** · top-down, faces UP · transparent
- **Firework Pod**: a little launcher drone with a **bundle of 4–5 fat firework rockets** on its back, noses up, fanned out a little like a bouquet and tied in the middle with a pale gold ribbon bow.
- Rockets in white with cyan or violet stripes, with pointed caps. Body in night blue with a cyan trim line, two short stubby wings, a glowing white-cyan nozzle at the bottom center.
- **Different from the Rocket Pod** (grey, with a neat row of three rockets): a round night-blue body, a tied bouquet of striped rockets.
- Left-right symmetric.
- Match: `ships/wing-rocket-pod.png`.

**Batch 18 total: 4 files.**

---

## Batch 19: Redo: the Neon Bazaar planet (1 file)

The Neon Bazaar planet on the galaxy map (brief 07, #57) was drawn for an older plan: an asteroid market with amber signs and one pink sign. The world is now a **rainy night-market city of rooftops and flickering cyan and violet neon signs**, and pink is only for enemy shots. Please redraw it, as a planet that sits with the others.

The galaxy map rules from brief 07 still stand. Worlds you can't reach yet show the same picture darkened to a flat dark purple with "???" on top, so the outline alone must say "Neon Bazaar".

**119. `map/planet-neon-bazaar.png`** (redo): 512 × 512 · 140 × 140 on screen · ink **7 px** · 3/4 view · transparent
- **A ball this time**, like Verdance, Coral Deep and Frostline: about 300 px across, centered (from 106 to 406). Light from the top-left. Flat cel shading: a base tone, a shadow crescent at the lower right, a small highlight at the upper left. No haze or glow outside the ink.
- **The ball is a city at night:** dark rooftop blocks `#3A3352` on a night base `#1A1530`, with the streets between them glowing as thin cyan and violet neon lines, and a few striped stall awnings. A few short, slanted rain streaks in pale blue-white `#BCD0FF` across the ball, inside the outline.
- **Signature feature (reaches the padding):** a little **skyline of 4–5 tall, flat-topped towers** standing up from the upper-left of the ball, in stepped heights, the tallest reaching the top padding (y 51). Give them antennas and lit window lines. Then **one big neon arrow sign** on a short mast, jutting out of the right side of the ball and pointing right, reaching the right padding (x 461). Draw it as a cyan tube arrow on a dark board.
- The silhouette must not look like the others: Verdance has round treetops on top, Coral Deep has branching antlers at the upper left and lower right, and Frostline has crystals at the lower left. The square tower tops and the arrow are the giveaway.
- **Keep the top-right corner empty** (x above 400, y below 110). The game pins a gold star there when a world is finished.
- Nothing below the bottom padding (y 461): the world name sits right under the planet.
- **Silhouette test:** fill it solid black at 140 px. You should still say "the city with the arrow".
- Colors: world accent neon cyan `#4FD8E8` as the main glow, with neon cyan `#4FF3FF`, violet `#B46CFF` and a touch of amber `#FFC85A`. **No pink anywhere.** Neon as tubes and lines only, never dots or round lamps. Signs show shapes, no words.
- Match: `map/planet-verdance.png` and `map/planet-coral-deep.png` (the ball size, ink and shading).

**Batch 19 total: 1 file.**

---

## Decisions we made for you

Questions we found while writing this brief, already answered so you never have to stop and ask.

1. **One order, three worlds, 119 files** (118 new, 1 redo). Work world by world, in batch order. It's fine to send one world at a time.
2. **No sounds.** `ASSETS.md` lists songs for these worlds, but says sounds aren't for you.
3. **No new story art, portraits or hulls.** Each world's story uses your existing portraits over its level 1 ground.
4. **Phone screens need nothing extra.** The grounds and mid layers already repeat top to bottom, so a taller screen just shows more of them.
5. **Pink is only enemy shots, in every world.** Flowers are white, corals orange, purple, teal and yellow, pearls cream, neon cyan, violet and amber.
6. **The Neon Bazaar shield is now the Umbrella** (`icon-shield-umbrella`). It was renamed. **Bubble Wrap** (`icon-shield-bubble-wrap`) stays in Coral Deep. They must look nothing alike: the Umbrella is tall and pointed with a J handle, cyan and violet; Bubble Wrap is a squat, bumpy dome on the shield base, clear aqua, no handle, no violet. The square market umbrella prop (#101) is a third, flat thing.
7. **Shop icons show at 104 units** (64 on the results screen), and locked ones are a dark silhouette. The Wingbot picture is also its shop icon.
8. **The new shop parts follow the existing families.** Shields are a dome on the riveted base (except the Umbrella, which is its own joke). Tail guns sit on the round puck of the Back Blaster icon. Nose Cannons sit on a chunky block.
9. **Bee yellow is pale gold `#FFD277`**, not amber: Wingbots never use the hull amber.
10. **Violet on player gear is neon accents only** (the Umbrella's panels, the Neon Noodle's band, the fireworks' stripes). Never violet or lavender plating, never a ring eye.
11. **The Neon Noodle's muzzle glows white-cyan, with a violet band behind it.** An older `ASSETS.md` said "a violet glowing muzzle", but every gun's muzzle glints cyan, and a round violet glow could read as Null's eye.
12. **Turrets have no ring eye.** The body has it, low between the socket and the front. The socket sits on the exact canvas center.
13. **Robots that swing to face their flight** have an obvious front at the bottom and no painted speed lines. The Rush Courier's "speed streaks" become two short stripes on its body.
14. **The Cubelet tumbles sideways tipped on its side.** Keep it a simple cube that looks fine at any tilt. It never fires; one hit scraps it.
15. **The Puffer Bot is lit evenly.** The game doesn't spin it, but turns it when it crosses the screen, and its pop ring goes out in every direction.
16. **The Periscope Peeker faces UP and is lit from the top-left.** An older `ASSETS.md` said "any angle", but the game never turns or spins it: it rises up the screen exactly as drawn.
17. **The Seed Snatcher faces UP** too. It and the Peeker are the only robots that do.
18. **The four letters are drawn upright, and the game keeps them upright.** It never turns them as they cross the screen, so draw them the right way up. The O is taller than it is wide, so it never looks like a ring eye.
19. **The Sign Spinner's sign lies left to right** across the canvas. Its shots fly out along the sign, from both ends.
20. **Text: only four exceptions.** The letters O, P, E and N, the "999" on the Mega Register and the "%" on the Price Tag. Everything else uses pictures: crate stamps, signs, billboards, screens, helipads.
21. **One ring eye per robot.** The placeholder Stacker Crab has two: draw one.
22. **Boss gun spots are exact** (copied from the code). The farthest point is the same in every pose: the Logger Walker's left saw, the Tide Dredger's floats and the Ad-Bot Blimp's side screens never change, and new things (sawdust, spray, speakers) stay inside.
23. **Octo-Mop has six mops and two squirt nozzles.** An older `ASSETS.md` said eight mop heads and "gun ports low on the body", but the code fires its aimed shots from the two lower arm tips (96, 439) and (416, 439), and its phase 2 spread from just under the head (256, 379).
24. **The Logger Walker has a chipper chute** low in the middle at (512, 855). Phase 3 fires from there.
25. **The Ad-Bot Blimp's gondola pokes out from under the front of the balloon**, so you can see it from above.
26. **Whirlpools, wind and sound blasts are in your art.** The game moves the player for "pull" and "push" fights but draws no effect, so the Octo-Mop's swirl, the Dredger's whirlpool and the Blimp's sound rings tell the kid what's happening.
27. **The Mower has a grass-catcher bag**, not a patch of striped lawn behind it. The picture moves over the ground, so a lawn patch would slide around.
28. **Ground features sit 20–27% in from each side**, just inside the mid layers (22–28% on the Kelp Forest). The Cube Factory's sap channels move in from "the very edges" (an older `ASSETS.md`), where the factory walls would hide them.
29. **Grounds used alone** need finished edges and strong contrast: Canopy Run (story), Glow Reef (story, and the Pearl Grotto tinted purple), Rooftop Run (story), Market Lanes (the Secret Shop tinted warm).
30. **Shipwreck Shoals has a channel of deeper water down the middle**, dusky blue-grey `#5E6E78`. An older `ASSETS.md` said "slightly darker sand", but pale sand would hide the bullets.
31. **The Hedge Maze's mowed stripes run top to bottom** and stay low contrast, so they don't flicker as the ground scrolls.
32. **Warning beacons put their red dome on the exact canvas center**, where the game lays its blinking light (`prop-verdance-warning` and `prop-coral-deep-warning-buoy`).
33. **Neon signs are drawn lit.** The game adds the glow (in a random neon color) and the flicker, so don't paint a big halo.
34. **No prop has a ring eye or Null's colors.** Pools have lumpy foam rims, tube corals glow inside, the billboard's price tag has a plain hole, the sleeping cat has closed eyes.
35. **Mist, spray, steam, splashes and bubbles are opaque inked comic shapes**, joined to what makes them. No soft haze, no loose round blobs.
36. **Sea creatures and plants are scenery.** No faces on the starfish, nothing gets hurt.
37. **The Neon Bazaar planet is redone.** The one you delivered was drawn for the old plan (an asteroid market with amber and pink signs). The world is now a rainy night-market city in cyan and violet, and pink is only for enemy shots. It goes in the Neon Bazaar ZIP.

---

## Before you send

- [ ] **119 files**: 39 Verdance, 38 Coral Deep, 42 Neon Bazaar (including the planet redo). Tick them off in the checklist below.
- [ ] **Filenames exact:** all lowercase, hyphens, `.png`, exactly the name after the last `/` in the checklist (for example `enemy-verdance-snipper.png`). No `-final`, no `(1)`, no spaces, no extra words.
- [ ] **Sizes:** the canvas exactly as listed. Square sprites may be 1024 × 1024 instead (then multiply every px number in this brief by 1024 ÷ the listed width). Each boss set's poses all at the same size. Grounds and mid layers exactly 1024 × 1536.
- [ ] **Transparency:** real alpha wherever Alpha says "yes", with all four corners fully see-through. No checkerboard, no white fringe or halo. The 13 grounds have no transparency at all.
- [ ] **Padding:** about 10% empty on every side of each sprite, and the object reaches it on its longest side. In each boss set and in the letter set, the farthest point is the same in every picture.
- [ ] **Facing:** mounts and Wingbots face UP (tail mounts' muzzles point down). Robots and bosses face DOWN, except the **Seed Snatcher and Periscope Peeker (UP)** and the **letters (upright)**. "Any angle" pictures (the three turrets, the Puffer Bot, the Sign Spinner) are round and evenly lit. Shop icons and the planet are 3/4 view.
- [ ] **Fixed spots:** turret sockets on the center, boss gun spots as listed, warning domes on the center, the Neon Noodle muzzle on the nose-tip line (y ≈ 64), tail mounts inside the Back Blaster's footprint, the planet's top-right corner empty.
- [ ] **Light from the top-left**, no cast shadows, glows kept tight.
- [ ] **Ink** at the width listed for each file, in `#211A2B`, as the outermost edge.
- [ ] **Colors:** robots gunmetal + lavender top plane + one ring eye. Player gear never amber, never Null's colors. Props never ring eyes or Null's colors. **Pink nowhere in this order.** Neon as lines only.
- [ ] **Tiling:** the 13 grounds and 8 mid layers repeat top to bottom with no seam (stack two copies to check). The middle 40% stays calm. Mid layers stay inside their outer 20% (22% for the kelp).
- [ ] **Squint test:** every robot, shop icon and Wingbot reads as a solid black shape at game size. Umbrella and Bubble Wrap look nothing alike.
- [ ] **No text** except O, P, E, N, "999" and "%".
- [ ] **Original and kid-friendly:** no famous look-alikes, only Null's robots as enemies, nothing scary.
- [ ] **One file per picture.** No sprite sheets as the delivery.

**How to package it:**
1. One ZIP per world: `spark-runners-art-10-verdance.zip`, `spark-runners-art-10-coral-deep.zip`, `spark-runners-art-10-neon-bazaar.zip`. All PNGs at the top level of each ZIP, **no folders inside**. Our prep script reads each file name and finds the right folder by itself. It skips anything inside a folder.
2. With each ZIP, one preview PDF (or PNG contact sheets) showing each batch at game size on a dark background, next to the reference picture it matches. Please include:
   - the robots as solid black silhouettes, next to the Rustfall robots,
   - each boss set side by side on the same grid,
   - each ground with its mid layer on top, as two stacked copies (so we can see the seam), plus Glow Reef tinted purple and Market Lanes tinted warm brown,
   - each shop icon at 104 and at 64, and as a dark silhouette. Put the Umbrella next to Bubble Wrap.
   - the four letters upright, side by side, spelling OPEN,
   - the new Neon Bazaar planet at 140 px, in color and darkened to flat purple, next to the other planets.
3. If one reply can't hold a whole world, send its batches in order, each as `spark-runners-art-10-batch-N.zip`, with the same rules.

---

## Checklist: every file in this order

| # | ☐ | World | File | Canvas | On screen | Ink | View | Alpha | Batch |
|---|---|---|---|---|---|---|---|---|---|
| 1 | ☐ | Verdance | `enemies/enemy-verdance-snipper.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | 1 |
| 2 | ☐ | Verdance | `enemies/enemy-verdance-blower.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | 1 |
| 3 | ☐ | Verdance | `enemies/enemy-verdance-mower.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | 1 |
| 4 | ☐ | Verdance | `enemies/enemy-verdance-mower-turret.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | 1 |
| 5 | ☐ | Verdance | `enemies/enemy-verdance-trimmer.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | 1 |
| 6 | ☐ | Verdance | `enemies/enemy-verdance-cube.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | 1 |
| 7 | ☐ | Verdance | `enemies/enemy-verdance-cubelet.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | 1 |
| 8 | ☐ | Verdance | `bosses/miniboss-verdance-big-snip.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | 2 |
| 9 | ☐ | Verdance | `bosses/boss-verdance-logger-walker.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 2 |
| 10 | ☐ | Verdance | `bosses/boss-verdance-logger-walker-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 2 |
| 11 | ☐ | Verdance | `bosses/boss-verdance-logger-walker-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 2 |
| 12 | ☐ | Verdance | `backgrounds/bg-verdance-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 3 |
| 13 | ☐ | Verdance | `backgrounds/bg-verdance-falls-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 3 |
| 14 | ☐ | Verdance | `backgrounds/bg-verdance-maze-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 3 |
| 15 | ☐ | Verdance | `backgrounds/bg-verdance-factory-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 3 |
| 16 | ☐ | Verdance | `backgrounds/bg-verdance-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | 3 |
| 17 | ☐ | Verdance | `backgrounds/bg-verdance-falls-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | 3 |
| 18 | ☐ | Verdance | `backgrounds/bg-verdance-factory-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | 3 |
| 19 | ☐ | Verdance | `props/prop-verdance-giant-leaf.png` | 512×512 | 192×192 | 5 px | top-down | yes | 4 |
| 20 | ☐ | Verdance | `props/prop-verdance-mushrooms.png` | 512×512 | 192×192 | 5 px | top-down | yes | 4 |
| 21 | ☐ | Verdance | `props/prop-verdance-cube-tree.png` | 512×512 | 192×192 | 5 px | top-down | yes | 4 |
| 22 | ☐ | Verdance | `props/prop-verdance-fern.png` | 512×512 | 192×192 | 5 px | top-down | yes | 4 |
| 23 | ☐ | Verdance | `props/prop-verdance-log.png` | 512×512 | 192×192 | 5 px | top-down | yes | 4 |
| 24 | ☐ | Verdance | `props/prop-verdance-rock.png` | 512×512 | 192×192 | 5 px | top-down | yes | 4 |
| 25 | ☐ | Verdance | `props/prop-verdance-lily.png` | 512×512 | 192×192 | 5 px | top-down | yes | 4 |
| 26 | ☐ | Verdance | `props/prop-verdance-pool.png` | 512×512 | 192×192 | 5 px | top-down | yes | 4 |
| 27 | ☐ | Verdance | `props/prop-verdance-cube-bush.png` | 512×512 | 192×192 | 5 px | top-down | yes | 4 |
| 28 | ☐ | Verdance | `props/prop-verdance-clippings.png` | 512×512 | 192×192 | 5 px | top-down | yes | 4 |
| 29 | ☐ | Verdance | `props/prop-verdance-sign.png` | 512×512 | 192×192 | 5 px | top-down | yes | 4 |
| 30 | ☐ | Verdance | `props/prop-verdance-crate.png` | 512×512 | 192×192 | 5 px | top-down | yes | 4 |
| 31 | ☐ | Verdance | `props/prop-verdance-saw.png` | 512×512 | 192×192 | 5 px | top-down | yes | 4 |
| 32 | ☐ | Verdance | `props/prop-verdance-warning.png` | 512×512 | 192×192 | 5 px | top-down | yes | 4 |
| 33 | ☐ | Verdance | `enemies/enemy-verdance-snatcher.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 5 |
| 34 | ☐ | Verdance | `backgrounds/bg-verdance-grotto-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 5 |
| 35 | ☐ | Verdance | `props/prop-verdance-glowcap.png` | 512×512 | 192×192 | 5 px | top-down | yes | 5 |
| 36 | ☐ | Verdance | `icons/icon-tail-seed-spitter.png` | 256×256 | 96×96 (104 in the shop) | 5 px | 3/4 view | yes | 6 |
| 37 | ☐ | Verdance | `ships/mount-tail-seed-spitter.png` | 256×256 | 36×36 | 14 px | top-down, faces UP | yes | 6 |
| 38 | ☐ | Verdance | `icons/icon-shield-bark-shield.png` | 256×256 | 96×96 (104 in the shop) | 5 px | 3/4 view | yes | 6 |
| 39 | ☐ | Verdance | `ships/wing-bumble-bot.png` | 256×256 | 48×48 (104 as icon) | 11 px | top-down, faces UP | yes | 6 |
| 40 | ☐ | Coral Deep | `enemies/enemy-coral-deep-buffer.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | 7 |
| 41 | ☐ | Coral Deep | `enemies/enemy-coral-deep-rowbot.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | 7 |
| 42 | ☐ | Coral Deep | `enemies/enemy-coral-deep-jelly.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | 7 |
| 43 | ☐ | Coral Deep | `enemies/enemy-coral-deep-puffer.png` | 512×512 | 96×96 | 11 px | top-down, any angle | yes | 7 |
| 44 | ☐ | Coral Deep | `enemies/enemy-coral-deep-sub.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | 7 |
| 45 | ☐ | Coral Deep | `enemies/enemy-coral-deep-sub-turret.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | 7 |
| 46 | ☐ | Coral Deep | `enemies/enemy-coral-deep-crab.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | 7 |
| 47 | ☐ | Coral Deep | `bosses/miniboss-coral-deep-octo-mop.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | 8 |
| 48 | ☐ | Coral Deep | `bosses/boss-coral-deep-tide-dredger.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 8 |
| 49 | ☐ | Coral Deep | `bosses/boss-coral-deep-tide-dredger-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 8 |
| 50 | ☐ | Coral Deep | `bosses/boss-coral-deep-tide-dredger-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 8 |
| 51 | ☐ | Coral Deep | `backgrounds/bg-coral-deep-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 9 |
| 52 | ☐ | Coral Deep | `backgrounds/bg-coral-deep-kelp-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 9 |
| 53 | ☐ | Coral Deep | `backgrounds/bg-coral-deep-wreck-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 9 |
| 54 | ☐ | Coral Deep | `backgrounds/bg-coral-deep-vents-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 9 |
| 55 | ☐ | Coral Deep | `backgrounds/bg-coral-deep-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | 9 |
| 56 | ☐ | Coral Deep | `backgrounds/bg-coral-deep-kelp-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | 9 |
| 57 | ☐ | Coral Deep | `backgrounds/bg-coral-deep-trench-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | 9 |
| 58 | ☐ | Coral Deep | `props/prop-coral-deep-brain-coral.png` | 512×512 | 192×192 | 5 px | top-down | yes | 10 |
| 59 | ☐ | Coral Deep | `props/prop-coral-deep-fan-coral.png` | 512×512 | 192×192 | 5 px | top-down | yes | 10 |
| 60 | ☐ | Coral Deep | `props/prop-coral-deep-tube-coral.png` | 512×512 | 192×192 | 5 px | top-down | yes | 10 |
| 61 | ☐ | Coral Deep | `props/prop-coral-deep-shell.png` | 512×512 | 192×192 | 5 px | top-down | yes | 10 |
| 62 | ☐ | Coral Deep | `props/prop-coral-deep-starfish.png` | 512×512 | 192×192 | 5 px | top-down | yes | 10 |
| 63 | ☐ | Coral Deep | `props/prop-coral-deep-kelp.png` | 512×512 | 192×192 | 5 px | top-down | yes | 10 |
| 64 | ☐ | Coral Deep | `props/prop-coral-deep-pebbles.png` | 512×512 | 192×192 | 5 px | top-down | yes | 10 |
| 65 | ☐ | Coral Deep | `props/prop-coral-deep-wreck.png` | 512×512 | 192×192 | 5 px | top-down | yes | 10 |
| 66 | ☐ | Coral Deep | `props/prop-coral-deep-barrel.png` | 512×512 | 192×192 | 5 px | top-down | yes | 10 |
| 67 | ☐ | Coral Deep | `props/prop-coral-deep-chest.png` | 512×512 | 192×192 | 5 px | top-down | yes | 10 |
| 68 | ☐ | Coral Deep | `props/prop-coral-deep-anchor.png` | 512×512 | 192×192 | 5 px | top-down | yes | 10 |
| 69 | ☐ | Coral Deep | `props/prop-coral-deep-vent.png` | 512×512 | 192×192 | 5 px | top-down | yes | 10 |
| 70 | ☐ | Coral Deep | `props/prop-coral-deep-pipe.png` | 512×512 | 192×192 | 5 px | top-down | yes | 10 |
| 71 | ☐ | Coral Deep | `props/prop-coral-deep-warning-buoy.png` | 512×512 | 192×192 | 5 px | top-down | yes | 10 |
| 72 | ☐ | Coral Deep | `enemies/enemy-coral-deep-peeker.png` | 256×256 | 64×64 | 8 px | top-down, faces UP | yes | 11 |
| 73 | ☐ | Coral Deep | `props/prop-coral-deep-pearl.png` | 512×512 | 192×192 | 5 px | top-down | yes | 11 |
| 74 | ☐ | Coral Deep | `icons/icon-shield-bubble-wrap.png` | 256×256 | 96×96 (104 in the shop) | 5 px | 3/4 view | yes | 12 |
| 75 | ☐ | Coral Deep | `icons/icon-tail-back-splash.png` | 256×256 | 96×96 (104 in the shop) | 5 px | 3/4 view | yes | 12 |
| 76 | ☐ | Coral Deep | `ships/mount-tail-back-splash.png` | 256×256 | 36×36 | 14 px | top-down, faces UP | yes | 12 |
| 77 | ☐ | Coral Deep | `ships/wing-torpedo-pup.png` | 256×256 | 48×48 (104 as icon) | 11 px | top-down, faces UP | yes | 12 |
| 78 | ☐ | Neon Bazaar | `enemies/enemy-neon-bazaar-tag.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | 13 |
| 79 | ☐ | Neon Bazaar | `enemies/enemy-neon-bazaar-courier.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | 13 |
| 80 | ☐ | Neon Bazaar | `enemies/enemy-neon-bazaar-cart.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | 13 |
| 81 | ☐ | Neon Bazaar | `enemies/enemy-neon-bazaar-cart-turret.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | 13 |
| 82 | ☐ | Neon Bazaar | `enemies/enemy-neon-bazaar-spinner.png` | 512×512 | 96×96 | 11 px | top-down, any angle | yes | 13 |
| 83 | ☐ | Neon Bazaar | `enemies/enemy-neon-bazaar-vendor.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | 13 |
| 84 | ☐ | Neon Bazaar | `enemies/enemy-neon-bazaar-auctioneer.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | 13 |
| 85 | ☐ | Neon Bazaar | `bosses/miniboss-neon-bazaar-mega-register.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | 14 |
| 86 | ☐ | Neon Bazaar | `bosses/boss-neon-bazaar-ad-bot-blimp.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 14 |
| 87 | ☐ | Neon Bazaar | `bosses/boss-neon-bazaar-ad-bot-blimp-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 14 |
| 88 | ☐ | Neon Bazaar | `bosses/boss-neon-bazaar-ad-bot-blimp-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 14 |
| 89 | ☐ | Neon Bazaar | `backgrounds/bg-neon-bazaar-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 15 |
| 90 | ☐ | Neon Bazaar | `backgrounds/bg-neon-bazaar-lanes-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 15 |
| 91 | ☐ | Neon Bazaar | `backgrounds/bg-neon-bazaar-plaza-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 15 |
| 92 | ☐ | Neon Bazaar | `backgrounds/bg-neon-bazaar-towers-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 15 |
| 93 | ☐ | Neon Bazaar | `backgrounds/bg-neon-bazaar-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | 15 |
| 94 | ☐ | Neon Bazaar | `backgrounds/bg-neon-bazaar-towers-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | 15 |
| 95 | ☐ | Neon Bazaar | `props/prop-neon-bazaar-ac-unit.png` | 512×512 | 192×192 | 5 px | top-down | yes | 16 |
| 96 | ☐ | Neon Bazaar | `props/prop-neon-bazaar-water-tank.png` | 512×512 | 192×192 | 5 px | top-down | yes | 16 |
| 97 | ☐ | Neon Bazaar | `props/prop-neon-bazaar-antenna.png` | 512×512 | 192×192 | 5 px | top-down | yes | 16 |
| 98 | ☐ | Neon Bazaar | `props/prop-neon-bazaar-sign-arrow.png` | 512×512 | 192×192 | 5 px | top-down | yes | 16 |
| 99 | ☐ | Neon Bazaar | `props/prop-neon-bazaar-sign-soda.png` | 512×512 | 192×192 | 5 px | top-down | yes | 16 |
| 100 | ☐ | Neon Bazaar | `props/prop-neon-bazaar-stall.png` | 512×512 | 192×192 | 5 px | top-down | yes | 16 |
| 101 | ☐ | Neon Bazaar | `props/prop-neon-bazaar-umbrella.png` | 512×512 | 192×192 | 5 px | top-down | yes | 16 |
| 102 | ☐ | Neon Bazaar | `props/prop-neon-bazaar-crates.png` | 512×512 | 192×192 | 5 px | top-down | yes | 16 |
| 103 | ☐ | Neon Bazaar | `props/prop-neon-bazaar-handcart.png` | 512×512 | 192×192 | 5 px | top-down | yes | 16 |
| 104 | ☐ | Neon Bazaar | `props/prop-neon-bazaar-sign-gear.png` | 512×512 | 192×192 | 5 px | top-down | yes | 16 |
| 105 | ☐ | Neon Bazaar | `props/prop-neon-bazaar-puddle.png` | 512×512 | 192×192 | 5 px | top-down | yes | 16 |
| 106 | ☐ | Neon Bazaar | `props/prop-neon-bazaar-screen.png` | 512×512 | 192×192 | 5 px | top-down | yes | 16 |
| 107 | ☐ | Neon Bazaar | `props/prop-neon-bazaar-billboard.png` | 512×512 | 192×192 | 5 px | top-down | yes | 16 |
| 108 | ☐ | Neon Bazaar | `props/prop-neon-bazaar-dish.png` | 512×512 | 192×192 | 5 px | top-down | yes | 16 |
| 109 | ☐ | Neon Bazaar | `enemies/enemy-neon-bazaar-letter-o.png` | 512×512 | 96×96 | 11 px | top-down, upright | yes | 17 |
| 110 | ☐ | Neon Bazaar | `enemies/enemy-neon-bazaar-letter-p.png` | 512×512 | 96×96 | 11 px | top-down, upright | yes | 17 |
| 111 | ☐ | Neon Bazaar | `enemies/enemy-neon-bazaar-letter-e.png` | 512×512 | 96×96 | 11 px | top-down, upright | yes | 17 |
| 112 | ☐ | Neon Bazaar | `enemies/enemy-neon-bazaar-letter-n.png` | 512×512 | 96×96 | 11 px | top-down, upright | yes | 17 |
| 113 | ☐ | Neon Bazaar | `props/prop-neon-bazaar-shelf.png` | 512×512 | 192×192 | 5 px | top-down | yes | 17 |
| 114 | ☐ | Neon Bazaar | `props/prop-neon-bazaar-cushion.png` | 512×512 | 192×192 | 5 px | top-down | yes | 17 |
| 115 | ☐ | Neon Bazaar | `icons/icon-shield-umbrella.png` | 256×256 | 96×96 (104 in the shop) | 5 px | 3/4 view | yes | 18 |
| 116 | ☐ | Neon Bazaar | `icons/icon-nose-neon-noodle.png` | 256×256 | 96×96 (104 in the shop) | 5 px | 3/4 view | yes | 18 |
| 117 | ☐ | Neon Bazaar | `ships/mount-nose-neon-noodle.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | 18 |
| 118 | ☐ | Neon Bazaar | `ships/wing-firework-pod.png` | 256×256 | 48×48 (104 as icon) | 11 px | top-down, faces UP | yes | 18 |
| 119 | ☐ | Neon Bazaar | `map/planet-neon-bazaar.png` (redo) | 512×512 | 140×140 | 7 px | 3/4 view | yes | 19 |

**Totals:** Verdance: 39. Coral Deep: 38. Neon Bazaar: 42 (41 new and the planet redo). **All together: 119.**

**Coming next:** the finale (Null Citadel, the Junk Dimension, Supernova and the Far Rift) is being built right now. It gets its own order, brief 11.
