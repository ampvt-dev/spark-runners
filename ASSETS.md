# Spark Runners: Asset List

> **Generated file.** Don't edit by hand. It is made from `src/data/assets.ts` by `npm run assets`.
> ✅ means the file is already in `public/assets/`.

This is the handoff between the programmer (Claude Code) and the designer (ChatGPT).
Every picture the game needs is listed here with its exact filename and size.

## Progress

| Priority | Designer files | Delivered |
|---|---|---|
| 1 | 40 | 40 |
| 2 | 106 | 106 |
| 3 | 25 | 25 |
| 4 | 297 | 289 |
| 5 | 42 | 42 |

## Rules for every picture

**Style.** "Junkyard Comic", as approved in Design Review 01. Read `design/feedback-01.md` for the changes.

**Format.**
- PNG, sRGB.
- Real transparency wherever the Alpha column says yes: no checkerboard drawn in, no white fringe, no background.

**Canvas.**
- Sprites sit on a square canvas, centered, with about 10% empty padding on every side.
- The object should reach the padding on its longest side.
- For the hero ship, the **pod** is at the exact center, because that is where the hitbox goes.

**Size.**
- Deliver the size listed.
- Close is OK, and so is 1024×1024 for anything square. A prep script trims, pads and resizes.
- Draw details to suit the **On screen** size: a 64-unit robot is tiny, so a bold silhouette matters more than rivets.

**Facing.**
- The player ship and Wingbots face **up** the screen.
- Null's robots and bosses face **down**, toward the player.
- "Any angle" means the code spins it, so make it round and evenly lit.
- The code never flips or rotates the other sprites.

**Light and shadow.**
- Light always comes from the **top-left**.
- No cast shadows on sprites (the code adds drop shadows). Ground targets may have a soft contact shadow right under them: the code adds none.
- Keep glows tight.

**Ink.**
- The outline is 2 px *on screen*, or 3 px for bosses and mini-bosses.
- The **Ink** column gives that width in pixels on the delivered picture.
- If you work at 1024 px instead, multiply by 1024 ÷ the delivered width.

**Sets that must line up.** These must share the same canvas, center and footprint:
- Hull looks 1–4.
- Boss poses (base / attack / damaged).

Make the later images as edits of the first one.

**Hull paint.**
- Main panels use enamel #F6A436 plus one flat shadow tone only. No gradients.
- The game repaints those two tones for paint jobs. Don't use them anywhere else (lights, trim, stripes).
- Patches, canopy, guns and engines use other colors, not orange or strong yellow. They keep their colors under any paint.
- Keep the middle of each wing simple: stickers go there.

**Robots.**
- Gunmetal #66557F with a light top plane #B3A3D3 on the upper-left faces, so they show up on dark lanes.
- One ring eye, #C59BF0.

**Shots.**
- Player shots: white core, cyan #43EDFF.
- Enemy shots: white-hot center, pink #FF9FBD fill, #FF428D rim.
- Both get a thin dark #211A2B outer ring.

**Backgrounds.**
- The far layer is 1024×1536 and **must tile top-to-bottom**.
- Keep the center lane dark and low-detail; bright color only near the edges.
- Some levels add a mid layer: 1024×1536, see-through, tiling top-to-bottom, covering only the outer edges (its middle is fully transparent).
- Props are separate transparent pictures that the game scatters along the edges.

**Animation.** None needed. The code does bobbing, tilting, flashing, flame flicker and explosions (from the debris pieces).

**Filenames.** Use them exactly as listed, all lowercase. Paths below are inside `public/assets/` (the app icon goes in `public/pwa/`).

**Palette.**

| Name | Hex |
|---|---|
| outline | #211A2B |
| heroEnamel | #F6A436 |
| heroPatch | #E46A53 |
| canopy | #2C8C89 |
| nullGunmetal | #66557F |
| nullGunmetalLight | #B3A3D3 |
| nullRingEye | #C59BF0 |
| playerShot | #43EDFF |
| enemyShotFill | #FF9FBD |
| enemyShotRim | #FF428D |
| rustfallLane | #794638 |
| supernovaGold | #FFD277 |
| accent: rustfall | #C78458 |
| accent: frostline | #A1C7EF |
| accent: verdance | #85BE6A |
| accent: coral-deep | #49B4A7 |
| accent: neon-bazaar | #4FD8E8 |
| accent: null-citadel | #AF92EC |
| accent: junk-dimension | #B1A565 |
| accent: far-rift | #8897FF |

## Priority 1: first playable (M1–M2). Make these first, top to bottom.

### Player ship

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-scrapper-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Starter hull, LOOK 1 "Junk": a clear little starfighter (tapered nose, teal canopy, two wings, engine at the bottom center) told in scrap: patches, tape, one odd-colored wing panel. No flame. |
| ✅ | `fx/fx-thruster.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Thruster flame pointing DOWN: white-cyan core, amber edge. The game flickers and stretches it behind every ship. |

### Rustfall robots

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-rustfall-drone.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Null Drone (from your concept). The basic robot: flies down, fires single pink discs. Symmetric, angular, one ring eye. |
| ✅ | `enemies/enemy-rustfall-swooper.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Swooper. Flies in V formations and swoops in curves. Arrowhead body, point facing down. |
| ✅ | `enemies/enemy-rustfall-crawler.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Crawler. Tank-tread ground robot riding the dunes. Body only: its gun is the separate turret below. |
| ✅ | `enemies/enemy-rustfall-crawler-turret.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Crawler turret: round dome with one short barrel pointing DOWN. The game rotates it to aim at the player. |
| ✅ | `enemies/enemy-rustfall-sawbot.png` | 512×512 | 96×96 | 11 px | top-down, any angle | yes | Sawbot. Spinning buzz-saw robot that zig-zags and fires rings of discs. Must look right at any angle. |
| ✅ | `enemies/enemy-rustfall-hauler.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Hauler. Big, slow, armored cargo robot. Fires 3-shot spreads and drops lots of scrap. |

### Rustfall background

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-rustfall-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | Rustfall ground (far layer). Dark clay #794638 center lane with low detail; lighter dunes #C78458 toward the edges. Must tile top-to-bottom. |
| ✅ | `props/prop-rustfall-tires.png` | 512×512 | 192×192 | 5 px | top-down | yes | Stack of 3–4 old tires. |
| ✅ | `props/prop-rustfall-gear.png` | 512×512 | 192×192 | 5 px | top-down | yes | Giant gear half-buried in sand. |
| ✅ | `props/prop-rustfall-wreck.png` | 512×512 | 192×192 | 5 px | top-down | yes | Wrecked hover-truck seen from above. |
| ✅ | `props/prop-rustfall-tower.png` | 512×512 | 192×192 | 5 px | top-down | yes | Scrap tower: piled panels and pipes. |
| ✅ | `props/prop-rustfall-pipes.png` | 512×512 | 192×192 | 5 px | top-down | yes | Tangle of rusty pipes. |
| ✅ | `props/prop-rustfall-rock.png` | 512×512 | 192×192 | 5 px | top-down | yes | Sandstone rock with rust streaks. |

### Pickups

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `pickups/pickup-scrap.png` | 128×128 | 36×36 | 7 px | top-down | yes | Scrap: a bolt and a nut. The most common drop. |
| ✅ | `pickups/pickup-scrap-big.png` | 128×128 | 52×52 | 5 px | top-down | yes | Big scrap cache: a little crate bursting with parts. |
| ✅ | `pickups/pickup-power.png` | 128×128 | 44×44 | 6 px | top-down | yes | Weapon power-up: a glowing cyan chip with an up arrow. |
| ✅ | `pickups/pickup-shield.png` | 128×128 | 44×44 | 6 px | top-down | yes | Shield refill: a small blue dome. |
| ✅ | `pickups/pickup-repair.png` | 128×128 | 44×44 | 6 px | top-down | yes | Armor repair: a wrench crossed over a patch plate. |
| ✅ | `pickups/pickup-spark-shard.png` | 128×128 | 44×44 | 6 px | top-down | yes | Spark shard: warm gold-white crystal with a soft glow. Fills the Spark meter. |

### Effects

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `fx/fx-debris-bolt.png` | 128×128 | 24×24 | 11 px | top-down, any angle | yes | Debris: a bolt. Robots burst into these. |
| ✅ | `fx/fx-debris-nut.png` | 128×128 | 24×24 | 11 px | top-down, any angle | yes | Debris: a hex nut. Robots burst into these. |
| ✅ | `fx/fx-debris-gear.png` | 128×128 | 24×24 | 11 px | top-down, any angle | yes | Debris: a small gear. Robots burst into these. |
| ✅ | `fx/fx-debris-plate.png` | 128×128 | 24×24 | 11 px | top-down, any angle | yes | Debris: a bent gunmetal plate. Robots burst into these. |
| ✅ | `fx/fx-debris-spring.png` | 128×128 | 24×24 | 11 px | top-down, any angle | yes | Debris: a coiled spring. Robots burst into these. |
| ✅ | `fx/fx-pop.png` | 256×256 | 96×96 | 5 px | top-down | yes | Explosion pop: chunky comic star-burst flash with a white-yellow center. No fire or smoke. |
| ✅ | `fx/fx-spark.png` | 128×128 | 16×16 | 16 px | top-down | yes | Tiny bright spark glint, used for hits and sparks. |

### HUD icons

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ui/hud-armor.png` | 128×128 | 36×36 | 7 px | flat | yes | Armor: a riveted hull plate. |
| ✅ | `ui/hud-shield.png` | 128×128 | 36×36 | 7 px | flat | yes | Shield: a blue dome. |
| ✅ | `ui/hud-energy.png` | 128×128 | 36×36 | 7 px | flat | yes | Energy: a lightning bolt. |
| ✅ | `ui/hud-scrap.png` | 128×128 | 36×36 | 7 px | flat | yes | Scrap: a bolt and a nut. |
| ✅ | `ui/hud-spark.png` | 128×128 | 36×36 | 7 px | flat | yes | Spark meter: a gold spark. |

### Touch buttons

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ui/ui-round-button.png` | 256×256 | 96×96 | 5 px | flat | yes | Round touch button base with a chunky rim. Symbols sit on top. |
| ✅ | `ui/ui-round-button-pressed.png` | 256×256 | 96×96 | 5 px | flat | yes | The same button, pressed in (darker, rim lower). |
| ✅ | `ui/icon-btn-pause.png` | 128×128 | 48×48 | 5 px | flat | yes | Pause symbol. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-btn-spark.png` | 128×128 | 48×48 | 5 px | flat | yes | Spark Burst symbol: a big spark. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-tailmode-back.png` | 128×128 | 48×48 | 5 px | flat | yes | Tail Gun "shoot back" mode: an arrow pointing down. White symbol with a dark outline; sits on a round button. |
| ✅ | `ui/icon-tailmode-sides.png` | 128×128 | 48×48 | 5 px | flat | yes | Tail Gun "shoot sides" mode: arrows pointing left and right. White symbol with a dark outline; sits on a round button. |

### Shots (code draws these; art optional)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `bullets/shot-player-dash.png` | 128×128 | 8×28 | — | top-down, any angle | yes | *Code draws it; art optional:* Player shot: white core, cyan #43EDFF dash, thin dark edge. |
| ⬜ | `bullets/shot-enemy-disc.png` | 128×128 | 18×18 | — | top-down, any angle | yes | *Code draws it; art optional:* Enemy shot: white-hot center, pink #FF9FBD disc, hot-pink #FF428D rim, thin dark outer ring. |

### App icon

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `pwa/pwa-icon.png` | 1024×1024 | full screen | — | flat | **solid** | Home-screen app icon: the hero ship on Rustfall clay. NOT transparent: iOS needs a solid square. Keep it simple and bold. |

## Priority 2: Hangar + Rustfall complete (M3–M4)

### Player hulls

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-scrapper-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Starter hull. LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-scrapper-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Starter hull. LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-scrapper-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Starter hull. LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `ships/hull-dune-hopper-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Dune Hopper (Rustfall shop, light and fast), LOOK 1 "Junk": a slim, long sand-skimmer with thin swept wings and one engine, a bit scuffed. |
| ✅ | `ships/hull-dune-hopper-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Dune Hopper (Rustfall shop, light and fast), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-dune-hopper-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Dune Hopper (Rustfall shop, light and fast), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-dune-hopper-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Dune Hopper (Rustfall shop, light and fast), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `ships/hull-tin-turtle-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tin Turtle (Rustfall shop, slow and very tough), LOOK 1 "Junk": a wide, armored shell-shaped fighter with a stubby nose and two engines, dented. |
| ✅ | `ships/hull-tin-turtle-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tin Turtle (Rustfall shop, slow and very tough), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-tin-turtle-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tin Turtle (Rustfall shop, slow and very tough), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-tin-turtle-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tin Turtle (Rustfall shop, slow and very tough), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |

### Wingbots

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/wing-buzz-drone.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Buzz Drone: a tiny escort fighter that always fires straight ahead. Same style as the hero ship, not a ball. Fits either side. Also its own shop icon (about 104 units). |
| ✅ | `ships/wing-rocket-pod.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Rocket Pod: a sleek little launcher drone with a rack of rockets showing. Fits either side. Also its own shop icon (about 104 units). |
| ✅ | `ships/mount-nose-scatter-pipe.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Scatter Pipe, bolted onto the ship's nose: a cluster of 3 short barrels fanned out. Sits over the nose tip (center of canvas = 10 units behind the tip). |
| ✅ | `ships/mount-nose-bolt-driver.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Bolt Driver, bolted onto the nose: one fat barrel on a coral block (like its shop icon), a glowing cyan ring at the muzzle. Sits over the nose tip. |
| ✅ | `ships/mount-tail-back-blaster.png` | 256×256 | 36×36 | 14 px | top-down, faces UP | yes | Back Blaster, bolted onto the back of the ship: a small round turret with a barrel pointing DOWN (backwards). |
| ✅ | `bullets/shot-rocket.png` | 128×128 | 14×32 | 8 px | top-down, faces UP | yes | Rocket from the Rocket Pod, nose up (the game rotates it as it homes). |

### Shop icons: Rustfall items

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-nose-rivet-blaster.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Rivet Blaster": starter cannon that fires straight rivets. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-nose-scatter-pipe.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Scatter Pipe": fans shots out in a spread. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-tail-back-blaster.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Tail Gun "Back Blaster": shoots behind you, or out to the sides. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-shield-tin-dome.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Tin Dome": starter shield, small and slow to recharge. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-shield-hubcap.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Hubcap": holds more and recharges faster. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-power-battery-can.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Battery Can": starter core, barely enough energy. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-power-dynamo.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Dynamo": more energy for bigger guns. Cadet pilots start with it. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-nose-bolt-driver.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Bolt Driver": a chunky rivet gun that fires big bolts that punch through robots. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-power-turbo-kettle.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Turbo Kettle": a souped-up kettle-shaped reactor with a whistle. Lots of energy. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |

### Rustfall robots: new for M3

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-rustfall-zapper.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Zapper. Fast, narrow dive robot: rushes down, stops, fires a quick double zap, rushes off. Twin prongs at the front. |
| ✅ | `enemies/enemy-rustfall-bunker.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Bunker. A squat armored pillbox dug into the sand (ground robot). Body only: it uses the Crawler turret as its gun. |
| ✅ | `enemies/enemy-rustfall-glint.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Glint Drone (SECRET). A small, shiny GOLD drone with sparkles and little fins. It never shoots, just zig-zags away. Kids must spot it instantly: the shiniest thing on screen. |
| ⬜ | `bullets/shot-player-pellet.png` | 128×128 | 14×14 | — | top-down, any angle | yes | *Code draws it; art optional:* Scatter Pipe pellet: small round cyan pellet with a white center. |
| ⬜ | `bullets/shot-player-bolt.png` | 128×128 | 12×40 | — | top-down, any angle | yes | *Code draws it; art optional:* Bolt Driver bolt: long, thick cyan bolt with a white core. |

