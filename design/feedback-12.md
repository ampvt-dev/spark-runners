# Art brief 12: the last order (ship parts, ground targets, boss parts)

**Here's the very last order.** Briefs 01–11 are all delivered and in the game. Thank you! While you drew them, we made the game deeper in three ways, and each one needs a few more pictures:

- **New ship parts in five shops.** Frostline, Verdance, Coral Deep, the Neon Bazaar and the Null Citadel each sell a new hull, and some sell a new Nose Cannon, Shield Core or Power Core. Five hulls (four looks each), seven shop icons and two gun mounts.
- **Ground targets in all eight worlds.** Things sitting on the ground that you blow up as you fly over: a **heap** of junk, a **gun turret** (a body plus a separate gun) and a little **base**. Four pictures per world.
- **Boss parts.** Weak points the game bolts onto a boss (shoot them off first!), the **stubs** they leave behind, and the pieces bosses fling out on a chain or drop on you.

The game already draws a code placeholder for each picture, so nothing is blocked. Your pictures replace them.

**How to read this brief**
- Canvas sizes are in pixels (**px**) on the picture you deliver. On-screen sizes are in game **units**: the iPad screen is 768 units wide and 1024 tall.
- Every number below comes from `ASSETS.md` and the game's code. A few older `ASSETS.md` rows described these pictures differently (for example a "pink" Neon Moth or a "yellow" Tide Dredger claw). We fixed those rows, and this brief follows the game. If anything here ever seems to disagree with `ASSETS.md`, this brief wins.
- Positions like "(215, 720)" are measured on the canvas named next to them, from its top-left corner. For boss parts that's often **the boss picture you already delivered**, not your new canvas. Each file says which.
- "Match" names a picture you already delivered (in `public/assets/`). Use it for ink weight, shading and colors so the new one looks like part of the same game.
- Work through the batches in order. Each batch ends with its file count. It's fine to send one part at a time.

## The count

| Part | Batch | What | Files |
|---|---|---|---|
| Ship parts | 38 | Frostline shop: Snow Owl hull, Snow Globe | 5 |
| | 39 | Verdance shop: Tree Frog hull, Thistle Blaster, Firefly Jar | 7 |
| | 40 | Coral Deep shop: Reef Ray hull, Bubble Popper, Tide Turbine | 7 |
| | 41 | Neon Bazaar shop: Neon Moth hull, Arcade Reactor | 5 |
| | 42 | Null Citadel shop: Brass Beetle hull, Mighty Mainspring | 5 |
| | | **Ship parts total** | **29** |
| Ground targets | 43 | Rustfall and Frostline | 8 |
| | 44 | Verdance and Coral Deep | 8 |
| | 45 | Neon Bazaar and Null Citadel | 8 |
| | 46 | Junk Dimension and Far Rift | 8 |
| | | **Ground targets total** | **32** |
| Boss parts | 47 | Scrapjaw, the Cryo Sentinel and the Logger Walker | 7 |
| | 48 | Octo-Mop, the Tide Dredger, the Mega Register and the Ad-Bot Blimp | 8 |
| | 49 | The Cuckoo Clock and Emperor Null | 7 |
| | 50 | Sir Lintsalot and Static Prime | 6 |
| | | **Boss parts total** | **28** |
| | | **Total in this order** | **89** |

**Not in this order:**
- **The 23 rows marked *"Code draws it; art optional"*.** Skip them all:
  - 11 shots: `shot-player-dash`, `shot-enemy-disc`, `shot-player-pellet`, `shot-player-bolt`, `shot-player-chevron`, `shot-player-nail`, `shot-player-thorn`, `shot-player-bubble`, `shot-player-noodle`, `shot-player-cog` and `shot-player-star`. The game draws them all.
  - 12 paint guides: `hull-scrapper-1-paint` to `hull-tin-turtle-4-paint`. They're why `ASSETS.md` still shows empty boxes next to the Scrapper, Dune Hopper and Tin Turtle. The game finds the amber enamel on your hulls by itself, and it works, so it doesn't need them.
- **No boss redraws.** Every boss picture you delivered stays. This time we moved the game's parts onto the parts you painted (see Batches 47–50).
- **Sounds.** `ASSETS.md` lists them under "Sounds (not for the ChatGPT designer)". They come from somewhere else.
- **Nothing for co-op or Endless.** In co-op (up to four iPads), each co-pilot's ship is drawn from the same hulls, paint and stickers, with a name tag the game writes. Endless mode reuses the worlds you already drew. Their menus and score lists are drawn by the game.
- **No planned extras.** An old "planned" table at the end of `ASSETS.md` listed elite robots, "nova" hulls, a gold UI set, a hull legend, ending scenes and more hero faces. None of those are in the game, and the table is gone.

## Still owed from earlier briefs

Nothing. Briefs 01–11 are all in the game. This brief is the only open order.

## Rules that still stand (from briefs 01–11)

These come from the reviews of your past deliveries. Check every file against them.

1. **Style: Junkyard Comic.** Chunky ink outlines in `#211A2B`, flat cel shading (a base tone plus one shadow tone, small highlights), light always from the **top-left**, no cast shadows (the game adds drop shadows), glows kept tight inside or right at the outline.
2. **Ink is measured on screen:** 2 units for normal pictures (3 for boss parts, to match the bosses). Each file below gives the exact width in px on your canvas. If you work at 1024 px instead, multiply by 1024 ÷ the delivered width.
3. **Facing.** The player's ship and gun mounts face **UP**. Null's robots, bosses and boss parts face **DOWN**, toward the player. "Any angle" means the game spins it, so make it round and evenly lit (light rim all the way around). The game never flips anything, except the boss parts this brief says it mirrors.
4. **Robots:** gunmetal `#66557F`, a light top plane `#B3A3D3` on the upper-left faces, one ring eye `#C59BF0`.
5. **Pink is for enemy shots.** Nothing anywhere may look like a round pink disc except an enemy shot. **No pink in this order at all.**
6. **No animation frames.** The game does spinning, aiming, flashing, cracks, sparks and explosions.
7. **Sets are edits of the first picture**, on the same canvas with the same center: here, each hull's four looks, and each boss part with its stub.
8. **Guns never use the hull enamel amber `#F6A436`.** Paint jobs don't recolor them, so amber would clash with a blue ship. Pale gold `#FFD277` and brass trim are fine on guns and icons.
9. **Player gear never looks like Null's.** No gunmetal-with-lavender, no ring eyes, no pink on guns, mounts or hulls. Friendly eyes and lenses are cyan.
10. **Stay original.** No look-alikes of famous movie or game spaceships, robots, characters or logos. No real brands.
11. **Real transparency.** No checkerboard painted in, no white fringe or halo, no background color. Our prep script rejects a "transparent" file whose corners are solid.
12. **Kid-friendly.** Only Null's robots are ever enemies, and nothing gets hurt: robots burst into bolts and gears. No blood, no fire, nothing scary for a 7-year-old. A shot-off boss part is a broken machine part, never a wound.
13. **Keep a set's face.** Each later picture in a set adds to the first and never replaces what makes it that thing.
14. **Fixed spots stay where the brief puts them.** Hull fixed points, sticker spots, the nose-tip line on gun mounts, turret centers and boss part centers are exact.
15. **If the brief names it, make it big enough to see.** Check each picture at its on-screen size before you send it.
16. **The squint test.** Fill each picture solid black and shrink it to its on-screen size. A kid should still name it.

### No ring eyes on player gear or junk

A dark round hole with a light ring around it reads as a robot eye. So:
- **Hull lights, canopies and lenses** are cyan, oval or split, never a dark hole in a light ring.
- **Heaps** have no eye at all: they're just junk. Wheels and gears in them show spokes or a hex nut.
- **Turret guns** have no eye. Each turret body and base has exactly **one** ring eye.

---

## How the game uses these pictures

**Hulls.** 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent. Look 1 is also its picture in the shop (and the Hangar shows it at 192). The ship gets a cooler look as its parts get better: look 1 "Junk", 2 "Fixed up", 3 "High-tech", 4 "Hero".
- **The game paints the hull.** It finds the **amber enamel `#F6A436` and its one flat shadow `#C87525`**, exactly the two tones on your delivered hulls, and recolors those. Everything else (canopy, plates, trim, lights) keeps its color. So:
  - **At least half of the top surface is amber enamel in every look**, look 4 included, so paint jobs show.
  - Each hull's own colors (owl feathers, frog toe-pads, ray fins, moth neon, beetle trim) go on the parts paint skips.
  - **Nothing else may be amber or strong orange-yellow.** Brass `#D9A441` and deep gold count as amber to the game and would get repainted. Use pale gold `#FFD277` for trim, with its shadow no deeper than `#E3BE6E`.
