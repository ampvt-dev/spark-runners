# Spark Runners: Asset List

> **Generated file.** Don't edit by hand. It is made from `src/data/assets.ts` by `npm run assets`.
> ✅ means the file is already in `public/assets/`.

This is the handoff between the programmer (Claude Code) and the designer (ChatGPT).
Every picture the game needs is listed here with its exact filename and size.

## Progress

| Priority | Designer files | Delivered |
|---|---|---|
| 1 | 40 | 40 |
| 2 | 99 | 94 |
| 3 | 25 | 25 |
| 4 | 81 | 0 |
| 4–5 | more planned (see the end) | — |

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
- No cast shadows on sprites (the code adds drop shadows).
- Keep glows tight.

**Ink.**
- The outline is 2 px *on screen*, or 3 px for bosses and mini-bosses.
- The **Ink** column gives that width in pixels on the delivered picture.
- If you work at 1024 px instead, multiply by 1024 ÷ the delivered width.

**Sets that must line up.** These must share the same canvas, center and footprint:
- Hull stages 1–3.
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
- The mid layer is separate transparent **props** that the game scatters along the edges.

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
| accent: neon-bazaar | #EAB368 |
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
| ✅ | `ships/hull-scrapper-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Starter hull (REDO: see design/feedback-08.md). LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-scrapper-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Starter hull (REDO: see design/feedback-08.md). LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-scrapper-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Starter hull (REDO: see design/feedback-08.md). LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `ships/hull-dune-hopper-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Dune Hopper (Rustfall shop, light and fast) (REDO: see design/feedback-08.md), LOOK 1 "Junk": a slim, long sand-skimmer with thin swept wings and one engine, a bit scuffed. |
| ✅ | `ships/hull-dune-hopper-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Dune Hopper (Rustfall shop, light and fast) (REDO: see design/feedback-08.md), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-dune-hopper-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Dune Hopper (Rustfall shop, light and fast) (REDO: see design/feedback-08.md), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-dune-hopper-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Dune Hopper (Rustfall shop, light and fast) (REDO: see design/feedback-08.md), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |
| ✅ | `ships/hull-tin-turtle-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tin Turtle (Rustfall shop, slow and very tough), LOOK 1 "Junk": a wide, armored shell-shaped fighter with a stubby nose and two engines, dented. |
| ✅ | `ships/hull-tin-turtle-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tin Turtle (Rustfall shop, slow and very tough) (REDO: see design/feedback-08.md), LOOK 2 "Fixed up": clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| ✅ | `ships/hull-tin-turtle-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tin Turtle (Rustfall shop, slow and very tough) (REDO: see design/feedback-08.md), LOOK 3 "High-tech": sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| ✅ | `ships/hull-tin-turtle-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | Tin Turtle (Rustfall shop, slow and very tough) (REDO: see design/feedback-08.md), LOOK 4 "Hero": polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. The coolest ship on the planet. |

### Wingbots

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `ships/wing-buzz-drone.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Buzz Drone: a tiny escort fighter that always fires straight ahead. Same style as the hero ship, not a ball. Fits either side. |
| ✅ | `ships/wing-rocket-pod.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Rocket Pod: a sleek little launcher drone with a rack of rockets showing. Fits either side. |
| ✅ | `ships/mount-nose-scatter-pipe.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Scatter Pipe, bolted onto the ship's nose: a cluster of 3 short barrels fanned out. Sits over the nose tip (center of canvas = 10 units behind the tip). |
| ✅ | `ships/mount-nose-bolt-driver.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Bolt Driver, bolted onto the nose: one fat barrel on a coral block (like its shop icon), a glowing cyan ring at the muzzle. Sits over the nose tip. |
| ✅ | `ships/mount-tail-back-blaster.png` | 256×256 | 36×36 | 14 px | top-down, faces UP | yes | Back Blaster, bolted onto the back of the ship: a small round turret with a barrel pointing DOWN (backwards). |
| ✅ | `bullets/shot-rocket.png` | 128×128 | 14×32 | 8 px | top-down, faces UP | yes | Rocket from the Rocket Pod, nose up (the game rotates it as it homes). |

### Shop icons: Rustfall items

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `icons/icon-nose-rivet-blaster.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Rivet Blaster": starter cannon that fires straight rivets. |
| ✅ | `icons/icon-nose-scatter-pipe.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Scatter Pipe": fans shots out in a spread. |
| ✅ | `icons/icon-tail-back-blaster.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Tail Gun "Back Blaster": shoots behind you, or out to the sides. |
| ✅ | `icons/icon-shield-tin-dome.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Tin Dome": starter shield, small and slow to recharge. |
| ✅ | `icons/icon-shield-hubcap.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Hubcap": holds more and recharges faster. |
| ✅ | `icons/icon-power-battery-can.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Battery Can": starter core, barely enough energy. |
| ✅ | `icons/icon-power-dynamo.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Dynamo": more energy for bigger guns. Cadet pilots start with it. |
| ✅ | `icons/icon-nose-bolt-driver.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Bolt Driver": a chunky rivet gun that fires big bolts that punch through robots. |
| ✅ | `icons/icon-power-turbo-kettle.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Turbo Kettle": a souped-up kettle-shaped reactor with a whistle. Lots of energy. |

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
| ✅ | `portraits/portrait-kestrel-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Old Kestrel (name may change): gruff old junkyard owner and retired ace pilot. Goggles on the forehead, big gloves. |
| ✅ | `portraits/portrait-kestrel-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Kestrel, secretly proud (trying not to smile). |
| ✅ | `portraits/portrait-kestrel-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Kestrel, worried. |
| ✅ | `portraits/portrait-null-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Emperor Null, neutral: cold, sleek robot brain with a huge ring eye. Dramatic, not scary. |
| ✅ | `portraits/portrait-null-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Emperor Null, smug. |
| ✅ | `portraits/portrait-null-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Emperor Null, glitching and annoyed. |
| ✅ | `portraits/portrait-scrapjaw-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Scrapjaw, Null's boss on Rustfall: a huge junk robot that is mostly jaw. Silly-menacing, matches the boss sprite. |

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

### Rustfall secrets (clues should be noticeable, not obvious)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `enemies/enemy-rustfall-drone-odd.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Odd Drone: the normal drone in unusual teal and gold. Shoot it before it escapes to open a warp. |
| ✅ | `props/prop-rustfall-cracked-wall.png` | 512×512 | 192×192 | 5 px | top-down | yes | Cracked scrap wall with a dark gap you could just fly through. |
| ✅ | `fx/fx-spark-glow.png` | 256×256 | 96×96 | 5 px | top-down | yes | Faint Spark glow hinting at a secret: a very soft gold shimmer. |
| ✅ | `pickups/pickup-spark-key.png` | 128×128 | 44×44 | 6 px | top-down | yes | Spark Key: one of 3 hidden keys. A gold key with a spark in its handle. |
| ✅ | `enemies/enemy-secret-vacuum.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Robo-Vac: a round robot vacuum cleaner. They come in a silly swarm in a secret level. |
| ✅ | `backgrounds/bg-rustfall-night-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | Rustfall at night for the secret level (your Desert Signal look): indigo dunes, dark calm lane. Same tiling rules. |