### Background layers (parallax: far layers scroll slowly, near ones fast)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-rustfall-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Rustfall MIDDLE layer, transparent: dune ridges and half-buried scrap hugging both edges (outer 20% each side), the middle fully see-through. Must tile top-to-bottom. Scrolls faster than the ground. |
| ✅ | `backgrounds/bg-rustfall-canyon.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Rustfall CANYON layer, transparent: tall layered rock walls seen from above along both edges (outer 22% each side), with scrap stuck in them. Middle fully see-through. Tiles top-to-bottom. |
| ✅ | `fx/fx-cloud.png` | 512×512 | 420×420 | 2 px | top-down | yes | Soft cloud SHADOW seen from above: a fuzzy dark blob. The game makes it see-through and drifts it over the level. |

### Level looks: every Rustfall level is its own place

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-canyon-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | CRAWLER CANYON ground (level 2). Deep red-brown rock floor seen from above: cracked slabs, a dry riverbed of pebbles down the middle lane, mining-cart tracks. Cooler and darker than the dunes, with purple shadows. Must tile top-to-bottom; keep the middle lane low-detail. |
| ✅ | `backgrounds/bg-storm-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | SCRAP STORM ground (level 3). Grey-olive storm flats seen from above: wet cracked mud, dark rain puddles with light rims, scattered metal shards, tire tracks. Gloomy and cold, NOT orange. Tiles top-to-bottom; calm middle lane. |
| ✅ | `backgrounds/bg-foundry-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | SCRAPJAW'S DEN ground (level 4). The floor of a huge junk foundry: dark riveted steel plates, floor grates, yellow-black hazard stripes near the edges, and glowing orange molten-metal channels running top to bottom along both sides (not the middle lane). Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-foundry-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | SCRAPJAW'S DEN middle layer, transparent: steel girders, catwalks and pipes along both edges (outer 20% each side) seen from above, middle fully see-through. Tiles top-to-bottom. |
| ✅ | `props/prop-canyon-boulder.png` | 512×512 | 192×192 | 5 px | top-down | yes | Canyon: a big red boulder with darker strata lines. |
| ✅ | `props/prop-canyon-drill.png` | 512×512 | 192×192 | 5 px | top-down | yes | Canyon: one of Null's mining drills, a robot rig with a big drill bit pointing down into the rock. |
| ✅ | `props/prop-canyon-minecart.png` | 512×512 | 192×192 | 5 px | top-down | yes | Canyon: an old mine cart full of glowing ore, on a short piece of track. |
| ✅ | `props/prop-canyon-crystals.png` | 512×512 | 192×192 | 5 px | top-down | yes | Canyon: a cluster of pale cyan crystals growing out of the rock. |
| ✅ | `props/prop-canyon-scaffold.png` | 512×512 | 192×192 | 5 px | top-down | yes | Canyon: wooden-and-metal mining scaffold with a little ladder. |
| ✅ | `props/prop-storm-rod.png` | 512×512 | 192×192 | 5 px | top-down | yes | Storm: a tall lightning-rod tower, with a little spark at the top. |
| ✅ | `props/prop-storm-dish.png` | 512×512 | 192×192 | 5 px | top-down | yes | Storm: a broken satellite dish tilted on its side. |
| ✅ | `props/prop-storm-fence.png` | 512×512 | 192×192 | 5 px | top-down | yes | Storm: a bent, broken chain-link fence section. |
| ✅ | `props/prop-storm-heap.png` | 512×512 | 192×192 | 5 px | top-down | yes | Storm: a soggy scrap heap with a puddle around it. |
| ✅ | `props/prop-storm-tower.png` | 512×512 | 192×192 | 5 px | top-down | yes | Storm: a wrecked radio tower lying on its side. |
| ✅ | `props/prop-foundry-stack.png` | 512×512 | 192×192 | 5 px | top-down | yes | Foundry: a smokestack seen from above (round opening, soot ring, a puff of grey smoke). |
| ✅ | `props/prop-foundry-crusher.png` | 512×512 | 192×192 | 5 px | top-down | yes | Foundry: a car-crusher press with heavy jaws. |
| ✅ | `props/prop-foundry-conveyor.png` | 512×512 | 192×192 | 5 px | top-down | yes | Foundry: a short conveyor belt carrying scrap. |
| ✅ | `props/prop-foundry-barrels.png` | 512×512 | 192×192 | 5 px | top-down | yes | Foundry: a group of oil barrels, one glowing orange. |
| ✅ | `props/prop-foundry-warning.png` | 512×512 | 192×192 | 5 px | top-down | yes | Foundry: a red warning beacon on a post (the game makes it blink). |
| ✅ | `props/prop-foundry-crane.png` | 512×512 | 192×192 | 5 px | top-down | yes | Foundry: an overhead crane arm with a hook and a hanging crate. |

### Cockpit dashboard

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ui/ui-cockpit.png` | 1536×320 | 768×160 | 4 px | flat | yes | The cockpit dashboard along the bottom of the screen (see design/hud-cockpit.svg). Riveted dark console, amber trim, a raised screen housing in the middle. Leave the recessed panels plain: the game draws the bars, buttons and text on top. |

### Story characters (the story scenes start in M3)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `portraits/portrait-kestrel-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Old Kestrel (name may change): gruff old junkyard owner and retired ace pilot. Goggles on the forehead, big gloves. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-kestrel-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Kestrel, secretly proud (trying not to smile). Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-kestrel-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Kestrel, worried. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-null-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Emperor Null, neutral: cold, sleek robot brain with a huge ring eye. Dramatic, not scary. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-null-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Emperor Null, smug. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-null-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Emperor Null, glitching and annoyed. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-scrapjaw-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Scrapjaw, Null's boss on Rustfall: a huge junk robot that is mostly jaw. Silly-menacing, matches the boss sprite. Shown 300 wide in the story's round frame: keep the character inside the circle. |

### Hangar slot icons (each sets the shape family for its category)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ui/slot-hull.png` | 256×256 | 72×72 | 7 px | 3/4 view | yes | Hull slot: a simple ship silhouette. |
| ✅ | `ui/slot-nose.png` | 256×256 | 72×72 | 7 px | 3/4 view | yes | Nose Cannon slot: a stubby cannon barrel pointing up. |
| ✅ | `ui/slot-tail.png` | 256×256 | 72×72 | 7 px | 3/4 view | yes | Tail Gun slot: a small turret with a backward arrow. |
| ✅ | `ui/slot-shield.png` | 256×256 | 72×72 | 7 px | 3/4 view | yes | Shield Core slot: a domed emitter. |
| ✅ | `ui/slot-power.png` | 256×256 | 72×72 | 7 px | 3/4 view | yes | Power Core slot: a glowing reactor cylinder. |
| ✅ | `ui/slot-wing-left.png` | 256×256 | 72×72 | 7 px | 3/4 view | yes | Left Wingbot slot: a little drone with a left arrow. |
| ✅ | `ui/slot-wing-right.png` | 256×256 | 72×72 | 7 px | 3/4 view | yes | Right Wingbot slot: a little drone with a right arrow. |

### Screens and UI

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-hangar.png` | 1024×1536 | full screen | — | illustration | **solid** | The Hangar: a cozy junkyard workbench full of parts (borrowing Tin Toy Turbo's idea). Keep the middle calm; UI sits on top. |
| ✅ | `backgrounds/bg-title.png` | 1024×1536 | full screen | — | illustration | **solid** | Title screen: the scrap ship launching from the Rustfall junkyard at dusk, Null drones on the horizon. Leave the top third clear for the logo. |
| ✅ | `ui/ui-logo.png` | 1024×512 | 560×280 | 4 px | flat | yes | SPARK RUNNERS title logo. Chunky, scrappy, junkyard-comic lettering with a spark. |
| ✅ | `ui/ui-panel.png` | 256×256 | stretches (keep 48 px border) | — | flat | yes | Stretchable panel (9-slice) for windows and the results screen. Plain middle. |
| ✅ | `ui/ui-card.png` | 256×256 | stretches (keep 40 px border) | — | flat | yes | Stretchable shop item card (9-slice). Plain middle. |
| ✅ | `ui/ui-button.png` | 256×128 | stretches (keep 40 px border) | — | flat | yes | Stretchable text button (9-slice). |
| ✅ | `ui/ui-button-pressed.png` | 256×128 | stretches (keep 40 px border) | — | flat | yes | The same text button, pressed in. |

### Rustfall bosses

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `bosses/miniboss-rustfall-magnet-crane.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | Magnet Crane mini-boss: robot crane with a big electromagnet that pulls scrap (and you) toward it. |
| ✅ | `bosses/boss-rustfall-scrapjaw.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Scrapjaw: giant salvage crawler with huge scoop jaws. Base pose, jaws closed. |
| ✅ | `bosses/boss-rustfall-scrapjaw-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Scrapjaw, jaws wide open. Make it as an edit of the base pose so it lines up exactly. |
| ✅ | `bosses/boss-rustfall-scrapjaw-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Scrapjaw, battered: dents, loose panels, sparks. Same pose and canvas as the base. |

### Rustfall boss parts

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `bosses/bosspart-rustfall-scrapjaw-plate.png` | 512×512 | 88×88 | 17 px | top-down, faces DOWN | yes | Scrapjaw's jaw armor plate (a WEAK POINT): a chunky steel plate shaped like a shield, bolted over his LEFT orange jaw, with caution stripes and rust. The game mirrors it for the right jaw. Shoot both off before his middle can be hurt. |
| ✅ | `bosses/bosspart-rustfall-scrapjaw-chomper.png` | 512×512 | 104×104 | 15 px | top-down, faces DOWN | yes | Scrapjaw's chomper: a small pair of orange scoop jaws snapped shut (like his big ones), teeth in the middle, a steel ring at the TOP where the chain hooks on. He fires it at you on a chain and reels it back. Faces down. |
| ✅ | `bosses/bosspart-rustfall-junk.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | A lump of junk Scrapjaw drops: a round ball of scrap and gears with a bent pipe, and a caution-yellow light on top (the game blinks it before it pops into shots). Round and evenly lit; NOT pink. |

### Rustfall secrets (clues should be noticeable, not obvious)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-rustfall-drone-odd.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Odd Drone: the normal drone in unusual teal and gold. Shoot it before it escapes to open a warp. |
| ✅ | `props/prop-rustfall-cracked-wall.png` | 512×512 | 192×192 | 5 px | top-down | yes | Cracked scrap wall with a dark gap you could just fly through. |
| ✅ | `fx/fx-spark-glow.png` | 256×256 | 96×96 | 5 px | top-down | yes | Faint Spark glow hinting at a secret: a very soft gold shimmer. |
| ✅ | `pickups/pickup-spark-key.png` | 128×128 | 44×44 | 6 px | top-down | yes | Spark Key: one of 3 hidden keys. A gold key with a spark in its handle. |
| ✅ | `enemies/enemy-secret-vacuum.png` | 512×512 | 224×224 | 7 px | top-down, any angle | yes | Sir Lintsalot: a GIANT round robot vacuum, the boss of the Junk Dimension. Dial on top, a dust hole at the front (bottom) and spinning side brushes at the lower left and right (his guns, and weak points the game bolts on: see the Junk Dimension boss parts). Redrawn at 512 in brief 11. |
| ✅ | `backgrounds/bg-rustfall-night-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | Rustfall at night for the secret level (your Desert Signal look): indigo dunes, dark calm lane. Same tiling rules. |

### Droid sidekick (name to be decided)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `portraits/portrait-droid-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Droid sidekick, neutral. Nervous-but-brave co-pilot. Must not look like any famous movie droid. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-droid-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Droid, happy. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-droid-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Droid, worried. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-droid-panic.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Droid, full panic (for "WARP DETECTED!"). Shown 300 wide in the story's round frame: keep the character inside the circle. |

### Hero avatars (6 choices; range of skin tones, hair, gender-neutral flight suits)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `portraits/portrait-hero-1-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 1 of 6: junkyard kid in a patched flight suit, neutral face. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-2-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 2 of 6: junkyard kid in a patched flight suit, neutral face. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-3-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 3 of 6: junkyard kid in a patched flight suit, neutral face. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-4-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 4 of 6: junkyard kid in a patched flight suit, neutral face. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-5-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 5 of 6: junkyard kid in a patched flight suit, neutral face. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-hero-6-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 6 of 6: junkyard kid in a patched flight suit, neutral face. Shown 300 wide in the story's round frame: keep the character inside the circle. |

### New weapons: Rustfall shop (Wishbone, Wrench Saw)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-nose-wishbone.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Wishbone": a Y-shaped twin-barrel gun, like a wishbone, its two barrels angled apart. Shoots a V of shots with a gap in the middle. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-nose-wrench-saw.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Wrench Saw": a round buzzsaw blade made of wrenches (their jaws are the teeth) on a short arm. Spins in front of the ship and chews robots. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-wishbone.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Wishbone, bolted onto the nose: a Y-shaped fork, two short barrels angled out (about 12° each way) with cyan tips. Sits over the nose tip (center of canvas = 10 units behind the tip). |
| ✅ | `ships/mount-nose-wrench-saw.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Wrench Saw arm, bolted onto the nose: a stubby steel-grey boom pointing UP with a round axle hub at its top end (in the Hangar the blade sits on the hub; in levels it spins a short way ahead of the nose). Sits over the nose tip. |
| ✅ | `bullets/blade-wrench-saw.png` | 256×256 | 72×72 | 7 px | top-down, any angle | yes | Wrench Saw BLADE, seen from above: a round saw blade made of 8 wrenches arranged like spokes, their open jaws forming the teeth around the rim, with a bolt-head hub in the middle. Steel grey with pale gold #FFD277 trim and a few bright glints. The code spins it fast and makes it up to 96 units at full power, so keep it perfectly round and evenly lit. |
| ⬜ | `bullets/shot-player-chevron.png` | 128×128 | 16×20 | — | top-down, faces UP | yes | *Code draws it; art optional:* Wishbone shot: a small cyan chevron (an arrowhead "^" shape) with a white core, pointing UP. |

### Rustfall ground targets (things on the ground to blow up)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-rustfall-junk-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | Junk Heap: a low heap of rusty scrap on the sand (bent panels, a wheel, bolts, a spring), with bright bits that glint so it looks worth blasting. No eye: it is just junk. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-rustfall-gun-post.png` | 512×512 | 96×96 | 11 px | top-down | yes | Gun Post body: a squat round metal post bolted onto a sandy slab, rust streaks and rivets, one ring eye on its front edge (the bottom). Body only: the gun is a separate picture on top, so leave the middle plain. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-rustfall-gun-post-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Gun Post gun: a small round dome with one short, stubby barrel. The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN. |
| ✅ | `ground/ground-rustfall-scrap-fort.png` | 512×512 | 128×128 | 8 px | top-down | yes | Scrap Fort: a little square fort welded from mismatched scrap panels, a pole with a tattered orange flag, a gun slit at the front (the bottom) and one big ring eye on the roof. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |

## Priority 3: story + galaxy map (M5)

### Galaxy map

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-galaxy-map.png` | 1024×1536 | full screen | — | illustration | **solid** | Galaxy map backdrop: deep space with soft nebulas. The game places planets and routes on top. |
| ✅ | `map/planet-rustfall.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Rustfall: orange desert planet with scrap-heap rings. |
| ✅ | `map/planet-frostline.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Frostline: icy blue moon with canyon cracks. |
| ✅ | `map/planet-verdance.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Verdance: green jungle planet with giant trees. |
| ✅ | `map/planet-coral-deep.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Coral Deep: ocean planet with coral reef islands. |
| ✅ | `map/planet-neon-bazaar.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Neon Bazaar: a rainy night-market city of rooftops and flickering cyan and violet neon signs. |
| ✅ | `map/planet-null-citadel.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Null Citadel: Emperor Null's clockwork space station. |
| ✅ | `map/planet-junk-dimension.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Junk Dimension: a swirling pile of "deleted" things (hidden world). |
| ✅ | `map/planet-far-rift.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | The Far Rift: a crackling tear in space (Supernova only). |
| ✅ | `map/map-node-level.png` | 256×256 | 112×112 | 5 px | flat | yes | Level stop on a world map. The game writes the number or LOCK on it. |
| ✅ | `map/map-node-secret.png` | 256×256 | 96×96 | 5 px | flat | yes | Secret level stop: the game writes "???" on it until found. |
| ✅ | `map/map-node-boss.png` | 256×256 | 148×148 | 3 px | flat | yes | Boss stop: a ring-eye badge. The game may write "!" on it. |

### Story pictures

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/scene-intro-1.png` | 1024×1536 | full screen | — | illustration | **solid** | Intro 1: Null's drones swoop over the Rustfall junkyard at sunset. |
| ✅ | `backgrounds/scene-intro-2.png` | 1024×1536 | full screen | — | illustration | **solid** | Intro 2: the hero and the droid bolt the last panel onto the scrap ship. |
| ✅ | `backgrounds/scene-intro-3.png` | 1024×1536 | full screen | — | illustration | **solid** | Intro 3: the scrap ship blasts off through falling junk. |

### Paint Shop stickers (decals): the same sticker goes on both wings

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `decals/decal-star.png` | 128×128 | 20×20 | 13 px | top-down | yes | Lucky Star: a bold gold star. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-zap.png` | 128×128 | 20×20 | 13 px | top-down | yes | Zap Bolt: a yellow lightning bolt. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-gear.png` | 128×128 | 20×20 | 13 px | top-down | yes | Gear Head: a silver gear. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-stripes.png` | 128×128 | 20×20 | 13 px | top-down | yes | Speed Stripes: two slanted racing stripes. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-checker.png` | 128×128 | 20×20 | 13 px | top-down | yes | Finish Flag: a little black-and-white checkered flag. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-happy-bolt.png` | 128×128 | 20×20 | 13 px | top-down | yes | Happy Bolt: the hex head of a bolt, with a big smile and two dot eyes. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-robo-pal.png` | 128×128 | 20×20 | 13 px | top-down | yes | Robo Pal: a friendly robot face with round eyes, a smile and an antenna. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ✅ | `decals/decal-spark.png` | 128×128 | 20×20 | 13 px | top-down | yes | Super Spark: the Spark Runners badge, a four-pointed gold spark with a white-hot middle. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |

### Paint guides (optional: paint colors are made by code, which finds the amber enamel by itself)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `ships/hull-scrapper-1-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-scrapper-1 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-scrapper-2-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-scrapper-2 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-scrapper-3-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-scrapper-3 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-scrapper-4-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-scrapper-4 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-dune-hopper-1-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-dune-hopper-1 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-dune-hopper-2-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-dune-hopper-2 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-dune-hopper-3-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-dune-hopper-3 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-dune-hopper-4-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-dune-hopper-4 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-tin-turtle-1-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-tin-turtle-1 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-tin-turtle-2-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-tin-turtle-2 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-tin-turtle-3-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-tin-turtle-3 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |
| ⬜ | `ships/hull-tin-turtle-4-paint.png` | 512×512 | 96×96 | — | top-down, faces UP | yes | *Code draws it; art optional:* Only if hull-tin-turtle-4 paints wrong: an exact copy of it with the enamel magenta #FF00FF and its shadow #CC00CC. Nothing else changed. |

### Memory Chips

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-memory-chip.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Memory Chip: a little data chip with a glowing label. Shown on the Chips screen (56 units), faded until found. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `pickups/pickup-memory-chip.png` | 128×128 | 44×44 | 6 px | top-down | yes | Memory Chip pickup, as it floats in a level. |

## Priority 4: worlds 2–6 (M6)

### New weapons and the Thunder Toaster: Frostline shop (Boom Tube, Nail Gun, Saw Bot, Mini Boom, Wishbone Jr)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-nose-boom-tube.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Boom Tube": a chunky launch tube with a fat missile peeking out of the front and a red-and-white striped tip. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-power-thunder-toaster.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Thunder Toaster": a chunky chrome toaster with a lightning bolt on the side and purple sparks crackling out of the bread slots. Lots of energy (the later shop cores make even more). Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-nose-nail-gun.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Nail Gun": a stubby, fast nail gun with a long strip of nails feeding into its side. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-boom-tube.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Boom Tube, bolted onto the nose: one wide round launch tube pointing UP, with a dark opening and a red-and-white hazard stripe around the rim. Sits over the nose tip. |
| ✅ | `ships/mount-nose-nail-gun.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Nail Gun, bolted onto the nose: a short square barrel pointing UP, a nail strip along one side, a tiny glowing cyan muzzle. Sits over the nose tip. |
| ✅ | `bullets/shot-player-missile.png` | 128×128 | 16×40 | 6 px | top-down, faces UP | yes | Boom Tube missile, nose UP: chunky white-and-red missile with little fins and a cyan flame at the back. It creeps out slowly, then zooms off. The Mini Boom Wingbot fires it too, shown at 70% (11 × 28 units). |
| ⬜ | `bullets/shot-player-nail.png` | 128×128 | 6×24 | — | top-down, faces UP | yes | *Code draws it; art optional:* Nail Gun nail, point UP: a thin silver nail with a flat head at the bottom and a thin cyan glow around it. |
| ✅ | `ships/wing-saw-bot.png` | 256×256 | 56×56 | 9 px | top-down, any angle | yes | Saw Bot (Wingbot): a little round saw drone, seen from above: a small wrench-tooth saw blade around a round steel-grey body with one cyan eye in the middle. The code spins the whole picture, so keep it round. Fits either side. Also its own shop icon (about 104 units). |
| ✅ | `ships/wing-mini-boom.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Mini Boom (Wingbot): a stubby little launcher drone with one fat missile on top, nose up. Same style as the hero ship. Fits either side. Also its own shop icon (about 104 units). |
| ✅ | `ships/wing-wishbone-jr.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Wishbone Jr (Wingbot): a tiny drone with a Y-shaped twin barrel at its front. Same style as the hero ship. Fits either side. Also its own shop icon (about 104 units). |

### Depth pass: Frostline shop (Snow Owl hull, Snow Globe shield)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-snow-owl-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Snow Owl (Frostline shop, tough and steady), LOOK 1 "Junk": a round, fluffy-looking fighter with broad rounded wings like a snowy owl, two big round cyan "eye" lights on the nose, one engine. Amber enamel body (the game paints it); icy white-blue feather plates on the wing edges and tail. |
| ✅ | `ships/hull-snow-owl-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Snow Owl (Frostline shop, tough and steady), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-snow-owl-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Snow Owl (Frostline shop, tough and steady), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-snow-owl-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Snow Owl (Frostline shop, tough and steady), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `icons/icon-shield-snow-globe.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Snow Globe": a glass snow globe sitting on the riveted shield base (like the other Shield Core icons), with a tiny ship and swirling snow inside. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |

### Depth pass: Verdance shop (Tree Frog hull, Thistle Blaster, Firefly Jar)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-tree-frog-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tree Frog (Verdance shop, springy and tough), LOOK 1 "Junk": a stubby fighter shaped a bit like a frog seen from above: wide head-shaped nose, two bulging canopy "eyes", round sticky toe-pads on its wingtips, two engines. Amber enamel body (the game paints it); leaf-green toe-pads, canopy rims and stripes. |
| ✅ | `ships/hull-tree-frog-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tree Frog (Verdance shop, springy and tough), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-tree-frog-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tree Frog (Verdance shop, springy and tough), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-tree-frog-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tree Frog (Verdance shop, springy and tough), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `icons/icon-nose-thistle-blaster.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Thistle Blaster": a green gun with a spiky purple thistle flower at the front and two thorny barrels leaning toward each other. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-thistle-blaster.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Thistle Blaster, bolted onto the nose: a leafy green base with two thorny barrels that lean IN toward each other (their shots cross in front of the ship), cyan tips. Sits over the nose tip. |
| ⬜ | `bullets/shot-player-thorn.png` | 128×128 | 10×24 | — | top-down, faces UP | yes | *Code draws it; art optional:* Thistle Blaster thorn, point UP: a slim green thorn with a pale tip and a thin cyan glow around it. |
| ✅ | `icons/icon-power-firefly-jar.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Firefly Jar": a glass jar with a cork lid, full of happy glowing green fireflies. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |

### Depth pass: Coral Deep shop (Reef Ray hull, Bubble Popper, Tide Turbine)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-reef-ray-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Reef Ray (Coral Deep shop, smooth and swift), LOOK 1 "Junk": a flat fighter with very wide, smooth wings like a stingray gliding, a long thin tail fin at the back, one engine. Amber enamel body (the game paints it); sea-teal wing edges and tail fin. |
| ✅ | `ships/hull-reef-ray-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Reef Ray (Coral Deep shop, smooth and swift), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-reef-ray-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Reef Ray (Coral Deep shop, smooth and swift), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-reef-ray-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Reef Ray (Coral Deep shop, smooth and swift), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `icons/icon-nose-bubble-popper.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Bubble Popper": a round brass bubble-blower gun with a cyan band, a cluster of shiny bubbles floating out of its mouth. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-bubble-popper.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Bubble Popper, bolted onto the nose: a short round blower pointing UP with a cyan band, a see-through bubble just coming out of the top. Sits over the nose tip. |
| ⬜ | `bullets/shot-player-bubble.png` | 128×128 | 20×20 | — | top-down, any angle | yes | *Code draws it; art optional:* Bubble Popper bubble: a see-through cyan bubble with a white shiny spot. It bobs out, zooms off and pops on a robot. |
| ✅ | `icons/icon-power-tide-turbine.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Tide Turbine": a little underwater turbine with sea-green blades spinning in a swirl of water and bubbles. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |

### Depth pass: Neon Bazaar shop (Neon Moth hull, Arcade Reactor)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-neon-moth-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Neon Moth (Neon Bazaar shop, dazzling), LOOK 1 "Junk": a slim fighter with big swept moth wings edged in glowing cyan and violet neon tubes (never pink), two feathery antennae on the nose, two engines. Amber enamel body and wings (the game paints them). |
| ✅ | `ships/hull-neon-moth-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Neon Moth (Neon Bazaar shop, dazzling), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-neon-moth-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Neon Moth (Neon Bazaar shop, dazzling), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-neon-moth-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Neon Moth (Neon Bazaar shop, dazzling), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `icons/icon-power-arcade-reactor.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Arcade Reactor": the glowing heart of an arcade machine: a chunky box with a joystick, two round buttons and a bright cyan energy screen (never pink). Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |

### Depth pass: Null Citadel shop (Brass Beetle hull, Mighty Mainspring)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-brass-beetle-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Brass Beetle (Null Citadel shop, the toughest shop hull), LOOK 1 "Junk": a round clockwork beetle fighter with a shell split down the middle, a wind-up key on its back, little rivets, two engines. Amber enamel shell (the game paints it); pale gold clockwork trim and key, never brass-orange. |
| ✅ | `ships/hull-brass-beetle-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Brass Beetle (Null Citadel shop, the toughest shop hull), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-brass-beetle-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Brass Beetle (Null Citadel shop, the toughest shop hull), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-brass-beetle-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Brass Beetle (Null Citadel shop, the toughest shop hull), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `icons/icon-power-mighty-mainspring.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Mighty Mainspring": a big coiled brass clock spring with a wind-up key, gold sparks of energy around it. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |

### Earned stickers (never sold: won by playing, see src/systems/milestones.ts)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `decals/decal-bolt-jar.png` | 128×128 | 20×20 | 13 px | top-down | yes | Bolt Jar: a glass jar with a red lid, stuffed with silver bolts. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ⬜ | `decals/decal-wrench.png` | 128×128 | 20×20 | 13 px | top-down | yes | Wrench Master: one big chunky silver wrench, slanted. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ⬜ | `decals/decal-treasure-map.png` | 128×128 | 20×20 | 13 px | top-down | yes | Treasure Map: a little paper map, a dotted path to a red X. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ⬜ | `decals/decal-chip-reader.png` | 128×128 | 20×20 | 13 px | top-down | yes | Chip Reader: a dark Memory Chip with little legs and a glowing cyan label. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ⬜ | `decals/decal-close-call.png` | 128×128 | 20×20 | 13 px | top-down | yes | Close Call: a pink robot bullet zooming past, three white whoosh lines behind it. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ⬜ | `decals/decal-not-a-scratch.png` | 128×128 | 20×20 | 13 px | top-down | yes | Not a Scratch: a shiny blue shield with a big green check mark. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ⬜ | `decals/decal-boss-buster.png` | 128×128 | 20×20 | 13 px | top-down | yes | Boss Buster: a boss's gold crown, knocked crooked, with a crack. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |
| ⬜ | `decals/decal-star-collector.png` | 128×128 | 20×20 | 13 px | top-down | yes | Star Collector: three gold stars in a row, the middle one bigger. Round die-cut sticker: white edge, then ink. Bold and simple: it's tiny on the ship. |

### Rare power-ups (code draws these; art optional)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `pickups/pickup-full-blast.png` | 128×128 | 52×52 | — | top-down | yes | *Code draws it; art optional:* Full Blast pickup (every gun at full power for 10 seconds): a round orange #FF9A3C badge with three white up-arrows stacked inside, on a soft orange glow. Also shown smaller as the badge on a robot that carries it. |
| ⬜ | `pickups/pickup-shimmer-shell.png` | 128×128 | 52×52 | — | top-down | yes | *Code draws it; art optional:* Shimmer Shell pickup (nothing can hurt you for 5 seconds): a see-through pink #FF8FD8 bubble with pink, cyan and gold stripes and a white star inside, on a soft pink glow. |
| ⬜ | `pickups/pickup-zoom-juice.png` | 128×128 | 52×52 | — | top-down | yes | *Code draws it; art optional:* Zoom Juice pickup (your ship zips twice as fast for 20 seconds): a lime-green #9FE04A juice bottle with a red cap and a white up-arrow, with white speed lines behind it, on a soft green glow. |

### Frostline robots

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-frostline-flurry.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Flurry: a small six-armed snowflake drone, one ring eye in the middle, frosty white-blue tips on gunmetal arms. Swarms in formations; fires single ice pellets. |
| ✅ | `enemies/enemy-frostline-skater.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Skater: a sleek wedge-shaped robot riding on two long ice-skate blades. The fastest swooper on Frostline. Lean and pointy so it reads as FAST. |
| ✅ | `enemies/enemy-frostline-plow.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Snowplow: a chunky ground tank with treads and a wide V-shaped plow blade at the front (the bottom of the canvas). Body only: the turret is a separate picture on top, so leave the middle plain. |
| ✅ | `enemies/enemy-frostline-plow-turret.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Snowplow turret: a round dome with a short twin barrel. The code spins it to aim at you, so make it round and evenly lit. No ring eye: the body underneath has it. |
| ✅ | `enemies/enemy-frostline-icebreaker.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Icebreaker: a heavy hovering robot with a huge drill-shaped ice-breaker prow pointing down at you, frosted armor plates and side thrusters. Fires a wide fan of shots. |
| ✅ | `enemies/enemy-frostline-mine.png` | 512×512 | 96×96 | 11 px | top-down, any angle | yes | Frost Mine: a round floating mine with stubby icicle spikes all around and a ring eye in the middle. The code spins it while it drifts, then it pops out a ring of ice shots. Round and evenly lit. |

### Frostline ground targets (things on the ground to blow up)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-frostline-ice-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | Frozen Junk: a lump of blue-white ice with old scrap frozen inside it (a wheel, a pipe, a panel) and frosty edges. No eye: it is just junk. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-frostline-ice-turret.png` | 512×512 | 96×96 | 11 px | top-down | yes | Icicle Turret body: a round turret base sitting in a ring of packed snow, icicles hanging off its rim, one ring eye on its front edge (the bottom). Body only: the gun is a separate picture on top, so leave the middle plain. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-frostline-ice-turret-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Icicle Turret gun: a round frosty dome with one long icicle-shaped barrel. The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN. |
| ✅ | `ground/ground-frostline-snow-fort.png` | 512×512 | 128×128 | 8 px | top-down | yes | Snow Fort: a little round fort of stacked snow blocks, a robot gun peeking over the front wall (the bottom), one big ring eye on the roof. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |

### Frostline bosses

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `bosses/miniboss-frostline-blizzard-blower.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | Blizzard Blower mini-boss: a hovering robot built around ONE giant fan facing you (big round blades in a cage), with snow-cannon nozzles on both sides. Its wind pushes the player away. The code can't spin the blades, so draw them mid-spin with motion lines. |
| ✅ | `bosses/boss-frostline-cryo-sentinel.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Cryo Sentinel: a towering old ice-guard robot seen from above. Broad frosted shoulders with a cannon on each (about 27% out from the middle, a bit below center), a helmet with one big ring eye, a sealed chest plate. Base pose. |
| ✅ | `bosses/boss-frostline-cryo-sentinel-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Cryo Sentinel, chest plate swung open to show a glowing cyan frost core (it breathes in and pulls you closer). Make it as an edit of the base pose so it lines up exactly. |
| ✅ | `bosses/boss-frostline-cryo-sentinel-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Cryo Sentinel, battered: cracked ice armor, a missing shoulder plate, frosty sparks. Same pose and canvas as the base. |