- **The game adds:** one engine flame (in the Power Core's color), a drop shadow, a soft glow and a sparkle trail at looks 3 and 4, the gun mounts the pilot bought, and the pilot's sticker on both wings. Never paint flames or glow outside the outline.
- **Fixed points.** The game bolts things on at exact spots. They are the same in all four looks. See the table in "The five new hulls" below.
- **The farthest point is the same in all four looks.** Our prep script scales each picture so its farthest point touches the 10% padding (51 px in from each edge). If one look is smaller, it gets blown up and the set no longer lines up. So in every look, the nose tip touches its line, and **nothing goes past the padding line**. The ship grows *within* the box.

**Shop icons.** 256 × 256 · 96 × 96 in `ASSETS.md`, but the game really shows them at **104 × 104** on the shop card and **64 × 64** on the results screen · ink **5 px** · 3/4 view · transparent. **Locked items show as a dark grey silhouette**, so the outline alone must say what it is.

**Nose mounts.** 256 × 256 · 40 × 40 on screen (80 × 80 in the Hangar) · ink **13 px** · top-down, faces UP · transparent. The canvas center sits 10 units behind the ship's nose tip, so **the nose tip falls at canvas y ≈ 64**. Muzzles go at or just above that line. Keep it inside about x 65–190, y 45–200, so it fits every hull's nose. Never hull amber.

**Ground targets.** They sit ON the ground, under everything that flies, and scroll past with it, exactly as fast, so they look bolted down. Ships and bullets fly right over them, and touching them never hurts. You shoot them as you pass.
- **Seen from straight above**, flat on the ground, lit from the top-left. A **soft dark contact shadow** hugging the bottom edge is welcome: the game adds no shadow to ground things. Keep it inside the padding.
- **Heap:** 512 × 512 · 96 × 96 · ink **11 px**. A pile of junk with bright bits that glint, so it looks worth blasting. Roughly round, about 380 px across (that's its hit circle). **No ring eye.** It bursts into scrap.
- **Turret body:** 512 × 512 · 96 × 96 · ink **11 px**. The game puts the gun picture **exactly on the canvas center (256, 256)**. The gun covers a circle about **270 px across** there, so leave a plain round collar in that circle. **One ring eye on the front edge** (the bottom), below the collar, around y 400–450.
- **Turret gun:** 256 × 256 · 64 × 64 · ink **8 px** · any angle. A round dome centered at (128, 128), with its barrel(s) **pointing DOWN**. The game turns it so the barrels point at the player. Make it round and evenly lit, with a light rim all the way round. The barrel tips reach the bottom padding line (y ≈ 230): the shots leave just past them. **No eye.**
- **Base:** 512 × 512 · 128 × 128 · ink **8 px**. A tough little bunker filling the canvas (its hit circle is about 400 px across): thick walls, a roof, **one big ring eye** on top. Most bases fire a fan from a **gun slit on the front edge, centered at (256, 376)**. The Clockwork Pillbox and the Static Bunker fire rings of shots from their **middle**. A base always drops a power-up.
- Ground targets sit out toward the edges of the ground, so keep their colors friendly with each world's edge colors.

**Boss parts.** The game bolts each part onto its boss at an exact spot, on top of the boss picture you already delivered. They ride along as the boss sways.
- **Most of these parts are already painted on your boss pictures** (the Cryo Sentinel's shoulder cannons, the Logger Walker's saws and so on). Your part picture goes **exactly over the painted one**, so a kid sees one part, not two. We moved the game's parts so they sit right on the ones you painted. **No boss gets redrawn.**
- **The easy way to make one:** each file gives a **square to crop from the boss picture**. Crop exactly that square, scale it up to your canvas, and trace the part. Its center lands on your canvas center. The traced part nearly touches the 10% padding line on its longest side. Keep it at that size: our prep script scales each picture so its farthest point touches the padding, so a bigger or smaller drawing would come out the wrong size.
- **Weak points:** while they're on, shots bounce off the boss's middle. The game puts a pulsing yellow target ring round each one. Shoot it and it flashes white, cracks, and pops off in a burst of bolts. The game draws the ring, the flash and the cracks: don't paint them.
- **Mirrored parts:** for a pair, you draw the **LEFT** one. The game shows it mirrored on the right. Your bosses' right-hand parts already mirror their left ones, so this lines up.
- **Stubs.** When a weak point is shot off, the boss picture still shows the part painted underneath. So the game puts a **stub** there: what's left once the part is gone. A stub is **the same canvas, center and on-screen size as its part**, made as an edit of the part:
  - It must **cover every bit of the painted part**, so the part really looks gone.
  - It must **reach the padding line in the same place the part does** (keep one broken edge out there), or the prep script will blow it up.
  - It reads as **empty and broken**: a scorched, snapped-off socket, a dark hole, bent bolts, loose wires. The game adds yellow sparks: don't paint them. No fire.
  - It also shows **while the part is out on its chain** (the Logger Walker's saws, Emperor Null's mop and duster), so it must not look like a second part.
- **Pieces flung on a chain** (Scrapjaw's chomper, Octo-Mop's mop, the Mega Register's drawer, the Cuckoo Clock's bird) are not painted on the boss. They pop out from one spot, fly at the player and reel back. Put a **steel ring (or spring) at the TOP** where the chain hooks on. The game draws the chain. Face DOWN.
- **Pieces a boss drops** (junk, barnacle mines, coin bags, lint balls, static blobs) fall, land, blink and pop into shots. Give each a **caution-yellow light `#FFD23F` on top**: the game blinks it. Round and evenly lit. **Never pink.**
- In Supernova the game tints boss parts gold. Nothing to draw.
- The game never turns a boss part. It only mirrors the right-hand one of a pair.

**Size classes in this order** (from `ASSETS.md`):

| Class | Canvas | On screen | Ink |
|---|---|---|---|
| Hull | 512 × 512 | 96 × 96 | 11 px |
| Shop icon | 256 × 256 | 96 × 96 (104 in the shop) | 5 px |
| Nose mount | 256 × 256 | 40 × 40 (80 in the Hangar) | 13 px |
| Ground heap, turret body | 512 × 512 | 96 × 96 | 11 px |
| Turret gun | 256 × 256 | 64 × 64 | 8 px |
| Ground base | 512 × 512 | 128 × 128 | 8 px |
| Small boss part (drops, Lintsalot's brush) | 256 × 256 | 56–64 | 12–14 px |
| Big boss part | 512 × 512 | 72–126 | 12–21 px (each file says) |

---

# Part 1: Ship parts

## The five new hulls (Batches 38–42)

| Hull | Shop | What it's like |
|---|---|---|
| **Snow Owl** | Frostline | tough and steady |
| **Tree Frog** | Verdance | springy and tough |
| **Reef Ray** | Coral Deep | smooth and swift |
| **Neon Moth** | Neon Bazaar | dazzling |
| **Brass Beetle** | Null Citadel | the toughest shop hull |

**Fixed points, the same in all four looks of each hull** (measured on your 512 canvas, like the sheet in `design/notes/feedback-08-hulls.png`):

| Hull | Nose tip | Nose cannon sits over | Tail gun sits over | Engine flame starts | Sticker spots (keep calm) |
|---|---|---|---|---|---|
| Snow Owl | (256, 53) | (256, 107) | (256, 373) | (256, 448) | (139, 309) and (373, 309) |
| Tree Frog | (256, 53) | (256, 107) | (256, 373) | (256, 448) | (133, 320) and (379, 320) |
| Reef Ray | (256, 51), on the padding line | (256, 96) | (256, 373) | (256, 459) | (128, 309) and (384, 309) |
| Neon Moth | (256, 51), on the padding line | (256, 96) | (256, 373) | (256, 448) | (128, 299) and (384, 299) |
| Brass Beetle | (256, 53) | (256, 107) | (256, 373) | (256, 448) | (139, 320) and (373, 320) |

**Rules for all five:**
1. **Same canvas, same center.** Make looks 2–4 as edits of look 1.
2. **One flame only.** The game draws a single flame at "Engine flame starts". So **every look keeps one round engine nozzle at the bottom center**, its exit exactly there. Extra engines go beside it: paint their mouths dark (looks 1–2) or with a glowing cyan ring (looks 3–4). Never paint a flame.
3. **Keep the nose and the tail gun spots plain.** Guns the pilot buys are separate pictures bolted on top. The nose cannon covers about **x 204–308, y 40–166**, and the tail gun about **x 179–333, y 296–450**. No canopy top, lights, eyes, antennae or cores in those zones.
4. **Sticker spots.** The Paint Shop puts the same sticker on both wings at the spots above, on every look. Keep a **flat, calm amber circle 85 px across** at each spot, fully on the wing's top surface: no rivets, seams, lights, neon, cannons or cores. Make the wings at least 90 px deep around each spot.
5. **Paint colors.** Main panels: enamel `#F6A436` and shadow `#C87525`, flat. **At least half the top surface stays amber in every look.** Teal canopy `#2C8C89` (shadow `#1B5E61`) like your other hulls, cyan `#43EDFF` for glows, white `#F4F1EA` for look-4 armor, pale gold `#FFD277` for trim. Each hull's own colors are listed with it.
6. **The four looks:**

| Look | Shape | Surface |
|---|---|---|
| 1 **Junk** | The hull's face (below), a bit scuffed. | Amber with a few patches and dents. |
| 2 **Fixed up** | Small cannons at the very wingtips, a pair of small side engines beside the main nozzle. The outline gets a little wider. | Clean plates over the patches. |
| 3 **High-tech** | Sharper, more swept wing edges and fins, bigger side engines. The outline gets longer and sharper (same nose tip). | Smooth panels, glowing cyan energy lines along the wings' front edges, in front of the sticker circles, never through them. Side nozzles get cyan rings. |
| 4 **Hero** | The longest wings, with white-cyan tip lights. Three engines: the main nozzle plus two bigger side engines. | Polished white plates on the nose and wing roots, edged with thin pale gold trim. Two glowing cyan power cores behind the canopy. Still at least half amber. |

7. **Keep each hull's face in all four looks.** Upgrades get added around it. They never replace it.
8. **Squint test:** fill each look solid black and shrink it to 96 px. You can tell look 1 from look 4, and every hull from every other hull at every look, including your Scrapper, Dune Hopper, Tin Turtle and Rift Runner.

## Batch 38: Frostline shop (5 files)

**The Snow Owl's face:** a **round, plump body**; **broad, rounded wings** with **scalloped back edges like feathers**; **two big round cyan "eye" lights** on the nose, one on each side of the nose-cannon zone (around (190, 150) and (322, 150)), drawn as friendly cyan lenses, not ring eyes. Its own colors, on the parts paint skips: **icy feather plates** in frost white-blue `#DFF4FF` with pale ice `#9FD4F5` shading, along the wings' back edges and on the tail. One engine.

**1. `ships/hull-snow-owl-1.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 1 "Junk": the round body, broad rounded wings and eye lights, in amber, with a teal canopy and a few frosty feather plates. One round nozzle at the bottom center. A bit scuffed: a dent, a patch.
- Match: `ships/hull-scrapper-1.png` (ink, enamel, shadow tone and canopy).

**2. `ships/hull-snow-owl-2.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 2 "Fixed up": look 1, plus small wingtip cannons and two small side engines. More feather plates, neatly fitted.
- Match: `ships/hull-snow-owl-1.png`.

**3. `ships/hull-snow-owl-3.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 3 "High-tech": look 2 with sharper feather tips, cyan energy lines along the wings' front edges, cyan nozzle rings. Still round and plump.
- Match: `ships/hull-snow-owl-1.png`.

**4. `ships/hull-snow-owl-4.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 4 "Hero": look 3, plus white plates with pale gold trim, two cyan power cores, white-cyan wingtip lights and three engines. Still at least half amber.
- Match: `ships/hull-snow-owl-1.png`.

**5. `icons/icon-shield-snow-globe.png`**: 256 × 256 · 96 × 96 (104 in the shop, 64 on results) · ink **5 px** · 3/4 view · transparent
- **Shield Core "Snow Globe"**: a **glass snow globe as the dome**, sitting on the **riveted shield base** like your other Shield Core icons. (An older `ASSETS.md` said "a little wooden base". Use the shield base, so it reads as a shield.)
- Inside: a tiny amber ship and swirling snowflakes. A white shine on the glass, upper-left.
- Silhouette when locked: a round dome on a base.
- Match: `icons/icon-shield-tin-dome.png` and `icons/icon-shield-brass-bell.png`.

**Batch 38 total: 5 files.**

## Batch 39: Verdance shop (7 files)

**The Tree Frog's face:** a **stubby, wide body** shaped a bit like a frog seen from above; a **wide, rounded head-shaped nose**; the canopy split into **two bulging bubbles** like frog eyes, one each side of the nose-cannon zone; **round sticky toe-pads** on the wingtips; **two little side engines tucked in like frog legs** beside the main nozzle. Its own colors: leaf green `#6CBF4A` (shade `#2F6A34`) on the toe-pads, the canopy rims and a stripe or two. One main nozzle at the bottom center.

**6. `ships/hull-tree-frog-1.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 1 "Junk": the frog shape in amber, two teal canopy bubbles, green toe-pads, the tucked-in leg engines with dark mouths. Scuffed and patched.
- Match: `ships/hull-scrapper-1.png`.

**7. `ships/hull-tree-frog-2.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 2 "Fixed up": look 1, plus small cannons just inside the toe-pads and clean plates over the patches.
- Match: `ships/hull-tree-frog-1.png`.

**8. `ships/hull-tree-frog-3.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 3 "High-tech": look 2 with sleeker leg engines (cyan rings), cyan energy lines along the wings' front edges, toe-pads with a cyan glow inside the outline.
- Match: `ships/hull-tree-frog-1.png`.

**9. `ships/hull-tree-frog-4.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 4 "Hero": look 3, plus white plates with pale gold trim, two cyan power cores, white-cyan lights in the toe-pads and three engines. Still a frog, still at least half amber.
- Match: `ships/hull-tree-frog-1.png`.

**10. `icons/icon-nose-thistle-blaster.png`**: 256 × 256 · 96 × 96 (104 in the shop, 64 on results) · ink **5 px** · 3/4 view · transparent
- **Nose Cannon "Thistle Blaster"**: thorny darts that criss-cross. A **leaf-green gun** on a chunky block, barrels pointing up and to the right like your other Nose Cannon icons.
- **Two thorny barrels leaning toward each other**, and a **spiky violet thistle flower** at the front.
- Silhouette when locked: two crossing barrels with a spiky flower.
- Match: `icons/icon-nose-bolt-driver.png`.

**11. `ships/mount-nose-thistle-blaster.png`**: 256 × 256 · 40 × 40 (80 in the Hangar) · ink **13 px** · top-down, faces UP · transparent
- The Thistle Blaster bolted on the nose, seen from above: a **leafy green base** with **two thorny barrels that lean IN toward each other**, muzzles near x 108 and x 148.
- Both muzzles **on the nose-tip line** (y ≈ 56–64), with cyan tips.
- Keep it inside about x 65–190, y 45–200. Never hull amber.
- Match: `ships/mount-nose-bolt-driver.png`.

**12. `icons/icon-power-firefly-jar.png`**: 256 × 256 · 96 × 96 (104 in the shop, 64 on results) · ink **5 px** · 3/4 view · transparent
- **Power Core "Firefly Jar"**: a glass jar with a cork lid, full of happy glowing fireflies.
- Draw the fireflies as **little bugs with glowing lime `#D8FF7A` tails**, not plain round dots.
- Silhouette when locked: a jar with a lid.
- Match: `icons/icon-power-battery-can.png` and `icons/icon-power-turbo-kettle.png`.

**Batch 39 total: 7 files.**

## Batch 40: Coral Deep shop (7 files)

**The Reef Ray's face:** a **flat body** with **very wide, smooth, rounded wings** like a stingray gliding; a **long, thin tail boom** running back down the middle and ending in the round engine nozzle at (256, 459). Its own colors: sea-teal `#49B4A7` on the wings' outer edges and the tail boom. One engine. It's the widest hull: the wingtips may reach the side padding lines (x 51 and x 461), and then they're its farthest point in every look.

**13. `ships/hull-reef-ray-1.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 1 "Junk": the ray shape in amber with teal edges, a teal canopy, the tail boom and nozzle. A few patches.
- Match: `ships/hull-scrapper-1.png`.

**14. `ships/hull-reef-ray-2.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 2 "Fixed up": look 1, plus small wingtip cannons and two small side engines tucked under the wing roots, either side of the tail boom.
- Match: `ships/hull-reef-ray-1.png`.

**15. `ships/hull-reef-ray-3.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 3 "High-tech": look 2 with smoother, sharper wing curves, cyan energy lines along the wings' front edges, cyan nozzle rings.
- Match: `ships/hull-reef-ray-1.png`.

**16. `ships/hull-reef-ray-4.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 4 "Hero": look 3, plus white plates with pale gold trim, two cyan power cores, white-cyan wingtip lights and three engines.
- Match: `ships/hull-reef-ray-1.png`.

**17. `icons/icon-nose-bubble-popper.png`**: 256 × 256 · 96 × 96 (104 in the shop, 64 on results) · ink **5 px** · 3/4 view · transparent
- **Nose Cannon "Bubble Popper"**: fizzy bubble missiles. A **round brass bubble-blower gun** with a cyan band, mouth pointing up and to the right.
- A cluster of **see-through cyan bubbles** with white shine spots floating out of its mouth. Never pink.
- Silhouette when locked: a round blower with bubbles.
- Match: `icons/icon-nose-boom-tube.png`.

**18. `ships/mount-nose-bubble-popper.png`**: 256 × 256 · 40 × 40 (80 in the Hangar) · ink **13 px** · top-down, faces UP · transparent
- The Bubble Popper bolted on the nose, seen from above: a **short round blower pointing UP** with a cyan band.
- Its mouth on the **nose-tip line** (x 128, y ≈ 56–64), with **one see-through bubble** just coming out.
- Keep it inside about x 65–190, y 45–200. Brass and cyan, never hull amber.
- Match: `ships/mount-nose-boom-tube.png`.

**19. `icons/icon-power-tide-turbine.png`**: 256 × 256 · 96 × 96 (104 in the shop, 64 on results) · ink **5 px** · 3/4 view · transparent
- **Power Core "Tide Turbine"**: a little underwater turbine with sea-green blades, spinning in a swirl of water and bubbles.
- Silhouette when locked: a turbine with blades in a ring.
- Match: `icons/icon-power-dynamo.png`.

**Batch 40 total: 7 files.**

## Batch 41: Neon Bazaar shop (5 files)

**The Neon Moth's face:** a **slim body**; **big swept moth wings** (two big front lobes, two smaller back lobes); **wing edges lined with glowing neon tubes**; **two feathery antennae** curving forward from the nose, outside the nose-cannon zone and inside the padding. Its own colors: **cyan neon tubes `#43EDFF` with a little violet `#B46CFF`**. **Never pink** (an older `ASSETS.md` said pink). Neon is lines along the edges, never round lamps. The wings stay mostly amber inside the neon, so the paint shows. Two side engines beside the main nozzle.

**20. `ships/hull-neon-moth-1.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 1 "Junk": the moth shape in amber, a teal canopy, the antennae, and **a few neon tubes, one of them broken** (dark).
- Match: `ships/hull-scrapper-1.png`.

**21. `ships/hull-neon-moth-2.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 2 "Fixed up": look 1 with all its tubes working, small wingtip cannons on the front lobes, clean plates.
- Match: `ships/hull-neon-moth-1.png`.

**22. `ships/hull-neon-moth-3.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 3 "High-tech": look 2 with longer, sharper wing lobes, a second line of neon along the back lobes, cyan nozzle rings.
- Match: `ships/hull-neon-moth-1.png`.

**23. `ships/hull-neon-moth-4.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 4 "Hero": look 3, plus white plates with pale gold trim, two cyan power cores, white-cyan lights at the antenna tips and three engines.
- Match: `ships/hull-neon-moth-1.png`.

**24. `icons/icon-power-arcade-reactor.png`**: 256 × 256 · 96 × 96 (104 in the shop, 64 on results) · ink **5 px** · 3/4 view · transparent
- **Power Core "Arcade Reactor"**: the glowing heart of an arcade machine: a chunky box with a joystick, two round buttons (yellow and cyan) and a **bright cyan energy screen**. Never pink (an older `ASSETS.md` said pink).
- No real words or logos on it.
- Silhouette when locked: a box with a joystick.
- Match: `icons/icon-power-thunder-toaster.png`.

**Batch 41 total: 5 files.**

## Batch 42: Null Citadel shop (5 files)

**The Brass Beetle's face:** a **round clockwork beetle**; its **shell split down the middle** into two halves (like a beetle's wing cases); a **wind-up key** on its spine just behind the canopy, above the tail-gun zone; little rivets and tiny cogs along the split. Two side engines beside the main nozzle.
- **The shell is amber enamel.** On its own it reads as polished brass, and the game can paint it. Don't use real brass `#D9A441` on this hull: the game counts it as amber and would repaint it.
- Its own colors: **pale gold `#FFD277` trim** along the split and on the key, steel grey rivets and cogs. No violet: that's Null's.

**25. `ships/hull-brass-beetle-1.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 1 "Junk": the round split shell in amber, a teal canopy, the wind-up key, a dent or two.
- Match: `ships/hull-tin-turtle-1.png` (it's round too: keep the two clearly different).

**26. `ships/hull-brass-beetle-2.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 2 "Fixed up": look 1, plus small cannons at the shell's front corners and clean riveted plates.
- Match: `ships/hull-brass-beetle-1.png`.

**27. `ships/hull-brass-beetle-3.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 3 "High-tech": look 2 with the shell halves opened a little at the back like a beetle about to fly, cyan energy lines along the split's front, cyan nozzle rings.
- Match: `ships/hull-brass-beetle-1.png`.

**28. `ships/hull-brass-beetle-4.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent
- LOOK 4 "Hero": look 3, plus white plates with pale gold trim, two cyan power cores, white-cyan lights at the shell tips and three engines.
- Match: `ships/hull-brass-beetle-1.png`.

**29. `icons/icon-power-mighty-mainspring.png`**: 256 × 256 · 96 × 96 (104 in the shop, 64 on results) · ink **5 px** · 3/4 view · transparent
- **Power Core "Mighty Mainspring"**: the core that makes **the most energy of all**. A big coiled brass clock spring with a wind-up key.
- Gold sparks of energy around it, as **four-pointed sparkles**, never round dots.
- Silhouette when locked: a coil with a key.
- Match: `icons/icon-power-thunder-toaster.png`.

**Batch 42 total: 5 files.**

---

# Part 2: Ground targets

Every world gets the same four pictures: a heap, a turret body, its gun, and a base. The specs are in "How the game uses these pictures". **Robot-made**: the turret body and the base each wear one Null ring eye, so a kid knows to shoot them. **No people, animals or sea creatures. No pink anywhere.**

## Batch 43: Rustfall and Frostline (8 files)

**30. `ground/ground-rustfall-junk-heap.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down · transparent
- **Junk Heap**: a low heap of rusty scrap on the sand: bent panels, a wheel (with spokes), bolts, a spring, with bright bits that glint. No eye.
- Match: `props/prop-rustfall-tires.png` and `props/prop-rustfall-wreck.png`.

**31. `ground/ground-rustfall-gun-post.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down · transparent
- **Gun Post body**: a squat round metal post bolted onto a sandy slab, rust streaks and rivets. A plain round collar in the middle for the gun. **One ring eye on the front edge.**
- Match: `enemies/enemy-rustfall-bunker.png`.

**32. `ground/ground-rustfall-gun-post-gun.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, any angle · transparent
- **Gun Post gun**: a small round dome with **one short, stubby barrel** pointing DOWN. It fires single shots.
- Match: `enemies/enemy-rustfall-crawler-turret.png`.

**33. `ground/ground-rustfall-scrap-fort.png`**: 512 × 512 · 128 × 128 on screen · ink **8 px** · top-down · transparent
- **Scrap Fort**: a little square fort welded from mismatched scrap panels, a pole with a tattered orange flag, a **gun slit at the front** (around (256, 376)) and **one big ring eye** on the roof. It fires a fan of three.
- Match: `enemies/enemy-rustfall-bunker.png`.

**34. `ground/ground-frostline-ice-heap.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down · transparent
- **Frozen Junk**: a lump of blue-white ice with old scrap frozen inside (a wheel, a pipe, a panel), frosty edges. No eye.
- Colors: snow `#E8F0FA`, snow shadow `#B4C8E0`, pale ice `#9FD4F5`.
- Match: `props/prop-frostline-ice-rock.png`.

**35. `ground/ground-frostline-ice-turret.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down · transparent
- **Icicle Turret body**: a round turret base in a ring of packed snow, icicles hanging off its rim, a plain round collar in the middle. **One ring eye on the front edge.**
- Match: `enemies/enemy-frostline-plow.png`.

**36. `ground/ground-frostline-ice-turret-gun.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, any angle · transparent
- **Icicle Turret gun**: a round frosty dome with **one long icicle-shaped barrel** pointing DOWN.
- Match: `enemies/enemy-frostline-plow-turret.png`.

**37. `ground/ground-frostline-snow-fort.png`**: 512 × 512 · 128 × 128 on screen · ink **8 px** · top-down · transparent
- **Snow Fort**: a little round fort of stacked snow blocks, a robot gun peeking over the front wall (around (256, 376)), **one big ring eye** on the roof. It fires a fan of three.
- Match: `props/prop-frostline-drift.png` (snow) and `enemies/enemy-frostline-plow.png` (robot parts).

**Batch 43 total: 8 files.**

## Batch 44: Verdance and Coral Deep (8 files)

**38. `ground/ground-verdance-clippings-heap.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down · transparent
- **Clippings Heap**: a heap of hedge clippings and leaves with robot scrap tangled in it (cogs with spokes, a bent trimmer blade). No eye.
- Colors: bright leaf `#6CBF4A`, sunlit leaf `#A8E070`, shady leaf `#2F6A34`.
- Match: `props/prop-verdance-clippings.png`.

**39. `ground/ground-verdance-stump-cannon.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down · transparent
- **Stump Cannon body**: an old mossy tree stump with a metal ring bolted on top (the plain collar for the gun), **one ring eye peeking out of the bark on its front edge.**
- Match: `props/prop-verdance-log.png` and `enemies/enemy-verdance-mower.png`.

**40. `ground/ground-verdance-stump-cannon-gun.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, any angle · transparent
- **Stump Cannon gun**: a round wood-and-brass dome with **one short cannon barrel** pointing DOWN.
- Match: `enemies/enemy-verdance-mower-turret.png`.

**41. `ground/ground-verdance-hedge-bunker.png`**: 512 × 512 · 128 × 128 on screen · ink **8 px** · top-down · transparent
- **Hedge Bunker**: a square bunker clipped out of a thick, neat hedge, a metal door with a **gun window at the front** (around (256, 376)), **one big ring eye** on the roof. It fires a fan of three.
- Match: `props/prop-verdance-cube-bush.png`.

**42. `ground/ground-coral-deep-wreck-heap.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down · transparent
- **Wreck Heap**: sunken scrap on the sand: an old anchor, a porthole (with a light glass, not a dark hole), pipes, a few bubbles. Robot junk only, no sea creatures. No eye.
- Colors: sand `#D8C8A0` (shade `#A8987A`), shipwreck wood `#8A5A32`.
- Match: `props/prop-coral-deep-anchor.png` and `props/prop-coral-deep-wreck.png`.

**43. `ground/ground-coral-deep-reef-turret.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down · transparent
- **Rock Turret body**: a robot gun mount bolted onto a smooth sea-floor rock, a little seaweed on its sides, a plain round collar in the middle. **One ring eye on the front edge.** No sea creatures.
- Match: `enemies/enemy-coral-deep-sub.png`.

**44. `ground/ground-coral-deep-reef-turret-gun.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, any angle · transparent
- **Rock Turret gun**: a round brass diving-helmet dome with **two short barrels side by side**, pointing DOWN. It fires two at a time.
- Match: `enemies/enemy-coral-deep-sub-turret.png`.

**45. `ground/ground-coral-deep-reef-dome.png`**: 512 × 512 · 128 × 128 on screen · ink **8 px** · top-down · transparent
- **Sea Dome**: a round glass dome on the sea floor with metal ribs and a little robot base inside, a **hatch at the front** (around (256, 376)) where its shots come out, **one big ring eye** on top. It fires a fan of four. No sea creatures.
- Match: `props/prop-coral-deep-vent.png` and `enemies/enemy-coral-deep-sub.png`.

**Batch 44 total: 8 files.**

## Batch 45: Neon Bazaar and Null Citadel (8 files)

**Neon rule for the Bazaar's three:** neon as tubes and lines only (cyan `#4FF3FF`, violet `#B46CFF`, a little amber `#FFC85A`), never round pink lamps.

**46. `ground/ground-neon-bazaar-crate-stack.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down · transparent
- **Crate Stack**: three or four shipping crates stacked up, lids popped, robot parts spilling out, a price tag in a cyan neon tube. No eye. No real words.
- Match: `props/prop-neon-bazaar-crates.png`.

**47. `ground/ground-neon-bazaar-sign-turret.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down · transparent
- **Sign Turret body**: a small rooftop sign (an arrow in cyan neon tubes) on a metal box, a plain round collar in the middle. **One ring eye on the front edge.**
- Match: `props/prop-neon-bazaar-sign-arrow.png` and `enemies/enemy-neon-bazaar-cart.png`.

**48. `ground/ground-neon-bazaar-sign-turret-gun.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, any angle · transparent
- **Sign Turret gun**: a round violet dome with **two short barrels side by side**, pointing DOWN.
- Match: `enemies/enemy-neon-bazaar-cart-turret.png`.

**49. `ground/ground-neon-bazaar-robo-stall.png`**: 512 × 512 · 128 × 128 on screen · ink **8 px** · top-down · transparent
- **Robo Stall**: a robot market stall from above, a striped cyan-and-violet awning over a counter, a **gun poking out under the counter at the front** (around (256, 376)), **one big ring eye** on the awning. It fires a fan of four.
- Match: `props/prop-neon-bazaar-stall.png`.

**Tidy rule for the Citadel's three:** everything perfectly neat and lined up. Funny, never scary. Brass `#D9A441` (shadow `#9A6A24`) is fine here: these are Null's things, not the player's ship.

**50. `ground/ground-null-citadel-cog-heap.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down · transparent
- **Cog Pile**: spare brass cogs swept into a perfectly neat cone. Each cog has a hex nut or spokes in its middle, never a dark hole. No eye.
- Match: `props/prop-null-citadel-cog.png`.

**51. `ground/ground-null-citadel-stamp-turret.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down · transparent
- **Stamp Turret body**: a brass base shaped like the handle of a giant rubber stamp, a plain round collar in the middle. **One ring eye on the front edge.**
- Match: `enemies/enemy-null-citadel-cabinet.png`.

**52. `ground/ground-null-citadel-stamp-turret-gun.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, any angle · transparent
- **Stamp Turret gun**: a round brass dome with **three short barrels in a fan**, pointing DOWN. It fires three at a time.
- Match: `enemies/enemy-null-citadel-cabinet-turret.png`.

**53. `ground/ground-null-citadel-pillbox.png`**: 512 × 512 · 128 × 128 on screen · ink **8 px** · top-down · transparent
- **Clockwork Pillbox**: a round brass bunker with a clock face on its roof (tick marks only, no numbers), the **ring eye where the hands meet**, little gun slits all the way round.
- **It fires rings of shots from its middle**, not from the front.
- Match: `props/prop-null-citadel-cog-big.png` and `bosses/miniboss-null-citadel-cuckoo-clock.png` (the clock face).

**Batch 45 total: 8 files.**

## Batch 46: Junk Dimension and Far Rift (8 files)

**54. `ground/ground-junk-dimension-toy-heap.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down · transparent
- **Lost Things Heap**: a heap of lost odds and ends (buttons, keys, a spring, a teal sock, a striped marble) with purple and gold glints. No eye. No plain round discs.
- Match: `props/prop-junk-dimension-blocks.png` and `props/prop-junk-dimension-sock.png`.

**55. `ground/ground-junk-dimension-toybox-turret.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down · transparent
- **Toy Box Turret body**: a wind-up toy box with a key on its side and its lid open (the open box is the plain collar for the gun). **One ring eye on the front edge.**
- Match: `enemies/enemy-junk-dimension-windup.png`.

**56. `ground/ground-junk-dimension-toybox-turret-gun.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, any angle · transparent
- **Toy Box Turret gun**: a round dome on a spring, popping out of the box, with **one short barrel** pointing DOWN. A robot, not a clown: no face.
- Match: `enemies/enemy-junk-dimension-boot.png`.

**57. `ground/ground-junk-dimension-cushion-fort.png`**: 512 × 512 · 128 × 128 on screen · ink **8 px** · top-down · transparent
- **Cushion Fort**: a little fort built from lost couch cushions leaning together, a **gun in the doorway at the front** (around (256, 376)), **one big ring eye** on the top cushion. It fires a fan of three.
- Match: `props/prop-junk-dimension-cushion.png`.

**58. `ground/ground-far-rift-pixel-heap.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down · transparent
- **Pixel Heap**: a heap of big loose **square** pixels in rift blues and violets, a few slipping sideways like a glitch. No eye.
- Match: `props/prop-far-rift-pixels.png`.

**59. `ground/ground-far-rift-glitch-tower.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down · transparent
- **Glitch Tower body**: a crooked little antenna tower on a slab, bits of it slipping sideways like a glitch, a plain round collar in the middle. **One ring eye on the front edge.**
- Match: `enemies/enemy-far-rift-rabbit-ears.png`.

**60. `ground/ground-far-rift-glitch-tower-gun.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, any angle · transparent
- **Glitch Tower gun**: a round dome with **three short barrels in a fan**, pointing DOWN, faint scanlines across it.
- Match: `enemies/enemy-far-rift-rabbit-ears-turret.png`.

**61. `ground/ground-far-rift-static-bunker.png`**: 512 × 512 · 128 × 128 on screen · ink **8 px** · top-down · transparent
- **Static Bunker**: a bunker built from old TV sets stacked together, every screen showing grey static (square specks and stripes), **one big ring eye on the middle screen**. Spooky-silly, never scary.
- **It fires rings of shots from its middle.**
- Match: `props/prop-far-rift-old-tv.png`.

**Batch 46 total: 8 files.**

---

# Part 3: Boss parts

Read "Boss parts" in "How the game uses these pictures" first. In short: crop the square we give from your boss picture, scale it to your canvas, trace the part, and keep it that size. The stub is an edit of the part.

## Batch 47: Scrapjaw, the Cryo Sentinel and the Logger Walker (7 files)

**62. `bosses/bosspart-rustfall-scrapjaw-plate.png`**: 512 × 512 · 88 × 88 on screen · ink **17 px** · top-down, faces DOWN · transparent
- **Scrapjaw's jaw armor plate** (a WEAK POINT). His picture has no plates, so this one is **bolted on over the front of his LEFT orange jaw**.
- Where it sits on `bosses/boss-rustfall-scrapjaw.png`: the square **(256, 677)–(457, 878)**, centered on (357, 777). Crop it to see the jaw under the plate.
- A chunky steel plate shaped like a shield, big bolts in its corners, caution stripes and a little rust. It covers the front of the jaw but lets the jaw's orange show round its edges.
- The game mirrors it for the right jaw. **No stub** for this one: under it is his jaw.
- Match: `bosses/boss-rustfall-scrapjaw.png`.

**63. `bosses/bosspart-rustfall-scrapjaw-chomper.png`**: 512 × 512 · 104 × 104 on screen · ink **15 px** · top-down, faces DOWN · transparent
- **Scrapjaw's chomper**: he fires it at you on a chain and reels it back. It pops out from between his big jaws, at (512, 786) on his picture.
- A small pair of **orange scoop jaws snapped shut** (like his big ones), blunt steel teeth in the middle, a **steel ring at the TOP** where the chain hooks on.
- Match: the jaws on `bosses/boss-rustfall-scrapjaw.png`.

**64. `bosses/bosspart-rustfall-junk.png`**: 256 × 256 · 64 × 64 on screen · ink **12 px** · top-down, faces DOWN · transparent
- **A lump of junk** Scrapjaw drops when he's falling apart: a round ball of scrap and gears (spokes, not holes) with a bent pipe, and a **caution-yellow light on top**. Round and evenly lit. Never pink.
- Match: `props/prop-rustfall-gear.png`.

**65. `bosses/bosspart-frostline-cryo-cannon.png`**: 512 × 512 · 126 × 126 on screen · ink **12 px** · top-down, faces DOWN · transparent
- **The Cryo Sentinel's LEFT shoulder cannon** (a WEAK POINT). It goes exactly over the cannon you painted on its left shoulder.
- Crop the square **(96, 514)–(384, 802)** from `bosses/boss-frostline-cryo-sentinel.png` and scale it ×1.78 to 512. The painted cannon is at x 188–292, y 545–772 in that picture.
- A long violet-grey steel barrel hanging straight DOWN, a pale ice-blue ring near the end, a **glowing cyan mouth** at the bottom. Each cannon fires its own fan of ice shards **from the mouth, at about (256, 402) on your canvas**.
- The game mirrors it for the right shoulder.
- Match: `bosses/boss-frostline-cryo-sentinel.png`.

**66. `bosses/bosspart-frostline-cryo-cannon-stub.png`**: 512 × 512 · 126 × 126 on screen · ink **12 px** · top-down, faces DOWN · transparent
- What's left once the cannon is shot off: an edit of #65. A **short, scorched, snapped-off stump** of the barrel, a dark empty hole, bent bolts, a cracked frosty edge.
- It covers the whole cannon outline of #65, and reaches the padding line where #65 does (a jagged broken edge is fine).
- Match: #65.

**67. `bosses/bosspart-verdance-saw-arm.png`**: 512 × 512 · 118 × 118 on screen · ink **13 px** · top-down, faces DOWN · transparent
- **The Logger Walker's LEFT saw** (a WEAK POINT that shoots out on a chain). It goes exactly over the saw you painted on its left arm.
- Crop the square **(80, 585)–(350, 855)** from `bosses/boss-verdance-logger-walker.png` and scale it ×1.9 to 512. The painted saw is centered on (215, 720), about 212 px across.
- A round pale-steel tree-trimming blade seen flat from above, chunky blunt teeth, a violet hexagon hub with a slotted bolt. No arm and no chain: the game draws the chain. A friendly tool, not scary.
- The game mirrors it for the right arm.
- Match: `bosses/boss-verdance-logger-walker.png`.

**68. `bosses/bosspart-verdance-saw-arm-stub.png`**: 512 × 512 · 118 × 118 on screen · ink **13 px** · top-down, faces DOWN · transparent
- What's left on the arm once the saw is gone: an edit of #67. The **bare, bent axle mount** where the blade was, a dark empty round socket, a snapped bolt, scorch marks.
- It covers the whole saw outline of #67 (a dark, dented disc of the same size is fine) and reaches the same padding line. It also shows while the saw is out on its chain.
- Match: #67.

**Batch 47 total: 7 files.**

## Batch 48: Octo-Mop, the Tide Dredger, the Mega Register and the Ad-Bot Blimp (8 files)

**69. `bosses/bosspart-coral-deep-mop.png`**: 512 × 512 · 96 × 96 on screen · ink **16 px** · top-down, faces DOWN · transparent
- **Octo-Mop's mop head**: it flings it out on a chain from the hatch at (256, 393) on its picture.
- A **steel ring at the TOP** for the chain, a short violet-grey handle, a sea-teal cuff, and a **big fluffy cream-white mop head with pale teal shading** hanging DOWN. (An older `ASSETS.md` said blue-grey strands: match the mops on its arms instead.)
- Match: the mop heads on `bosses/miniboss-coral-deep-octo-mop.png`.

**70. `bosses/bosspart-coral-deep-claw.png`**: 512 × 512 · 82 × 82 on screen · ink **19 px** · top-down, faces DOWN · transparent
- **The Tide Dredger's LEFT claw scoop** (a WEAK POINT). It goes exactly over the claw you painted on its left arm.
- Crop the square **(117, 661)–(304, 848)** from `bosses/boss-coral-deep-tide-dredger.png` and scale it ×2.74 to 512. The painted claw is at x 139–281, y 681–828.
- A **dark violet hooded scoop** opening DOWN, a teal-blue glass window inside it, three pale blunt steel teeth along the bottom. (An older `ASSETS.md` said a yellow bucket: follow your painting.) Each claw fires its own fan of shots from its middle.
- The game mirrors it for the right claw.
- Match: `bosses/boss-coral-deep-tide-dredger.png`.

**71. `bosses/bosspart-coral-deep-claw-stub.png`**: 512 × 512 · 82 × 82 on screen · ink **19 px** · top-down, faces DOWN · transparent
- What's left once the claw is shot off: an edit of #70. A **torn, dented violet hood** with the window gone (just a dark hole), no teeth, bent hinge bolts, scorch marks and a few bubbles.
- It covers the whole claw outline of #70 and reaches the same padding line.
- Match: #70.

**72. `bosses/bosspart-coral-deep-barnacle.png`**: 256 × 256 · 64 × 64 on screen · ink **12 px** · top-down, faces DOWN · transparent
- **A barnacle mine** (the Tide Dredger dumps them, and Emperor Null borrows them): a teal ball covered in little cream barnacle shells (shown as small cones with closed tops, never dark holes), a **caution-yellow light on top**. Round and evenly lit. Never pink.
- Match: `props/prop-coral-deep-shell.png`.

**73. `bosses/bosspart-neon-bazaar-drawer.png`**: 512 × 512 · 96 × 96 on screen · ink **16 px** · top-down, faces DOWN · transparent
- **The Mega Register's cash drawer** (KA-CHING! it shoots out on a chain). It pops out from the coin tray at the bottom of the register, at (256, 439) on its picture.
- A dark box with neon cyan trim, four trays of gold coins, a handle at the front (the bottom), a **steel ring at the TOP** for the chain.
- Match: the coin tray on `bosses/miniboss-neon-bazaar-mega-register.png`.

**74. `bosses/bosspart-neon-bazaar-coin-bag.png`**: 256 × 256 · 64 × 64 on screen · ink **12 px** · top-down, faces DOWN · transparent
- **A coin bag** that falls and pops into shots (the Register's sale, the Blimp's bargain bags): a tied canvas money sack with a gold star on the front and a **caution-yellow light on the knot**. Never pink.
- Match: `bosses/miniboss-neon-bazaar-mega-register.png`.

**75. `bosses/bosspart-neon-bazaar-screen.png`**: 512 × 512 · 126 × 126 on screen · ink **12 px** · top-down, faces DOWN · transparent
- **The Ad-Bot Blimp's LEFT side screen** (a WEAK POINT). It goes exactly over the screen you painted on its left side.
- Crop the square **(71, 574)–(359, 862)** from `bosses/boss-neon-bazaar-ad-bot-blimp.png` and scale it ×1.78 to 512. The painted screen is at x 102–328, y 636–800.
- A dark navy screen in a lilac frame, showing Emperor Null's ad: a **gold crown over a violet hexagon badge** with a lilac ring in it. No real words. (An older `ASSETS.md` described a different ad: follow your painting.) Each screen fires its own fan of shots from its middle.
- The game mirrors it for the right side.
- Match: `bosses/boss-neon-bazaar-ad-bot-blimp.png`.

**76. `bosses/bosspart-neon-bazaar-screen-stub.png`**: 512 × 512 · 126 × 126 on screen · ink **12 px** · top-down, faces DOWN · transparent
- What's left once the screen is shot off: an edit of #75. The **bent lilac frame with the screen smashed out** (dark, a few glass corners left), dangling wires, scorch marks. No crown.
- It covers the whole screen outline of #75 and reaches the same padding line.
- Match: #75.

**Batch 48 total: 8 files.**

## Batch 49: The Cuckoo Clock and Emperor Null (7 files)

**Emperor Null's arms are not a pair.** You painted a **mop on his left arm** and a **feather duster on his right**. So the game now has two different weak points there, each with its own stub, and **neither is mirrored**. (An older `ASSETS.md` asked for one mop, mirrored.) Both shoot out on a chain in phase 1.

**77. `bosses/bosspart-null-citadel-mop.png`**: 512 × 512 · 96 × 96 on screen · ink **16 px** · top-down, faces DOWN · transparent
- **Emperor Null's LEFT arm mop** (a WEAK POINT that shoots out on a chain). It goes exactly over the mop you painted on his left arm.
- Crop the square **(121, 580)–(341, 800)** from `bosses/boss-null-citadel-emperor-null.png` and scale it ×2.33 to 512. The painted mop is at x 155–308, y 605–777.
- A brown wooden handle, a gold band, a fan of cream strands, **at the same slant as on the boss**. Not mirrored.
- Match: `bosses/boss-null-citadel-emperor-null.png`.

**78. `bosses/bosspart-null-citadel-mop-stub.png`**: 512 × 512 · 96 × 96 on screen · ink **16 px** · top-down, faces DOWN · transparent
- What's left on his left arm once the mop is gone: an edit of #77. A **snapped-off stub of the wooden handle** in a bent gold band, splinters, a few loose cream strands, scorch marks.
- It covers the whole mop outline of #77 (scattered loose strands and a dark scorch can fill it) and reaches the same padding line. It also shows while the mop is out on its chain.
- Match: #77.

**79. `bosses/bosspart-null-citadel-duster.png`**: 512 × 512 · 96 × 96 on screen · ink **16 px** · top-down, faces DOWN · transparent
- **Emperor Null's RIGHT arm feather duster** (a WEAK POINT that shoots out on a chain). It goes exactly over the duster you painted on his right arm.
- Crop the square **(713, 621)–(933, 841)** from `bosses/boss-null-citadel-emperor-null.png` and scale it ×2.33 to 512. The painted duster is at x 758–889, y 645–818.
- A violet handle, a gold band, three fluffy cream feather plumes, **at the same slant as on the boss**. Not mirrored.
- Match: `bosses/boss-null-citadel-emperor-null.png`.

**80. `bosses/bosspart-null-citadel-duster-stub.png`**: 512 × 512 · 96 × 96 on screen · ink **16 px** · top-down, faces DOWN · transparent
- What's left on his right arm once the duster is gone: an edit of #79. A **snapped-off stub of the violet handle** in a bent gold band, a few loose cream feathers, scorch marks.
- It covers the whole duster outline of #79 and reaches the same padding line. It also shows while the duster is out on its chain.
- Match: #79.

**81. `bosses/bosspart-null-citadel-megaphone.png`**: 512 × 512 · 120 × 120 on screen · ink **13 px** · top-down, faces DOWN · transparent
- **Emperor Null's megaphone** (phase 4's WEAK POINT: his rings of sound come out of it). It goes exactly over the megaphone you painted on his chest in phase 4.
- Crop the square **(375, 615)–(649, 889)** from `bosses/boss-null-citadel-emperor-null-loud.png` and scale it ×1.87 to 512. The painted megaphone is at x 405–620, y 664–838.
- A brass horn pointing DOWN at you, a small brown neck at the top, widening to a round opening with a **bright cyan rim** and a dark inside. (An older `ASSETS.md` said violet stripes and a violet handle: follow your painting.) Leave out the sound-ring lines below it: they stay on the boss picture. The rings of shots come from your canvas center.
- Match: `bosses/boss-null-citadel-emperor-null-loud.png`.

**82. `bosses/bosspart-null-citadel-megaphone-stub.png`**: 512 × 512 · 120 × 120 on screen · ink **13 px** · top-down, faces DOWN · transparent
- What's left once the megaphone is shot off: an edit of #81. A **crumpled, torn brass neck** with the horn gone, a dark empty hole, a bent bracket, scorch marks. No cyan rim.
- It covers the whole horn outline of #81 (crumpled brass scraps round the hole can fill it) and reaches the same padding line.
- Match: #81.

**83. `bosses/bosspart-null-citadel-cuckoo.png`**: 512 × 512 · 96 × 96 on screen · ink **16 px** · top-down, faces DOWN · transparent
- **The Cuckoo Clock's bird**: it springs out at you from the clock's door, at (256, 119) on the clock's picture, and springs back.
- A carved-wood robot bird on a **yellow coiled spring** (the spring at the TOP), wings out, dot eyes, an open brass beak pointing DOWN. Silly, not scary.
- Match: the bird on `bosses/miniboss-null-citadel-cuckoo-clock-cuckoo.png`.

**Batch 49 total: 7 files.**

## Batch 50: Sir Lintsalot and Static Prime (6 files)

**84. `bosses/bosspart-junk-dimension-brush.png`**: 256 × 256 · 56 × 56 on screen · ink **14 px** · top-down, faces DOWN · transparent
- **Sir Lintsalot's LEFT side brush** (a WEAK POINT: his aimed shots come from it). It goes exactly over the brush you painted at his lower left.
- Crop the square **(34, 345)–(162, 473)** from `enemies/enemy-secret-vacuum.png` (your 512 redraw) and scale it ×2 to 256. The painted brush is at x 49–149, y 363–455.
- A dark violet hub with a slotted bolt and **four grey bristle tufts in an X**, like a robot vacuum's. (An older `ASSETS.md` said six tufts and that the game spins it. It doesn't.) Leave out the lilac swoosh lines: they stay on the boss picture.
- The game mirrors it for the right side.
- Match: `enemies/enemy-secret-vacuum.png`.

**85. `bosses/bosspart-junk-dimension-brush-stub.png`**: 256 × 256 · 56 × 56 on screen · ink **14 px** · top-down, faces DOWN · transparent
- What's left once the brush is shot off: an edit of #84. The **bare dark hub with a snapped bolt**, four short broken bristle stumps, a puff of dust.
- It covers the whole brush outline of #84 and reaches the same padding line.
- Match: #84.

**86. `bosses/bosspart-junk-dimension-lint.png`**: 256 × 256 · 64 × 64 on screen · ink **12 px** · top-down, faces DOWN · transparent
- **A lint ball** that falls out of Sir Lintsalot's burst dust bag and pops into shots: a fluffy grey-lilac ball with fluff bumps all round and a **caution-yellow light on top**. Never pink.
- Match: `enemies/enemy-junk-dimension-dust-bunny.png`.

**87. `bosses/bosspart-far-rift-knob.png`**: 512 × 512 · 72 × 72 on screen · ink **21 px** · top-down, faces DOWN · transparent
- **Static Prime's big LEFT volume knob** (a WEAK POINT: turn it down!). This one is **bolted on at the lower left corner of his TV cabinet**, not over the little knobs painted on his front. (Those sit too high up for the game's shots to reach, so they stay as they are.)
- Where it sits on `bosses/boss-far-rift-static-prime-1.png`: the square **(174, 761)–(338, 925)**, centered on (256, 843).
- A **big version of the knobs painted on his front**: a thick dark rim with grippy ridges, a pale blue-grey face, a **yellow pointer turned all the way UP**, tick marks round it, on a small bracket at the top that bolts to the cabinet.
- The game mirrors it for the right corner.
- Match: the knobs on `bosses/boss-far-rift-static-prime-1.png`.

**88. `bosses/bosspart-far-rift-knob-stub.png`**: 512 × 512 · 72 × 72 on screen · ink **21 px** · top-down, faces DOWN · transparent
- What's left once the big knob is shot off: an edit of #87. The **bare bracket with a snapped-off shaft** sticking out of a dark hole, a cracked rim of tick marks, scorch marks.
- It covers the whole knob outline of #87 and reaches the same padding line.
- Match: #87.

**89. `bosses/bosspart-far-rift-static.png`**: 256 × 256 · 64 × 64 on screen · ink **12 px** · top-down, faces DOWN · transparent
- **A blob of static** Static Prime drops (it pops into shots): a grey blob with white static as **square specks and stripes**, and a **caution-yellow light on top**. Spooky-silly. Never pink.
- Match: `props/prop-far-rift-old-tv.png` (the static).

**Batch 50 total: 6 files.**

---

## Decisions we made for you

Questions we found while writing this brief, already answered so you never have to stop and ask.

1. **One order, three parts, 89 files.** Work part by part, in batch order. It's fine to send one part at a time. Nothing is owed from earlier briefs.
2. **No sounds, no optional shots, no paint guides.** The 23 optional rows are drawn by code. The empty boxes next to the Scrapper, Dune Hopper and Tin Turtle paint guides are optional too.
3. **No boss redraws.** We measured the parts you painted on each boss and moved the game's parts onto them. Your part pictures go exactly over the painted ones.
4. **Emperor Null's right arm holds a feather duster**, so it's its own picture, not a mirrored mop.
5. **Every weak point painted on its boss gets a stub**: the Cryo Sentinel's cannons, the Logger Walker's saws, the Tide Dredger's claws, the Blimp's screens, Null's mop, duster and megaphone, and Sir Lintsalot's brushes. Static Prime's bolt-on knobs get one too, so they match. Scrapjaw's plates don't: his jaws are under them.
6. **Stubs are edits of their part**, with the same canvas, center and farthest point. They read as empty and broken. The game adds the sparks.
7. **Static Prime's big knobs are bolted onto his cabinet's lower corners.** The little knobs painted on his front stay as they are: they're too high up for the player's shots to reach.
8. **Scrapjaw's plates are bolted on top of his jaws.** His picture has no plates, so there's nothing to trace: just keep them on the jaws.
9. **Chained pieces have a ring or spring at the top**, and the game draws the chain. They aren't painted on the bosses.
10. **Dropped pieces have a caution-yellow light on top**, and the game blinks it before they pop. Never pink.
11. **The game paints the hulls.** Amber enamel plus one shadow tone, at least half the top surface amber, every look. Each hull's own colors go on the parts paint skips.
12. **The Brass Beetle's shell is amber enamel, not brass.** Real brass would get repainted. Its trim is pale gold `#FFD277`.
13. **The Neon Moth and the Arcade Reactor have no pink.** Older `ASSETS.md` rows said pink: it's cyan and violet now.
14. **The Snow Globe sits on the riveted shield base**, like every Shield Core icon. An older `ASSETS.md` said a wooden base.
15. **Snow Owl and Tree Frog "eyes" are cyan lenses or canopy bubbles**, beside the nose-cannon zone, never ring eyes.
16. **Ground targets may have a soft contact shadow** right under their bottom edge. The game adds none for things on the ground.
17. **Turret guns have no eye**, and sit on the body's exact center. The body's one ring eye goes on its front edge, below the gun.
18. **The Clockwork Pillbox and the Static Bunker fire rings from their middle.** The other bases fire from a slit or doorway at the front.
19. **Brass is fine on Null's things** (the Citadel's cog pile, stamp turret and pillbox), just never on the player's hulls.
20. **Co-op and Endless need no new pictures.** Co-pilots fly your hulls with their own paint and a name tag the game writes.
21. **Older `ASSETS.md` descriptions of boss parts were written before you painted the bosses.** Where they differ (the Dredger's claws, the Blimp's screens, Null's megaphone, Lintsalot's brushes, Octo-Mop's mop), follow your own boss pictures, as this brief does.

---

## Before you send

- [ ] **89 files**: 29 ship parts, 32 ground targets, 28 boss parts. Tick them off in the checklist below.
- [ ] **Filenames exact:** all lowercase, hyphens, `.png`, exactly the name after the last `/` in the checklist (for example `hull-snow-owl-1.png`). No `-final`, no `(1)`, no spaces, no extra words.
- [ ] **Sizes:** the canvas exactly as listed. Square pictures may be 1024 × 1024 instead (then multiply every px number in this brief by 1024 ÷ the listed width). Each set's pictures all at the same size.
- [ ] **Transparency:** real alpha everywhere, with all four corners fully see-through. No checkerboard, no white fringe or halo.
- [ ] **Padding:** about 10% empty on every side, and the picture reaches it on its longest side. Each hull's four looks share the same farthest point. Each stub reaches the padding where its part does.
- [ ] **Facing:** hulls and mounts face UP. Boss parts face DOWN. Turret guns are round and evenly lit (any angle). Shop icons are 3/4 view. Ground targets are seen from straight above.
- [ ] **Fixed spots:** each hull's five fixed points in all four looks, mount muzzles on the nose-tip line (y ≈ 64), turret collars on the center, base gun slits at (256, 376), each boss part traced from the square we gave.
- [ ] **Paint check:** fill the amber `#F6A436` and `#C87525` on each hull with blue. Nothing else should turn blue, no amber should stay, and the sticker circles should be calm blue.
- [ ] **Light from the top-left**, no cast shadows (except the soft contact shadow under ground targets), glows kept tight.
- [ ] **Ink** at the width listed for each file, in `#211A2B`, as the outermost edge.
- [ ] **Colors:** player gear never amber (except the hulls' enamel), never Null's colors, never pink. One ring eye on each turret body and base, none on heaps and guns. **Pink nowhere in this order.**
- [ ] **Squint test:** every hull, icon and ground target reads as a solid black shape at game size. The five new hulls look nothing like each other or your older four.
- [ ] **No text, no real brands.**
- [ ] **Original and kid-friendly:** no famous look-alikes, nothing scary, broken parts are machine parts.
- [ ] **One file per picture.** No sprite sheets as the delivery.

**How to package it:**
1. One ZIP per part: `spark-runners-art-12-ship-parts.zip`, `spark-runners-art-12-ground-targets.zip` and `spark-runners-art-12-boss-parts.zip`. All PNGs at the top level of each ZIP, **no folders inside**. Our prep script reads each file name and finds the right folder by itself. It skips anything inside a folder.
2. With each ZIP, one preview PDF (or PNG contact sheets) showing each batch at game size on a dark background, next to the picture it matches. Please include:
   - each hull's four looks side by side with the fixed points and sticker circles drawn on, once in amber and once with the amber recolored blue,
   - each shop icon at 104 and at 64, and as a dark silhouette, and each mount on a Scrapper nose,
   - each world's four ground targets on a piece of that world's ground, with the turret gun on its body turned to three different angles,
   - each boss part laid over its boss at game size, then its stub laid over the boss in the same spot, side by side.
3. If one reply can't hold a whole part, send its batches in order, each as `spark-runners-art-12-batch-N.zip`, with the same rules.

---

## Checklist: every file in this order

| # | ☐ | Part | File | Canvas | On screen | Ink | View | Alpha | Batch |
|---|---|---|---|---|---|---|---|---|---|
| 1 | ☐ | Ship parts | `ships/hull-snow-owl-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 38 |
| 2 | ☐ | Ship parts | `ships/hull-snow-owl-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 38 |
| 3 | ☐ | Ship parts | `ships/hull-snow-owl-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 38 |
| 4 | ☐ | Ship parts | `ships/hull-snow-owl-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 38 |
| 5 | ☐ | Ship parts | `icons/icon-shield-snow-globe.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | 38 |
| 6 | ☐ | Ship parts | `ships/hull-tree-frog-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 39 |
| 7 | ☐ | Ship parts | `ships/hull-tree-frog-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 39 |
| 8 | ☐ | Ship parts | `ships/hull-tree-frog-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 39 |
| 9 | ☐ | Ship parts | `ships/hull-tree-frog-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 39 |
| 10 | ☐ | Ship parts | `icons/icon-nose-thistle-blaster.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | 39 |
| 11 | ☐ | Ship parts | `ships/mount-nose-thistle-blaster.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | 39 |
| 12 | ☐ | Ship parts | `icons/icon-power-firefly-jar.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | 39 |
| 13 | ☐ | Ship parts | `ships/hull-reef-ray-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 40 |
| 14 | ☐ | Ship parts | `ships/hull-reef-ray-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 40 |
| 15 | ☐ | Ship parts | `ships/hull-reef-ray-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 40 |
| 16 | ☐ | Ship parts | `ships/hull-reef-ray-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 40 |
| 17 | ☐ | Ship parts | `icons/icon-nose-bubble-popper.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | 40 |
| 18 | ☐ | Ship parts | `ships/mount-nose-bubble-popper.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | 40 |
| 19 | ☐ | Ship parts | `icons/icon-power-tide-turbine.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | 40 |
| 20 | ☐ | Ship parts | `ships/hull-neon-moth-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 41 |
| 21 | ☐ | Ship parts | `ships/hull-neon-moth-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 41 |
| 22 | ☐ | Ship parts | `ships/hull-neon-moth-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 41 |
| 23 | ☐ | Ship parts | `ships/hull-neon-moth-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 41 |
| 24 | ☐ | Ship parts | `icons/icon-power-arcade-reactor.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | 41 |
| 25 | ☐ | Ship parts | `ships/hull-brass-beetle-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 42 |
| 26 | ☐ | Ship parts | `ships/hull-brass-beetle-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 42 |
| 27 | ☐ | Ship parts | `ships/hull-brass-beetle-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 42 |
| 28 | ☐ | Ship parts | `ships/hull-brass-beetle-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 42 |
| 29 | ☐ | Ship parts | `icons/icon-power-mighty-mainspring.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | 42 |
| 30 | ☐ | Ground targets | `ground/ground-rustfall-junk-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | 43 |
| 31 | ☐ | Ground targets | `ground/ground-rustfall-gun-post.png` | 512×512 | 96×96 | 11 px | top-down | yes | 43 |
| 32 | ☐ | Ground targets | `ground/ground-rustfall-gun-post-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | 43 |
| 33 | ☐ | Ground targets | `ground/ground-rustfall-scrap-fort.png` | 512×512 | 128×128 | 8 px | top-down | yes | 43 |
| 34 | ☐ | Ground targets | `ground/ground-frostline-ice-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | 43 |
| 35 | ☐ | Ground targets | `ground/ground-frostline-ice-turret.png` | 512×512 | 96×96 | 11 px | top-down | yes | 43 |
| 36 | ☐ | Ground targets | `ground/ground-frostline-ice-turret-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | 43 |
| 37 | ☐ | Ground targets | `ground/ground-frostline-snow-fort.png` | 512×512 | 128×128 | 8 px | top-down | yes | 43 |
| 38 | ☐ | Ground targets | `ground/ground-verdance-clippings-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | 44 |
| 39 | ☐ | Ground targets | `ground/ground-verdance-stump-cannon.png` | 512×512 | 96×96 | 11 px | top-down | yes | 44 |
| 40 | ☐ | Ground targets | `ground/ground-verdance-stump-cannon-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | 44 |
| 41 | ☐ | Ground targets | `ground/ground-verdance-hedge-bunker.png` | 512×512 | 128×128 | 8 px | top-down | yes | 44 |
| 42 | ☐ | Ground targets | `ground/ground-coral-deep-wreck-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | 44 |
| 43 | ☐ | Ground targets | `ground/ground-coral-deep-reef-turret.png` | 512×512 | 96×96 | 11 px | top-down | yes | 44 |
| 44 | ☐ | Ground targets | `ground/ground-coral-deep-reef-turret-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | 44 |
| 45 | ☐ | Ground targets | `ground/ground-coral-deep-reef-dome.png` | 512×512 | 128×128 | 8 px | top-down | yes | 44 |
| 46 | ☐ | Ground targets | `ground/ground-neon-bazaar-crate-stack.png` | 512×512 | 96×96 | 11 px | top-down | yes | 45 |
| 47 | ☐ | Ground targets | `ground/ground-neon-bazaar-sign-turret.png` | 512×512 | 96×96 | 11 px | top-down | yes | 45 |
| 48 | ☐ | Ground targets | `ground/ground-neon-bazaar-sign-turret-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | 45 |
| 49 | ☐ | Ground targets | `ground/ground-neon-bazaar-robo-stall.png` | 512×512 | 128×128 | 8 px | top-down | yes | 45 |
| 50 | ☐ | Ground targets | `ground/ground-null-citadel-cog-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | 45 |
| 51 | ☐ | Ground targets | `ground/ground-null-citadel-stamp-turret.png` | 512×512 | 96×96 | 11 px | top-down | yes | 45 |
| 52 | ☐ | Ground targets | `ground/ground-null-citadel-stamp-turret-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | 45 |
| 53 | ☐ | Ground targets | `ground/ground-null-citadel-pillbox.png` | 512×512 | 128×128 | 8 px | top-down | yes | 45 |
| 54 | ☐ | Ground targets | `ground/ground-junk-dimension-toy-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | 46 |
| 55 | ☐ | Ground targets | `ground/ground-junk-dimension-toybox-turret.png` | 512×512 | 96×96 | 11 px | top-down | yes | 46 |
| 56 | ☐ | Ground targets | `ground/ground-junk-dimension-toybox-turret-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | 46 |
| 57 | ☐ | Ground targets | `ground/ground-junk-dimension-cushion-fort.png` | 512×512 | 128×128 | 8 px | top-down | yes | 46 |
| 58 | ☐ | Ground targets | `ground/ground-far-rift-pixel-heap.png` | 512×512 | 96×96 | 11 px | top-down | yes | 46 |
| 59 | ☐ | Ground targets | `ground/ground-far-rift-glitch-tower.png` | 512×512 | 96×96 | 11 px | top-down | yes | 46 |
| 60 | ☐ | Ground targets | `ground/ground-far-rift-glitch-tower-gun.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | 46 |
| 61 | ☐ | Ground targets | `ground/ground-far-rift-static-bunker.png` | 512×512 | 128×128 | 8 px | top-down | yes | 46 |
| 62 | ☐ | Boss parts | `bosses/bosspart-rustfall-scrapjaw-plate.png` | 512×512 | 88×88 | 17 px | top-down, faces DOWN | yes | 47 |
| 63 | ☐ | Boss parts | `bosses/bosspart-rustfall-scrapjaw-chomper.png` | 512×512 | 104×104 | 15 px | top-down, faces DOWN | yes | 47 |
| 64 | ☐ | Boss parts | `bosses/bosspart-rustfall-junk.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | 47 |
| 65 | ☐ | Boss parts | `bosses/bosspart-frostline-cryo-cannon.png` | 512×512 | 126×126 | 12 px | top-down, faces DOWN | yes | 47 |
| 66 | ☐ | Boss parts | `bosses/bosspart-frostline-cryo-cannon-stub.png` | 512×512 | 126×126 | 12 px | top-down, faces DOWN | yes | 47 |
| 67 | ☐ | Boss parts | `bosses/bosspart-verdance-saw-arm.png` | 512×512 | 118×118 | 13 px | top-down, faces DOWN | yes | 47 |
| 68 | ☐ | Boss parts | `bosses/bosspart-verdance-saw-arm-stub.png` | 512×512 | 118×118 | 13 px | top-down, faces DOWN | yes | 47 |
| 69 | ☐ | Boss parts | `bosses/bosspart-coral-deep-mop.png` | 512×512 | 96×96 | 16 px | top-down, faces DOWN | yes | 48 |
| 70 | ☐ | Boss parts | `bosses/bosspart-coral-deep-claw.png` | 512×512 | 82×82 | 19 px | top-down, faces DOWN | yes | 48 |
| 71 | ☐ | Boss parts | `bosses/bosspart-coral-deep-claw-stub.png` | 512×512 | 82×82 | 19 px | top-down, faces DOWN | yes | 48 |
| 72 | ☐ | Boss parts | `bosses/bosspart-coral-deep-barnacle.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | 48 |
| 73 | ☐ | Boss parts | `bosses/bosspart-neon-bazaar-drawer.png` | 512×512 | 96×96 | 16 px | top-down, faces DOWN | yes | 48 |
| 74 | ☐ | Boss parts | `bosses/bosspart-neon-bazaar-coin-bag.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | 48 |
| 75 | ☐ | Boss parts | `bosses/bosspart-neon-bazaar-screen.png` | 512×512 | 126×126 | 12 px | top-down, faces DOWN | yes | 48 |
| 76 | ☐ | Boss parts | `bosses/bosspart-neon-bazaar-screen-stub.png` | 512×512 | 126×126 | 12 px | top-down, faces DOWN | yes | 48 |
| 77 | ☐ | Boss parts | `bosses/bosspart-null-citadel-mop.png` | 512×512 | 96×96 | 16 px | top-down, faces DOWN | yes | 49 |
| 78 | ☐ | Boss parts | `bosses/bosspart-null-citadel-mop-stub.png` | 512×512 | 96×96 | 16 px | top-down, faces DOWN | yes | 49 |
| 79 | ☐ | Boss parts | `bosses/bosspart-null-citadel-duster.png` | 512×512 | 96×96 | 16 px | top-down, faces DOWN | yes | 49 |
| 80 | ☐ | Boss parts | `bosses/bosspart-null-citadel-duster-stub.png` | 512×512 | 96×96 | 16 px | top-down, faces DOWN | yes | 49 |
| 81 | ☐ | Boss parts | `bosses/bosspart-null-citadel-megaphone.png` | 512×512 | 120×120 | 13 px | top-down, faces DOWN | yes | 49 |
| 82 | ☐ | Boss parts | `bosses/bosspart-null-citadel-megaphone-stub.png` | 512×512 | 120×120 | 13 px | top-down, faces DOWN | yes | 49 |
| 83 | ☐ | Boss parts | `bosses/bosspart-null-citadel-cuckoo.png` | 512×512 | 96×96 | 16 px | top-down, faces DOWN | yes | 49 |
| 84 | ☐ | Boss parts | `bosses/bosspart-junk-dimension-brush.png` | 256×256 | 56×56 | 14 px | top-down, faces DOWN | yes | 50 |
| 85 | ☐ | Boss parts | `bosses/bosspart-junk-dimension-brush-stub.png` | 256×256 | 56×56 | 14 px | top-down, faces DOWN | yes | 50 |
| 86 | ☐ | Boss parts | `bosses/bosspart-junk-dimension-lint.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | 50 |
| 87 | ☐ | Boss parts | `bosses/bosspart-far-rift-knob.png` | 512×512 | 72×72 | 21 px | top-down, faces DOWN | yes | 50 |
| 88 | ☐ | Boss parts | `bosses/bosspart-far-rift-knob-stub.png` | 512×512 | 72×72 | 21 px | top-down, faces DOWN | yes | 50 |
| 89 | ☐ | Boss parts | `bosses/bosspart-far-rift-static.png` | 256×256 | 64×64 | 12 px | top-down, faces DOWN | yes | 50 |

**Totals:** Ship parts: 29. Ground targets: 32. Boss parts: 28. **All together: 89.** Still owed from earlier briefs: none.

**This is the last brief.** With it, every picture in the game has an order. From here on we'll only send reviews and fixes. Thank you for drawing the whole game!