### Droid sidekick (name to be decided)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `portraits/portrait-droid-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Droid sidekick, neutral. Nervous-but-brave co-pilot. Must not look like any famous movie droid. |
| ✅ | `portraits/portrait-droid-happy.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Droid, happy. |
| ✅ | `portraits/portrait-droid-worried.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Droid, worried. |
| ✅ | `portraits/portrait-droid-panic.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Droid, full panic (for "WARP DETECTED!"). |

### Hero avatars (6 choices; range of skin tones, hair, gender-neutral flight suits)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `portraits/portrait-hero-1-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 1 of 6: junkyard kid in a patched flight suit, neutral face. |
| ✅ | `portraits/portrait-hero-2-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 2 of 6: junkyard kid in a patched flight suit, neutral face. |
| ✅ | `portraits/portrait-hero-3-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 3 of 6: junkyard kid in a patched flight suit, neutral face. |
| ✅ | `portraits/portrait-hero-4-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 4 of 6: junkyard kid in a patched flight suit, neutral face. |
| ✅ | `portraits/portrait-hero-5-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 5 of 6: junkyard kid in a patched flight suit, neutral face. |
| ✅ | `portraits/portrait-hero-6-neutral.png` | 1024×1024 | 320×320 | 6 px | 3/4 view | yes | Hero avatar 6 of 6: junkyard kid in a patched flight suit, neutral face. |