### Frostline backgrounds: every level is its own place

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-frostline-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | CRACKLE PLAINS ground (level 1, also behind the Frostline story scenes). Snowfields on an icy blue moon seen from above, split by long jagged canyon cracks that glow pale blue inside, near the edges. Wind ripples in the snow. Calm, darker blue-grey middle lane. Must tile top-to-bottom. The secret Crystal Cave reuses it tinted purple, with no mid layer. |
| ✅ | `backgrounds/bg-frostline-lake-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | FROZEN LAKE ground (level 2). Smooth dark-blue lake ice seen from above: white crack lines, frozen bubbles, snow dusting the edges, a snowy shore down both sides. A very calm, dark middle lane. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-frostline-storm-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | WHITEOUT ground (level 3). The snowfield lost in a blizzard: blown snow streaks, half-buried rocks, soft drifts. Grey-white and low contrast, but keep the middle lane a bit darker so pink bullets still stand out. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-frostline-fortress-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | ICE FORTRESS ground (level 4). The floor of Null's fortress carved from blue ice: big ice-brick tiles, metal grates, and glowing cyan coolant channels running top to bottom along both sides (not the middle lane). Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-frostline-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Frostline MIDDLE layer, transparent: jagged ice-canyon cliff edges and snow ridges hugging both edges (outer 20% each side), deep blue shadow in the cracks. Middle fully see-through. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-frostline-fortress-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | ICE FORTRESS middle layer, transparent: ice walls, battlements and frozen pipes along both edges (outer 20% each side), seen from above. Middle fully see-through. Tiles top-to-bottom. |
| ✅ | `props/prop-frostline-ice-rock.png` | 512×512 | 192×192 | 5 px | top-down | yes | A blue-grey boulder with a snowy cap and a few icicles. |
| ✅ | `props/prop-frostline-crystals.png` | 512×512 | 192×192 | 5 px | top-down | yes | A cluster of pale blue ice crystals poking out of the snow. |
| ✅ | `props/prop-frostline-wreck.png` | 512×512 | 192×192 | 5 px | top-down | yes | A wrecked Null scout ship, frozen solid under the snow. |
| ✅ | `props/prop-frostline-geyser.png` | 512×512 | 192×192 | 5 px | top-down | yes | A frost geyser: a hole in the ice puffing cold white vapor. |
| ✅ | `props/prop-frostline-drift.png` | 512×512 | 192×192 | 5 px | top-down | yes | A big wind-shaped snowdrift with a sharp crest and a blue shadow. |
| ✅ | `props/prop-frostline-hole.png` | 512×512 | 192×192 | 5 px | top-down | yes | Lake: a round fishing hole in the ice, dark water inside, cracks around it. |
| ✅ | `props/prop-frostline-floe.png` | 512×512 | 192×192 | 5 px | top-down | yes | Lake: a flat chunk of broken ice floating on dark water. |
| ✅ | `props/prop-frostline-snowbot.png` | 512×512 | 192×192 | 5 px | top-down | yes | Lake: a snowman made to look like a robot (bucket head, bolt buttons, twig antenna). Silly. |
| ✅ | `props/prop-frostline-pylon.png` | 512×512 | 192×192 | 5 px | top-down | yes | Whiteout: a tall marker pylon with a frozen orange flag, leaning in the wind. |
| ✅ | `props/prop-frostline-sled.png` | 512×512 | 192×192 | 5 px | top-down | yes | Whiteout: an abandoned cargo sled with a tarp and crates, dusted with snow. |
| ✅ | `props/prop-frostline-pillar.png` | 512×512 | 192×192 | 5 px | top-down | yes | Fortress: a thick six-sided ice pillar with a metal cap. |
| ✅ | `props/prop-frostline-cannon.png` | 512×512 | 192×192 | 5 px | top-down | yes | Fortress: a frost cannon on the wall (just decoration, it never shoots). |
| ✅ | `props/prop-frostline-vent.png` | 512×512 | 192×192 | 5 px | top-down | yes | Fortress: a coolant vent grate puffing cold cyan mist. |
| ✅ | `props/prop-frostline-warning.png` | 512×512 | 192×192 | 5 px | top-down | yes | Fortress: a red warning beacon on an ice post (the game makes it blink). |

### Frostline secret (clues should be noticeable, not obvious)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-frostline-jammer.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Signal Jammer (SECRET): a squat radio tower on a little ice base, seen from above: an antenna mast with a red light on top, hazard stripes, Null's purple and a ring eye. It sits at the very edge of Frozen Lake and never shoots. It must read as something to SHOOT, not scenery. |

### Frostline boss parts

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `bosses/bosspart-frostline-cryo-cannon.png` | 512×512 | 126×126 | 12 px | top-down, faces DOWN | yes | The Cryo Sentinel's LEFT shoulder cannon (a WEAK POINT), redrawn to sit exactly on the cannon already painted on the boss: a long violet-grey steel barrel hanging straight DOWN, a pale ice-blue ring near the end, and a glowing cyan mouth at the bottom. The game mirrors it for the right shoulder. Shoot both off before its middle can be hurt. |
| ✅ | `bosses/bosspart-frostline-cryo-cannon-stub.png` | 512×512 | 126×126 | 12 px | top-down, faces DOWN | yes | What's left of the LEFT shoulder cannon once it's shot off: a short, scorched, snapped-off stump of the barrel with a dark empty hole, bent bolts and a cracked frosty edge. The game mirrors it. Same canvas, center and on-screen size as the part, and it covers every bit of the part drawn on the boss. Reads as EMPTY and broken (it also shows while the part is out on its chain). The game adds the sparks. |

### Verdance robots

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-verdance-snipper.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Snipper: a small flying robot that is basically a pair of hedge clippers: two short blades in a V pointing down at you, a round hinge with one ring eye where they cross. Swarms in formations; single shots from between the blade tips. When it swoops or crosses the screen, the game turns it to face where it flies; no speed lines. |
| ✅ | `enemies/enemy-verdance-blower.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Leaf Blower: a fast swooping robot built around one big round blower nozzle pointing down at you, a little motor pack on its back and two stubby fins. Puffs three shots at once from the nozzle. The game turns it to face where it swoops, so the front (the bottom) must be obvious; no speed lines. |
| ✅ | `enemies/enemy-verdance-mower.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Mower: a ride-on lawn mower turned into a ground tank: chunky wheels, a wide mower deck at the front (the bottom of the canvas) and a bulging grass-catcher bag at the back (no lawn stripes: the picture moves over the ground). Ring eye low on the body, between the middle and the deck. Body only: the turret sits exactly on the canvas center, so keep a plain round dark socket there. |
| ✅ | `enemies/enemy-verdance-mower-turret.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Mower turret: a round dome with a short twin barrel pointing down. The code spins it to aim at you, so make it round and evenly lit. No ring eye (the body has it). |
| ✅ | `enemies/enemy-verdance-trimmer.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Hedge Trimmer: a heavy hovering robot with a long toothy trimmer bar across its front (the bottom of the canvas), armored plates with little leaf clippings stuck on, and side thrusters. Fires a wide fan of shots. |
| ✅ | `enemies/enemy-verdance-cube.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Cube Bot (Verdance's new trick): a hedge trimmed into a perfect cube, seen from above at a slight angle so two faces show, with a gunmetal robot face plate and ring eye peeking out of the leaves. When scrapped it pops into 4 Cubelets, so it should look like it could come apart (faint seams in a 2×2 grid). When it crosses the screen, the game turns it to face where it flies; no speed lines. |
| ✅ | `enemies/enemy-verdance-cubelet.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Cubelet: one quarter of a Cube Bot, a tiny leafy cube with a little ring eye. It flies off sideways at a slant and the game turns it to face where it flies, so it shows tipped on its side: keep it a simple cube that looks right at any tilt; no speed lines. It never fires, and one hit scraps it. Should read as "a piece of the Cube Bot". |

### Verdance ground targets (things on the ground to blow up)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-verdance-clippings-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | Clippings Heap: a heap of hedge clippings and leaves with robot scrap tangled in it (cogs, a bent trimmer blade). No eye: it is just junk. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-verdance-stump-cannon.png` | 512×512 | 96×96 | 11 px | top-down | yes | Stump Cannon body: an old mossy tree stump with a metal ring bolted on top, one ring eye peeking out of the bark on its front edge (the bottom). Body only: the gun is a separate picture on top, so leave the middle plain. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-verdance-stump-cannon-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Stump Cannon gun: a round wood-and-brass dome with one short cannon barrel. The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN. |
| ✅ | `ground/ground-verdance-hedge-bunker.png` | 512×512 | 128×128 | 8 px | top-down | yes | Hedge Bunker: a square bunker clipped out of a thick, neat hedge, a metal door and a gun window at the front (the bottom), one big ring eye on the roof. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |

### Verdance bosses

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `bosses/miniboss-verdance-big-snip.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | Big Snip mini-boss: a giant pair of garden shears on a hovering robot body, seen from above: two huge blades pointing down at you (slightly open, tips about 18% out from the middle), a round hinge hub with one big ring eye, handles curling back at the top like arms. Shots come from the blade tips. Two phases, same picture. |
| ✅ | `bosses/boss-verdance-logger-walker.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Logger Walker: a huge walking tree-trimmer robot seen from above: two big stompy feet, a boxy cab in the middle with one big ring eye, a hopper of leafy cubes on its back, and a long arm on each side ending in a round saw blade (saws about 29% out from the middle, a bit below center: phase 1 fires from them). A chipper chute low in the middle at the front (about 34% below center): phase 3 fires a wide fan from it. Base pose: saws still. |
| ✅ | `bosses/boss-verdance-logger-walker-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Logger Walker, saws spinning: both saw blades blurred with motion arcs inside the blade, chunky sawdust flakes joined to the edges, the cab lights on. Make it as an edit of the base pose so it lines up exactly: nothing reaches past its farthest point. |
| ✅ | `bosses/boss-verdance-logger-walker-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Logger Walker, battered: one leg bent and wobbly, a saw blade chipped (its outer edge stays where it was), dents and a few leaves stuck in its gears, sparks. Same pose and canvas as the base; the chipper chute stays put. |

### Verdance backgrounds: every level is its own place

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-verdance-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | CANOPY RUN ground (level 1, also behind the Verdance story scenes). The jungle roof seen from above: giant overlapping leaves and treetops at both edges, a few trees trimmed into neat cubes, and a dark green-teal river winding down the middle (the calm lane). Must tile top-to-bottom. |
| ✅ | `backgrounds/bg-verdance-falls-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | WATERFALL GORGE ground (level 2). The bottom of a deep gorge seen from above: mossy rocks and ferns at both edges, white foam where waterfalls land, and a deep dark pool down the middle (a very calm lane). Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-verdance-maze-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | HEDGE MAZE ground (level 3). The "tidied" jungle: rows of neat cube hedges and square paths at both edges, lawns mowed in light and dark stripes, and a darker mowed path down the middle lane. Very neat, very silly. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-verdance-factory-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | CUBE FACTORY ground (level 4). The floor of Null's factory: metal plates with rivets, glowing green sap channels about 20–23% in from each side, and conveyor belts carrying leafy cubes about 23–29% in (the factory mid layer covers the outer 20%, so nothing important goes further out). Dark, calm middle lane. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-verdance-grotto-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | GLOWCAP GROTTO ground (secret level). A dark cave floor seen from above: clusters of glowing teal and lime mushrooms at both edges, damp rocks, and a still dark pool down the middle lane. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-verdance-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Verdance MIDDLE layer, transparent: big jungle leaves and hanging vines reaching in from both edges (outer 20% each side), deep green shadow under them. Middle fully see-through. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-verdance-falls-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | WATERFALL GORGE middle layer, transparent: mossy cliff tops along both edges (outer 20% each side) with white waterfalls pouring over the lip toward the middle, and spray. Middle fully see-through. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-verdance-factory-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | CUBE FACTORY middle layer, transparent: factory walls with hazard stripes, chutes and big pipes along both edges (outer 20% each side), seen from above. Middle fully see-through. Tiles top-to-bottom. |
| ✅ | `props/prop-verdance-giant-leaf.png` | 512×512 | 192×192 | 5 px | top-down | yes | A huge glossy jungle leaf with a bright middle vein, lying flat. |
| ✅ | `props/prop-verdance-mushrooms.png` | 512×512 | 192×192 | 5 px | top-down | yes | A little cluster of round glowing mushrooms on a mossy patch. |
| ✅ | `props/prop-verdance-cube-tree.png` | 512×512 | 192×192 | 5 px | top-down | yes | THE RUNNING GAG: a jungle tree trimmed into a perfect cube, seen from above. Neat and silly. |
| ✅ | `props/prop-verdance-fern.png` | 512×512 | 192×192 | 5 px | top-down | yes | A big fern spreading out like a green star. |
| ✅ | `props/prop-verdance-log.png` | 512×512 | 192×192 | 5 px | top-down | yes | A mossy fallen log with a little mushroom on it. |
| ✅ | `props/prop-verdance-rock.png` | 512×512 | 192×192 | 5 px | top-down | yes | Gorge: a wet mossy boulder with water swirling past. |
| ✅ | `props/prop-verdance-lily.png` | 512×512 | 192×192 | 5 px | top-down | yes | Gorge: three round lily pads, one with a white flower (never pink: pink is for robot shots). |
| ✅ | `props/prop-verdance-pool.png` | 512×512 | 192×192 | 5 px | top-down | yes | Gorge: a round plunge pool where a waterfall lands, dark water with lumpy white foam around the rim (never a smooth ring: it must not look like a ring eye). |
| ✅ | `props/prop-verdance-cube-bush.png` | 512×512 | 192×192 | 5 px | top-down | yes | Maze: a small bush trimmed into a cube, on a square of mowed lawn. |
| ✅ | `props/prop-verdance-clippings.png` | 512×512 | 192×192 | 5 px | top-down | yes | Maze: a neat cube-shaped pile of leaf clippings, waiting to be taken away. |
| ✅ | `props/prop-verdance-sign.png` | 512×512 | 192×192 | 5 px | top-down | yes | Maze: a little garden sign on a post, showing a cube picture (no words). |
| ✅ | `props/prop-verdance-crate.png` | 512×512 | 192×192 | 5 px | top-down | yes | Factory: a metal crate full of leafy cubes. |
| ✅ | `props/prop-verdance-saw.png` | 512×512 | 192×192 | 5 px | top-down | yes | Factory: a big round saw blade on a stand (just decoration, it never moves). |
| ✅ | `props/prop-verdance-warning.png` | 512×512 | 192×192 | 5 px | top-down | yes | Factory: a red warning beacon on a post. Put the red dome on the exact canvas center: the game blinks its light there. Flat red, one small white highlight, no painted glow. |
| ✅ | `props/prop-verdance-glowcap.png` | 512×512 | 192×192 | 5 px | top-down | yes | Grotto: one big glowing mushroom with a spotted cap, seen from above, soft glow around it. |

### Verdance secret (clues should be noticeable, not obvious)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-verdance-snatcher.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Seed Snatcher (SECRET): a small, quick ground robot on little legs, carrying a big glowing GOLDEN seed on its back. FACES UP the screen: it sneaks up from behind the player and runs away. The game never turns it. Null's gunmetal, a ring eye at its back end (the side toward you), peeking back down at the player. It never shoots, but it must read as something to SHOOT, not scenery. |

### New parts: Verdance shop (Seed Spitter, Bark Shield, Bumble Bot)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-tail-seed-spitter.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Tail Gun "Seed Spitter": a stubby green pod-launcher with a fat round muzzle and seeds spilling out of it. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-tail-seed-spitter.png` | 256×256 | 36×36 | 14 px | top-down, faces UP | yes | Seed Spitter, bolted onto the back of the ship: a round green seed pod with a wide muzzle pointing DOWN (backwards), and a few seeds showing. |
| ✅ | `icons/icon-shield-bark-shield.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Bark Shield": a round shield dome made of thick tree bark rings, with a glowing cyan edge. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/wing-bumble-bot.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Bumble Bot (Wingbot): a round little bee-shaped drone with pale gold (not amber) and dark stripes, two glassy wings painted solid, and a cyan eye, nose up. Fires tiny homing darts. Same style as the hero ship. Fits either side. Also its own shop icon (about 104 units). |

### Verdance boss parts

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `bosses/bosspart-verdance-saw-arm.png` | 512×512 | 118×118 | 13 px | top-down, faces DOWN | yes | The Logger Walker's LEFT saw (a WEAK POINT that shoots out on a chain), redrawn to sit exactly on the saw already painted on the boss: a round pale-steel tree-trimming blade seen flat from above, chunky blunt teeth, and a violet hexagon hub with a slotted bolt. No arm and no chain (the game draws the chain). The game mirrors it for the right arm. Friendly tool, not scary. |
| ✅ | `bosses/bosspart-verdance-saw-arm-stub.png` | 512×512 | 118×118 | 13 px | top-down, faces DOWN | yes | What's left on the LEFT arm once the saw is gone: the bare, bent axle mount where the blade was, a dark empty round socket, a snapped bolt and scorch marks. The game mirrors it. Same canvas, center and on-screen size as the part, and it covers every bit of the part drawn on the boss. Reads as EMPTY and broken (it also shows while the part is out on its chain). The game adds the sparks. |

### Coral Deep robots

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-coral-deep-buffer.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Buffer Fish: a small robot fish facing down, with a fat fuzzy polishing wheel across its nose (a short wide drum, never a smooth round disc: a pale disc would look like a shot) and tiny fins. Gunmetal with a ring eye. Swarms in formations; fires single shots. When it swoops, the game turns it to face where it flies; no speed lines. |
| ✅ | `enemies/enemy-coral-deep-rowbot.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Row Bot: a slim, neat robot fish with a yellow ruler fin down its back. It swims across the screen nose-to-tail with its friends, so the game turns it to face where it swims; no speed lines. Draw it facing down, with an obvious nose at the bottom. |
| ✅ | `enemies/enemy-coral-deep-jelly.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Jelly Drone: a dome-shaped robot jellyfish with a ring eye, and feather-duster tentacles trailing behind it (toward the top of the canvas). Teal-glass dome over gunmetal. Swims in spurts. |
| ✅ | `enemies/enemy-coral-deep-puffer.png` | 512×512 | 96×96 | 11 px | top-down, any angle | yes | Puffer Bot: a round, puffed-up robot puffer fish with stubby yellow spines all around, small fins and a ring eye. Looks like it is about to POP (it does, when scrapped, into a ring of shots in every direction). The game does not spin it, but when it crosses the screen the game turns it to face where it flies, so make it round and evenly lit; no speed lines. Never pink. |
| ✅ | `enemies/enemy-coral-deep-sub.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Sweeper Sub: a chunky little submarine tank crawling on the sea floor on treads, with a wide vacuum brush at its front (the bottom of the canvas). Ring eye low on the body, between the middle and the brush. Body only: the turret sits exactly on the canvas center, so keep a plain round dark socket there. |
| ✅ | `enemies/enemy-coral-deep-sub-turret.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Sweeper Sub turret: a round dome with a short twin barrel pointing down. The code spins it to aim at you, so make it round and evenly lit. No ring eye (the body has it). |
| ✅ | `enemies/enemy-coral-deep-crab.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Stacker Crab: a big armored robot crab seen from above, two huge claws reaching down toward you, a little tower of neatly stacked pebbles on its back. One ring eye, at the front of the shell between the claws. Fires wide fans of shots from between the claws. |

### Coral Deep ground targets (things on the ground to blow up)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-coral-deep-wreck-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | Wreck Heap: a pile of sunken scrap on the sand (an old anchor, a porthole, pipes) with a few bubbles. Robot junk only, no sea creatures. No eye. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-coral-deep-reef-turret.png` | 512×512 | 96×96 | 11 px | top-down | yes | Rock Turret body: a robot gun mount bolted onto a smooth sea-floor rock, a little seaweed on its sides, one ring eye on its front edge (the bottom). No sea creatures. Body only: the gun is a separate picture on top, so leave the middle plain. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-coral-deep-reef-turret-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Rock Turret gun: a round brass diving-helmet dome with two short barrels side by side. The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN. |
| ✅ | `ground/ground-coral-deep-reef-dome.png` | 512×512 | 128×128 | 8 px | top-down | yes | Sea Dome: a round glass dome on the sea floor with metal ribs and a little robot base inside, a hatch at the front (the bottom), one big ring eye on top. No sea creatures. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |

### Coral Deep bosses

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `bosses/miniboss-coral-deep-octo-mop.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | Octo-Mop mini-boss: a round robot head (one big ring eye) with eight long arms swirling out like a whirlpool: six end in fluffy mop heads, and the two lower arms end in squirt nozzles (its aimed shots come from their tips, about 31% out from the middle, near the bottom). A small spray nozzle just under the head fires its phase 2 spread. Silly, not scary: a keen cleaner, not an octopus monster. |
| ✅ | `bosses/boss-coral-deep-tide-dredger.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Tide Dredger: a huge dredging machine seen from above. A wide hull with side floats, a cockpit dome with the ring eye, a big round suction nozzle at the front (low in the middle, closed with a grate: phase 2 fires from it), two claw scoops on arms (about 29% out from the middle, a bit below center: phases 1 and 3 fire from them), pipes and a little smokestack. Base pose. |
| ✅ | `bosses/boss-coral-deep-tide-dredger-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Tide Dredger, nozzle grate swung open: a swirling teal whirlpool inside (it sucks you closer). Make it as an edit of the base pose so it lines up exactly. |
| ✅ | `bosses/boss-coral-deep-tide-dredger-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Tide Dredger, clogged and leaky: dents, a bent claw, seaweed and old boots stuck in the nozzle, water spraying from cracked pipes. Same pose and canvas as the base. |

### Coral Deep backgrounds: every level is its own place

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-coral-deep-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | GLOW REEF ground (level 1, also behind the Coral Deep story scenes, and the Pearl Grotto secret level tinted pearly purple with no mid layer: so finish the outer edges too and keep strong light-against-dark contrast). An ocean floor seen from above through clear water: bright reefs in ORANGE, PURPLE, TEAL and YELLOW along both edges (never pink blobs: pink round things are robot bullets), sand ripples, and a dark, calm deep-blue lane down the middle. Must tile top-to-bottom. |
| ✅ | `backgrounds/bg-coral-deep-kelp-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | KELP FOREST ground (level 2). Dark green-blue sea floor with kelp roots, mossy rocks and pebbles along the edges, a calm dark lane in the middle. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-coral-deep-wreck-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | SHIPWRECK SHOALS ground (level 3). Pale sandy shallows with ripples, scattered planks, coins and neat little stacks of stones (Null's helpers tidied them) along the edges, and a channel of deeper water down the middle lane, dusky blue-grey (never lighter: pale sand would hide the bullets). The game tints this ground and the reef mid layer a little grey-blue. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-coral-deep-vents-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | BUBBLING VENTS ground (level 4). A deep, dark trench floor: black rock, cracks glowing warm teal, little vent holes along both edges, Null's steel dredge tracks. Put the glowing cracks and the tracks about 20–27% in from each side (the trench mid layer covers the outer 20%). Very dark middle lane. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-coral-deep-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Coral Deep MIDDLE layer, transparent: reef ledges hugging both edges (outer 20% each side), lumpy, branching orange, purple and teal coral tops (no round discs) with a deep blue shadow under them. Middle fully see-through. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-coral-deep-kelp-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | KELP FOREST middle layer, transparent: long wavy kelp fronds seen from above, leaning in from both edges (outer 22% each side), with little floats on them. Middle fully see-through. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-coral-deep-trench-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | BUBBLING VENTS middle layer, transparent: steep dark trench walls along both edges (outer 20% each side), with glowing teal mineral streaks. Middle fully see-through. Tiles top-to-bottom. |
| ✅ | `props/prop-coral-deep-brain-coral.png` | 512×512 | 192×192 | 5 px | top-down | yes | Reef: a round, wrinkly brain coral, orange and yellow. Must not look like a bullet (lumpy, not a smooth disc). |
| ✅ | `props/prop-coral-deep-fan-coral.png` | 512×512 | 192×192 | 5 px | top-down | yes | Reef: a purple sea fan, a lacy flat fan of branches. |
| ✅ | `props/prop-coral-deep-tube-coral.png` | 512×512 | 192×192 | 5 px | top-down | yes | Reef: a cluster of teal tube corals, open tops glowing pale inside (never dark holes with a light ring: they would look like eyes). |
| ✅ | `props/prop-coral-deep-shell.png` | 512×512 | 192×192 | 5 px | top-down | yes | A big spiral sea shell, polished SO shiny it has sparkles (Null's helpers polished it twice). |
| ✅ | `props/prop-coral-deep-starfish.png` | 512×512 | 192×192 | 5 px | top-down | yes | A cheerful yellow-orange starfish resting on the sand. Scenery only: never hurt. |
| ✅ | `props/prop-coral-deep-kelp.png` | 512×512 | 192×192 | 5 px | top-down | yes | Kelp Forest: a clump of kelp seen from above, wavy green leaves with round floats. |
| ✅ | `props/prop-coral-deep-pebbles.png` | 512×512 | 192×192 | 5 px | top-down | yes | Pebbles sorted by size into perfectly straight rows (a helper robot did it). Silly. |
| ✅ | `props/prop-coral-deep-wreck.png` | 512×512 | 192×192 | 5 px | top-down | yes | Shipwreck: the broken front half of an old wooden sailing ship, lying on the sand. |
| ✅ | `props/prop-coral-deep-barrel.png` | 512×512 | 192×192 | 5 px | top-down | yes | Shipwreck: an old barrel on its side, with metal hoops, half in the sand. |
| ✅ | `props/prop-coral-deep-chest.png` | 512×512 | 192×192 | 5 px | top-down | yes | Shipwreck: a closed wooden treasure chest with gold trim and a padlock. |
| ✅ | `props/prop-coral-deep-anchor.png` | 512×512 | 192×192 | 5 px | top-down | yes | Shipwreck: a big rusty anchor with a coil of rope. |
| ✅ | `props/prop-coral-deep-vent.png` | 512×512 | 192×192 | 5 px | top-down | yes | Vents: a rocky chimney on the sea floor, bubbling, with a warm teal glow inside. |
| ✅ | `props/prop-coral-deep-pipe.png` | 512×512 | 192×192 | 5 px | top-down | yes | Vents: a section of Null's big dredge pipe with bolted rings, lying along the floor. |
| ✅ | `props/prop-coral-deep-warning-buoy.png` | 512×512 | 192×192 | 5 px | top-down | yes | Vents: a round warning buoy anchored to the floor, with a red beacon on top. Put the red dome on the exact canvas center: the game blinks its light there. Flat red, one small white highlight, no painted glow. |
| ✅ | `props/prop-coral-deep-pearl.png` | 512×512 | 192×192 | 5 px | top-down | yes | Pearl Grotto: a giant open clam shell holding one big creamy pearl (the shell is scenery, the pearl glows). Cream-white, never pink. |

### Coral Deep secret (clues should be noticeable, not obvious)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-coral-deep-peeker.png` | 256×256 | 64×64 | 8 px | top-down, faces UP | yes | Periscope Peeker (SECRET): a round little spy submarine seen from above, a periscope sticking up from its middle and bending forward, Null's gunmetal and a ring eye on the hull just below the periscope. It sneaks UP from behind the player at the screen's edges and never shoots. FACES UP: the game never turns or spins it, it rises exactly as drawn, so the periscope and nose point up (light from the top-left as usual). It must read as something to SHOOT. |

### Coral Deep shop (Bubble Wrap, Torpedo Pup, Back Splash)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-shield-bubble-wrap.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Bubble Wrap": a shield generator wrapped in a big sheet of shiny bubble wrap, glowing cyan bubbles. Must look nothing like the Umbrella (Neon Bazaar): a squat bumpy dome, no handle, no violet. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-tail-back-splash.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Tail Gun "Back Splash": a chunky backwards-facing nozzle gun with a wide spray head, water splashing out. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-tail-back-splash.png` | 256×256 | 36×36 | 14 px | top-down, faces UP | yes | Back Splash, bolted onto the back of the ship: a short wide nozzle pointing DOWN (backwards), with a fan-shaped spray head. |
| ✅ | `ships/wing-torpedo-pup.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Torpedo Pup (Wingbot): a little round robot-puppy submarine with floppy fin ears and a torpedo tube on its nose, nose up. Same style as the hero ship. Fits either side. Also its own shop icon (about 104 units). |

### Coral Deep boss parts

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `bosses/bosspart-coral-deep-mop.png` | 512×512 | 96×96 | 16 px | top-down, faces DOWN | yes | Octo-Mop's mop head (it flings it out on a chain): a steel ring at the TOP for the chain, a short violet-grey handle, a sea-teal cuff and a big fluffy cream-white mop head with pale teal shading hanging DOWN (like the mop heads on its arms, only bigger). |
| ✅ | `bosses/bosspart-coral-deep-claw.png` | 512×512 | 82×82 | 19 px | top-down, faces DOWN | yes | The Tide Dredger's LEFT claw scoop (a WEAK POINT), redrawn to sit exactly on the claw already painted on the boss: a dark violet hooded scoop opening DOWN, a teal-blue glass window inside, and three pale blunt steel teeth along the bottom. The game mirrors it for the right claw. Shoot both off before its middle can be hurt. |
| ✅ | `bosses/bosspart-coral-deep-claw-stub.png` | 512×512 | 82×82 | 19 px | top-down, faces DOWN | yes | What's left of the LEFT claw once it's shot off: a torn, dented violet hood with the window gone (just a dark hole), no teeth, bent hinge bolts, scorch marks and a few bubbles. The game mirrors it. Same canvas, center and on-screen size as the part, and it covers every bit of the part drawn on the boss. Reads as EMPTY and broken (it also shows while the part is out on its chain). The game adds the sparks. |
| ✅ | `bosses/bosspart-coral-deep-barnacle.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | A barnacle mine (the Tide Dredger dumps them, and Emperor Null borrows them): a teal ball covered in little cream barnacle shells, with a caution-yellow light on top (the game blinks it before it pops into shots). Round, evenly lit; NOT pink. |

### Neon Bazaar robots (shop-robots: they shout sales as they fly in)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-neon-bazaar-tag.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Price Tag: a flying price tag robot, a pointed tag shape with a round hole (the eye socket holds a ring eye) and a string tail flapping behind. A "%" sign drawn on it as a cyan neon line (a symbol, one of the few allowed bits of text). Swarms in formations; fires single shots from the point. When it swoops or crosses the screen, the game turns it to face where it flies; no speed lines. |
| ✅ | `enemies/enemy-neon-bazaar-courier.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Rush Courier: a fast delivery drone carrying a box with a cyan arrow sticker, and two little rotor pods. Lean and pointy so it reads as FAST: show speed with two short cyan stripes painted on its body, inside the outline. The game turns it to face where it swoops, so the front (the bottom) must be obvious; no speed lines behind it. Fires a pair of shots. |
| ✅ | `enemies/enemy-neon-bazaar-cart.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Cart Tank: a hover food-cart on a tank base: a striped violet-and-white awning over the back, steaming soup pots at the front, chunky treads. Ring eye low in the middle, between the middle and the pots. Body only: the turret sits exactly on the canvas center, so keep a plain round dark socket there. |
| ✅ | `enemies/enemy-neon-bazaar-cart-turret.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Cart Tank turret: a round ladle-dome with a short triple barrel pointing down. The code spins it to aim at you, so make it round and evenly lit. No ring eye (the body has it). |
| ✅ | `enemies/enemy-neon-bazaar-spinner.png` | 512×512 | 96×96 | 11 px | top-down, any angle | yes | Sign Spinner: a hovering drone holding a long arrow sign (like the ones people twirl on street corners) that it spins round and round. Ring eye in the hub. The code spins it, so it must look right at any angle. Draw the sign lying left to right across the canvas: its shots fly out along the sign, from both ends. Neon as tubes and lines only (cyan, violet, a little amber), never round pink lamps. |
| ✅ | `enemies/enemy-neon-bazaar-vendor.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Vending Bot: a big boxy flying vending machine: a glass front with rows of little cans and snacks, a coin slot, a prize chute at the bottom, a ring eye in the top panel, cyan trim lines. Tough; scrapping it pays out prizes. |
| ✅ | `enemies/enemy-neon-bazaar-auctioneer.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Auctioneer: a broad hovering robot behind a podium, banging a gavel, with a megaphone horn on each shoulder and a bow tie. Very loud. Fires quick fans of shots. The toughest shop-robot. |

### Neon Bazaar ground targets (things on the ground to blow up)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-neon-bazaar-crate-stack.png` | 512×512 | 96×96 | 11 px | top-down | yes | Crate Stack: three or four shipping crates stacked up, lids popped and robot parts spilling out, a price tag in a cyan neon tube. No eye: it is just junk.Neon as tubes and lines only (cyan, violet, a little amber), never round pink lamps. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-neon-bazaar-sign-turret.png` | 512×512 | 96×96 | 11 px | top-down | yes | Sign Turret body: a small rooftop sign (an arrow in cyan neon tubes) on a metal box, one ring eye on its front edge (the bottom).Neon as tubes and lines only (cyan, violet, a little amber), never round pink lamps. Body only: the gun is a separate picture on top, so leave the middle plain. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-neon-bazaar-sign-turret-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Sign Turret gun: a round violet dome with two short barrels side by side. The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN. |
| ✅ | `ground/ground-neon-bazaar-robo-stall.png` | 512×512 | 128×128 | 8 px | top-down | yes | Robo Stall: a robot market stall seen from above, a striped cyan-and-violet awning over a counter, a gun poking out under the counter at the front (the bottom), one big ring eye on the awning.Neon as tubes and lines only (cyan, violet, a little amber), never round pink lamps. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |

### Neon Bazaar bosses

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `bosses/miniboss-neon-bazaar-mega-register.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | Mega Register mini-boss: a giant flying cash register seen from above: a big number display along the top (showing "999": numbers are fine here), rows of chunky keys, a cash drawer sliding out at the bottom (the coin cannon, at the bottom middle) and a coin chute on each side lower down. A ring eye in the display. |
| ✅ | `bosses/boss-neon-bazaar-ad-bot-blimp.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Ad-Bot Blimp: Null's huge advertising blimp seen from above: a fat violet balloon with tail fins at the top of the canvas, a big screen on each side showing Null's face (about 29% out from the middle, a bit below center), and a gondola with the ring eye hanging under the front, poking out past the balloon's bottom end so you can see it from above (bottom middle: it fires from there). Neon as tubes and lines only (cyan, violet, a little amber), never round pink lamps. Base pose. |
| ✅ | `bosses/boss-neon-bazaar-ad-bot-blimp-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Ad-Bot Blimp, loudspeakers swung out on arms all around it, blasting sound rings (they push you away). Make it as an edit of the base pose so it lines up exactly. |
| ✅ | `bosses/boss-neon-bazaar-ad-bot-blimp-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Ad-Bot Blimp, leaking: patched with tape, one screen cracked and fuzzy, the balloon a bit saggy, a puff of air hissing out. Same pose and canvas as the base. |

### Neon Bazaar backgrounds: every level is its own place, always at night

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-neon-bazaar-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | ROOFTOP RUN ground (level 1, also behind the Neon Bazaar story scenes). A night-market city seen from above: flat rooftops with vents and skylights along both edges, roof trim lit by cyan and violet neon LINES, and a DARK street far below down the middle. Wet and shiny from drizzle. Neon as tubes and lines only (cyan, violet, a little amber), never round pink lamps. Must tile top-to-bottom. |
| ✅ | `backgrounds/bg-neon-bazaar-lanes-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | MARKET LANES ground (level 2, and the Secret Shop with a warm tint). Crowded market lanes from above: rows of striped stall awnings and crates down both edges, painted lane lines and neon reflections in puddles. A dark street in the middle. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-neon-bazaar-plaza-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | MIDNIGHT MADNESS ground (level 3). The big market plaza in a rainstorm: wet tiles in a big pattern, giant screens glowing on the plaza edges (static stripes or simple shapes, no words), rain ripples everywhere. The middle stays a dark wet street so bullets stand out. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-neon-bazaar-towers-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | BILLBOARD SKY ground (level 4). Looking far down between tall towers: tower tops with aircraft-warning stripes, rooftop billboards (pictures, no words) and helipads (a plain ring and cross, no letters), the city street a tiny dark canyon in the middle. A violet glow rising from below. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-neon-bazaar-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Neon Bazaar MIDDLE layer, transparent: building edges and rooftop parapets hugging both edges (outer 20% each side), with zig-zag neon tube trim and hanging sign boxes showing simple pictures (no words). Middle fully see-through. Neon as tubes and lines only (cyan, violet, a little amber), never round pink lamps. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-neon-bazaar-towers-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | BILLBOARD SKY middle layer, transparent: the tops of skyscrapers along both edges (outer 20% each side), with ladders, antenna masts and big billboard frames showing simple pictures (no words), seen from above. Middle fully see-through. Tiles top-to-bottom. |
| ✅ | `props/prop-neon-bazaar-ac-unit.png` | 512×512 | 192×192 | 5 px | top-down | yes | Rooftop: a big air-conditioner box with a round fan grille, dripping a little. |
| ✅ | `props/prop-neon-bazaar-water-tank.png` | 512×512 | 192×192 | 5 px | top-down | yes | Rooftop: a round wooden water tank on stilts, seen from above, with a ladder. |
| ✅ | `props/prop-neon-bazaar-antenna.png` | 512×512 | 192×192 | 5 px | top-down | yes | Rooftop: a TV antenna mast with crossbars and a cyan tip line. |
| ✅ | `props/prop-neon-bazaar-sign-arrow.png` | 512×512 | 192×192 | 5 px | top-down | yes | A neon ARROW sign on a pole: a bent cyan tube arrow (the game makes it glow and flicker). Neon as tubes and lines only (cyan, violet, a little amber), never round pink lamps. |
| ✅ | `props/prop-neon-bazaar-sign-soda.png` | 512×512 | 192×192 | 5 px | top-down | yes | A neon sign shaped like a soda bottle, violet tube outline on a dark box (the game makes it glow and flicker). Neon as tubes and lines only (cyan, violet, a little amber), never round pink lamps. |
| ✅ | `props/prop-neon-bazaar-stall.png` | 512×512 | 192×192 | 5 px | top-down | yes | Lanes: a market stall with a striped violet-and-white awning, a counter of fruit-shaped robot parts. |
| ✅ | `props/prop-neon-bazaar-umbrella.png` | 512×512 | 192×192 | 5 px | top-down | yes | Lanes: a big square stall umbrella from above, stripes in cyan and dark blue, wet and shiny. |
| ✅ | `props/prop-neon-bazaar-crates.png` | 512×512 | 192×192 | 5 px | top-down | yes | Lanes: a stack of crates stamped with silly brand-free labels (arrows, bolts, a fish). |
| ✅ | `props/prop-neon-bazaar-handcart.png` | 512×512 | 192×192 | 5 px | top-down | yes | Lanes: a parked handcart full of glowing jars, two wheels and long handles. |
| ✅ | `props/prop-neon-bazaar-sign-gear.png` | 512×512 | 192×192 | 5 px | top-down | yes | A neon sign shaped like a gear, amber and violet tube outline (the game makes it glow and flicker). Neon as tubes and lines only (cyan, violet, a little amber), never round pink lamps. |
| ✅ | `props/prop-neon-bazaar-puddle.png` | 512×512 | 192×192 | 5 px | top-down | yes | A rain puddle with cyan and violet neon reflections as wobbly LINES (not dots), and a ripple ring. |
| ✅ | `props/prop-neon-bazaar-screen.png` | 512×512 | 192×192 | 5 px | top-down | yes | Plaza: a giant outdoor screen on legs, seen from above at an angle, showing static stripes. |
| ✅ | `props/prop-neon-bazaar-billboard.png` | 512×512 | 192×192 | 5 px | top-down | yes | Billboard Sky: a rooftop billboard frame from above, its panel showing a giant price tag. |
| ✅ | `props/prop-neon-bazaar-dish.png` | 512×512 | 192×192 | 5 px | top-down | yes | Billboard Sky: a satellite dish on a tower top, pointing up and away. |
| ✅ | `props/prop-neon-bazaar-shelf.png` | 512×512 | 192×192 | 5 px | top-down | yes | Secret Shop: a dusty wooden shelf from above with old jars, a teapot and one tiny crown-shaped box. |
| ✅ | `props/prop-neon-bazaar-cushion.png` | 512×512 | 192×192 | 5 px | top-down | yes | Secret Shop: a round rug with a cushion and a sleeping robot cat (eyes closed as two little curves, no ring eye). |

### Neon Bazaar secret (clues should be noticeable, not obvious)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-neon-bazaar-letter-o.png` | 512×512 | 96×96 | 11 px | top-down | yes | Neon Letter "O" (SECRET): one big chunky letter O from a shop sign, made of thick bent cyan neon tube on a dark metal frame, with a small jet pod on each side and a small ring eye on the frame's top-right corner. It zips sideways across the screen and never shoots. The game keeps it upright, so draw the letter the right way up. Taller than it is wide, so it never looks like a ring eye. Must read as the letter at a glance, and as something to SHOOT. |
| ✅ | `enemies/enemy-neon-bazaar-letter-p.png` | 512×512 | 96×96 | 11 px | top-down | yes | Neon Letter "P" (SECRET): one big chunky letter P from a shop sign, made of thick bent cyan neon tube on a dark metal frame, with a small jet pod on each side and a small ring eye on the frame's top-right corner. It zips sideways across the screen and never shoots. The game keeps it upright, so draw the letter the right way up. Make it as an edit of the O (same frame, eye and jets). Must read as the letter at a glance, and as something to SHOOT. |
| ✅ | `enemies/enemy-neon-bazaar-letter-e.png` | 512×512 | 96×96 | 11 px | top-down | yes | Neon Letter "E" (SECRET): one big chunky letter E from a shop sign, made of thick bent cyan neon tube on a dark metal frame, with a small jet pod on each side and a small ring eye on the frame's top-right corner. It zips sideways across the screen and never shoots. The game keeps it upright, so draw the letter the right way up. Make it as an edit of the O (same frame, eye and jets). Must read as the letter at a glance, and as something to SHOOT. |
| ✅ | `enemies/enemy-neon-bazaar-letter-n.png` | 512×512 | 96×96 | 11 px | top-down | yes | Neon Letter "N" (SECRET): one big chunky letter N from a shop sign, made of thick bent cyan neon tube on a dark metal frame, with a small jet pod on each side and a small ring eye on the frame's top-right corner. It zips sideways across the screen and never shoots. The game keeps it upright, so draw the letter the right way up. Make it as an edit of the O (same frame, eye and jets). Must read as the letter at a glance, and as something to SHOOT. |

### Neon Bazaar shop items (Umbrella, Neon Noodle, Firework Pod)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-shield-umbrella.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Umbrella": a neon umbrella with cyan and violet panels and a hooked handle, glowing softly, with raindrops bouncing off. The biggest, fastest-refilling shield so far. Must look nothing like Bubble Wrap (Coral Deep): tall and pointed, with a J handle. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `icons/icon-nose-neon-noodle.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Neon Noodle": a long gun made from a bent cyan neon tube, coiled like a noodle around a dark barrel, with a short violet neon band just behind a white-cyan muzzle glint. Shown about 104 units wide on shop cards and 64 on the results screen; while locked, the game tints it dark grey. |
| ✅ | `ships/mount-nose-neon-noodle.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Neon Noodle, bolted onto the nose: a slim barrel pointing UP wrapped in a coil of cyan neon tube, a white-cyan glowing muzzle with a violet band just behind it (like every gun, the muzzle glints cyan). Sits over the nose tip (center of canvas = 10 units behind the tip). |
| ⬜ | `bullets/shot-player-noodle.png` | 128×128 | 8×44 | — | top-down, faces UP | yes | *Code draws it; art optional:* Neon Noodle shot, pointing UP: a long, thin cyan neon tube with a white-hot core and rounded ends. Goes through several robots. |
| ✅ | `ships/wing-firework-pod.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Firework Pod (Wingbot): a little drone with a bundle of striped firework rockets on its back, nose up. Same style as the hero ship. Fits either side. Also its own shop icon (about 104 units). |

### Neon Bazaar boss parts

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `bosses/bosspart-neon-bazaar-drawer.png` | 512×512 | 96×96 | 16 px | top-down, faces DOWN | yes | The Mega Register's cash drawer (KA-CHING! it shoots out on a chain): a dark box with neon cyan trim, four trays of gold coins and a handle at the front (bottom), with a steel ring at the TOP for the chain. |
| ✅ | `bosses/bosspart-neon-bazaar-coin-bag.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | A coin bag that falls and pops into shots (the Register's sale, the Blimp's bargain bags): a tied canvas money sack with a gold star on the front and a caution-yellow light on the knot. NOT pink. |
| ✅ | `bosses/bosspart-neon-bazaar-screen.png` | 512×512 | 126×126 | 12 px | top-down, faces DOWN | yes | The Ad-Bot Blimp's LEFT side screen (a WEAK POINT), redrawn to sit exactly on the screen already painted on the boss: a dark navy screen in a lilac frame showing a gold crown over a violet hexagon badge with a lilac ring in it (Emperor Null's ad). No real words. The game mirrors it for the right side. |
| ✅ | `bosses/bosspart-neon-bazaar-screen-stub.png` | 512×512 | 126×126 | 12 px | top-down, faces DOWN | yes | What's left of the LEFT screen once it's shot off: the bent lilac frame with the screen smashed out (dark, with a few glass corners left), dangling wires and scorch marks. No crown. The game mirrors it. Same canvas, center and on-screen size as the part, and it covers every bit of the part drawn on the boss. Reads as EMPTY and broken (it also shows while the part is out on its chain). The game adds the sparks. |

### Null Citadel robots (office robots: they keep everything tidy)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-null-citadel-tidy.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Tidy-Bot: a small round cleaning robot with a feather duster for a tail and a little bow tie. Ring eye in the middle. Swarms in neat formations; fires single shots. |
| ✅ | `enemies/enemy-null-citadel-stapler.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Stapler: a flying office stapler, lid open like a beak, with two tiny jet nozzles and speed streaks. Ring eye on the lid. Lean and pointy so it reads as FAST. Fires two staples. |
| ✅ | `enemies/enemy-null-citadel-cabinet.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Cabinet Tank: a grey filing cabinet on tank treads, seen from above, with neat drawer handles and little label tabs. Body only: the turret is a separate picture on top, so leave the top drawer plain. |
| ✅ | `enemies/enemy-null-citadel-cabinet-turret.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Cabinet Tank turret: a round desk-lamp dome with a short triple barrel. The code spins it to aim at you, so make it round and evenly lit. |
| ✅ | `enemies/enemy-null-citadel-cog.png` | 512×512 | 96×96 | 11 px | top-down, any angle | yes | Cog Spinner: a big brass gear with chunky teeth and a ring eye in its hub, three teeth fitted with little gun barrels. The code spins it, so it must look right at any angle. |
| ✅ | `enemies/enemy-null-citadel-crawler.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Belt Crawler: a little cardboard-box robot on tiny treads, a neat label and tape on top, a ring eye peeking out of the flaps. They ride the conveyor belts in perfect lines. |
| ✅ | `enemies/enemy-null-citadel-alarm.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Alarm Clock: a big wind-up alarm clock robot: a round clock face (the ring eye is the middle of the hands), two brass bells on top with a striker between them, little feet. Tough; it moves in clockwork steps, and its bells RING out circles of shots. |

### Null Citadel ground targets (things on the ground to blow up)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-null-citadel-cog-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | Cog Pile: spare brass cogs swept into a perfectly neat cone. No eye: it is just spare parts.Everything perfectly neat and lined up. Funny, never scary. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-null-citadel-stamp-turret.png` | 512×512 | 96×96 | 11 px | top-down | yes | Stamp Turret body: a brass base shaped like the handle of a giant rubber stamp, one ring eye on its front edge (the bottom).Everything perfectly neat and lined up. Funny, never scary. Body only: the gun is a separate picture on top, so leave the middle plain. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-null-citadel-stamp-turret-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Stamp Turret gun: a round brass dome with three short barrels in a fan. The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN. |
| ✅ | `ground/ground-null-citadel-pillbox.png` | 512×512 | 128×128 | 8 px | top-down | yes | Clockwork Pillbox: a round brass bunker with a clock face on its roof (a ring eye where the hands meet), little gun slits all the way round.Everything perfectly neat and lined up. Funny, never scary. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |

### Null Citadel bosses (Emperor Null gets one picture per phase)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `bosses/miniboss-null-citadel-cuckoo-clock.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | Cuckoo Clock mini-boss: a giant carved clock seen from above: a pointy roof at the top, a big clock face with a ring eye in the middle, a little closed door above the face, and a brass pendulum hanging below (bottom middle, where its shots come from). |
| ✅ | `bosses/miniboss-null-citadel-cuckoo-clock-cuckoo.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | Cuckoo Clock, CUCKOO!: the same clock with the little door open and a silly wooden robot bird popping out on a spring, beak wide open. Make it as an edit of the base picture so it lines up exactly. |
| ✅ | `bosses/boss-null-citadel-emperor-null.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Emperor Null, phase 1 TIDY UP: Null's huge body seen from above: a sleek gunmetal dome with his giant ring eye in the middle, a gold crown a bit too big for him, a violet cape, and two long arms holding a mop and a feather duster (about 130 units out from the middle). Same canvas and size as the base picture, so they line up. Everything perfectly neat and lined up. Funny, never scary. |
| ✅ | `bosses/boss-null-citadel-emperor-null-snip.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Emperor Null, phase 2 SNIP SNIP: the same, but both arms hold giant hedge clippers, and little cube-trimmed leaves float around him (a Verdance joke). Same canvas and size as the base picture, so they line up. Everything perfectly neat and lined up. Funny, never scary. |
| ✅ | `bosses/boss-null-citadel-emperor-null-helpers.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Emperor Null, phase 3 HELPERS: the same, with a big magnet glowing on his front and little hatches open all round his edge, where helper robots come out (a Coral Deep joke). Same canvas and size as the base picture, so they line up. Everything perfectly neat and lined up. Funny, never scary. |
| ✅ | `bosses/boss-null-citadel-emperor-null-loud.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Emperor Null, phase 4 ATTENTION!: the same, with his VERY loud speaker raised on a pole and sound rings coming out of it (a Neon Bazaar joke). Same canvas and size as the base picture, so they line up. Everything perfectly neat and lined up. Funny, never scary. |
| ✅ | `bosses/boss-null-citadel-emperor-null-glitch.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Emperor Null, phase 5 KZZT: the same, glitching: his crown slipped sideways, static stripes across him, a spring poking out, his ring eye flickering. Silly, not scary. Same canvas and size as the base picture, so they line up. Everything perfectly neat and lined up. Funny, never scary. |

### The ending: NUL-1 (Emperor Null after his reboot)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `portraits/portrait-nul1-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | NUL-1, happy: a small, round, friendly tidy-up robot with a big curious eye that is a soft violet ring (not a scary one), a tiny feather duster, and Emperor Null's crown far too big for him, slipping over his eye. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-nul1-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | NUL-1, worried and sorry: the same little robot, eye looking down, holding his duster shyly. Same canvas as the happy one. Shown 300 wide in the story's round frame: keep the character inside the circle. |

### Null Citadel backgrounds: a clockwork space station, everything lined up

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-null-citadel-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | POLISHED HALLS ground (level 1, also behind the Null Citadel story scenes). Shiny checker floor tiles in pale lavender along both edges, with reflections, and a long DARK violet carpet with a thin gold trim down the middle. Everything perfectly neat and lined up. Funny, never scary. Must tile top-to-bottom. |
| ✅ | `backgrounds/bg-null-citadel-conveyor-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | CONVEYOR WORKS ground (level 2). Conveyor belts running down both edges, loaded with neat boxes, rollers and yellow-and-black edge stripes. A dark metal walkway down the middle. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-null-citadel-clock-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | THE CLOCK TOWER ground (level 3). Looking down through a glass floor at giant brass gears and clock springs along the edges. The middle is a dark violet carpet bridge over the clockwork. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-null-citadel-throne-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | THE THRONE ROOM ground (level 4). A grand hall: marble floor with gold inlay squares along the edges, and the widest, darkest violet carpet of all down the middle, with gold trim. Everything perfectly neat and lined up. Funny, never scary. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-null-citadel-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Null Citadel MIDDLE layer, transparent: rows of polished pillars and velvet-rope railings hugging both edges (outer 20% each side), seen from above, perfectly spaced. Middle fully see-through. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-null-citadel-clock-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | THE CLOCK TOWER middle layer, transparent: huge brass gear edges and clock hands poking in from both sides (outer 20% each side). Middle fully see-through. Tiles top-to-bottom. |
| ✅ | `props/prop-null-citadel-cabinet.png` | 512×512 | 192×192 | 5 px | top-down | yes | A tall grey filing cabinet from above, its drawers in a neat row, one drawer open showing tidy folders. |
| ✅ | `props/prop-null-citadel-potted-cube.png` | 512×512 | 192×192 | 5 px | top-down | yes | A plant in a pot, trimmed into a PERFECT cube (a Verdance joke). |
| ✅ | `props/prop-null-citadel-sign-tidy.png` | 512×512 | 192×192 | 5 px | top-down | yes | A sign with a big violet check mark in a box, lit by a violet tube (the game makes it glow). |
| ✅ | `props/prop-null-citadel-mop-bucket.png` | 512×512 | 192×192 | 5 px | top-down | yes | A mop bucket on little wheels with a mop standing in it, perfectly straight. |
| ✅ | `props/prop-null-citadel-water-cooler.png` | 512×512 | 192×192 | 5 px | top-down | yes | An office water cooler from above: a round blue bottle on a white stand, with a neat stack of cups. |
| ✅ | `props/prop-null-citadel-box.png` | 512×512 | 192×192 | 5 px | top-down | yes | Conveyor Works: a cardboard box with tape and a label that just says BOX. |
| ✅ | `props/prop-null-citadel-robot-arm.png` | 512×512 | 192×192 | 5 px | top-down | yes | Conveyor Works: a yellow factory robot arm from above, its claw holding a box. |
| ✅ | `props/prop-null-citadel-cog.png` | 512×512 | 192×192 | 5 px | top-down | yes | A brass cog with chunky teeth (the game turns it slowly). Round, so it looks right at any angle. |
| ✅ | `props/prop-null-citadel-cog-big.png` | 512×512 | 192×192 | 5 px | top-down | yes | A BIG brass cog with spokes and a bolt in the middle (the game turns it slowly). Round. |
| ✅ | `props/prop-null-citadel-sign-arrow.png` | 512×512 | 192×192 | 5 px | top-down | yes | Conveyor Works: an arrow sign made of a violet tube, pointing along the belts (the game makes it glow). |
| ✅ | `props/prop-null-citadel-pendulum.png` | 512×512 | 192×192 | 5 px | top-down | yes | The Clock Tower: a brass pendulum with a round weight, seen from above, on a long rod. |
| ✅ | `props/prop-null-citadel-bell.png` | 512×512 | 192×192 | 5 px | top-down | yes | The Clock Tower: a big brass bell from above, with its clapper showing. |
| ✅ | `props/prop-null-citadel-banner.png` | 512×512 | 192×192 | 5 px | top-down | yes | The Throne Room: a long violet banner on a pole with a gold crown stitched on it. |
| ✅ | `props/prop-null-citadel-statue.png` | 512×512 | 192×192 | 5 px | top-down | yes | The Throne Room: a little statue of Emperor Null striking a grand pose, pointing at nothing in particular. |

### Null Citadel shop items (Brass Bell, Cog Cannon, Cuckoo)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-shield-brass-bell.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Brass Bell": a shiny brass bell with a violet ribbon, little ring-ring lines around it. The quickest shield to refill. |
| ✅ | `icons/icon-nose-cog-cannon.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Cog Cannon": a chunky gun with a drum of brass cogs on top, one cog loaded at the muzzle. |
| ✅ | `ships/mount-nose-cog-cannon.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Cog Cannon, bolted onto the nose: a short brass barrel pointing UP with a little drum of cogs. Sits over the nose tip (center of canvas = 10 units behind the tip). |
| ⬜ | `bullets/shot-player-cog.png` | 128×128 | 18×18 | — | top-down, any angle | yes | *Code draws it; art optional:* Cog Cannon shot: a small cog with chunky teeth, bright cyan (like every player shot) with a white-hot middle. Goes through a couple of robots. |
| ✅ | `ships/wing-cuckoo.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Cuckoo (Wingbot): the little wooden robot bird from the Cuckoo Clock, now on YOUR side, flapping, beak pointing up. Same style as the hero ship. Fits either side. |

### Null Citadel boss parts

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `bosses/bosspart-null-citadel-mop.png` | 512×512 | 96×96 | 16 px | top-down, faces DOWN | yes | Emperor Null's LEFT arm mop (a WEAK POINT that shoots out on a chain), redrawn to sit exactly on the mop already painted on his left arm: a brown wooden handle, a gold band, and a fan of cream strands, at the same slant as on the boss. Left arm only (the right arm holds the feather duster). |
| ✅ | `bosses/bosspart-null-citadel-mop-stub.png` | 512×512 | 96×96 | 16 px | top-down, faces DOWN | yes | What's left on his LEFT arm once the mop is gone: a snapped-off stub of the wooden handle in a bent gold band, splinters, a few loose cream strands and scorch marks. Same canvas, center and on-screen size as the part, and it covers every bit of the part drawn on the boss. Reads as EMPTY and broken (it also shows while the part is out on its chain). The game adds the sparks. |
| ✅ | `bosses/bosspart-null-citadel-duster.png` | 512×512 | 96×96 | 16 px | top-down, faces DOWN | yes | Emperor Null's RIGHT arm feather duster (a WEAK POINT that shoots out on a chain), redrawn to sit exactly on the duster already painted on his right arm: a violet handle, a gold band and three fluffy cream feather plumes, at the same slant as on the boss. Not mirrored. |
| ✅ | `bosses/bosspart-null-citadel-duster-stub.png` | 512×512 | 96×96 | 16 px | top-down, faces DOWN | yes | What's left on his RIGHT arm once the duster is gone: a snapped-off stub of the violet handle in a bent gold band, a few loose cream feathers and scorch marks. Same canvas, center and on-screen size as the part, and it covers every bit of the part drawn on the boss. Reads as EMPTY and broken (it also shows while the part is out on its chain). The game adds the sparks. |
| ✅ | `bosses/bosspart-null-citadel-megaphone.png` | 512×512 | 120×120 | 13 px | top-down, faces DOWN | yes | Emperor Null's megaphone (phase 4's WEAK POINT: his rings of sound come out of it), redrawn to sit exactly on the megaphone already painted on his chest: a brass horn pointing DOWN at you, a small brown neck at the top, widening to a round opening with a bright cyan rim and a dark inside. |
| ✅ | `bosses/bosspart-null-citadel-megaphone-stub.png` | 512×512 | 120×120 | 13 px | top-down, faces DOWN | yes | What's left of the megaphone once it's shot off: a crumpled, torn brass neck with the horn gone, a dark empty hole, a bent bracket and scorch marks. No cyan rim. Same canvas, center and on-screen size as the part, and it covers every bit of the part drawn on the boss. Reads as EMPTY and broken (it also shows while the part is out on its chain). The game adds the sparks. |
| ✅ | `bosses/bosspart-null-citadel-cuckoo.png` | 512×512 | 96×96 | 16 px | top-down, faces DOWN | yes | The Cuckoo Clock's bird (it springs out at you): a carved-wood robot bird on a yellow coiled spring (the spring at the TOP), wings out, bolt eyes and an open brass beak pointing DOWN. Silly, not scary. |

