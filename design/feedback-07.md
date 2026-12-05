# Art brief 07: everything left in Priority 2 and 3, in one pass

**Thank you!** Every picture that has reached us is in the game. Since brief 06 the game has grown a **Paint Shop** (9 paint colors and 8 stickers for your ship), **Memory Chips** (hidden pickups that tell Emperor Null's backstory), and a **galaxy map** that shows every world.

This brief orders **every picture still missing from Priority 2 and Priority 3** in `ASSETS.md`, so you can make them all in one go. Some were asked for in briefs 05 and 06. None of those files have reached the game yet, so they're all listed again here. If you already made some, check them against this brief and send them with the rest.

**How to read this brief**
- Canvas sizes are in pixels (**px**) on the picture you deliver. On-screen sizes are in game **units**: the iPad screen is 768 units wide and 1024 tall.
- Every number below is copied from `ASSETS.md`. If anything here ever seems to disagree with `ASSETS.md`, this brief wins.
- "Match" names a picture you already delivered (in `public/assets/`). Use it for ink weight, shading and colors so the new one looks like part of the same game.
- Work through the batches in order. Each batch ends with its file count.

## The count

| | Files |
|---|---|
| Priority 2, new (the ⬜ rows in ASSETS.md) | 45 |
| Priority 2, redos (rows ticked ✅, but the picture still needs redoing) | 4 |
| Priority 3, new | 25 |
| **Total in this order** | **74** |

The 4 redos are `hull-scrapper-2`, `hull-scrapper-3`, `hull-tin-turtle-2` and `hull-tin-turtle-3`. ASSETS.md ticks them because a file exists. But all four still have exactly the same outline as look 1, so the ship doesn't visibly level up. Batch 1 explains.

**Not in this order:**
- Rows marked *"Code draws it; art optional"*: the shots (`shot-player-dash`, `shot-enemy-disc`, `shot-player-pellet`, `shot-player-bolt`) and the 12 paint guides (`hull-*-paint`). Skip them.
- **Frostline** (Priority 4, with notes in `design/notes/frostline.md`). It gets its own brief.

## Rules that still stand (from briefs 01–06)

These come from the reviews of your past deliveries. Check every file against them.

1. **Style: Junkyard Comic.** Chunky ink outlines in `#211A2B`, flat cel shading (a base tone plus one shadow tone, small highlights), light always from the **top-left**, no cast shadows (the game adds drop shadows), glows kept tight inside or right at the outline.
2. **Ink is measured on screen:** 2 units for normal pictures (3 for bosses). Each file below gives the exact width in px on your canvas. If you work at 1024 px instead, multiply by 1024 ÷ the delivered width.
3. **Facing.** The player's ship, Wingbots and gun mounts face **UP**. Null's robots face **DOWN**, toward the player, still lit from the top-left. "Any angle" means the game spins it, so make it round and evenly lit (light rim all the way around). The game never flips or rotates anything else.
4. **Robots:** gunmetal `#66557F`, a light top plane `#B3A3D3` on the upper-left faces (so they show on dark lanes), one ring eye `#C59BF0`.
5. **Pink is for enemy shots.** Nothing in a level may look like a round pink disc except an enemy shot.
6. **Backgrounds:** far layers are 1024 × 1536 and **must tile top to bottom**. Keep the **middle 40% dark and low-detail**, so bullets are easy to see. Bright color and detail go at the edges.
7. **No animation frames.** The game does bobbing, pulsing, spinning, flicker and explosions.
8. **Sets are edits of the first picture**, on the same canvas with the same center (hull looks, the button pair).
9. **Hull paint:** main panels use enamel `#F6A436` plus one flat shadow tone, no gradients. Nothing else on a ship may be amber or strong orange-yellow (lights, trim, stripes, glows). Pale gold `#FFD277` trim is fine.
10. **Ship first, scrap second.** A clear, mostly symmetric starfighter silhouette, with the scrap story told in surface details.
11. **Stay original.** No look-alikes of famous movie or game spaceships, robots or droids.
12. **Real transparency.** No checkerboard painted in, no white fringe or halo, no background color. Our prep script rejects a "transparent" file whose corners are solid.
13. **Kid-friendly.** Only Null's robots are ever enemies, and nothing gets hurt: robots burst into bolts and gears. No blood, no fire on people, nothing scary for a 7-year-old.

---

## Batch 1: Hulls (10 files: 6 new, 4 redos)

**Specs for all ten:** 512 × 512 canvas · 96 × 96 on screen (shown at 192 × 192 in the Hangar) · ink **11 px** · top-down, faces UP · transparent.

Every hull has **4 looks**. The look goes up as the pilot buys better parts, and the Hangar celebrates each new one. **The big rule: the outline must change, not just the paint.** Fill each look solid black and shrink it to 96 px: a kid should still tell look 1 from look 4 across the room.

### The ladder (the same for all three hulls)

| Look | Name | Silhouette change (must show in a solid black fill) | Surface |
|---|---|---|---|
| 1 | **Junk** | The base ship | Patches, tape, scuffs, one odd-colored panel |
| 2 | **Fixed up** | Small cannon pods on the wingtips (the tips get blunter and wider-looking). Two small side boosters beside the main engine, so the tail gets wider. | Clean cream and grey armor plates bolted over the patches |
| 3 | **High-tech** | Wings sharper and more swept back, two swept tail fins, bigger engines. The nose looks longer and sharper (slimmer, same tip). | Smooth new panels, no patches. Glowing cyan `#43EDFF` energy lines. Side engines get cyan glowing nozzle rings. |
| 4 | **Hero** | The longest wings, with white-cyan tip lights. Three big engines. | Polished white `#F4F1EA` armor plates with the amber, two glowing cyan power cores, pale gold `#FFD277` trim. "The coolest ship on the planet." |

### Rules that make the four looks work in the game

1. **Same canvas, same center.** Make looks 2–4 as edits of look 1. For the Scrapper and the Tin Turtle, look 1 is the approved file already in `public/assets/ships/`: don't change it, build on it. For the Dune Hopper, make look 1 first.
2. **The farthest point is the same in all four looks.** Our prep script scales each picture so its farthest point touches the 10% padding. If one look is smaller, it gets blown up and the set no longer lines up. So in every look, the nose tip touches the top padding line, and **nothing ever goes past the padding line** (51 px in from each edge). The ship grows *within* the box: wider tails, longer swept wings, fins and pods fill the empty space.
3. **Fixed points.** The game bolts things on at exact spots, measured on your 512 canvas (center = 256, 256). Keep these identical in all four looks:

| Hull | Nose tip | Engine nozzle exit (flame starts here) | Nose cannon sits over | Tail gun sits over | Sticker spots (keep calm) |
|---|---|---|---|---|---|
| Scrapper | x 256, y ≈ 53 | x 256, y 448 | x 256, y 107 | x 256, y 373 | (139, 304) and (373, 304) |
| Dune Hopper | x 256, y ≈ 51 | x 256, y 437 | x 256, y 96 | x 256, y 373 | (155, 336) and (357, 336) |
| Tin Turtle | gun tip x 256, y ≈ 64 (the nose nub on look 1 sits just above it) | x 256, y 437 | x 256, y 117 | x 256, y 373 | (128, 309) and (384, 309) |

4. **One flame only.** The game draws a single flame, at the engine nozzle exit above, in the color of the pilot's Power Core. So **every look keeps an engine nozzle at the bottom center**. Extra engines go beside it. Paint side nozzles dark (look 2) or with a cyan glowing ring (looks 3 and 4). Never paint a flame.
5. **Keep the nose and the tail gun spot plain.** Guns the pilot buys are separate pictures bolted on top (Batch 2). Don't put the canopy's top, power cores or lights under the "nose cannon" or "tail gun" spots.
6. **Sticker spots.** The Paint Shop puts the same sticker on both wings at the spots above, on every look. Keep a **flat, calm circle 85 px across** at each spot: no rivets, seams, lights, cannons or cores. On the old looks 2, the wingtip cannons sat right on the sticker spot. Put cannons at the very wingtips instead.
7. **Paint colors.** Main panels: enamel `#F6A436` and its shadow `#C87525`, exactly the two tones on your delivered hulls, flat. **At least half of the top surface stays enamel in every look, look 4 included**, so paint jobs still show. Nothing else on the ship may be amber or strong orange-yellow. The other colors on your delivered hulls are: coral `#E46A53` (shadow `#A8483C`), cream `#F8D797`, grey `#817183`, dark plum `#483B50`, teal canopy `#2C8C89` (shadow `#1B5E61`). Add cyan `#43EDFF` for glows and white `#F4F1EA` for look-4 armor.
8. **No glow outside the outline.** The game adds a soft glow and an engine sparkle trail at looks 3 and 4.
9. **Deliver exactly 512 × 512**, so the four looks drop in without rescaling.

### The files

**1. `ships/hull-scrapper-2.png`** (REDO), look 2 "Fixed up"
- Start from `hull-scrapper-1.png`: same tapered nose with the dark gun tip, same teal canopy, same fuselage.
- Bolt clean cream `#F8D797` and grey `#817183` armor plates over the coral patch (left wing) and the cream patch (right wing). Rivets only at plate corners, never inside the sticker circles.
- Add a short cannon pod on each **outermost wingtip**, pointing up: grey barrel, dark plum `#483B50` housing. The wingtips become blunt and taller. Stay inside the padding.
- Add two small side boosters right beside the main engine, with dark nozzles and no glow. The tail gets wider.
- Match: `hull-scrapper-1.png` (ink, shading, colors).

**2. `ships/hull-scrapper-3.png`** (REDO), look 3 "High-tech"
- Smooth new panels replace the plates. No patches left.
- Wings reshaped: sharper and more swept back, tips pointing down and out. Add two swept tail fins at the rear.
- The nose is slimmer and sharper-looking. The tip stays at y ≈ 53.
- Cyan `#43EDFF` energy lines from the canopy along each wing's leading edge, kept out of the sticker circles.
- A bigger main engine plus two longer side engines with cyan glowing nozzle rings.
- Match: `hull-scrapper-1.png`.

**3. `ships/hull-scrapper-4.png`** (NEW), look 4 "Hero"
- The longest wings: swept back along the side padding, with white-cyan tip lights.
- Three big engines in a row (the middle one at x 256, y 448).
- White `#F4F1EA` armor plates on the nose and wing roots, plus the amber (at least half the top surface stays amber).
- Two round glowing cyan power cores just behind the canopy, clear of the nose cannon spot.
- Pale gold `#FFD277` trim lines.
- Match: `hull-scrapper-1.png`.

**4. `ships/hull-dune-hopper-1.png`** (NEW), look 1 "Junk". Dune Hopper: the Rustfall shop's light, fast ship.
- A slim, long sand-skimmer. A narrow fuselage, about 110 px wide at its widest, with a needle nose tapering to a dark gun tip at the top padding line (x 256, y ≈ 51).
- A long teardrop teal canopy forward of center (about y 150–230).
- Thin swept wings from the middle of the fuselage back to tips at about x 95 / 417, y ≈ 390. The wingspan is about 63% of the canvas, so looks 2–4 have room to grow. Each wing must be at least 90 px deep (front to back) around its sticker spot (155, 336) / (357, 336).
- Two small sand-skid fins near the tail (sand-skimmer flavor). One round engine nozzle at the bottom center, exit at y 437.
- "A bit scuffed": sand scratches, a cream `#F8D797` patch on the nose, a strip of grey tape on one wing (away from the sticker spot), one dented panel line.
- Colors: enamel `#F6A436` / `#C87525` main panels, teal canopy, grey engine.
- Match: `hull-scrapper-1.png` for ink and shading. It must look like a cousin of the Scrapper, clearly slimmer and longer.

**5. `ships/hull-dune-hopper-2.png`** (NEW), look 2 "Fixed up"
- Look 1 plus: small cannon pods on the wingtips, pointing up.
- Two small side boosters beside the main engine.
- Cream and grey armor plates over the nose patch and the tape.
- Match: `hull-dune-hopper-1.png` (your new look 1).

**6. `ships/hull-dune-hopper-3.png`** (NEW), look 3 "High-tech"
- Wings sweep further back and wider, with sharp tips. Two swept tail fins.
- A bigger main engine plus two longer side engines with cyan nozzle rings.
- Cyan energy lines along the fuselage spine and the wing leading edges. Smooth panels, no patches.
- Match: `hull-dune-hopper-1.png`.

**7. `ships/hull-dune-hopper-4.png`** (NEW), look 4 "Hero"
- The longest wings, reaching the side padding, with white-cyan tip lights.
- Three big engines.
- White armor on the nose and wing roots, two cyan power cores beside the canopy, pale gold trim.
- Still slim and long: the fastest-looking ship in the game.
- Match: `hull-dune-hopper-1.png`.

**8. `ships/hull-tin-turtle-2.png`** (REDO), look 2 "Fixed up". Tin Turtle: slow and very tough.
- Start from `hull-tin-turtle-1.png`: same wide shell, stubby nose nub, hex teal canopy, vent plate, two engine pods.
- Short cannons on the **front shoulders** of the shell (around x 80 / 432, y 190–230), pointing up. That changes the silhouette at the front corners. Keep them off the side panels, where the stickers go.
- Clean cream and grey armor plates over the coral side panels, flat and rivet-free around the sticker spots.
- A small center nozzle between the two engine pods, exit at x 256, y 437 (the game's flame comes out here).
- Match: `hull-tin-turtle-1.png`.

**9. `ships/hull-tin-turtle-3.png`** (REDO), look 3 "High-tech"
- The shell edges become faceted and sharper. The nose prow is sharper (same gun tip).
- Two swept fins at the back corners, pointing back and out.
- Bigger engine pods with cyan nozzle rings, and a bigger center nozzle.
- Cyan energy lines along the shell seams.
- **The main shell stays enamel amber.** The old look 3 turned the middle cream, so paint jobs missed it.
- Match: `hull-tin-turtle-1.png`.

**10. `ships/hull-tin-turtle-4.png`** (NEW), look 4 "Hero"
- Three big engines across the back (the middle one at x 256, y 437).
- Short, strong wings grow out of the shell sides, with white-cyan tip lights.
- White-and-amber polished armor (at least half stays amber), glowing cyan power cores in the shoulders, pale gold trim.
- Still the widest, toughest-looking ship.
- Match: `hull-tin-turtle-1.png`.

**Batch 1 total: 10 files.**

---

## Batch 2: Wingbots, gun mounts and the rocket (6 files)

Wingbots and guns **don't take paint**, so they never use the enamel amber `#F6A436`. They match the hero's ink and shading. All six face UP and are lit from the top-left.

**11. `ships/wing-buzz-drone.png`**: 256 × 256 canvas · 48 × 48 on screen (90 in the Hangar) · ink **11 px** · top-down, faces UP · transparent
- A tiny escort fighter that always fires straight ahead: a mini starfighter, **not a ball**.
- A tapered nose with one grey gun tip at top center, a small teal `#2C8C89` dome canopy, short delta wings, one round engine nozzle at the bottom center.
- The game adds no flame to Wingbots, so paint the nozzle mouth glowing white-cyan, inside the outline.
- Left-right symmetric: the same picture flies on either side of the ship.
- Colors: coral `#E46A53` main panels (shadow `#A8483C`), one cream `#F8D797` stripe, grey `#817183` gun.
- At 48 units, use 4–5 big shapes at most.
- Match: `hull-scrapper-1.png` (ink and shading).

**12. `ships/wing-rocket-pod.png`**: 256 × 256 · 48 × 48 on screen (90 in the Hangar) · ink **11 px** · top-down, faces UP · transparent
- A sleek little launcher drone. A rounded capsule body, nose up, with a rack of 3 rocket tips poking out of the top (they match the rocket in #16: cream body, coral nose).
- Two small stabilizer fins at the lower sides, and a glowing white-cyan nozzle at the bottom center.
- Mostly grey `#817183` with coral `#E46A53` trim, so it's clearly different from the coral Buzz Drone at a glance.
- Left-right symmetric.
- Match: `hull-scrapper-1.png`.

**13. `ships/mount-nose-scatter-pipe.png`**: 256 × 256 · 40 × 40 on screen · ink **13 px** · top-down, faces UP · transparent
- The Scatter Pipe as it sits bolted on the ship's nose: three short barrels fanned out (about −20°, 0°, +20°) from a small clamp block.
- The canvas center sits 10 units behind the ship's nose tip, so the nose tip falls at canvas y ≈ 64. Put the barrel mouths at or just above that line, with the clamp block just below the center.
- It sits on every hull's nose (the slim Dune Hopper and the wide Tin Turtle), so keep it compact: about 60% as wide as it is tall.
- Colors from `icons/icon-nose-scatter-pipe.png`: grey barrels `#8D819A` (shadow `#544960`, highlight `#D5C4DA`), teal clamp block `#2C8C89` (shadow `#205559`), barrel mouths dark with a tiny cyan `#43EDFF` glint.
- Match: `icons/icon-nose-scatter-pipe.png`. It's the same gun seen from above.

**14. `ships/mount-nose-bolt-driver.png`**: 256 × 256 · 40 × 40 on screen · ink **13 px** · top-down, faces UP · transparent
- The Bolt Driver bolted on the nose, seen from above: **one fat barrel** with a pale gold `#FFD277` band, on a coral clamp block. The muzzle has a glowing cyan `#43EDFF` ring with a white center (it fires cyan bolts).
- Same nose-tip line (canvas y ≈ 64) and same compact shape as #13.
- Colors from `icons/icon-nose-bolt-driver.png`: barrel `#7B677F` / `#8D819A` (shadow `#544960`), coral block `#E46A53` (shadow `#963D3E`).
- Match: `icons/icon-nose-bolt-driver.png` (see Decisions, #3).

**15. `ships/mount-tail-back-blaster.png`**: 256 × 256 · 36 × 36 on screen · ink **14 px** · top-down, faces UP · transparent
- The Back Blaster bolted on the back of the ship: a small round turret seen from above, with **one barrel pointing straight DOWN** (backwards) from the center to near the bottom padding.
- The turret's center is the canvas center (the "tail gun" spot on each hull).
- Colors from `icons/icon-tail-back-blaster.png`: grey top disc `#8D819A` (shadow `#544960`), coral `#E46A53` rim band, light cap `#D5C4DA`, dark barrel `#544960`.
- Match: `icons/icon-tail-back-blaster.png`.

**16. `bullets/shot-rocket.png`**: 128 × 128 · 14 × 32 on screen · ink **8 px** · top-down, faces UP · transparent
- The Rocket Pod's homing rocket, **nose up** (the game turns it as it homes).
- A tall, narrow rocket that fills the canvas height inside the padding: about 102 px tall and 44 px wide, centered.
- Cream-white `#F4F1EA` body, coral `#E46A53` nose cone and three small fins, one cyan `#43EDFF` band.
- A short flame stub at the tail (white core, cyan edge, no longer than a fifth of the rocket). Nothing else adds a trail to rockets.
- Match: the rocket tips on #12.

**Batch 2 total: 6 files.**

---

## Batch 3: Secret robots (3 files)

**17. `enemies/enemy-rustfall-glint.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, faces DOWN · transparent
- The **Glint Drone**: three of them zig-zag through *Crawler Canyon*. Scrap all three and the secret **Junk Vault** level opens.
- A small, round, shiny **gold** drone with little fins at the back (top of the canvas) and one ring eye toward the front (bottom).
- It never shoots, so: no guns, no prongs.
- **It must be the shiniest thing on screen.** Bright gold `#FFD277` body, deeper gold `#F6A436` / `#C87525` shading, big white `#FFF4C9` highlights on the upper-left. Paint 2–3 small white four-pointed sparkles on the body, with ink.
- The ring eye is `#C59BF0` with a white center, so it's still one of Null's.
- Friendly and cute, not scary. No sparkle trail or glow behind it (the game adds those).
- Match: `pickups/pickup-spark-shard.png` for the golds, and `enemy-rustfall-drone.png` for robot ink and size.

**18. `enemies/enemy-rustfall-drone-odd.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, faces DOWN · transparent
- The **Odd Drone**: the normal drone in unusual colors. Shooting it before it escapes will open a warp (a secret for later).
- **Make it as an edit of `enemy-rustfall-drone.png`**: exactly the same outline, size and center. Only the colors change.
- Body plates teal `#2C8C89` with a pale teal `#8FE0D8` top plane (instead of the lavender), side pods and trim gold `#FFD277`. The ring eye stays `#C59BF0`.
- "Noticeable, not obvious": no sparkles and no white shine, so it's clearly less flashy than the Glint Drone.
- Match: `enemies/enemy-rustfall-drone.png`.

**19. `enemies/enemy-secret-vacuum.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, **any angle** · transparent
- The **Robo-Vac**: a round robot vacuum cleaner. They come in a silly swarm in a secret level.
- A round disc seen from above: a bumper band all around, a lid seam, one ring eye `#C59BF0` near the front edge (the bottom of the canvas), and two small brushes poking out at the front-left and front-right.
- The game spins it, so light it evenly: a light rim `#B3A3D3` all the way around and no top-left shadow side.
- Gunmetal `#66557F` lid. Silly, not scary: maybe a little antenna with a bobble.
- Match: `enemies/enemy-rustfall-sawbot.png` (an evenly lit spinning robot).

**Batch 3 total: 3 files.**

---

## Batch 4: Level grounds and layers (5 files)

Each Rustfall level is now its own place. The game stacks layers: ground (slowest), a see-through middle layer, edge props, cloud shadows, weather, a color shade and moving light. You make the ground and middle layers. The game adds the rest.

**Specs for #20, #21, #22 and #24:** 1024 × 1536 canvas · 768 × 1152 on screen · ink — (no outline width set; small painted marks are fine) · top-down · **solid** (no transparency).
- **Must tile top to bottom.** The top row of pixels has to continue seamlessly into the bottom row. Test it by stacking two copies.
- The middle 40% (x 307–717) stays dark and calm: only big, soft, low-contrast shapes. Detail and bright color go at the edges.
- Match: `backgrounds/bg-rustfall-far.png` (painterly flat style, calm lane, how far edge detail reaches in).

**20. `backgrounds/bg-canyon-far.png`**: CRAWLER CANYON ground (level 2)
- A deep red-brown rock floor seen from above, cooler and darker than the dunes, with purple shadows.
- Lane: `#6E3330`. A dry riverbed runs down the middle as a slightly darker smooth band (`#5E2C2C`), with only a few low-contrast pebbles and no bright ones.
- Edges: cracked rock slabs `#8A4A3A` / `#A85A40` with purple shadow cracks `#4A2A45`, and a few tiny pale cyan crystal glints `#A8F0F0` at the outer edges only.
- Mining-cart tracks run top to bottom at about 22–28% in from each side.
- In the game: your `bg-rustfall-canyon` walls cover the outer ~22% on each side, plus a light purple shade and slanting sunbeams. Put what matters just inside the walls.

**21. `backgrounds/bg-storm-far.png`**: SCRAP STORM ground (level 3)
- Grey-olive storm flats seen from above. Gloomy and cold, **no orange and no rust**.
- Lane: `#55574C`, never darker (the game adds a dark blue shade on top).
- Wet cracked mud with darker cracks `#3E4038`. Faint tire tracks running top to bottom may cross the lane at low contrast.
- Edges: dark rain puddles `#2F3A40` with light rims `#9AA6A8`, scattered steel-blue metal shards `#6F8399`.
- In the game: your `bg-rustfall-mid` (tinted grey) covers the outer 20%, plus heavy cloud shadows and lightning at the edges.

**22. `backgrounds/bg-foundry-far.png`**: SCRAPJAW'S DEN ground (level 4)
- The floor of a huge junk foundry seen from above.
- Lane: dark riveted steel plates `#2E2A33`, with low-contrast seams.
- Edges: floor grates, yellow-black hazard stripes (`#F2C230` and `#211A2B`) in the outer 18% on each side.
- Glowing orange molten-metal channels run top to bottom at about 20–25% in from each side, never in the middle lane. Orange `#FF8A2A` with a yellow-white core `#FFE08A`, the glow kept tight to the channel.
- In the game: your `bg-foundry-mid` (#23) covers the outer 20%, plus embers and a furnace glow.
- The secret Junk Vault reuses this floor **tinted warm gold**, so give it strong light-against-dark contrast, not just color contrast.

**23. `backgrounds/bg-foundry-mid.png`**: SCRAPJAW'S DEN middle layer · 1024 × 1536 · 768 × 1152 on screen · ink **3 px** · top-down · **transparent**
- Steel girders, catwalks with chunky grating, and pipes, seen from above, **only in the outer 20% on each side** (x 0–205 and x 819–1024).
- The middle (x 205–819) is fully see-through: alpha 0, no haze.
- Tiles top to bottom. Girders that cross toward the middle stop at the 20% line.
- Colors: dark steel `#3A3440` with lighter top faces `#6E6478`, a few hazard stripes, pipes in rust `#8A4A3A` and grey `#817183`.
- Match: `backgrounds/bg-rustfall-canyon.png` (same "edges only" build and 3 px ink, but straight industrial shapes instead of rock).

**24. `backgrounds/bg-rustfall-night-far.png`**: Rustfall at night, for a secret level
- Your **Desert Signal** look from the first design review: indigo dunes and a dark, calm lane.
- Use the same layout as `bg-rustfall-far.png` (dunes along both edges, calm middle 40%), in night colors.
- Lane: deep indigo `#221D33`. Dunes `#3A3358` with moonlit crests `#6D6A9C` and a few cool highlights `#9A98C8`.
- Two or three tiny cyan signal lights at the very edges are welcome. No warm colors.
- Same tiling rules.

**Batch 4 total: 5 files.**

---

## Batch 5: Props (17 files)

**Specs for all seventeen:** 512 × 512 canvas · 192 × 192 on screen · ink **5 px** · top-down · transparent.
- The game scatters them along the screen edges, never in the middle lane. It doesn't rotate or flip them.
- Draw them the way you drew the Rustfall props: seen from above at a slight angle so height reads, chunky ink, flat shading, light from the top-left, no cast shadow.
- Match: `props/prop-rustfall-wreck.png` (style, ink, rust colors).
- Props are scenery. They must not look like robots to shoot: **no ring eyes, no lit robot faces**.

### Crawler Canyon (red rock, purple shadows, cyan crystals)

| # | File | What it shows | Key colors |
|---|---|---|---|
| 25 | `props/prop-canyon-boulder.png` | A big red boulder with darker strata lines across it | Rock `#A85A40` / `#8A4A3A`, strata `#6E3330`, purple shadow `#4A2A45` |
| 26 | `props/prop-canyon-drill.png` | One of Null's mining drills: a robot rig on stubby legs with a big drill bit pointing down into the rock, rock chips around the hole. **Its eye lamp is off (dark), so it reads as a machine, not an enemy.** | Gunmetal `#66557F` with `#B3A3D3` top planes, steel drill bit `#C4CCD8` |
| 27 | `props/prop-canyon-minecart.png` | An old iron mine cart full of glowing pale cyan ore, on a short piece of track | Rusty iron `#8A4A3A` / `#6E3F3F`, ore `#A8F0F0` with white glints, track grey `#817183` and wood `#7A4E35` |
| 28 | `props/prop-canyon-crystals.png` | A cluster of 5–7 pale cyan crystals growing out of a rock base | Crystals `#A8F0F0` / `#5FC7CF` with white highlights, rock `#8A4A3A` |
| 29 | `props/prop-canyon-scaffold.png` | A wooden-and-metal mining scaffold with a little ladder and a plank platform | Wood `#A0703F` / `#7A4E35`, grey metal brackets `#817183` |

### Scrap Storm (grey, steel blue, wet; no orange)

| # | File | What it shows | Key colors |
|---|---|---|---|
| 30 | `props/prop-storm-rod.png` | A tall lightning-rod tower (a lattice mast seen from above at an angle), a little white-cyan spark at its tip | Steel `#6F8399` / `#4A5868`, spark white with cyan `#7FE8FF` |
| 31 | `props/prop-storm-dish.png` | A broken satellite dish tilted on its side, with a bent arm | Dish `#C4CCD8` / `#8A90A0`, dull rust spots `#6E5A55` |
| 32 | `props/prop-storm-fence.png` | A bent, broken chain-link fence section on two posts. Draw the mesh as a few big chunky diamonds, not fine wire. | Posts and mesh `#8A90A0` / `#5A6470` |
| 33 | `props/prop-storm-heap.png` | A soggy scrap heap (panels, a tire, a pipe) in a dark puddle with a light rim | Scrap greys `#6F8399` / `#817183`, puddle `#2F3A40`, rim `#9AA6A8` |
| 34 | `props/prop-storm-tower.png` | A wrecked radio tower lying on its side, its lattice bent, a faded red tip light | Steel `#6F8399` / `#4A5868`, tip light `#A0463C` |

### Scrapjaw's Den (dark steel, hazard yellow, molten orange)

| # | File | What it shows | Key colors |
|---|---|---|---|
| 35 | `props/prop-foundry-stack.png` | A smokestack seen from above: a round opening with a soot ring, and a chunky comic puff of grey smoke drawn opaque with ink (no soft see-through smoke) | Steel `#4A4250` / `#6E6478`, soot `#211A2B`, smoke `#9A93A6` |
| 36 | `props/prop-foundry-crusher.png` | A car-crusher press with heavy jaws, hazard stripes on the jaws, a squashed car cube inside | Steel `#4A4250` / `#6E6478`, stripes `#F2C230` and `#211A2B`, car cube in faded teal and coral |
| 37 | `props/prop-foundry-conveyor.png` | A short conveyor belt carrying bits of scrap, rollers showing at the ends | Belt `#2E2A33`, frame `#6E6478`, scrap `#817183` / `#A85A40` |
| 38 | `props/prop-foundry-barrels.png` | A group of 3–4 oil barrels seen from above; one has an open lid glowing molten orange | Barrels `#5A4E72` and `#A0463C`, glow `#FF8A2A` with a `#FFE08A` core |
| 39 | `props/prop-foundry-warning.png` | A red warning beacon on a post. The game makes it blink, so **draw the light as a plain red dome**: flat `#E8443A`, one small white highlight, no painted glow. | Post `#6E6478`, dome `#E8443A`, a hazard-striped base |
| 40 | `props/prop-foundry-crane.png` | An overhead crane arm crossing above a hanging crate, with the hook and cable between them | Arm `#F2C230` with `#211A2B` stripes, crate `#8A4A3A`, cable `#4A4250` |

### Rustfall secret

| # | File | What it shows | Key colors |
|---|---|---|---|
| 41 | `props/prop-rustfall-cracked-wall.png` | A cracked scrap wall with a dark gap you could just fly through. Draw a short wall of welded scrap panels running **top to bottom** through the canvas, with a jagged crack straight through its middle from left to right, deep shadow `#211A2B` inside. That way it works at either screen edge. Noticeable, not obvious: the crack is the only clue. No glow (the game can add `fx-spark-glow` on top). | The Rustfall scrap colors of `prop-rustfall-tower.png` and `prop-rustfall-wreck.png` |

**Batch 5 total: 17 files.**

---

## Batch 6: Pickups, glows and Memory Chips (4 files)

**42. `pickups/pickup-spark-key.png`**: 128 × 128 · 44 × 44 on screen · ink **6 px** · top-down · transparent
- One of 3 hidden **Spark Keys** (the same picture is used for all three).
- A chunky gold key lying diagonally: the round bow (handle) at the top-left, the teeth at the bottom-right.
- Inside the bow, a four-pointed white-gold spark like the one on `ui/hud-spark.png`. Big, simple teeth (2–3 notches).
- Golds from `pickups/pickup-spark-shard.png`: `#FFD277` main, `#F6A436` / `#C87525` shading, `#FFF4C9` highlight.
- The game pulses its size. No glow outside the outline.
- Match: `pickups/pickup-spark-shard.png`.

**43. `fx/fx-spark-glow.png`**: 256 × 256 · 96 × 96 on screen · ink **5 px** (on the twinkles only) · top-down · transparent
- A faint Spark glow that hints at a secret: a **very soft gold shimmer**.
- A round haze of gold `#FFD277` in **real transparency**: about 40% opacity in the middle, fading smoothly to fully clear by about 80% of the canvas width.
- Over it, 3 small four-pointed twinkles (white center, gold edge, 5 px ink).
- The four corners must be completely transparent. This is the one picture where a soft glow is the whole point.
- Match: `fx/fx-spark.png` for the twinkle shape.

**44. `pickups/pickup-memory-chip.png`** (Priority 3): 128 × 128 · 44 × 44 on screen · ink **6 px** · top-down · transparent
- A **Memory Chip** floating down through a level. Each one holds an old log from Emperor Null's memory.
- When a kid grabs one, a pink `#FF8FD8` "Memory Chip!" banner pops up. It drifts down over busy backgrounds (red dunes, grey storm flats, dark steel), and the game pulses its size.
- **It must pop**, so it's built to be unlike anything else in a level:
  - **Shape:** a little memory stick seen from above. A landscape rectangle about 1.6 times as wide as tall (about 96 × 60 px), with 4 chunky gold contact pins sticking out of both long edges, like legs. Each pin is at least 10 px wide.
  - **Body:** light silver `#C4CCD8` with one shadow tone `#8A90A0` and a white edge highlight at the upper-left. Light reads on dark lanes, and the ink reads on light edges.
  - **Label:** a rounded window in the middle, glowing pink `#FF8FD8` with a white-hot center and a tiny dark `#211A2B` ring-eye mark (it's Null's memory). The pink covers no more than a quarter of the chip.
- It must **not** look like an enemy shot (no round pink disc), the cyan weapon chip (`pickup-power.png`, a square with an arrow) or the shield dome.
- Pins are gold `#FFD277`.
- Match: `pickups/pickup-power.png` for pickup ink and size, while looking clearly different.

**45. `icons/icon-memory-chip.png`** (Priority 3): 256 × 256 · 96 × 96 on screen · ink **5 px** · 3/4 view · transparent
- The same chip as #44 (same colors, pins and pink label), seen at a three-quarter angle so the board's thickness shows along its lower edge.
- In the game it appears on the **Chips** screen (Galaxy map → Chips), one card per chip, drawn at 56 × 56 on a dark plum card. It's faded to 30% until that chip is found. So the silhouette (rectangle plus pins) must read even when faint.
- Match: `icons/icon-power-turbo-kettle.png` (shop-icon angle, ink and shading).

**Batch 6 total: 4 files** (2 from Priority 2, 2 from Priority 3).

---

## Batch 7: Title screen and UI kit (6 files)

**46. `backgrounds/bg-title.png`**: 1024 × 1536 · full screen · ink — · illustration · **solid**
- The title screen: the Rustfall junkyard at dusk, at the moment of launch, with Null's drones on the horizon.
- **Don't paint the hero ship.** The game draws the real ship (`hull-scrapper-1`, twice its normal size) bobbing at the center, so a painted one would show twice. Paint the launch around it instead: a junk launch ramp at the bottom center, kicked-up dust, and a warm launch glow just below where the ship hovers.
- Where things sit on your canvas:
  - **The screen cuts off about 85 px at the top and at the bottom.** Keep anything important inside y 85–1451.
  - **Logo** (#47): x 139–885, y 232–605. Keep this area calm and dark (dusk sky), so the logo pops.
  - **The game's ship:** centered at x 512, y ≈ 830, about 256 px across (it bobs about 30 px). Keep a calm, low-contrast area about 400 px across there, with no amber.
  - **"Tap to start!"** (white bold text): y ≈ 1139. Small buttons sit at the top corners (around x 160 and x 864, y 152), and two small text lines sit at y ≈ 1357–1397.
- Null's drones: small silhouettes in the sky above the horizon, in the left and right thirds (around y 700–950), not in the middle column. Match the shape of `enemy-rustfall-drone.png`.
- The junkyard (scrap piles, a crane, tire towers, a workshop shack) fills the bottom third. A dusk sky in purple and warm orange.
- Match: `backgrounds/bg-hangar.png` (illustration style and line weight) and `pwa/pwa-icon.png`.

**47. `ui/ui-logo.png`**: 1024 × 512 · 560 × 280 on screen · ink **4 px** · flat · transparent
- The **SPARK RUNNERS** title logo in chunky, scrappy, junkyard-comic letters, on two lines: **SPARK** above **RUNNERS**.
- Check the spelling letter by letter: S-P-A-R-K, R-U-N-N-E-R-S. No other words, no tagline.
- Letters: amber `#F6A436` faces with a `#C87525` shadow side, a cream `#F5E3BF` top highlight, and a thick `#211A2B` ink outline. Bolts and dents in the letters are welcome.
- A dark plum `#2E2640` bolted-sign shape behind the letters, so it reads over any background.
- One four-pointed gold-white spark (`#FFD277` / `#FFF4C9`) bursting from the top-right of SPARK.
- It sits over `bg-title` at x 139–885, y 232–605 of that canvas. Grown-ups hold it for 3 seconds to open their area, which needs nothing from you.
- Match: `ui/hud-spark.png` (the spark), and the amber and ink of `hull-scrapper-1.png`.

**The four stretchable pieces (#48–51).** The game stretches these (9-slice): it keeps the corners exactly as drawn and stretches the edges and middle. So:
- **Deliver at exactly the listed size.** Don't upscale these: the border is measured in real pixels.
- All rim detail lives inside the border. Corner radius at most 32 px.
- Rivets and bolts go **only in the four corners**. The edges must look the same all along their length (no rivets, scratches or highlights partway along an edge), because they stretch.
- The middle is one flat color: no texture, no gradient.
- Outline: **4 px** of `#211A2B`. The game shows these at half their pixel size, so that's 2 units on screen. ASSETS lists no ink for them.
- Outside the rounded corners: fully transparent.
- Colors match the cockpit and round button: plum metal `#2E2640` / `#3A2F52` / `#493955`, amber `#F6A436` trim, lavender rim `#B3A3D3`.
- Match: `ui/ui-cockpit.png` and `ui/ui-round-button.png`.

**48. `ui/ui-panel.png`**: 256 × 256 · stretches (keep 48 px border) · ink — (use 4 px) · flat · transparent
- A window background, used for the Pause and "Downed" windows (about 500 × 660 units). White text and buttons sit on it.
- Outer ink, then an amber `#F6A436` rim band about 8 px wide, then a flat dark plum `#2A2238` middle.
- One grey rivet `#8D819A` in each corner.

**49. `ui/ui-card.png`**: 256 × 256 · stretches (keep 40 px border) · ink — (use 4 px) · flat · transparent
- A shop item card that can sit on top of a panel.
- Outer ink, then a muted plum rim `#5A4E72` about 6 px wide with a thin lighter top edge `#6E6284`, then a flat `#3A2F52` middle.
- Calmer than the panel: no amber.

**50. `ui/ui-button.png`**: 256 × 128 · stretches (keep 40 px border) · ink — (use 4 px) · flat · transparent
- A raised text button. White bold text with a dark outline sits in the middle (buttons are about 380 × 100 units).
- Outer ink, an amber `#F6A436` rim, a flat `#3A2F52` face with a slightly lighter top bevel `#4A3D66`.
- A darker lip `#1E1828` about 10 px tall along the bottom, inside the border, for the raised look.

**51. `ui/ui-button-pressed.png`**: 256 × 128 · stretches (keep 40 px border) · ink — (use 4 px) · flat · transparent
- The same button pushed in. **Make it as an edit of #50**, with exactly the same outer outline.
- The face moves down about 8 px into where the lip was (the lip almost disappears). Face `#2A2240`, rim a darker amber `#C87525`.

**Batch 7 total: 6 files.**

---

## Batch 8: The galaxy map (12 files)

The galaxy map shows every world on one screen, on a winding path from the bottom up. Each world is a planet about 140 units across. Under it, the world name is in big white text, and under that a stats line ("3/4 levels · 1 secret left · 2/3 chips"). Tapping a planet opens that world's level map.

**Worlds you can't reach yet show the same planet picture darkened to a flat dark purple, with "???" on top.** Most kids will see most planets that way for a long time, so **each planet must be recognizable as a silhouette, and small**.

**52. `backgrounds/bg-galaxy-map.png`**: 1024 × 1536 · full screen · ink — · illustration · **solid**
- Deep space with soft nebulas. **No planets, no big stars**: the game adds twinkling stars, the gold dotted path and the planets.
- Keep the middle band (y ≈ 330–1340 on your canvas) very dark and calm, about `#16122A` or darker, so the darkened "???" planets still stand out as shapes.
- Nebulas in soft purples `#3A2F6A` and blues `#2A3C6E`, with a touch of teal, mostly in the corners and along the very top and bottom.
- The screen cuts off about 85 px at the top and bottom. The title "The Galaxy" and two buttons sit at y ≈ 165–235, and a message line at y ≈ 1365.
- Match: `backgrounds/bg-hangar.png` (illustration style).

**The eight planets (#53–60).** All eight: 512 × 512 canvas · 140 × 140 on screen · ink **7 px** · 3/4 view · transparent.
- **The ball is the same size in all eight:** about 300 px across, centered (from 106 to 406). Light from the top-left. Flat cel shading: a base tone, a shadow crescent at the lower right, a small highlight at the upper left. No atmosphere haze or glow outside the ink.
- **Each planet has one bold signature feature** that sticks out past the ball and **reaches the padding line** (51 px in from the edge) on at least one side. This is what makes a dark "???" planet recognizable, and it keeps all eight the same size after our prep script.
- **Keep the top-right corner empty** (x above 400, y below 110). The game pins a gold star there when a world is finished.
- Nothing below the bottom padding (y 461): the world name sits right under the planet.
- **Silhouette test:** fill each planet solid black at 140 px. You should still be able to name every world.
- Each planet's main color is its world accent from the ASSETS.md palette.
- Match: the ink and flat shading of `icons/icon-shield-hubcap.png` (a round 3/4 object).

| # | File | The ball | Signature feature (reaches the padding) | Colors |
|---|---|---|---|---|
| 53 | `map/planet-rustfall.png` | An orange desert planet: dune bands, little dark scrap heaps | A **tilted ring of scrap chunks** (tires, gears, bent panels) circling the ball, in front of it at the bottom and behind it at the top, reaching the left and right padding | Dunes `#C78458`, clay `#794638`, ring grey `#817183` and rust `#A85A40` |
| 54 | `map/planet-frostline.png` | An icy blue moon: snowfields split by jagged canyon cracks that glow inside | **Three big jagged ice crystals** jutting out of the lower-left rim, reaching the left padding | Accent `#A1C7EF`, snow `#E8F0FA`, snow shadow `#B4C8E0`, cracks `#1A2C4E` with glow `#7FE8FF` (from `design/notes/frostline.md`) |
| 55 | `map/planet-verdance.png` | A green jungle planet with a winding blue river | **Three giant trees** growing out of the top of the ball, their round canopies reaching the top padding (keep the top-right corner clear) | Accent `#85BE6A`, deep jungle `#4E8A45`, trunks `#7A4E35`, river `#49B4A7` |
| 56 | `map/planet-coral-deep.png` | An ocean planet with small coral-reef islands | **Big branching coral, shaped like antlers**, growing out of the upper-left and lower-right rims, reaching the left and right padding | Accent `#49B4A7`, deep water `#2A7F86`, coral `#E46A53`, sand `#F8D797` |
| 57 | `map/planet-neon-bazaar.png` | **Not a ball:** a lumpy potato-shaped asteroid lying on its side (its short side about 300 px), crusted with stacked market stalls | The asteroid itself reaches the left and right padding, with **3–4 sign towers** sticking up from its top-left half. Blank sign shapes, no readable words. | Rock `#4A3F5C`, signs glowing accent `#EAB368` plus a few pink `#FF7FB8` and cyan `#43EDFF` |
| 58 | `map/planet-null-citadel.png` | Emperor Null's clockwork station: a metal sphere with **one giant ring eye** on its face | A **huge flat gear ring** around the sphere, its teeth reaching the padding on all four sides (fine at the top-right too: the gear is the shape). Tidy and symmetrical, dramatic, not scary. | Gunmetal `#66557F`, top planes `#B3A3D3`, accent `#AF92EC`, eye `#C59BF0` |
| 59 | `map/planet-junk-dimension.png` | **Not a ball:** a dark swirling core (about 300 px) | **Three curved spiral arms** of tumbling "deleted" junk (a sock, a teapot, a tire, a toaster, bolts, a rubber duck) swirling into the core, reaching the padding. Mysterious and a bit silly: it's the hidden world. | Accent `#B1A565`, dusty violet `#6E5A8A`, core `#211A2B` |
| 60 | `map/planet-far-rift.png` | **Not a ball:** a crackling tear in space | A **tall zig-zag tear**, like a lightning bolt, from the top padding to the bottom padding, about 140 px wide at its widest. A white-hot core, blue-violet edges crackling with small sparks, a few broken shards floating off. Imposing, not scary, no face. | Accent `#8897FF`, white core, sparks `#C9D0FF` |

**The three route stops (#61–63).** These are the round stops on each world's level map (the zig-zag trail on the Missions screen). The game writes on top of each stop: the level number, "LOCK", "!" for the boss, or "???" for a secret, in big white text with a dark outline. So **leave the middle of each stop plain and bake in no text**.

**61. `map/map-node-level.png`**: 256 × 256 · 112 × 112 on screen · ink **5 px** · flat · transparent
- A level stop: a round, chunky badge with a raised rim and a flat middle.
- Make the face light, pale grey-white `#E8E4EE` with rim `#B9B2C6`, so the game can tint it gold (cleared), amber (open) or grey (locked).
- Match: `ui/ui-round-button.png` (round UI with a rim).

**62. `map/map-node-secret.png`**: 256 × 256 · 96 × 96 on screen · ink **5 px** · flat · transparent
- A secret level stop. The game writes "???" on it until the secret is found, so leave the middle plain.
- A dark plum face `#3A2F52` with a **dashed gold rim** `#FFD277`: hidden, but worth finding.

**63. `map/map-node-boss.png`**: 256 × 256 · 148 × 148 on screen · ink **3 px** · flat · transparent
- The boss stop: a **ring-eye badge**. A dark gunmetal plate `#4A3F5C` with one big ring eye `#C59BF0`.
- The ring's middle is plain dark, because the game may write "!" in it.

**Batch 8 total: 12 files.**

---

## Batch 9: Story pictures (3 files)

**Specs for all three:** 1024 × 1536 · full screen · ink — · illustration · **solid**.

The intro tells the story's opening, "The Raid". Emperor Null's robots raid Rustfall for scrap. Old Kestrel (the gruff mentor) wakes our pilot. With Sprocket the droid, they finish the old ship out back, "held together with tape and hope", and fly off to fight back.

The three pictures are one sequence:
- **Same junkyard** in all three: the same workshop shack, crane and tire towers.
- **Time moves on:** sunset → dusk → early night.
- **The same ship** as `hull-scrapper-1.png`: amber, coral patch on the left wing, teal canopy.

Where things sit on your canvas:
- **The screen cuts off about 85 px at the top and bottom.**
- Put the main subject in the middle band, **y ≈ 250–950**. The game may lay the story text box over the bottom third (y ≈ 980–1320) and the scene title over the top (y ≈ 170–240).
- Kid-friendly throughout: robots take scrap, nobody gets hurt, no fire or explosions near anyone.
- Match: `backgrounds/bg-hangar.png` (illustration style).

**64. `backgrounds/scene-intro-1.png`**: Intro 1
- Null's drones swoop over the Rustfall junkyard at sunset, lifting scrap away with magnet beams.
- The drones match `enemy-rustfall-drone.png`: gunmetal, lavender top planes, ring eyes.
- A big warm sunset sky, the junkyard silhouetted below.

**65. `backgrounds/scene-intro-2.png`**: Intro 2
- At dusk, the hero and Sprocket bolt the last panel onto the scrap ship, outside the workshop, under a work lamp.
- **Sprocket** matches `portrait-droid-neutral.png`: orange boxy head, dark visor with cyan diamond eyes, curly antenna, cream patched torso.
- **The hero** can be any of the six pilot pictures, so show them **from behind or in a flight helmet with the visor down**: a patched flight suit and big gloves, holding a wrench. No face, no hair showing.
- The ship sits on blocks with one panel half on, plus tools, tape rolls and bolts.

**66. `backgrounds/scene-intro-3.png`**: Intro 3
- The scrap ship blasts off **up the picture** (nose up) through falling junk (tires, gears, panels), early night sky above.
- The engine flame matches `fx/fx-thruster.png`: white-cyan core, amber edge.
- The junkyard drops away below. A couple of drones can be left behind in the distance.

**Batch 9 total: 3 files.**

---

## Batch 10: Paint Shop stickers (8 files)

**Specs for all eight:** 128 × 128 canvas · 20 × 20 on screen · ink **13 px** · top-down · transparent.

Kids buy stickers with scrap. The **same** sticker goes on both wings, and the game never flips it. **They're tiny:** the badge shows only about **16 units** across on a wing (32 in the Hangar). The same picture also shows at about 73 units on the Paint Shop buttons, so it has to look good big and small. It sits on top of whatever paint the kid picked: amber, red, sky blue, lime, grape, pink, lemon, white or chrome.

**Build every sticker the same way:**
- A round die-cut badge, centered with the usual 10% padding: about 102 px across.
- From the outside in: a **13 px ink ring** `#211A2B`, then a **white sticker edge** about 8 px wide, then a colored disc, then **one bold symbol** filling the disc.
- The symbol has its own ink outline, 8–13 px. Nothing anywhere is thinner than 8 px.
- No words, no letters, no arrows, nothing that points left or right.
- Flat, facing the viewer (it's printed on the wing). Light from the top-left. At most one small shine.
- **All eight are one set:** the same badge size, ring, white edge width and symbol scale. Only the disc color and the symbol change.
- Match: the four-pointed spark of `ui/hud-spark.png`, and the ink of `ui/hud-scrap.png`. The game's own placeholder stickers show the layout and the disc colors below.

| # | File | Sticker | Disc color | Symbol and colors |
|---|---|---|---|---|
| 67 | `decals/decal-star.png` | Lucky Star | Blue `#3B5BDB` | A bold five-pointed star, gold `#FFD277`, small white highlight at the top-left |
| 68 | `decals/decal-zap.png` | Zap Bolt | Violet `#7048E8` | A chunky lightning bolt, yellow `#FFE04F` |
| 69 | `decals/decal-gear.png` | Gear Head | Teal `#1F9E89` | A silver `#D5DBE3` gear with 8 fat teeth, the center hole showing the teal disc |
| 70 | `decals/decal-stripes.png` | Speed Stripes | Navy `#2D3A8C` | Two thick slanted racing stripes, white and red `#E8443A`. Both wings slant the same way, and that's fine. |
| 71 | `decals/decal-checker.png` | Finish Flag | Red `#E8443A` | A checkered flag, 4 × 4 squares (each at least 10 px), black `#211A2B` and white, with a slight wave and no pole |
| 72 | `decals/decal-happy-bolt.png` | Happy Bolt | Sky blue `#5AA9FF` | The hex head of a bolt in chrome `#C4CCD8`, two dot eyes and a big smile in ink |
| 73 | `decals/decal-robo-pal.png` | Robo Pal | Green `#77D98B` | A friendly square robot face in light grey `#D5DBE3`, two round cyan `#43EDFF` eyes, a smile, a short antenna with a coral `#E46A53` ball. No ring eye: it's a friend, not one of Null's robots. |
| 74 | `decals/decal-spark.png` | Super Spark | Dark plum `#3A2F52` | The Spark Runners badge: a long four-pointed gold `#FFD277` spark with a white-hot middle, plus at most two tiny white twinkles |

**Batch 10 total: 8 files.**

---

## Decisions we made for you

Questions we found while writing this brief, already answered so you never have to stop and ask.

1. **The 4 hull redos are in this order.** `hull-scrapper-2/3` and `hull-tin-turtle-2/3` exist, but each has look 1's exact outline. On the old looks 2, the cannon pods also sit on the sticker spots, and the old Tin Turtle 3 has a cream middle that paint can't reach. Redo them with the new looks so each set climbs together.
2. **One flame, center nozzle.** The game draws one engine flame per ship, at the bottom center. Where the ladder says "a second engine" or "twin engines", add side engines beside the center nozzle. Don't move it.
3. **The Bolt Driver mount matches its shop icon:** one fat barrel on a coral block, like the approved icon, with a cyan glow at the muzzle. (An older description said "twin rail prongs"; that's gone.) Kids should see what they bought.
4. **The rocket fills the canvas height.** It shows 32 units tall and 14 wide, and the game fits the picture's longer side, so draw it tall and narrow down the middle of the square canvas, with an 8 px outline.
5. **The title background has no ship in it.** The game draws the real ship over it (see #46).
6. **The title logo leaves more than the top third.** It actually fills y 232–605 of the title canvas, about 40%. Use the numbers in #46.
7. **The logo is two stacked lines**, SPARK over RUNNERS, which fits its 2 : 1 canvas.
8. **No text in the map stops.** The game writes numbers, "LOCK", "!" and "???" on top.
9. **The level stop is light-colored** so the game can tint it by state.
10. **Planet set rules:** the same 300 px ball, one signature feature reaching the padding, the top-right corner kept clear (see Batch 8).
11. **Planet colors follow the world accents in ASSETS.md** (the game's own placeholder planets use them too).
12. **The intro hero has no face** (from behind, or with the visor down), so it works for whichever of the six pilots a kid picked.
13. **The Memory Chip** is a silver memory stick with gold pins and a small pink label (see #44). It can't be a round pink thing, because kids learn to dodge pink.
14. **The Memory Chip icon lives on the "Chips" screen.** It shows at 56 units, faded until found.
15. **Sticker disc colors** are the ones in the Batch 10 table (the game's placeholders use them). Avoid amber discs, because amber is the free paint.
16. **The cracked wall runs top to bottom**, with the crack going straight through left to right, so the same picture works at either screen edge.
17. **The canyon drill's eye lamp is off.** It's scenery, and kids shouldn't try to shoot it.
18. **Wingbots are coral and grey, never amber.** Paint jobs don't recolor them, so amber Wingbots would clash with a blue ship.
19. **The Odd Drone is a recolor only**: the same outline as the normal drone, made as an edit of it.
20. **The Robo-Vac's front is the bottom of the canvas**, like the turret's barrel. Light it evenly, because it spins.
21. **The spark glow uses real soft transparency.** It's the one glow that isn't kept tight.
22. **Storm props have no orange or rust.** The radio tower's tip light is a faded red `#A0463C`.
23. **Stretchable UI is delivered at exact size, with a 4 px outline** (ASSETS.md lists no ink for them).
24. **The Glint Drone keeps Null's ring eye** (`#C59BF0`, white center), so it's clearly a robot to chase, just a friendly-looking one.

---

## Before you send

- [ ] **74 files**: 49 for Priority 2 (45 new + 4 redos) and 25 for Priority 3. Tick them off in the checklist below.
- [ ] **Filenames exact:** all lowercase, hyphens, `.png`, exactly the name after the last `/` in the checklist (for example `hull-dune-hopper-1.png`). No `-final`, no `(1)`, no spaces, no extra words.
- [ ] **Sizes:** the canvas exactly as listed. Square sprites may be 1024 × 1024 instead, except the hulls, which must be exactly 512 × 512 (Batch 1, rule 9). Backgrounds and illustrations exactly 1024 × 1536. The four stretchable UI pieces exactly 256 × 256 or 256 × 128.
- [ ] **Transparency:** real alpha wherever Alpha says "yes", with all four corners fully see-through. No checkerboard, no white fringe or halo. "Solid" files have no transparency at all.
- [ ] **Padding:** about 10% empty on every side of each sprite, and the object reaches it on its longest side. In a set (the hull looks), the farthest point is the same in every picture.
- [ ] **Facing:** ships, Wingbots, mounts and the rocket face UP. Robots face DOWN. "Any angle" robots are round and evenly lit.
- [ ] **Light from the top-left**, no cast shadows, glows kept tight (except `fx-spark-glow`).
- [ ] **Ink** at the width listed for each file, in `#211A2B`, as the outermost edge (stickers too: ink outside the white edge).
- [ ] **Hulls:** enamel `#F6A436` + `#C87525` only on the main panels, at least half the top surface. Nothing else amber. No flames. Calm 85 px circles at the sticker spots. Nose tip, nozzle and mount spots exactly where the Batch 1 table puts them.
- [ ] **Sets line up:** the 4 looks of each hull, the 8 stickers, the 8 planets, the button and pressed button.
- [ ] **Tiling:** the far layers and `bg-foundry-mid` repeat top to bottom with no seam (stack two copies to check).
- [ ] **No text in any picture** except the logo, spelled S-P-A-R-K R-U-N-N-E-R-S.
- [ ] **Original and kid-friendly:** no famous look-alikes, only Null's robots as enemies, nothing scary.
- [ ] **One file per picture.** No sprite sheets as the delivery.

**How to package it:**
1. One ZIP named `spark-runners-art-07.zip`, with all PNGs at its top level, **no folders inside**. Our prep script reads each file name and finds the right folder by itself. It skips anything inside a folder.
2. With it, one preview PDF (or PNG contact sheets) showing each batch at game size on a dark background, next to the reference picture it matches. Show the 4 looks of each hull side by side, plus a solid-black silhouette row for the hulls and the planets.
3. If one reply can't hold everything, send the batches in order, each as `spark-runners-art-07-batch-N.zip`, with the same rules.

---

## Checklist: every file in this order

| # | ☐ | Priority | File | Canvas | On screen | Ink | View | Alpha | Batch |
|---|---|---|---|---|---|---|---|---|---|
| 1 | ☐ | 2 (REDO) | `ships/hull-scrapper-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 1 |
| 2 | ☐ | 2 (REDO) | `ships/hull-scrapper-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 1 |
| 3 | ☐ | 2 | `ships/hull-scrapper-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 1 |
| 4 | ☐ | 2 | `ships/hull-dune-hopper-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 1 |
| 5 | ☐ | 2 | `ships/hull-dune-hopper-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 1 |
| 6 | ☐ | 2 | `ships/hull-dune-hopper-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 1 |
| 7 | ☐ | 2 | `ships/hull-dune-hopper-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 1 |
| 8 | ☐ | 2 (REDO) | `ships/hull-tin-turtle-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 1 |
| 9 | ☐ | 2 (REDO) | `ships/hull-tin-turtle-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 1 |
| 10 | ☐ | 2 | `ships/hull-tin-turtle-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 1 |
| 11 | ☐ | 2 | `ships/wing-buzz-drone.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | 2 |
| 12 | ☐ | 2 | `ships/wing-rocket-pod.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | 2 |
| 13 | ☐ | 2 | `ships/mount-nose-scatter-pipe.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | 2 |
| 14 | ☐ | 2 | `ships/mount-nose-bolt-driver.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | 2 |
| 15 | ☐ | 2 | `ships/mount-tail-back-blaster.png` | 256×256 | 36×36 | 14 px | top-down, faces UP | yes | 2 |
| 16 | ☐ | 2 | `bullets/shot-rocket.png` | 128×128 | 14×32 | 8 px | top-down, faces UP | yes | 2 |
| 17 | ☐ | 2 | `enemies/enemy-rustfall-glint.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | 3 |
| 18 | ☐ | 2 | `enemies/enemy-rustfall-drone-odd.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | 3 |
| 19 | ☐ | 2 | `enemies/enemy-secret-vacuum.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | 3 |
| 20 | ☐ | 2 | `backgrounds/bg-canyon-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 4 |
| 21 | ☐ | 2 | `backgrounds/bg-storm-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 4 |
| 22 | ☐ | 2 | `backgrounds/bg-foundry-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 4 |
| 23 | ☐ | 2 | `backgrounds/bg-foundry-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | 4 |
| 24 | ☐ | 2 | `backgrounds/bg-rustfall-night-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 4 |
| 25 | ☐ | 2 | `props/prop-canyon-boulder.png` | 512×512 | 192×192 | 5 px | top-down | yes | 5 |
| 26 | ☐ | 2 | `props/prop-canyon-drill.png` | 512×512 | 192×192 | 5 px | top-down | yes | 5 |
| 27 | ☐ | 2 | `props/prop-canyon-minecart.png` | 512×512 | 192×192 | 5 px | top-down | yes | 5 |
| 28 | ☐ | 2 | `props/prop-canyon-crystals.png` | 512×512 | 192×192 | 5 px | top-down | yes | 5 |
| 29 | ☐ | 2 | `props/prop-canyon-scaffold.png` | 512×512 | 192×192 | 5 px | top-down | yes | 5 |
| 30 | ☐ | 2 | `props/prop-storm-rod.png` | 512×512 | 192×192 | 5 px | top-down | yes | 5 |
| 31 | ☐ | 2 | `props/prop-storm-dish.png` | 512×512 | 192×192 | 5 px | top-down | yes | 5 |
| 32 | ☐ | 2 | `props/prop-storm-fence.png` | 512×512 | 192×192 | 5 px | top-down | yes | 5 |
| 33 | ☐ | 2 | `props/prop-storm-heap.png` | 512×512 | 192×192 | 5 px | top-down | yes | 5 |
| 34 | ☐ | 2 | `props/prop-storm-tower.png` | 512×512 | 192×192 | 5 px | top-down | yes | 5 |
| 35 | ☐ | 2 | `props/prop-foundry-stack.png` | 512×512 | 192×192 | 5 px | top-down | yes | 5 |
| 36 | ☐ | 2 | `props/prop-foundry-crusher.png` | 512×512 | 192×192 | 5 px | top-down | yes | 5 |
| 37 | ☐ | 2 | `props/prop-foundry-conveyor.png` | 512×512 | 192×192 | 5 px | top-down | yes | 5 |
| 38 | ☐ | 2 | `props/prop-foundry-barrels.png` | 512×512 | 192×192 | 5 px | top-down | yes | 5 |
| 39 | ☐ | 2 | `props/prop-foundry-warning.png` | 512×512 | 192×192 | 5 px | top-down | yes | 5 |
| 40 | ☐ | 2 | `props/prop-foundry-crane.png` | 512×512 | 192×192 | 5 px | top-down | yes | 5 |
| 41 | ☐ | 2 | `props/prop-rustfall-cracked-wall.png` | 512×512 | 192×192 | 5 px | top-down | yes | 5 |
| 42 | ☐ | 2 | `pickups/pickup-spark-key.png` | 128×128 | 44×44 | 6 px | top-down | yes | 6 |
| 43 | ☐ | 2 | `fx/fx-spark-glow.png` | 256×256 | 96×96 | 5 px | top-down | yes | 6 |
| 44 | ☐ | 3 | `pickups/pickup-memory-chip.png` | 128×128 | 44×44 | 6 px | top-down | yes | 6 |
| 45 | ☐ | 3 | `icons/icon-memory-chip.png` | 256×256 | 96×96 | 5 px | 3/4 view | yes | 6 |
| 46 | ☐ | 2 | `backgrounds/bg-title.png` | 1024×1536 | full screen | — | illustration | **solid** | 7 |
| 47 | ☐ | 2 | `ui/ui-logo.png` | 1024×512 | 560×280 | 4 px | flat | yes | 7 |
| 48 | ☐ | 2 | `ui/ui-panel.png` | 256×256 | stretches (keep 48 px border) | — (use 4 px) | flat | yes | 7 |
| 49 | ☐ | 2 | `ui/ui-card.png` | 256×256 | stretches (keep 40 px border) | — (use 4 px) | flat | yes | 7 |
| 50 | ☐ | 2 | `ui/ui-button.png` | 256×128 | stretches (keep 40 px border) | — (use 4 px) | flat | yes | 7 |
| 51 | ☐ | 2 | `ui/ui-button-pressed.png` | 256×128 | stretches (keep 40 px border) | — (use 4 px) | flat | yes | 7 |
| 52 | ☐ | 3 | `backgrounds/bg-galaxy-map.png` | 1024×1536 | full screen | — | illustration | **solid** | 8 |
| 53 | ☐ | 3 | `map/planet-rustfall.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | 8 |
| 54 | ☐ | 3 | `map/planet-frostline.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | 8 |
| 55 | ☐ | 3 | `map/planet-verdance.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | 8 |
| 56 | ☐ | 3 | `map/planet-coral-deep.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | 8 |
| 57 | ☐ | 3 | `map/planet-neon-bazaar.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | 8 |
| 58 | ☐ | 3 | `map/planet-null-citadel.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | 8 |
| 59 | ☐ | 3 | `map/planet-junk-dimension.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | 8 |
| 60 | ☐ | 3 | `map/planet-far-rift.png` | 512×512 | 140×140 | 7 px | 3/4 view | yes | 8 |
| 61 | ☐ | 3 | `map/map-node-level.png` | 256×256 | 112×112 | 5 px | flat | yes | 8 |
| 62 | ☐ | 3 | `map/map-node-secret.png` | 256×256 | 96×96 | 5 px | flat | yes | 8 |
| 63 | ☐ | 3 | `map/map-node-boss.png` | 256×256 | 148×148 | 3 px | flat | yes | 8 |
| 64 | ☐ | 3 | `backgrounds/scene-intro-1.png` | 1024×1536 | full screen | — | illustration | **solid** | 9 |
| 65 | ☐ | 3 | `backgrounds/scene-intro-2.png` | 1024×1536 | full screen | — | illustration | **solid** | 9 |
| 66 | ☐ | 3 | `backgrounds/scene-intro-3.png` | 1024×1536 | full screen | — | illustration | **solid** | 9 |
| 67 | ☐ | 3 | `decals/decal-star.png` | 128×128 | 20×20 | 13 px | top-down | yes | 10 |
| 68 | ☐ | 3 | `decals/decal-zap.png` | 128×128 | 20×20 | 13 px | top-down | yes | 10 |
| 69 | ☐ | 3 | `decals/decal-gear.png` | 128×128 | 20×20 | 13 px | top-down | yes | 10 |
| 70 | ☐ | 3 | `decals/decal-stripes.png` | 128×128 | 20×20 | 13 px | top-down | yes | 10 |
| 71 | ☐ | 3 | `decals/decal-checker.png` | 128×128 | 20×20 | 13 px | top-down | yes | 10 |
| 72 | ☐ | 3 | `decals/decal-happy-bolt.png` | 128×128 | 20×20 | 13 px | top-down | yes | 10 |
| 73 | ☐ | 3 | `decals/decal-robo-pal.png` | 128×128 | 20×20 | 13 px | top-down | yes | 10 |
| 74 | ☐ | 3 | `decals/decal-spark.png` | 128×128 | 20×20 | 13 px | top-down | yes | 10 |

**Totals:** Priority 2: 49 (45 new + 4 redos). Priority 3: 25. **All together: 74.**