### New weapons: Rustfall shop (Wishbone, Wrench Saw)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `icons/icon-nose-wishbone.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Wishbone": a Y-shaped twin-barrel gun, like a wishbone, its two barrels angled apart. Shoots a V of shots with a gap in the middle. |
| ⬜ | `icons/icon-nose-wrench-saw.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Wrench Saw": a round buzzsaw blade made of wrenches (their jaws are the teeth) on a short arm. Spins in front of the ship and chews robots. |
| ⬜ | `ships/mount-nose-wishbone.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Wishbone, bolted onto the nose: a Y-shaped fork, two short barrels angled out (about 12° each way) with cyan tips. Sits over the nose tip (center of canvas = 10 units behind the tip). |
| ⬜ | `ships/mount-nose-wrench-saw.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Wrench Saw arm, bolted onto the nose: a stubby gunmetal boom pointing UP with a round axle hub at its top end (the spinning blade sits on the hub). Sits over the nose tip. |
| ⬜ | `bullets/blade-wrench-saw.png` | 256×256 | 72×72 | 7 px | top-down, any angle | yes | Wrench Saw BLADE, seen from above: a round saw blade made of 8 wrenches arranged like spokes, their open jaws forming the teeth around the rim, with a bolt-head hub in the middle. Steel grey with amber trim and a few bright glints. The code spins it fast and makes it up to 96 units at full power, so keep it perfectly round and evenly lit. |
| ⬜ | `bullets/shot-player-chevron.png` | 128×128 | 16×20 | — | top-down, faces UP | yes | *Code draws it; art optional:* Wishbone shot: a small cyan chevron (an arrowhead "^" shape) with a white core, pointing UP. |

## Priority 3: story + galaxy map (M5)

### Galaxy map

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ✅ | `backgrounds/bg-galaxy-map.png` | 1024×1536 | full screen | — | illustration | **solid** | Galaxy map backdrop: deep space with soft nebulas. The game places planets and routes on top. |
| ✅ | `map/planet-rustfall.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Rustfall: orange desert planet with scrap-heap rings. |
| ✅ | `map/planet-frostline.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Frostline: icy blue moon with canyon cracks. |
| ✅ | `map/planet-verdance.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Verdance: green jungle planet with giant trees. |
| ✅ | `map/planet-coral-deep.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Coral Deep: ocean planet with coral reef islands. |
| ✅ | `map/planet-neon-bazaar.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | Neon Bazaar: asteroid market city covered in signs. |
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
| ✅ | `icons/icon-memory-chip.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Memory Chip: a little data chip with a glowing label. Shown on the Chips screen (56 units), faded until found. |
| ✅ | `pickups/pickup-memory-chip.png` | 128×128 | 44×44 | 6 px | top-down | yes | Memory Chip pickup, as it floats in a level. |

## Priority 4: worlds 2–6 (M6)

### New weapons: Frostline shop (Boom Tube, Nail Gun, Saw Bot, Mini Boom, Wishbone Jr)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `icons/icon-nose-boom-tube.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Boom Tube": a chunky launch tube with a fat missile peeking out of the front and a red-and-white striped tip. |
| ⬜ | `icons/icon-power-thunder-toaster.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Power Core "Thunder Toaster": a chunky chrome toaster with a lightning bolt on the side and purple sparks crackling out of the bread slots. The most energy of all. |
| ⬜ | `icons/icon-nose-nail-gun.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Nail Gun": a stubby, fast nail gun with a long strip of nails feeding into its side. |
| ⬜ | `ships/mount-nose-boom-tube.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Boom Tube, bolted onto the nose: one wide round launch tube pointing UP, with a dark opening and a hazard stripe around the rim. Sits over the nose tip. |
| ⬜ | `ships/mount-nose-nail-gun.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Nail Gun, bolted onto the nose: a short square barrel pointing UP, a nail strip along one side, a tiny glowing cyan muzzle. Sits over the nose tip. |
| ⬜ | `bullets/shot-player-missile.png` | 128×128 | 16×40 | 6 px | top-down, faces UP | yes | Boom Tube missile, nose UP: chunky white-and-red missile with little fins and a cyan flame at the back. It creeps out slowly, then zooms off. |
| ⬜ | `bullets/shot-player-nail.png` | 128×128 | 6×24 | — | top-down, faces UP | yes | *Code draws it; art optional:* Nail Gun nail, point UP: a thin silver nail with a flat head at the bottom and a thin cyan glow around it. |
| ⬜ | `ships/wing-saw-bot.png` | 256×256 | 56×56 | 9 px | top-down, any angle | yes | Saw Bot (Wingbot): a little round saw drone, seen from above: a small wrench-tooth saw blade around a round gunmetal body with one cyan eye in the middle. The code spins the whole picture, so keep it round. Fits either side. |
| ⬜ | `ships/wing-mini-boom.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Mini Boom (Wingbot): a stubby little launcher drone with one fat missile on top, nose up. Same style as the hero ship. Fits either side. |
| ⬜ | `ships/wing-wishbone-jr.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Wishbone Jr (Wingbot): a tiny drone with a Y-shaped twin barrel at its front. Same style as the hero ship. Fits either side. |