### Junk Dimension robots (the secret world)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-junk-dimension-sock.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Sock Bot: a little gunmetal robot snug inside a striped odd sock (teal with orange and gold stripes, never pink), its round face and ring eye peeking out of the toe at the bottom. Two stubby thruster arms. Silly, not scary. |
| ✅ | `enemies/enemy-junk-dimension-dust-bunny.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Dust Bunny Bot: a fluffy grey ball of lint with two antenna "ears" tipped with gold balls, and a ring eye in the middle. A robot, not an animal. Comes in big swarms; never shoots. |
| ✅ | `enemies/enemy-junk-dimension-windup.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Wind-Up Bot: a boxy old tin toy robot with a big gold wind-up key in its back (top of the canvas), little claw hands out to the sides, an orange painted stripe and a ring eye. |
| ✅ | `enemies/enemy-junk-dimension-boot.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Boot Tank: one lonely old brown boot rebuilt as a tank: tank treads down both sides, the toe pointing down at you, laces criss-crossing with the two ends sticking up like antennas, a gunmetal robot core in the opening and a ring eye on the toe. |

### Junk Dimension ground targets (things on the ground to blow up)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-junk-dimension-toy-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | Lost Things Heap: a heap of lost odds and ends (buttons, keys, a spring, a sock, a marble) with purple and gold glints. No eye: it is just junk. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-junk-dimension-toybox-turret.png` | 512×512 | 96×96 | 11 px | top-down | yes | Toy Box Turret body: a wind-up toy box with a key on its side and its lid open, one ring eye on its front edge (the bottom). Body only: the gun is a separate picture on top, so leave the middle plain. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-junk-dimension-toybox-turret-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Toy Box Turret gun: a round dome on a spring, popping out of the box, with one short barrel. A robot, not a clown: no face. The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN. |
| ✅ | `ground/ground-junk-dimension-cushion-fort.png` | 512×512 | 128×128 | 8 px | top-down | yes | Cushion Fort: a little fort built from lost couch cushions leaning together, a gun in the doorway at the front (the bottom), one big ring eye on the top cushion. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |

### Junk Dimension backgrounds: a purple-and-gold void of lost things

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-junk-dimension-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | THE VOID ground (The Lost Sock Nebula and the Lost and Found, also behind the Junk Dimension story scenes). Deep purple space with slow purple and gold swirls and tiny gold sparkles at the edges, faint floating junk shapes (socks, bolts), and a very dark, calm purple lane down the middle. Must tile top-to-bottom. |
| ✅ | `backgrounds/bg-junk-dimension-drawer-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | THE ODD SOCK DRAWER ground. Looking down into a giant wooden drawer: long wooden boards with grain and knots along both edges, dark side walls, and a dark purple felt lining down the middle (calm, for bullets). A few soft fluff specks. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-junk-dimension-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Junk Dimension MIDDLE layer, transparent: dim heaps of lost things hugging both edges (outer 18% each side): crates, balls, books, hats, broken toys, with a thin gold rim of light on their inner side. Middle fully see-through. Tiles top-to-bottom. |
| ✅ | `props/prop-junk-dimension-sock.png` | 512×512 | 192×192 | 5 px | top-down | yes | An odd sock: teal with orange and gold stripes, a pale cuff, and a little hole in the toe. |
| ✅ | `props/prop-junk-dimension-shoe.png` | 512×512 | 192×192 | 5 px | top-down | yes | A single old brown shoe seen from above, laces undone and flopping out. |
| ✅ | `props/prop-junk-dimension-teapot.png` | 512×512 | 192×192 | 5 px | top-down | yes | A teal teapot with no lid (you can see it is empty), a gold band, a spout and a handle. |
| ✅ | `props/prop-junk-dimension-duck.png` | 512×512 | 192×192 | 5 px | top-down | yes | A bright yellow rubber duck toy with an orange beak and a simple dot eye (a toy, never a ring eye). Floating along, happy as ever. |
| ✅ | `props/prop-junk-dimension-bolt.png` | 512×512 | 192×192 | 5 px | top-down | yes | A big steel bolt that fits nothing: a six-sided head and a threaded shaft, lying at an angle. |
| ✅ | `props/prop-junk-dimension-blocks.png` | 512×512 | 192×192 | 5 px | top-down | yes | Three toy blocks in a little heap: red-orange, sky blue and gold, each with a chunky letter. |
| ✅ | `props/prop-junk-dimension-cushion.png` | 512×512 | 192×192 | 5 px | top-down | yes | A squashed purple couch cushion with gold piping and four button dimples. |

### Junk Dimension shop (Vac Pup, Couch Cushion)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-shield-couch-cushion.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Couch Cushion": a big puffy purple couch cushion with gold piping and button dimples, with a soft gold shield glow around it. |
| ✅ | `ships/wing-vac-pup.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Vac Pup (Wingbot): a little round robot-vacuum puppy in the hero's amber paint, floppy ears, a cockpit-glass face (no ring eye: it's on your side), and a gold sweeping brush at its front, nose up. Same style as the hero ship. It spins as it nibbles robots. |