### Frostline robots

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `enemies/enemy-frostline-flurry.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Flurry: a small six-armed snowflake drone, one ring eye in the middle, frosty white-blue tips on gunmetal arms. Swarms in formations; fires single ice pellets. |
| ⬜ | `enemies/enemy-frostline-skater.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Skater: a sleek wedge-shaped robot riding on two long ice-skate blades. The fastest swooper on Frostline. Lean and pointy so it reads as FAST. |
| ⬜ | `enemies/enemy-frostline-plow.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Snowplow: a chunky ground tank with treads and a wide V-shaped plow blade at the front (the bottom of the canvas). Body only: the turret is a separate picture on top, so leave the middle plain. |
| ⬜ | `enemies/enemy-frostline-plow-turret.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Snowplow turret: a round dome with a short twin barrel. The code spins it to aim at you, so make it round and evenly lit. |
| ⬜ | `enemies/enemy-frostline-icebreaker.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Icebreaker: a heavy hovering robot with a huge drill-shaped ice-breaker prow pointing down at you, frosted armor plates and side thrusters. Fires a wide fan of shots. |
| ⬜ | `enemies/enemy-frostline-mine.png` | 512×512 | 96×96 | 11 px | top-down, any angle | yes | Frost Mine: a round floating mine with stubby icicle spikes all around and a ring eye in the middle. The code spins it while it drifts, then it pops out a ring of ice shots. Round and evenly lit. |

### Frostline bosses

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `bosses/miniboss-frostline-blizzard-blower.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | Blizzard Blower mini-boss: a hovering robot built around ONE giant fan facing you (big round blades in a cage), with snow-cannon nozzles on both sides. Its wind pushes the player away. The code can't spin the blades, so draw them mid-spin with motion lines. |
| ⬜ | `bosses/boss-frostline-cryo-sentinel.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Cryo Sentinel: a towering old ice-guard robot seen from above. Broad frosted shoulders with a cannon on each (about 27% out from the middle, a bit below center), a helmet with one big ring eye, a sealed chest plate. Base pose. |
| ⬜ | `bosses/boss-frostline-cryo-sentinel-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Cryo Sentinel, chest plate swung open to show a glowing cyan frost core (it breathes in and pulls you closer). Make it as an edit of the base pose so it lines up exactly. |
| ⬜ | `bosses/boss-frostline-cryo-sentinel-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Cryo Sentinel, battered: cracked ice armor, a missing shoulder plate, frosty sparks. Same pose and canvas as the base. |

### Frostline backgrounds: every level is its own place

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `backgrounds/bg-frostline-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | CRACKLE PLAINS ground (level 1, also behind the Frostline story scenes). Snowfields on an icy blue moon seen from above, split by long jagged canyon cracks that glow pale blue inside, near the edges. Wind ripples in the snow. Calm, darker blue-grey middle lane. Must tile top-to-bottom. |
| ⬜ | `backgrounds/bg-frostline-lake-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | FROZEN LAKE ground (level 2). Smooth dark-blue lake ice seen from above: white crack lines, frozen bubbles, snow dusting the edges, a snowy shore down both sides. A very calm, dark middle lane. Tiles top-to-bottom. |
| ⬜ | `backgrounds/bg-frostline-storm-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | WHITEOUT ground (level 3). The snowfield lost in a blizzard: blown snow streaks, half-buried rocks, soft drifts. Grey-white and low contrast, but keep the middle lane a bit darker so pink bullets still stand out. Tiles top-to-bottom. |
| ⬜ | `backgrounds/bg-frostline-fortress-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | ICE FORTRESS ground (level 4). The floor of Null's fortress carved from blue ice: big ice-brick tiles, metal grates, and glowing cyan coolant channels running top to bottom along both sides (not the middle lane). Tiles top-to-bottom. |
| ⬜ | `backgrounds/bg-frostline-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Frostline MIDDLE layer, transparent: jagged ice-canyon cliff edges and snow ridges hugging both edges (outer 20% each side), deep blue shadow in the cracks. Middle fully see-through. Tiles top-to-bottom. |
| ⬜ | `backgrounds/bg-frostline-fortress-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | ICE FORTRESS middle layer, transparent: ice walls, battlements and frozen pipes along both edges (outer 20% each side), seen from above. Middle fully see-through. Tiles top-to-bottom. |
| ⬜ | `props/prop-frostline-ice-rock.png` | 512×512 | 192×192 | 5 px | top-down | yes | A blue-grey boulder with a snowy cap and a few icicles. |
| ⬜ | `props/prop-frostline-crystals.png` | 512×512 | 192×192 | 5 px | top-down | yes | A cluster of pale blue ice crystals poking out of the snow. |
| ⬜ | `props/prop-frostline-wreck.png` | 512×512 | 192×192 | 5 px | top-down | yes | A wrecked Null scout ship, frozen solid under the snow. |
| ⬜ | `props/prop-frostline-geyser.png` | 512×512 | 192×192 | 5 px | top-down | yes | A frost geyser: a hole in the ice puffing cold white vapor. |
| ⬜ | `props/prop-frostline-drift.png` | 512×512 | 192×192 | 5 px | top-down | yes | A big wind-shaped snowdrift with a sharp crest and a blue shadow. |
| ⬜ | `props/prop-frostline-hole.png` | 512×512 | 192×192 | 5 px | top-down | yes | Lake: a round fishing hole in the ice, dark water inside, cracks around it. |
| ⬜ | `props/prop-frostline-floe.png` | 512×512 | 192×192 | 5 px | top-down | yes | Lake: a flat chunk of broken ice floating on dark water. |
| ⬜ | `props/prop-frostline-snowbot.png` | 512×512 | 192×192 | 5 px | top-down | yes | Lake: a snowman made to look like a robot (bucket head, bolt buttons, twig antenna). Silly. |
| ⬜ | `props/prop-frostline-pylon.png` | 512×512 | 192×192 | 5 px | top-down | yes | Whiteout: a tall marker pylon with a frozen orange flag, leaning in the wind. |
| ⬜ | `props/prop-frostline-sled.png` | 512×512 | 192×192 | 5 px | top-down | yes | Whiteout: an abandoned cargo sled with a tarp and crates, dusted with snow. |
| ⬜ | `props/prop-frostline-pillar.png` | 512×512 | 192×192 | 5 px | top-down | yes | Fortress: a thick six-sided ice pillar with a metal cap. |
| ⬜ | `props/prop-frostline-cannon.png` | 512×512 | 192×192 | 5 px | top-down | yes | Fortress: a frost cannon on the wall (just decoration, it never shoots). |
| ⬜ | `props/prop-frostline-vent.png` | 512×512 | 192×192 | 5 px | top-down | yes | Fortress: a coolant vent grate puffing cold cyan mist. |
| ⬜ | `props/prop-frostline-warning.png` | 512×512 | 192×192 | 5 px | top-down | yes | Fortress: a red warning beacon on an ice post (the game makes it blink). |

### Frostline secret (clues should be noticeable, not obvious)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `enemies/enemy-frostline-jammer.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Signal Jammer (SECRET): a squat radio tower on a little ice base, seen from above: an antenna mast with a red light on top, hazard stripes, Null's purple and a ring eye. It sits at the very edge of Frozen Lake and never shoots. It must read as something to SHOOT, not scenery. |

### Neon Bazaar robots (shop-robots: they shout sales as they fly in)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `enemies/enemy-neon-bazaar-tag.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Price Tag: a flying price tag robot, a pointed tag shape with a round hole (the eye socket holds a ring eye) and a string tail flapping behind. A "%" sign drawn on it in cyan. Swarms in formations; fires single shots. |
| ⬜ | `enemies/enemy-neon-bazaar-courier.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | Rush Courier: a fast delivery drone carrying a box with a cyan arrow sticker, two little rotor pods and speed streaks. Lean and pointy so it reads as FAST. Fires a pair of shots. |
| ⬜ | `enemies/enemy-neon-bazaar-cart.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | Cart Tank: a hover food-cart on a tank base: a striped violet-and-white awning over the back, steaming soup pots, chunky treads. Body only: the turret is a separate picture on top, so leave the middle plain. |
| ⬜ | `enemies/enemy-neon-bazaar-cart-turret.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | Cart Tank turret: a round ladle-dome with a short triple barrel. The code spins it to aim at you, so make it round and evenly lit. |
| ⬜ | `enemies/enemy-neon-bazaar-spinner.png` | 512×512 | 96×96 | 11 px | top-down, any angle | yes | Sign Spinner: a hovering drone holding a long arrow sign (like the ones people twirl on street corners) that it spins round and round. Ring eye in the hub. The code spins it, so it must look right at any angle. Neon as tubes and lines only (cyan, violet, a little amber), never round pink lamps. |
| ⬜ | `enemies/enemy-neon-bazaar-vendor.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Vending Bot: a big boxy flying vending machine: a glass front with rows of little cans and snacks, a coin slot, a prize chute at the bottom, a ring eye in the top panel, cyan trim lines. Tough; scrapping it pays out prizes. |
| ⬜ | `enemies/enemy-neon-bazaar-auctioneer.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | Auctioneer: a broad hovering robot behind a podium, banging a gavel, with a megaphone horn on each shoulder and a bow tie. Very loud. Fires quick fans of shots. The toughest shop-robot. |

### Neon Bazaar bosses

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `bosses/miniboss-neon-bazaar-mega-register.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | Mega Register mini-boss: a giant flying cash register seen from above: a big number display along the top (showing "999"), rows of chunky keys, a cash drawer sliding out at the bottom (the coin cannon, at the bottom middle) and a coin chute on each side lower down. A ring eye in the display. |
| ⬜ | `bosses/boss-neon-bazaar-ad-bot-blimp.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Ad-Bot Blimp: Null's huge advertising blimp seen from above: a fat violet balloon with tail fins at the top of the canvas, a big screen on each side showing Null's face (about 29% out from the middle, a bit below center), and a gondola underneath (bottom middle) with a ring eye. Neon as tubes and lines only (cyan, violet, a little amber), never round pink lamps. Base pose. |
| ⬜ | `bosses/boss-neon-bazaar-ad-bot-blimp-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Ad-Bot Blimp, loudspeakers swung out on arms all around it, blasting sound rings (they push you away). Make it as an edit of the base pose so it lines up exactly. |
| ⬜ | `bosses/boss-neon-bazaar-ad-bot-blimp-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | Ad-Bot Blimp, leaking: patched with tape, one screen cracked and fuzzy, the balloon a bit saggy, a puff of air hissing out. Same pose and canvas as the base. |

### Neon Bazaar backgrounds: every level is its own place, always at night

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `backgrounds/bg-neon-bazaar-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | ROOFTOP RUN ground (level 1, also behind the Neon Bazaar story scenes). A night-market city seen from above: flat rooftops with vents and skylights along both edges, roof trim lit by cyan and violet neon LINES, and a DARK street far below down the middle. Wet and shiny from drizzle. Neon as tubes and lines only (cyan, violet, a little amber), never round pink lamps. Must tile top-to-bottom. |
| ⬜ | `backgrounds/bg-neon-bazaar-lanes-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | MARKET LANES ground (level 2, and the Secret Shop with a warm tint). Crowded market lanes from above: rows of striped stall awnings and crates down both edges, painted lane lines and neon reflections in puddles. A dark street in the middle. Tiles top-to-bottom. |
| ⬜ | `backgrounds/bg-neon-bazaar-plaza-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | MIDNIGHT MADNESS ground (level 3). The big market plaza in a rainstorm: wet tiles in a big pattern, giant screens glowing on the plaza edges, rain ripples everywhere. The middle stays a dark wet street so bullets stand out. Tiles top-to-bottom. |
| ⬜ | `backgrounds/bg-neon-bazaar-towers-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | BILLBOARD SKY ground (level 4). Looking far down between tall towers: tower tops with aircraft-warning stripes and rooftop billboards, the city street a tiny dark canyon in the middle. A violet glow rising from below. Tiles top-to-bottom. |
| ⬜ | `backgrounds/bg-neon-bazaar-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | Neon Bazaar MIDDLE layer, transparent: building edges and rooftop parapets hugging both edges (outer 20% each side), with zig-zag neon tube trim and hanging sign boxes. Middle fully see-through. Neon as tubes and lines only (cyan, violet, a little amber), never round pink lamps. Tiles top-to-bottom. |
| ⬜ | `backgrounds/bg-neon-bazaar-towers-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | BILLBOARD SKY middle layer, transparent: the tops of skyscrapers along both edges (outer 20% each side), with ladders, antenna masts and big billboard frames, seen from above. Middle fully see-through. Tiles top-to-bottom. |
| ⬜ | `props/prop-neon-bazaar-ac-unit.png` | 512×512 | 192×192 | 5 px | top-down | yes | Rooftop: a big air-conditioner box with a round fan grille, dripping a little. |
| ⬜ | `props/prop-neon-bazaar-water-tank.png` | 512×512 | 192×192 | 5 px | top-down | yes | Rooftop: a round wooden water tank on stilts, seen from above, with a ladder. |
| ⬜ | `props/prop-neon-bazaar-antenna.png` | 512×512 | 192×192 | 5 px | top-down | yes | Rooftop: a TV antenna mast with crossbars and a cyan tip line. |
| ⬜ | `props/prop-neon-bazaar-sign-arrow.png` | 512×512 | 192×192 | 5 px | top-down | yes | A neon ARROW sign on a pole: a bent cyan tube arrow (the game makes it glow and flicker). Neon as tubes and lines only (cyan, violet, a little amber), never round pink lamps. |
| ⬜ | `props/prop-neon-bazaar-sign-soda.png` | 512×512 | 192×192 | 5 px | top-down | yes | A neon sign shaped like a soda bottle, violet tube outline on a dark box (the game makes it glow and flicker). Neon as tubes and lines only (cyan, violet, a little amber), never round pink lamps. |
| ⬜ | `props/prop-neon-bazaar-stall.png` | 512×512 | 192×192 | 5 px | top-down | yes | Lanes: a market stall with a striped violet-and-white awning, a counter of fruit-shaped robot parts. |
| ⬜ | `props/prop-neon-bazaar-umbrella.png` | 512×512 | 192×192 | 5 px | top-down | yes | Lanes: a big square stall umbrella from above, stripes in cyan and dark blue, wet and shiny. |
| ⬜ | `props/prop-neon-bazaar-crates.png` | 512×512 | 192×192 | 5 px | top-down | yes | Lanes: a stack of crates stamped with silly brand-free labels (arrows, bolts, a fish). |
| ⬜ | `props/prop-neon-bazaar-handcart.png` | 512×512 | 192×192 | 5 px | top-down | yes | Lanes: a parked handcart full of glowing jars, two wheels and long handles. |
| ⬜ | `props/prop-neon-bazaar-sign-gear.png` | 512×512 | 192×192 | 5 px | top-down | yes | A neon sign shaped like a gear, amber and violet tube outline (the game makes it glow and flicker). Neon as tubes and lines only (cyan, violet, a little amber), never round pink lamps. |
| ⬜ | `props/prop-neon-bazaar-puddle.png` | 512×512 | 192×192 | 5 px | top-down | yes | A rain puddle with cyan and violet neon reflections as wobbly LINES (not dots), and a ripple ring. |
| ⬜ | `props/prop-neon-bazaar-screen.png` | 512×512 | 192×192 | 5 px | top-down | yes | Plaza: a giant outdoor screen on legs, seen from above at an angle, showing static stripes. |
| ⬜ | `props/prop-neon-bazaar-billboard.png` | 512×512 | 192×192 | 5 px | top-down | yes | Billboard Sky: a rooftop billboard frame from above, its panel showing a giant price tag. |
| ⬜ | `props/prop-neon-bazaar-dish.png` | 512×512 | 192×192 | 5 px | top-down | yes | Billboard Sky: a satellite dish on a tower top, pointing up and away. |
| ⬜ | `props/prop-neon-bazaar-shelf.png` | 512×512 | 192×192 | 5 px | top-down | yes | Secret Shop: a dusty wooden shelf from above with old jars, a teapot and one tiny crown-shaped box. |
| ⬜ | `props/prop-neon-bazaar-cushion.png` | 512×512 | 192×192 | 5 px | top-down | yes | Secret Shop: a round rug with a cushion and a sleeping robot cat (dot eyes, no ring eye). |

### Neon Bazaar secret (clues should be noticeable, not obvious)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `enemies/enemy-neon-bazaar-letter-o.png` | 512×512 | 96×96 | 11 px | top-down | yes | Neon Letter "O" (SECRET): one big chunky letter O from a shop sign, made of bent cyan neon tube on a dark metal frame, with a tiny jet underneath and a small ring eye on the frame. It zips sideways across the screen and never shoots. Must read as the letter at a glance, and as something to SHOOT. |
| ⬜ | `enemies/enemy-neon-bazaar-letter-p.png` | 512×512 | 96×96 | 11 px | top-down | yes | Neon Letter "P" (SECRET): one big chunky letter P from a shop sign, made of bent cyan neon tube on a dark metal frame, with a tiny jet underneath and a small ring eye on the frame. It zips sideways across the screen and never shoots. Must read as the letter at a glance, and as something to SHOOT. |
| ⬜ | `enemies/enemy-neon-bazaar-letter-e.png` | 512×512 | 96×96 | 11 px | top-down | yes | Neon Letter "E" (SECRET): one big chunky letter E from a shop sign, made of bent cyan neon tube on a dark metal frame, with a tiny jet underneath and a small ring eye on the frame. It zips sideways across the screen and never shoots. Must read as the letter at a glance, and as something to SHOOT. |
| ⬜ | `enemies/enemy-neon-bazaar-letter-n.png` | 512×512 | 96×96 | 11 px | top-down | yes | Neon Letter "N" (SECRET): one big chunky letter N from a shop sign, made of bent cyan neon tube on a dark metal frame, with a tiny jet underneath and a small ring eye on the frame. It zips sideways across the screen and never shoots. Must read as the letter at a glance, and as something to SHOOT. |

### Neon Bazaar shop items (Bubble Wrap, Neon Noodle, Firework Pod)

| Done | File | Size | On screen | Ink | View | Alpha | Description |
|---|---|---|---|---|---|---|---|
| ⬜ | `icons/icon-shield-bubble-wrap.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Shield Core "Bubble Wrap": a puffy roll of bubble wrap glowing soft cyan, a few bubbles popped. Big, bouncy and fast to refill. |
| ⬜ | `icons/icon-nose-neon-noodle.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | Nose Cannon "Neon Noodle": a long gun made from a bent cyan neon tube, coiled like a noodle around a dark barrel, with a violet glowing tip. |
| ⬜ | `ships/mount-nose-neon-noodle.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | Neon Noodle, bolted onto the nose: a slim barrel pointing UP wrapped in a coil of cyan neon tube, a violet glowing muzzle. Sits over the nose tip (center of canvas = 10 units behind the tip). |
| ⬜ | `bullets/shot-player-noodle.png` | 128×128 | 8×44 | — | top-down, faces UP | yes | *Code draws it; art optional:* Neon Noodle shot, pointing UP: a long, thin cyan neon tube with a white-hot core and rounded ends. Goes through several robots. |
| ⬜ | `ships/wing-firework-pod.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | Firework Pod (Wingbot): a little drone with a bundle of striped firework rockets on its back, nose up. Same style as the hero ship. Fits either side. |

## Priorities 4–5: planned

Exact filenames get added here when we reach these milestones. The patterns show the naming.

### Priority 4: worlds 2–6 (M6)

| Group | Filename pattern | How many | Size | Notes |
|---|---|---|---|---|
| Worlds 3–6: robots | `enemy-{world}-{role}.png` | 5 per world × 4 worlds | 256–512, as Rustfall | You name them and give each a one-line gimmick (your deliverable 4). Cover the same roles as Rustfall: swarmer, swooper, ground turret, spinner, heavy. One new trick per world. |
| Worlds 3–6: mini-bosses and bosses | `miniboss-{world}-{name}.png, boss-{world}-{name}[-attack|-damaged].png` | 1 mini-boss + 3 boss poses per world | 512 / 1024 | Bosses: Logger Walker (Verdance), Tide Dredger (Coral Deep), Ad-Bot Blimp (Neon Bazaar). Emperor Null gets one sprite per phase instead of poses. |
| Worlds 3–6: backgrounds and props | `bg-{world}-far.png, prop-{world}-{name}.png, bg-{world}-secret-far.png` | 1 far + 6 props + 1–2 secret backgrounds per world | 1024×1536 / 512 | Dark, calm center lane in every world; bright color at the edges. Include one secret clue prop per world. |
| Worlds 2–6: hulls and shop icons | `hull-{name}-{1|2|3}.png, icon-{slot}-{name}.png, wing-{name}.png` | 4 hulls × 3 stages, ~15 item icons, ~4 Wingbots | 512 / 256 | One new hull each for Frostline, Verdance, Coral Deep and Neon Bazaar. Names come from your deliverable 8. |
| Junk Dimension and endings | `bg-junk-dimension-far.png, prop-junk-dimension-{name}.png, enemy-junk-dimension-{role}.png, scene-ending-{1-3}.png` | 1 far + 6 props + 3 robots + 3 story pictures | as above | Where Null dumps "deleted" things. Ending: the hero reboots Null; every robot wakes up free. |
| Hero avatar expressions | `portrait-hero-{1-6}-{happy|worried}.png` | 12 | 1024 | Nice to have. Edits of each neutral avatar. |

### Priority 5: Supernova Mode (M7)

| Group | Filename pattern | How many | Size | Notes |
|---|---|---|---|---|
| Supernova: elite robots | `{enemy key}-elite.png` | one per robot (~35) | same as the original | Same silhouette, star-gold-and-violet scheme, extra armor pieces. |
| Supernova: gear and UI | `hull-nova-{name}-{1|2|3}.png, icon-{slot}-nova-{name}.png, ui-*-gold.png` | 3 hulls × 3 stages, ~12 icons, gold UI set | 512 / 256 / as UI | Clearly more powerful than normal gear. |
| World 7: The Far Rift | `bg-far-rift-far.png, prop-far-rift-{name}.png, enemy-far-rift-{role}.png, boss-far-rift-static-prime-{1-4}.png` | 1 far + 6 props + 5 robots + 4 boss phases | as above | Static Prime: the most imposing design in the game, still not scary for a 7-year-old. One form per phase. |
| True ending | `hull-legend-{1|2|3}.png, scene-true-ending-{1-3}.png` | 3 + 3 | 512 / 1024×1536 | The one-of-a-kind legendary hull (with gold paint) and the true-ending pictures. |

## Sounds (not for the ChatGPT designer)

- Format: MP3, 44.1 kHz.
- The game makes simple synth placeholders for all of these, so nothing is blocked.
- Real sounds can come from anywhere later, as long as the filenames match.

### New weapons: Rustfall shop (Wishbone, Wrench Saw)

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/sfx-saw-bite.mp3` | 0.1 | no | Wrench Saw bites a robot: a short metal grind, "rrzt". Plays several times a second, so keep it soft. |