### Junk Dimension boss parts

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `bosses/bosspart-junk-dimension-brush.png` | 256×256 | 56×56 | 14 px | top-down, faces DOWN | yes | Sir Lintsalot's LEFT side brush (a WEAK POINT), redrawn to sit exactly on the brush already painted on him: a dark violet hub with a slotted bolt and four grey bristle tufts in an X, like a robot vacuum's. The game mirrors it for the right side. |
| ✅ | `bosses/bosspart-junk-dimension-brush-stub.png` | 256×256 | 56×56 | 14 px | top-down, faces DOWN | yes | What's left of the LEFT brush once it's shot off: the bare dark hub with a snapped bolt, four short broken bristle stumps and a puff of dust. The game mirrors it. Same canvas, center and on-screen size as the part, and it covers every bit of the part drawn on the boss. Reads as EMPTY and broken (it also shows while the part is out on its chain). The game adds the sparks. |
| ✅ | `bosses/bosspart-junk-dimension-lint.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | A lint ball that falls out of Sir Lintsalot's burst dust bag and pops into shots: a fluffy grey-lilac ball with fluff bumps all round and a caution-yellow light on top. NOT pink. |

## Priority 5: Supernova Mode (M7)

### Far Rift robots (glitchy, spooky-silly, never scary)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-far-rift-blip.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Blip: a little robot with an old TV set for a head, one bent antenna, the screen showing a ring eye through soft static. Skips sideways in glitchy jumps. Fires single shots. |
| ✅ | `enemies/enemy-far-rift-scrambler.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Scrambler: a robot made of jumbled square pixel blocks that never quite line up (a few blocks offset sideways, like a bad signal). Ring eye in the middle. Fast swooper; the code turns it to face where it flies, so draw it facing down. |
| ✅ | `enemies/enemy-far-rift-rabbit-ears.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Rabbit Ears: a squat tank on treads, like the base of an old TV aerial, crawling over the crystal floor. Body only: the turret is a separate picture on top, so leave the middle plain. |
| ✅ | `enemies/enemy-far-rift-rabbit-ears-turret.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Rabbit Ears turret: a round dome with two long "rabbit ear" antennas making a V, and a short barrel between them. The code spins it to aim, so keep the dome round and evenly lit. |
| ✅ | `enemies/enemy-far-rift-echo.png` | 512×512 | 96×96 | 11 px | top-down, any angle | yes | Echo Bot: a round satellite-dish robot that spins, a ring eye in the middle of the dish, three little emitters on the rim (its shots come from them). The code spins the whole picture, so keep it round. |
| ✅ | `enemies/enemy-far-rift-hum.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Big Hum: a big chunky old TV set on hover jets, screen full of fuzzy static with a ring eye peeking through, two knobs and a little antenna. Hums. Fires wide fans. |
| ✅ | `enemies/enemy-far-rift-spark-plug.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Spark Plug: a small friendly-ish robot hugging a big glowing gold spark plug (it drops a Spark shard when scrapped). Ring eye, but rounder and less grumpy than the others. Never shoots. |

### Far Rift ground targets (things on the ground to blow up)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ground/ground-far-rift-pixel-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | Pixel Heap: a heap of big loose square pixels in rift blues and violets, a few slipping sideways like a glitch. No eye: it is just junk. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-far-rift-glitch-tower.png` | 512×512 | 96×96 | 11 px | top-down | yes | Glitch Tower body: a crooked little antenna tower on a slab, bits of it slipping sideways like a glitch, one ring eye on its front edge (the bottom). Body only: the gun is a separate picture on top, so leave the middle plain. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |
| ✅ | `ground/ground-far-rift-glitch-tower-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Glitch Tower gun: a round dome with three short barrels in a fan, with faint scanlines across it. The code spins it to aim, so make it round and evenly lit, barrel pointing DOWN. |
| ✅ | `ground/ground-far-rift-static-bunker.png` | 512×512 | 128×128 | 8 px | top-down | yes | Static Bunker: a bunker built from old TV sets stacked together, every screen showing fuzzy grey static, one big ring eye on the middle screen. Spooky-silly, never scary. It sits flat ON the ground, seen from straight above, and scrolls past with it. No pink anywhere (pink round dots are only robot bullets). |

### Far Rift bosses

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `bosses/miniboss-far-rift-loading-wheel.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | Loading Wheel mini-boss: a big round "please wait" wheel: a ring of 8 glowing dots getting brighter round the circle, on a gunmetal hub with one big ring eye. Two gun ports low on the hub (about 27% out, below center). Silly, not scary. |
| ✅ | `bosses/boss-far-rift-static-prime-1.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | STATIC PRIME, phase 1 "Tuning in": the final boss. A huge old-fashioned TV-set robot seen from above: a wide cabinet with a curved screen full of soft violet static, a giant ring eye glowing through it, two long rabbit-ear antennas in a V on top, a round speaker cone either side of the screen (gun spots, about 27% out from the middle and a little below it), a mouth-like speaker slot under the screen (gun spot, about 31% below the middle), knobs, little hover jets. Imposing but spooky-SILLY: think a grumpy old telly, not a monster. One form per phase, same canvas. |
| ✅ | `bosses/boss-far-rift-static-prime-2.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Static Prime, phase 2 "Channel surfing": same pose. Its screen shows colorful test-card bars and the antennas spark at the tips. |
| ✅ | `bosses/boss-far-rift-static-prime-3.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Static Prime, phase 3 "Full volume": same pose. Speaker grilles swung open, little sound rings coming out, the cabinet shaking, a dent or two. |
| ✅ | `bosses/boss-far-rift-static-prime-4.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Static Prime, phase 4 "Spark shield": same pose, screen almost white with static, cracks of light at the edges. The game draws its crackly violet shield bubble on top (code), so do not draw one. |