### New weapons: Frostline shop (Boom Tube, Nail Gun, Saw Bot, Mini Boom, Wishbone Jr)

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

### Sounds: Frostline

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-frostline.mp3` | 60–120, loops | yes | Crackle Plains: bright, chilly adventure with ringing arpeggios. |
| ⬜ | `audio/music-frost-lake.mp3` | 60–120, loops | yes | Frozen Lake (and the Crystal Cave): calm and glittery, the northern lights. |
| ⬜ | `audio/music-blizzard.mp3` | 60–120, loops | yes | Whiteout: fast and stormy, wind howling. |
| ⬜ | `audio/music-ice-fortress.mp3` | 60–120, loops | yes | The Ice Fortress: a slow, cold march toward the boss. |
| ⬜ | `audio/music-cryo.mp3` | 60–120, loops | yes | Cryo Sentinel boss fight: big, icy and heroic. |

### Sounds: Neon Bazaar

| Done | File | Seconds | Loops | Description |
|---|---|---|---|---|
| ⬜ | `audio/music-neon-bazaar.mp3` | 60–120, loops | yes | Rooftop Run: bouncy night-market city pop with jazzy chords. |
| ⬜ | `audio/music-bazaar-lanes.mp3` | 60–120, loops | yes | Market Lanes (and the Secret Shop): a laid-back walking-bass shuffle, like haggling. |
| ⬜ | `audio/music-midnight-sale.mp3` | 60–120, loops | yes | Midnight Madness: fast and frantic, rain and a ticking clock. |
| ⬜ | `audio/music-billboard-sky.mp3` | 60–120, loops | yes | Billboard Sky: a big bright march high above the city. |
| ⬜ | `audio/music-ad-bot.mp3` | 60–120, loops | yes | Ad-Bot Blimp boss fight: a catchy advert jingle gone wrong, big and loud. |