### Far Rift backgrounds: a crackling tear in space

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-far-rift-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | THE TEAR ground (level 1, also behind the Far Rift story scenes). A deep violet-blue void seen from above, with floating crystal shards and faint zig-zag cracks of light along both edges, a few tiny stars, and a dark, calm lane down the middle. Never pink round blobs. Must tile top-to-bottom. |
| ✅ | `backgrounds/bg-far-rift-snow-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | CHANNEL SNOW ground (level 2): the void covered in pale TV-snow at the edges (grey-lavender speckle), fading to a darker calm middle lane. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-far-rift-buffer-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | BUFFER ZONE ground (level 3): a pale blue void that "never finished loading": half-drawn crystal outlines, chunky blurry pixel blocks and dotted rings along the edges. Darker middle lane. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-far-rift-signal-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | THE SIGNAL ground (level 4): the heart of the rift. Darkest violet, with bright white-hot zig-zag cracks running down both edges and blue-violet glow around them. Very dark middle lane. Tiles top-to-bottom. |
| ✅ | `backgrounds/bg-far-rift-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Far Rift MIDDLE layer, transparent: big jagged crystal shards and broken rock floating along both edges (outer 20% each side), lit blue-violet. Middle fully see-through. Tiles top-to-bottom. |
| ✅ | `props/prop-far-rift-crystal.png` | 512×512 | 192×192 | 5 px | top-down | yes | A tall glowing rift crystal, blue-violet, with a bright white core. Sharp, not round. |
| ✅ | `props/prop-far-rift-shards.png` | 512×512 | 192×192 | 5 px | top-down | yes | A cluster of small floating crystal shards, scattered, catching the light. |
| ✅ | `props/prop-far-rift-old-tv.png` | 512×512 | 192×192 | 5 px | top-down | yes | A broken old TV set drifting in space, screen full of static, one bent antenna. Silly, not spooky. |
| ✅ | `props/prop-far-rift-dish.png` | 512×512 | 192×192 | 5 px | top-down | yes | A small old satellite dish on a rock, pointing at the sky, a tiny blinking light. |
| ✅ | `props/prop-far-rift-pixels.png` | 512×512 | 192×192 | 5 px | top-down | yes | A floating clump of big square "pixels" in blue, violet and white, like a glitch made real. |
| ✅ | `props/prop-far-rift-mini-tear.png` | 512×512 | 192×192 | 5 px | top-down | yes | A small zig-zag tear in space, white-hot in the middle with blue-violet edges and tiny sparks. |
| ✅ | `props/prop-far-rift-loading-ring.png` | 512×512 | 192×192 | 5 px | top-down | yes | Buffer Zone: a ring of 8 dots, half of them dim, like a "please wait" sign lying in space. |

### Far Rift story: Static Prime

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `portraits/portrait-static-prime-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Static Prime, neutral: the giant old TV-set robot face, screen of soft static with a big ring eye through it, rabbit-ear antennas. Loud and lonely, not scary. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-static-prime-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Static Prime, happy (after the true ending): the static clears to a bright smiling screen, antennas perked up. Shown 300 wide in the story's round frame: keep the character inside the circle. |
| ✅ | `portraits/portrait-static-prime-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Static Prime, worried: wobbly static lines, antennas drooping. Shown 300 wide in the story's round frame: keep the character inside the circle. |

### Supernova Hangar tier (Star Shower, Star Halo, Twinkle)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-nose-star-shower.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Star Shower": a gold gun with a wide fan-shaped muzzle, little gold stars spilling out of it. Clearly better than normal gear. |
| ✅ | `ships/mount-nose-star-shower.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Star Shower, bolted onto the nose: a short gold barrel pointing UP with a wide fan-shaped muzzle and a star on top. Sits over the nose tip (center of canvas = 10 units behind the tip). |
| ⬜ | `bullets/shot-player-star.png` | 128×128 | 22×22 | — | top-down, any angle | yes | *Code draws it; art optional:* Star Shower shot: a small 5-point gold star with a white core and a soft gold glow. Never pink, never a plain round disc (round discs are robot bullets). |
| ✅ | `icons/icon-shield-halo.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Star Halo": a glowing gold ring of light floating over a small shield generator, little stars around it. |
| ✅ | `ships/wing-twinkle.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Twinkle (Wingbot): a tiny five-point gold star robot with two little cyan eyes and a small twin barrel at its top point. Same style as the hero ship. Fits either side. Also its own shop icon (about 104 units). |

### True ending: the Rift Runner (legendary hull)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/hull-rift-runner-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Rift Runner, LOOK 1: the one-of-a-kind legendary hull, a sleek arrowhead with swept-forward wing tips and a split tail, amber enamel (it gets painted), a star-gold trim line. Already cool at look 1. |
| ✅ | `ships/hull-rift-runner-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Rift Runner, LOOK 2: wingtip cannons and a second engine, the gold trim line now runs down both wings. |
| ✅ | `ships/hull-rift-runner-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Rift Runner, LOOK 3: glowing blue-violet rift crystals set into the wings, longer, sharper outline. |
| ✅ | `ships/hull-rift-runner-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Rift Runner, LOOK 4 "Legend": polished white-and-gold armor, three engines, crystal wingtip lights. The coolest ship in the whole game. |

### Far Rift boss parts

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `bosses/bosspart-far-rift-knob.png` | 512×512 | 72×72 | 21 px | top-down, faces DOWN | yes | Static Prime's big LEFT volume knob (a WEAK POINT: turn it down!), bolted onto the lower left corner of his TV cabinet: a big version of the little knobs painted on his front, with a thick dark rim, grippy ridges, a pale blue-grey face and a yellow pointer turned all the way UP, on a small bracket. The game mirrors it for the right corner. |
| ✅ | `bosses/bosspart-far-rift-knob-stub.png` | 512×512 | 72×72 | 21 px | top-down, faces DOWN | yes | What's left once the big knob is shot off: the bare bracket with a snapped-off shaft sticking out of a dark hole, a cracked rim of tick marks and scorch marks. The game mirrors it. Same canvas, center and on-screen size as the part, and it covers every bit of the part drawn on the boss. Reads as EMPTY and broken (it also shows while the part is out on its chain). The game adds the sparks. |
| ✅ | `bosses/bosspart-far-rift-static.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | A blob of static Static Prime drops (it pops into shots): a grey blob with white static dashes and a caution-yellow light on top. Spooky-silly, NOT pink. |

## Sounds (not for the ChatGPT designer)

- Format: MP3, 44.1 kHz.
- The game makes simple synth placeholders for all of these, so nothing is blocked.
- Real sounds can come from anywhere later, as long as the filenames match.

### New weapons: Rustfall shop (Wishbone, Wrench Saw)

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-saw-bite.mp3` | 0.1 | no | Wrench Saw bites a robot: a short metal grind, "rrzt". Plays several times a second, so keep it soft. |

### New weapons and the Thunder Toaster: Frostline shop (Boom Tube, Nail Gun, Saw Bot, Mini Boom, Wishbone Jr)

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-missile-launch.mp3` | 0.3 | no | Boom Tube fires: a soft "thunk" then a rising whoosh. |
| ⬜ | `audio/sfx-boom.mp3` | 0.3 | no | A missile goes boom: a punchy pop, smaller than a robot bursting. |

### Sounds: first playable

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-shot.mp3` | 0.1 | no | Player cannon shot (soft, plays very often). |
| ⬜ | `audio/sfx-hit.mp3` | 0.1 | no | Bullet hits a robot. |
| ⬜ | `audio/sfx-explode.mp3` | 0.4 | no | Robot bursts into scrap: clanky pop, not scary. |
| ⬜ | `audio/sfx-pickup-scrap.mp3` | 0.2 | no | Scrap collected: a bright clink. |
| ⬜ | `audio/sfx-pickup-power.mp3` | 0.4 | no | Power-up collected. |
| ⬜ | `audio/sfx-shield-hit.mp3` | 0.2 | no | Shield takes a hit. |
| ⬜ | `audio/sfx-armor-hit.mp3` | 0.3 | no | Armor takes a hit (clunk). |
| ⬜ | `audio/sfx-ui-tap.mp3` | 0.1 | no | Button tap. |

### Sounds: Hangar + Rustfall

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-ui-buy.mp3` | 0.4 | no | Bought an item: ka-ching with clanks. |
| ⬜ | `audio/sfx-ui-sell.mp3` | 0.3 | no | Sold an item. |
| ⬜ | `audio/sfx-ui-error.mp3` | 0.3 | no | Not enough scrap / can't do that. |
| ⬜ | `audio/sfx-droid-blip-1.mp3` | 0.3 | no | Droid "voice" blip, used on every dialogue line (variation 1). |
| ⬜ | `audio/sfx-droid-blip-2.mp3` | 0.3 | no | Droid voice blip (variation 2). |
| ⬜ | `audio/sfx-droid-blip-3.mp3` | 0.3 | no | Droid voice blip, panicky (variation 3). |
| ⬜ | `audio/sfx-warp-detected.mp3` | 1.0 | no | WARP DETECTED! alarm, exciting not scary. |
| ⬜ | `audio/sfx-spark-burst.mp3` | 1.0 | no | Spark Burst whoosh that clears the screen. |
| ⬜ | `audio/sfx-boss-warning.mp3` | 2.0 | no | Boss incoming siren. |
| ⬜ | `audio/sfx-level-clear.mp3` | 2.0 | no | Level complete fanfare. |
| ⬜ | `audio/music-hangar.mp3` | 60–120, loops | yes | Hangar: chill junkyard workshop groove. |
| ⬜ | `audio/music-rustfall.mp3` | 60–120, loops | yes | Rustfall levels: upbeat desert adventure. |
| ⬜ | `audio/music-boss.mp3` | 60–120, loops | yes | Boss fight: big and heroic. |
| ⬜ | `audio/music-canyon.mp3` | 60–120, loops | yes | Crawler Canyon: echoing, galloping desert chase. |
| ⬜ | `audio/music-storm.mp3` | 60–120, loops | yes | Scrap Storm: fast and windy. |
| ⬜ | `audio/music-den.mp3` | 60–120, loops | yes | Scrapjaw's Den: tense, sneaking up on the boss. |
| ⬜ | `audio/music-victory.mp3` | 6 | no | Level clear jingle (about 6 seconds, does not loop). |

### Sounds: story + map

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-title.mp3` | 60–120, loops | yes | Title theme: epic and fun. |
| ⬜ | `audio/music-map.mp3` | 60–120, loops | yes | Galaxy map: wonder and adventure. |
| ⬜ | `audio/music-story.mp3` | 60–120, loops | yes | Cutscenes: light, comic. |
| ⬜ | `audio/sfx-power-stall.mp3` | 0.5 | no | Power Core runs dry: a sad engine sputter going down (plays rarely). |

### Sounds: boss parts and signature moves

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-boss-clink.mp3` | 0.1 | no | A shot bounces off a boss whose weak points are still on: a tiny bright metal "clink!" (plays a lot, so keep it quiet). |
| ⬜ | `audio/sfx-boss-move.mp3` | 0.4 | no | A boss winds up its signature move: a rising "here it comes!" whoop. Exciting, not scary. |

### Sounds: rare power-ups

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-boost-full-blast.mp3` | 0.5 | no | Grabbed Full Blast: a bright power-up chord that climbs fast, "vwee-OW!" |
| ⬜ | `audio/sfx-boost-shimmer-shell.mp3` | 0.5 | no | Grabbed Shimmer Shell: a sparkly, twinkling chime, like a magic bubble. |
| ⬜ | `audio/sfx-boost-zoom-juice.mp3` | 0.5 | no | Grabbed Zoom Juice: a quick rising "zwoop!" with a little slurp at the start. |
| ⬜ | `audio/sfx-boost-end.mp3` | 0.3 | no | A rare power-up ran out: a short, soft falling "bwoop". |

### Sounds: close calls and rewards

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-close-call.mp3` | 0.1 | no | A robot bullet just missed: a tiny, bright "tink" whoosh. Plays a lot when weaving, so keep it very soft. |
| ⬜ | `audio/sfx-unlock.mp3` | 0.8 | no | A new paint or sticker is earned: a happy little fanfare, three rising notes and a sparkle. |

### Sounds: Frostline

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-frostline.mp3` | 60–120, loops | yes | Crackle Plains: bright, chilly adventure with ringing arpeggios. |
| ⬜ | `audio/music-frost-lake.mp3` | 60–120, loops | yes | Frozen Lake (and the Crystal Cave): calm and glittery, the northern lights. |
| ⬜ | `audio/music-blizzard.mp3` | 60–120, loops | yes | Whiteout: fast and stormy, wind howling. |
| ⬜ | `audio/music-ice-fortress.mp3` | 60–120, loops | yes | The Ice Fortress: a slow, cold march toward the boss. |
| ⬜ | `audio/music-cryo.mp3` | 60–120, loops | yes | Cryo Sentinel boss fight: big, icy and heroic. |

### Sounds: Verdance

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-verdance.mp3` | 60–120, loops | yes | Canopy Run: a sunny, bouncy jungle hop. |
| ⬜ | `audio/music-falls.mp3` | 60–120, loops | yes | Waterfall Gorge (and Glowcap Grotto): flowing and calm, like falling water. |
| ⬜ | `audio/music-hedge-maze.mp3` | 60–120, loops | yes | The Hedge Maze: a neat, plinky robot march. Very tidy. |
| ⬜ | `audio/music-cube-factory.mp3` | 60–120, loops | yes | The Cube Factory: clanky and serious, machines thumping. |
| ⬜ | `audio/music-logger.mp3` | 60–120, loops | yes | Logger Walker boss fight: big, stompy and heroic. |

### Sounds: Coral Deep

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-coral-deep.mp3` | 60–120, loops | yes | Glow Reef: bouncy, bubbly island adventure. |
| ⬜ | `audio/music-kelp-forest.mp3` | 60–120, loops | yes | Kelp Forest (and the Pearl Grotto): dreamy and swaying, light through the water. |
| ⬜ | `audio/music-shipwreck.mp3` | 60–120, loops | yes | Shipwreck Shoals: a jaunty sea-adventure tune. |
| ⬜ | `audio/music-trench.mp3` | 60–120, loops | yes | The Bubbling Vents: a slow, deep march toward the boss. |
| ⬜ | `audio/music-dredger.mp3` | 60–120, loops | yes | Tide Dredger boss fight: big, fast and heroic. |

### Sounds: Neon Bazaar

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-neon-bazaar.mp3` | 60–120, loops | yes | Rooftop Run: bouncy night-market city pop with jazzy chords. |
| ⬜ | `audio/music-bazaar-lanes.mp3` | 60–120, loops | yes | Market Lanes (and the Secret Shop): a laid-back walking-bass shuffle, like haggling. |
| ⬜ | `audio/music-midnight-sale.mp3` | 60–120, loops | yes | Midnight Madness: fast and frantic, rain and a ticking clock. |
| ⬜ | `audio/music-billboard-sky.mp3` | 60–120, loops | yes | Billboard Sky: a big bright march high above the city. |
| ⬜ | `audio/music-ad-bot.mp3` | 60–120, loops | yes | Ad-Bot Blimp boss fight: a catchy advert jingle gone wrong, big and loud. |

### Sounds: Null Citadel

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-null-citadel.mp3` | 60–120, loops | yes | Polished Halls: a neat, stately clockwork march. |
| ⬜ | `audio/music-conveyor-works.mp3` | 60–120, loops | yes | Conveyor Works: busy machines rattling along, quick and bouncy. |
| ⬜ | `audio/music-clock-tower.mp3` | 60–120, loops | yes | The Clock Tower: tick-tock, a little mysterious. |
| ⬜ | `audio/music-throne-room.mp3` | 60–120, loops | yes | The Throne Room: a grand royal march. |
| ⬜ | `audio/music-emperor-null.mp3` | 60–120, loops | yes | Emperor Null, the final fight: fast, heroic and huge. |

### Sounds: the Junk Dimension

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-junk-dimension.mp3` | 60–120, loops | yes | The Lost Sock Nebula: floaty and curious, like a toy box tipped over in space. |
| ⬜ | `audio/music-junk-drawer.mp3` | 60–120, loops | yes | The Odd Sock Drawer and the Lost and Found: a fast, bouncy scrap rush. |
| ⬜ | `audio/music-junk-night.mp3` | 60–120, loops | yes | Topsy-Turvy Night: sneaky and silly, in a minor key. Never scary. |
| ⬜ | `audio/music-lintsalot.mp3` | 60–120, loops | yes | Sir Lintsalot's boss fight: big, fast and heroic, with a bit of a wink. |

### Sounds: Far Rift

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-far-rift.mp3` | 60–120, loops | yes | The Tear: floaty and curious, twinkly arpeggios that skip like a glitchy TV. |
| ⬜ | `audio/music-channel-snow.mp3` | 60–120, loops | yes | Channel Snow: fast and fizzy, a static-y gallop. |
| ⬜ | `audio/music-buffer-zone.mp3` | 60–120, loops | yes | Buffer Zone: stop-start, like something that will not finish loading. |
| ⬜ | `audio/music-the-signal.mp3` | 60–120, loops | yes | The Signal: a slow, big march toward the end of everything. |
| ⬜ | `audio/music-static-prime.mp3` | 60–120, loops | yes | Static Prime boss fight: loud, heroic and a little silly. The last fight of the game. |
