# Art brief 09: Frostline and the new weapons

**Thank you!** Brief 07's grounds, props, galaxy map and story pictures are in the game, and kids are flying through Crawler Canyon and the Scrap Storm on your art right now.

Since then the game has grown a whole new world. **Frostline** is World 2: an icy blue moon split by deep canyon cracks, where Emperor Null wants the whole moon as an ice pack for his overheating robot brain. The shops also got **seven new weapons and a new Power Core**, because playtesters asked for "more weird, on-theme weapons".

This brief orders **every picture still missing for Frostline and the new weapons**, so you can make them in one go. The game already draws a code placeholder for each one, so nothing is blocked. Your pictures replace them.

**How to read this brief**
- Canvas sizes are in pixels (**px**) on the picture you deliver. On-screen sizes are in game **units**: the iPad screen is 768 units wide and 1024 tall.
- Every number below comes from `ASSETS.md`. In a few places the game uses a picture a little differently from what `ASSETS.md` says (for example, how big a shop icon really shows). There, this brief follows the game and says so. If anything here ever seems to disagree with `ASSETS.md`, this brief wins.
- Positions like "(119, 416)" are measured on **your** canvas, from its top-left corner, at the listed canvas size.
- "Match" names a picture you already delivered (in `public/assets/`). Use it for ink weight, shading and colors so the new one looks like part of the same game.
- Work through the batches in order. Each batch ends with its file count.

## The count

| | Files |
|---|---|
| Priority 2: the new Rustfall-shop weapons (the last ⬜ rows in Priority 2) | 5 |
| Priority 4: the new Frostline-shop weapons and the Thunder Toaster | 9 |
| Priority 4: Frostline robots, secret, bosses, grounds and props | 31 |
| **Total in this order** | **45** |

**Not in this order:**
- Rows marked *"Code draws it; art optional"*: the Wishbone shot `shot-player-chevron` and the Nail Gun nail `shot-player-nail`. Skip them.
- **Sounds.** `ASSETS.md` lists `sfx-saw-bite`, `sfx-missile-launch`, `sfx-boom` and five Frostline songs, but under "Sounds (not for the ChatGPT designer)". They come from somewhere else.
- **No new story pictures or portraits.** Frostline's story uses the portraits you already made, shown over the Crackle Plains ground (#26).
- **The 10 hull redos from review 08** are still open. They aren't repeated here. Send them whenever they're ready, before this order or with it.
- The Frostline hull and Worlds 3–6. They're planned but don't have exact filenames yet.

## Rules that still stand (from briefs 01–08)

These come from the reviews of your past deliveries. Check every file against them.

1. **Style: Junkyard Comic.** Chunky ink outlines in `#211A2B`, flat cel shading (a base tone plus one shadow tone, small highlights), light always from the **top-left**, no cast shadows (the game adds drop shadows), glows kept tight inside or right at the outline.
2. **Ink is measured on screen:** 2 units for normal pictures (3 for bosses). Each file below gives the exact width in px on your canvas. If you work at 1024 px instead, multiply by 1024 ÷ the delivered width.
3. **Facing.** The player's ship, Wingbots, gun mounts and the missile face **UP**. Null's robots face **DOWN**, toward the player, still lit from the top-left. "Any angle" means the game spins it, so make it round and evenly lit (light rim all the way around). The game never flips anything. Besides "any angle" pictures, it only turns robots and shots that swing to face where they fly, and props (a small tilt, see Batch 7).
4. **Robots:** gunmetal `#66557F`, a light top plane `#B3A3D3` on the upper-left faces (so they show on dark lanes), one ring eye `#C59BF0`.
5. **Pink is for enemy shots.** Nothing in a level may look like a round pink disc except an enemy shot.
6. **Backgrounds:** far layers are 1024 × 1536 and **must tile top to bottom**. Keep the **middle 40% dark and low-detail**, so bullets are easy to see. Bright color and detail go at the edges.
7. **No animation frames.** The game does bobbing, pulsing, spinning, flicker and explosions.
8. **Sets are edits of the first picture**, on the same canvas with the same center (here: the three Cryo Sentinel poses).
9. **Guns and Wingbots never use the hull enamel amber `#F6A436`.** Paint jobs don't recolor them, so amber would clash with a blue ship. Pale gold `#FFD277` trim is fine.
10. **Player gear never looks like Null's.** No gunmetal-with-lavender, no ring eyes, no pink on guns, shots or Wingbots. Friendly eyes and lenses are cyan.
11. **Stay original.** No look-alikes of famous movie or game spaceships, robots or droids.
12. **Real transparency.** No checkerboard painted in, no white fringe or halo, no background color. Our prep script rejects a "transparent" file whose corners are solid.
13. **Kid-friendly.** Only Null's robots are ever enemies, and nothing gets hurt: robots burst into bolts and gears. No blood, no fire on people, nothing scary for a 7-year-old.

**New rules from review 08** (the hull review):

14. **Keep a set's face.** Each later picture in a set is an edit of the first. It adds to it and never replaces what makes it that thing. The Cryo Sentinel's attack and damaged poses keep its helmet, shoulders and outline.
15. **Fixed spots stay where the brief puts them.** The game puts things at exact spots: the Snowplow's turret, the bosses' gun spots, the warning beacon's blinking light, the nose-tip line on every gun mount. Keep those spots as described, and keep other details out of them. (Last time, sticker circles ended up off the wings.)
16. **If the brief names it, make it big enough to see.** Every feature named here must show at game size. (Last time, the look-4 white plates and gold trim were too small to see.) Check each picture at its on-screen size before you send it.
17. **The squint test.** Fill each robot solid black and shrink it to its on-screen size. A kid should still name it, and tell it apart from every other robot, including Rustfall's.

---

## Batch 1: New shop parts: four Nose Cannons and a Power Core (11 files)

**What the new guns do**, so the pictures tell the story:

| Gun | Shop | How it plays |
|---|---|---|
| **Wishbone** | Rustfall | Shoots a V with nothing up the middle. You line robots up on an arm. |
| **Wrench Saw** | Rustfall | No bullets. A spinning blade made of wrenches sits in front of the nose and chews robots it touches. |
| **Boom Tube** | Frostline | Slow-start missiles: they creep out of the tube, then zoom off and go BOOM. |
| **Nail Gun** | Frostline | Super-fast nails, always straight ahead. Rat-a-tat! |
| **Thunder Toaster** (Power Core) | Frostline | The most energy of all. "Toasts bread AND robots." |

**One color family per gun.** Each gun's shop icon, its mount on the ship and its little Wingbot cousin (Batch 2) share one color, so they look like a family:

| Gun | Family color (plus one shadow tone) | Used on |
|---|---|---|
| Wishbone | lime `#9BE27A`, shadow `#5E9E4A` | icon block, mount clamp, Wishbone Jr body |
| Wrench Saw | cream `#F8D797`, shadow `#D2AE6E`, with a steel blade | icon block, mount clamp, Saw Bot ring |
| Boom Tube | red `#E8443A`, shadow `#A8302A`, with white | icon block, mount stripes, Mini Boom trim, the missile |
| Nail Gun | sky blue `#5AA9FF`, shadow `#3A78C0` | icon block, mount clamp |

The old guns already own amber (Rivet Blaster), teal (Scatter Pipe) and coral (Bolt Driver). The new four must not look like them.

**Shared metal colors** (from your approved gun icons): barrels grey `#8D819A`, shadow `#544960`, highlight `#D5C4DA`. Steel for blades and nails: `#C4CCD8`, shadow `#8A90A0`, white glints. Muzzle glints cyan `#43EDFF`.

**Specs for the five shop icons (#1, #3, #6, #9, #11):** 256 × 256 canvas · 96 × 96 in `ASSETS.md`, but the game really shows them at **104 × 104** on the shop card and **64 × 64** on the results screen ("New in the shop!") · ink **5 px** · 3/4 view · transparent.
- Same family as your approved icons: the gun on a chunky colored block, seen from the same 3/4 angle, barrel pointing up and to the right.
- **Locked items show as a dark grey silhouette.** So the outline alone must say what it is: a Y-fork, a round saw, a fat tube, a nail strip, a toaster.
- Match: `icons/icon-nose-bolt-driver.png` and `icons/icon-nose-scatter-pipe.png`.

**Specs for the four mounts (#2, #4, #7, #10):** 256 × 256 canvas · 40 × 40 on screen (80 × 80 in the Hangar, where the ship is shown twice as big) · ink **13 px** · top-down, faces UP · transparent.
- The gun as it sits bolted on the ship's nose, seen from above.
- **The canvas center sits 10 units behind the ship's nose tip, so the nose tip falls at canvas y ≈ 64.** Muzzles go at or just above that line. The clamp block goes just below the center.
- Same footprint as your approved mounts. `mount-nose-bolt-driver.png` fills about x 73–182, y 48–195. Keep the new ones inside about x 65–190, y 45–200, so they fit every hull's nose, from the slim Dune Hopper to the wide Tin Turtle.
- Match: `ships/mount-nose-bolt-driver.png` and `ships/mount-nose-scatter-pipe.png`.

### The Wishbone (Rustfall shop)

**1. `icons/icon-nose-wishbone.png`** (Priority 2)
- A **Y-shaped twin-barrel gun**, like a wishbone: two grey barrels angled apart from one root, on a lime block.
- Cyan glints in both muzzles. Nothing in the middle of the Y: the gap is the whole point of this gun.
- A small round knob where the two barrels meet, like the top of a real wishbone, is a nice touch.

**2. `ships/mount-nose-wishbone.png`** (Priority 2)
- The Wishbone seen from above: a **Y-shaped fork**, two short grey barrels angled out **about 12° each way**, with cyan tips.
- The shots start 6 units either side of the nose, so put the two barrel mouths about **38 px either side of the center line** (around x 90 and x 166), at about y 56–64.
- A small lime clamp block just below the center.
- Match: `ships/mount-nose-scatter-pipe.png` (the same fanned-barrels idea, with two barrels instead of three).

### The Wrench Saw (Rustfall shop)

**3. `icons/icon-nose-wrench-saw.png`** (Priority 2)
- A **round buzzsaw blade made of wrenches** (their open jaws are the teeth), on a short arm, on a cream block.
- The blade is seen at the icon angle, as a tilted circle. It's the same blade as #5.
- No ring eye anywhere: this is the player's saw, not Null's Sawbot.

**4. `ships/mount-nose-wrench-saw.png`** (Priority 2)
- The saw's arm, seen from above: a **stubby grey boom pointing UP** from a cream clamp block, ending in a **round axle hub** at its top.
- Put the hub's center on the nose-tip line (x 128, y ≈ 64). Give it a small glowing cyan center: that's the "magnet" that holds the blade.
- **The blade (#5) is a separate picture.** In the Hangar, the blade sits right on top of this hub. In a level, it spins a short way **ahead** of the hub (about 40–50 units in front of the nose tip). So the hub must look right both with the blade covering it and with nothing on it.
- Use steel grey for the boom, not Null's gunmetal and lavender.
- Match: `ships/mount-nose-bolt-driver.png`.

**5. `bullets/blade-wrench-saw.png`** (Priority 2): 256 × 256 · **72 × 72 on screen, growing to 96 × 96 at full power** · ink **7 px** · top-down, any angle · transparent
- The Wrench Saw's **blade, seen from above**: 8 wrenches arranged like the spokes of a wheel. Their open jaws point outward and make the teeth around the rim. A bolt-head hub sits in the middle.
- The game spins it fast (two turns a second), so it must be **perfectly round and evenly lit**: a light rim all the way around, no top-left shadow side.
- Make the blade's round edge reach the 10% padding on every side (about 205 px across).
- Colors: steel `#C4CCD8` / `#8A90A0`, darker jaws `#544960`, **pale gold `#FFD277` trim** (on the hub washer and a thin ring), a few white glints. (`ASSETS.md` says amber trim. See Decisions, #4.)
- 8 big, chunky teeth. Fine teeth turn into grey mush when it spins.
- Match: `enemies/enemy-rustfall-sawbot.png` for even lighting on a spinning picture. It must still look nothing like Null's Sawbot: no ring eye, no gunmetal, wrench shapes.

### The Boom Tube (Frostline shop)

**6. `icons/icon-nose-boom-tube.png`**
- A **chunky launch tube** (grey) on a red block, with a **fat missile peeking out of the front**: its nose has **red-and-white stripes**.
- The tube is fat and short. It must not look like the Bolt Driver's single barrel: the missile tip sticking out is what makes it a Boom Tube.

**7. `ships/mount-nose-boom-tube.png`**
- One **wide, round launch tube pointing UP**, seen from above, with a dark opening at its top end.
- The opening reaches the nose-tip line (y ≈ 50–64). It's about 90–100 px across, wide enough for the fat missile.
- A **red-and-white stripe band** around the rim. (`ASSETS.md` says "hazard stripe"; see Decisions, #6.)
- The red-and-white striped tip of the next missile just shows inside the dark opening.
- A small red clamp at the bottom.

**8. `bullets/shot-player-missile.png`**: 128 × 128 · 16 × 40 on screen (the Mini Boom Wingbot shows it smaller, at 11 × 28) · ink **6 px** · top-down, faces UP · transparent
- The Boom Tube's missile, **nose UP**. It creeps out of the tube, then zooms off.
- The game fits the picture's longer side, so draw it **tall and narrow down the middle**: about 102 px tall and about 40 px wide (fins included), centered.
- Chunky and **blunter and fatter than the Rocket Pod's rocket** (`shot-rocket.png`), so kids tell them apart: a round cream-white `#F4F1EA` body, a red `#E8443A` nose cone with one white stripe across it, one red band, four little red fins.
- A short flame stub at the tail: white core, cyan `#43EDFF` edge, no longer than a fifth of the missile. Nothing else adds a trail.
- It must still read at 11 × 28 units, so keep it to big shapes.
- Match: `bullets/shot-rocket.png` (ink and the flame stub).

### The Nail Gun (Frostline shop)

**9. `icons/icon-nose-nail-gun.png`**
- A **stubby, fast nail gun** on a sky blue block: a short square grey barrel, and a **long strip of silver nails feeding into its side** like a belt.
- The nail strip is the shape that tells it apart. Make it big, with 5–6 nails you can count at 64 units.

**10. `ships/mount-nose-nail-gun.png`**
- From above: a **short square barrel pointing UP**, a strip of silver nails along one side, and a **tiny glowing cyan muzzle** on the nose-tip line (x 128, y ≈ 56–64).
- A small sky blue clamp block below the center.
- It's the only mount that isn't left-right symmetric (the nail strip is on one side). That's fine: the game never flips it.

### The Thunder Toaster (Frostline shop, Power Core)

**11. `icons/icon-power-thunder-toaster.png`**
- A **chunky chrome toaster** (`#C4CCD8` / `#8A90A0`, white shine at the top-left) with a big **lightning bolt** on its side in pale gold `#FFD277`.
- **Lavender-violet sparks** crackling out of the two bread slots, in `#C49BFF` with white centers. That's the exact color of this core's engine flame in the game, so the icon tells kids what flame they'll get.
- Two slices of toast half popped up, and a lever on the side, make it funny. "Toasts bread AND robots."
- The silhouette (box, slots, toast, lever) must read even as a dark locked shape.
- Match: `icons/icon-power-turbo-kettle.png` (the same "funny kitchen machine as a power core" family, angle and ink).

**Batch 1 total: 11 files** (5 from Priority 2, 6 from Priority 4).

---

## Batch 2: Wingbots (3 files)

Wingbots fly beside the ship on their own battery. In the shop, the **Wingbot picture is also its shop icon**, shown at 104 units (dark grey when locked). Like the Buzz Drone and Rocket Pod, they **fit either side**, so make them left-right symmetric. The game adds no flame to Wingbots, so paint any nozzle mouth glowing white-cyan, inside the outline.

**12. `ships/wing-saw-bot.png`**: 256 × 256 · 56 × 56 on screen · ink **9 px** · top-down, any angle · transparent
- **Saw Bot**: a little round saw drone that flies a bit out to the side and ahead of the ship, and bites robots it brushes past.
- **The whole picture spins**, very fast (the left one and the right one spin opposite ways). So it must be **perfectly round and evenly lit**, with a light rim all the way around.
- A mini Wrench Saw blade (#5) around the outside, with 6–8 chunky wrench-jaw teeth reaching the padding. In the middle, a round steel-grey `#817183` body with a cream `#F8D797` ring and **one cyan `#43EDFF` lens** in the center.
- It's a friend: a cyan lens, never a ring eye. No gunmetal-and-lavender.
- At 56 units, use a few big shapes.
- Match: `ships/wing-buzz-drone.png` (Wingbot ink and shading), and your blade #5 for the teeth.

**13. `ships/wing-mini-boom.png`**: 256 × 256 · 48 × 48 on screen · ink **11 px** · top-down, faces UP · transparent
- **Mini Boom**: a pocket-sized Boom Tube. Now and then it fires a small slow-start missile, but only when a robot is up ahead.
- A **stubby little launcher drone** with **one fat missile riding on top, nose up**. The missile matches #8: cream-white body, red-and-white striped nose.
- Body cream-white `#F4F1EA` with red `#E8443A` trim, two short stubby wings, a glowing white-cyan nozzle at the bottom center.
- It must look clearly different from the Rocket Pod (grey, with a rack of three thin rockets) and the Buzz Drone (a coral fighter): **one fat missile, a round stubby body, white and red**.
- Match: `ships/wing-rocket-pod.png`.

**14. `ships/wing-wishbone-jr.png`**: 256 × 256 · 48 × 48 on screen · ink **11 px** · top-down, faces UP · transparent
- **Wishbone Jr**: a tiny drone that fires a tiny V. "Two of them make a W!"
- A small rounded drone body in the Wishbone's lime `#9BE27A` (shadow `#5E9E4A`), with a **Y-shaped twin barrel sticking out of its front** (grey barrels, cyan tips).
- A small teal `#2C8C89` dome canopy and a glowing white-cyan nozzle at the bottom center.
- Different from the Buzz Drone at a glance: lime, rounder, and the Y-fork out front.
- Match: `ships/wing-buzz-drone.png`.

**Batch 2 total: 3 files.**

---

## Frostline at a glance (for Batches 3–7)

- **Mood:** cold, bright and clean, but still Junkyard Comic.
- **Palette:** world accent ice blue `#A1C7EF`, snow `#E8F0FA`, snow shadow `#B4C8E0`, deep crack blue `#1A2C4E`, cold glow `#7FE8FF`, frost white-blue `#DFF4FF`, pale ice `#9FD4F5`. The moon on the galaxy map (`map/planet-frostline.png`) already uses these.
- **Null's robots on Frostline** keep gunmetal, the lavender top plane and the ring eye (rule 4). Then add **frost**: white-blue tips, icicles, snow on top edges. Never pink. The frost also helps them show in the secret Crystal Cave, where the whole level is tinted purple.

| Level | Ground (far layer) | Mid layer | Props along the edges | The game adds |
|---|---|---|---|---|
| 1 Crackle Plains | `bg-frostline-far` | `bg-frostline-mid` | ice rock, crystals, wreck, geyser, drift | gentle snow |
| 2 Frozen Lake | `bg-frostline-lake-far` | none | fishing hole, floe, snowbot, drift, crystals | snow, northern lights near the top, a dark blue shade. **The secret Signal Jammers stand on the shores.** |
| 3 Whiteout | `bg-frostline-storm-far` (tinted grey-blue) | `bg-frostline-mid` (tinted grey) | pylon, drift, sled, ice rock | a blizzard blowing sideways, heavy cloud shadows. **The Blizzard Blower waits at the end.** |
| 4 The Ice Fortress | `bg-frostline-fortress-far` | `bg-frostline-fortress-mid` | ice pillar, frost cannon, vent, warning beacon | snow, a cold cyan glow pulsing at the edges. **The Cryo Sentinel waits at the end.** |
| Secret: Crystal Cave | `bg-frostline-far`, **tinted purple** | none | crystals, ice rock, floe | a purple shade and shimmer |

---

## Batch 3: Frostline robots (6 files)

All six face **DOWN** (toward the player) unless they say "any angle". Robot colors from rule 4, plus frost. The robots fly over pale snow at the edges and the darker lane in the middle, so the ink and the lavender top plane do the work.

**15. `enemies/enemy-frostline-flurry.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Flurry**: the basic Frostline robot. It flies in formations (lines, Vs, boxes) and fires single ice pellets.
- A **six-armed snowflake**. A hexagon hub with the ring eye in the middle. **One arm points straight down** at the player.
- Each arm is chunky gunmetal (at least 26 px wide) with a small snowflake branch on each side and a **frosty white-blue `#DFF4FF` tip**. Lavender top planes on the upper-left faces.
- It doesn't turn as it flies. Its shots leave from just below the hub (around y 190).
- Squint test: it must not look like the gear-shaped Sawbot, or like a pickup. Six pointy arms is the shape.
- Match: `enemies/enemy-rustfall-drone.png` (ink, gunmetal, size).

**16. `enemies/enemy-frostline-skater.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Skater**: the fastest swooper on Frostline. It swoops in curves and fires one shot as it passes.
- **The game swings it to face the way it flies**, so it needs an obvious front (the bottom of the canvas).
- A **lean, pointy wedge pointing down**, riding between **two long ice-skate blades** that run top to bottom on its left and right. The blades' front tips curl up at the bottom, like real skates. Blades are pale steel `#D8E6F2` on short gunmetal struts.
- The ring eye sits on the wedge. Frost on the top edges.
- Leaner and sharper than the Rustfall Swooper: it must read as FAST from its shape alone.
- Match: `enemies/enemy-rustfall-swooper.png`.

**17. `enemies/enemy-frostline-plow.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces DOWN · transparent
- **Snowplow**: a ground tank that pushes through the snow, a little faster than the ground scrolls. Its frost cannon turns to aim at you.
- **Body only.** The turret is a separate picture (#18) that the game places **exactly on the canvas center** (256, 256). Keep a plain, round, dark turret socket about 210 px across there, with no eye, lights or hatches in it.
- Wide treads down both sides. A big **V-shaped plow blade across the front** (the bottom of the canvas), its point at the bottom center, reaching both sides. Hazard yellow `#F2C230` with chunky ink stripes along the blade, and a few white snow chunks piled in front of it.
- The **ring eye** sits low on the body, between the socket and the blade (around y 370).
- Snow on the top edges, frost on the tread guards.
- Match: `enemies/enemy-rustfall-crawler.png` (the same "body plus separate turret" build). It must look different: the V blade is the giveaway.

**18. `enemies/enemy-frostline-plow-turret.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, any angle · transparent
- The Snowplow's turret. The game turns it to aim at the player.
- A **round dome** in the middle with a **short twin barrel pointing DOWN**. The barrel tips reach the bottom padding line (y ≈ 230): the shots come out there.
- Evenly lit dome with a light rim all the way around. A frosty cap on top.
- **No ring eye** on the turret: the body has it (#17).
- Match: `enemies/enemy-rustfall-crawler-turret.png`.

**19. `enemies/enemy-frostline-icebreaker.png`**: 512 × 512 · 128 × 128 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Icebreaker**: big, slow and armored. It hovers and fires a wide fan of five shots. Lots of scrap when it pops.
- A heavy armored body at the top with frost and icicles on its top edge, and a **huge drill-shaped ice-breaker prow pointing down** at you, with chunky spiral grooves. The drill is pale steel-ice `#A8C4DC` and reaches the bottom padding.
- Two round side thrusters with a small pale-cyan `#7FE8FF` glow kept inside the outline.
- The ring eye on the body, just above the drill. The shots leave from the lower drill (around y 390), so a small dark hole near the drill tip is fine.
- It fills its canvas: it's the biggest normal robot on Frostline.
- Match: `enemies/enemy-rustfall-hauler.png` (the same size and weight).

**20. `enemies/enemy-frostline-mine.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, any angle · transparent
- **Frost Mine: Frostline's new trick.** It drifts down slowly, turning, and puffs out rings of 8 slow shots. The longer it lives, the more rings fill the screen. Scrap it early!
- A **round gunmetal ball**, about 60–65% of the canvas across, with **8 stubby icicle spikes** evenly spaced all around, reaching the padding. Spikes in pale ice `#BFE6FF` with white highlights.
- The ring eye in the very middle.
- The game spins it, so light it **evenly**: a light rim all the way around, no top-left shadow side.
- Squint test: spikes, not gear teeth, so it never looks like the Sawbot.
- Match: `enemies/enemy-rustfall-sawbot.png` and `enemies/enemy-secret-vacuum.png` (evenly lit spinning robots).

**Batch 3 total: 6 files.**

---

## Batch 4: The secret: Signal Jammer (1 file)

**21. `enemies/enemy-frostline-jammer.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces DOWN · transparent
- **The secret.** On Frozen Lake, Null has bolted four Signal Jammer towers to the shore, right at the left and right edges of the screen. They never shoot, so they're easy to fly past. Scrap all four and the droid hears a hidden signal: the secret **Crystal Cave** opens.
- Before the level, the mentor drops a clue: "Something's jamming my radio. Keep an eye on the shore."
- It sits on **bright white snow**, so it must read as **a robot to SHOOT**, not as scenery. In the placeholder, the pale ice base melts into the snow and it looks like a box. Fix that:
  - Make it mostly **gunmetal** with the lavender top plane: a squat tower body with a **clear ring eye** on its front.
  - An antenna mast seen from above at a slight angle so it reads tall, a small dish, **hazard stripes** (`#F2C230` and ink) around its base.
  - A **red light** on top: a plain red `#E8443A` dome with one small white highlight. Red, not pink. Paint it lit: the game doesn't blink it.
  - Keep the ice base small and darker blue-grey (about `#6A7C96`), so the whole thing pops against the snow.
- It doesn't move (it scrolls past with the ice), and it doesn't turn.
- Noticeable, not obvious: it should look like one of Null's robots at once, without glowing or flashing.
- Match: `enemies/enemy-rustfall-bunker.png` (a robot that sits still on the ground).

**Batch 4 total: 1 file.**

---

## Batch 5: Bosses (4 files)

**How fixed spots work on bosses.** Bosses fire from exact spots in the code. Our prep script keeps your canvas center and scales the picture until its farthest point touches the 10% padding. So:
- Make each boss **reach the padding line** (51 px in from the edge on a 512 canvas, 102 px on a 1024 canvas) on at least one side.
- In a set of poses, **the farthest point must be the same in every pose**, or the poses won't line up.
- Then the spots below land where the code fires from.

**22. `bosses/miniboss-frostline-blizzard-blower.png`**: 512 × 512 · 224 × 224 on screen · ink **7 px** · top-down, faces DOWN · transparent
- **Blizzard Blower**, the mini-boss at the end of Whiteout. Null calls it "my biggest fan". It hovers near the top of the screen and sways left and right.
- **Its wind pushes the player away**, so the player has to fly toward it to hit it.
- A hovering robot built around **one giant fan facing you**. Show the fan face-on, tilted toward us, so kids see the whole round cage. An eight-sided gunmetal housing around it, with vents along its top edge.
- **The game can't spin the blades**, so draw them **mid-spin**: 5 broad swept blades in pale steel-blue `#A8BCD4`, with curved white motion arcs inside the cage. Lavender `#B3A3D3` cage bars over the blades.
- **The ring eye sits on the fan's still hub, at the canvas center (256, 256).** The rings and spirals of snow shots come out of there.
- **Gun spots**, measured on your 512 canvas:
  - a spread of shots from the bottom of the fan, at **(256, 373)**: put the fan's lower rim or a small nozzle there,
  - aimed shots from **two snow-cannon mouths at (119, 416) and (393, 416)**, pointing down. Hang the two snow cannons below the fan's lower-left and lower-right.
- A small comic puff of snow at each cannon mouth, inked and joined to the muzzle. No loose round white blobs: they'd look like bullets.
- It fights in two phases with the same picture.
- It must read through the white blizzard on Whiteout: dark ink, gunmetal, a strong outline.
- The game's hit circle is about 194 px from the center, so the robot fills most of the canvas.
- Match: `bosses/miniboss-rustfall-magnet-crane.png` (mini-boss size, ink and detail level).

**The Cryo Sentinel (#23–25).** The world boss, at the end of The Ice Fortress. "The Sentinel is old, tall and very, very cold." A towering old ice-guard robot seen from above. Three poses, one per phase.

**Specs for all three:** 1024 × 1024 canvas · 448 × 448 on screen · ink **7 px** · top-down, faces DOWN · transparent.

**The layout, the same in all three poses** (measured on your 1024 canvas, center = 512, 512):

| Part | Where | Why |
|---|---|---|
| Helmet with **one big ring eye** | near the middle, eye at about (512, 450) | It's the face. A short frosty crest on top. |
| Two big round **shoulders** with ice spikes | upper left and upper right, around (256, 410) and (768, 410) | The spikes reach the side padding: they're the farthest point. |
| Two **shoulder cannons**, pointing down | muzzles at **(238, 741)** and **(786, 741)** | Phase 1 fires ice shards from here. |
| **Chest plate** and the frost core behind it | the lower chest, centered around (512, 820) | Phase 2 fires from **(512, 832)**, phase 3 from **(512, 855)**. |

- The rings and spirals of shots come from the center (512, 512).
- The game's hit circle is about 343 px from the center, so the body fills most of the canvas.
- Gunmetal with lavender top planes, frost and icicles on every top edge, snow on the shoulders.
- Match: `bosses/boss-rustfall-scrapjaw.png`, and its `-attack` and `-damaged` poses as the example of a set built as edits.

**23. `bosses/boss-frostline-cryo-sentinel.png`**: base pose
- Standing guard, **chest sealed** with a six-sided plate, a frosty ring around its middle.
- Broad frosted shoulders, a cannon under each, the helmet with the ring eye.
- Dramatic, not scary: an old guard, a bit grumpy, a bit silly ("Like a frozen giraffe?").

**24. `bosses/boss-frostline-cryo-sentinel-attack.png`**: attack pose
- **Make it as an edit of #23**, so it lines up exactly.
- The chest plate has **split in two and swung open** to the sides, showing a **glowing cyan frost core**: a white-hot center, cyan `#7FE8FF` around it, a ring of small ice crystals. In this phase it breathes in and pulls the player closer.
- The open plates stay inside #23's outline. The glow stays inside the opening.
- Everything else exactly as in #23.

**25. `bosses/boss-frostline-cryo-sentinel-damaged.png`**: damaged pose
- **Make it as an edit of #23**, same pose and canvas.
- Cracked ice armor, dents, and **the right shoulder plate missing** (the one on the right of the canvas): show the dark, empty socket where it was.
- **Keep the left shoulder exactly as in #23**, so the farthest point doesn't change and the set lines up.
- Frosty sparks: white and pale cyan four-pointed sparks, a few. No fire, no yellow.
- The chest is sealed again, cracked. Phase 3 fires from its bottom edge (512, 855).

**Batch 5 total: 4 files.**

---

## Batch 6: Grounds and layers (6 files)

Each Frostline level is its own place. The game stacks layers: ground (slowest), a see-through middle layer, edge props, cloud shadows, weather, a color shade and moving light. You make the ground and middle layers. The game adds the rest.

**Specs for the four grounds (#26–29):** 1024 × 1536 canvas · 768 × 1152 on screen · ink — (no outline width set; small painted marks are fine) · top-down · **solid** (no transparency).
- **Must tile top to bottom.** The top row of pixels has to continue seamlessly into the bottom row. Test it by stacking two copies.
- **The middle 40% (x 307–717) stays dark and calm:** only big, soft, low-contrast shapes. Detail and bright color go at the edges.
- **The mid layers cover the outer 20% on each side** (x 0–205 and x 819–1024). On levels that have one, put the features that matter (cracks, channels) just inside that line, at about 20–27% in from each side.
- Match: `backgrounds/bg-canyon-far.png` and `backgrounds/bg-foundry-far.png` (painterly flat style, calm lane, how far edge detail reaches in).

**26. `backgrounds/bg-frostline-far.png`**: CRACKLE PLAINS ground (level 1)
- Snowfields on an icy blue moon, seen from above.
- Lane: calm blue-grey `#5D7696`, never lighter. A few faint, low-contrast cracks may cross it.
- Edges: bright snow `#E8F0FA` with soft bumps in snow shadow `#B4C8E0`, and curved wind ripples.
- **One long jagged canyon crack down each side**, at about 20–27% in from each side (around x 205–275 and x 750–820). Each has a bright snow lip, deep blue `#1A2C4E` inside, and a thin pale-blue glow `#8FD6FF` along its bottom. Small cracks branch off it toward the edges, never into the lane.
- **This ground is also used alone:** in the secret Crystal Cave (with no mid layer, **tinted purple**) and behind Frostline's story scenes. So finish the outer 20% too (more snowfield, not empty), and give it **strong light-against-dark contrast**, so it still reads when tinted.
- Match: `backgrounds/bg-canyon-far.png`.

**27. `backgrounds/bg-frostline-lake-far.png`**: FROZEN LAKE ground (level 2)
- Smooth dark-blue lake ice at night, seen from above. **No mid layer** on this level.
- Lane: very calm dark glassy ice `#1F3358`, with a few long, soft diagonal shines and only faint cracks.
- Toward the edges: white crack lines `#BFE0FF`, brighter near the shores, and small frozen bubbles (little rings).
- **Snowy shores down both sides**: plain bright snow in the outer ~13% (about x 0–135 and x 889–1024) with a wavy inner edge and a thin blue shadow line, then a band of thin pale ice `#4F6F96` before the dark lake.
- **The Signal Jammers stand on these shores**, centered about x 96 and x 928 on your canvas. Keep the snow there big and plain, so the dark robots pop.
- The game adds the northern lights near the top, so keep the top of the picture no busier than the rest.
- Match: `backgrounds/bg-rustfall-night-far.png` (a dark, calm lane) and `backgrounds/bg-storm-far.png` (puddles with light rims, for the ice).

**28. `backgrounds/bg-frostline-storm-far.png`**: WHITEOUT ground (level 3)
- The snowfield lost in a blizzard: blown snow streaks, half-buried rocks, soft drifts.
- Lane: grey-blue `#7F8CA2`, **never lighter**. The game tints this ground grey-blue and blows white blizzard streaks over it, and pink bullets must still stand out.
- Edges: grey-white snow `#D4DCE6`, soft drifts, half-buried dark rocks `#5A6270` with snowy caps.
- Wind streaks blowing from the top-right toward the lower-left. Low contrast in the lane, stronger at the edges.
- In the game: your `bg-frostline-mid` (tinted grey) covers the outer 20%.
- Grey-white and low contrast overall, but the edges stay clearly lighter than the lane.
- Match: `backgrounds/bg-storm-far.png`.

**29. `backgrounds/bg-frostline-fortress-far.png`**: ICE FORTRESS ground (level 4)
- The floor of Null's fortress, carved from blue ice, seen from above.
- **Big ice-brick tiles**, 128 px each (8 across, 12 down), in staggered rows, so they line up across the tile seam. Edge bricks around `#3A5A8A`, each with a lighter top-left edge.
- Lane: darker, calmer bricks (about `#2F4A72`) with low-contrast seams. No bright spots in the lane.
- **Glowing cyan coolant channels** running top to bottom at about 21–26% in from each side, never in the lane: a dark trench `#0A1428`, cyan coolant `#5FE0FF`, a white-cyan core `#E0FFFF`. The glow stays tight to the channel.
- Steel rails `#4A5668` with rivets at about 28–30% in from each side, marking the lane's edges.
- Metal floor grates in the outer parts.
- In the game: your `bg-frostline-fortress-mid` (#31) covers the outer 20%, plus snow and a cold cyan glow pulsing at the edges.
- Match: `backgrounds/bg-foundry-far.png` (the same layout, in ice instead of steel and molten metal).

**30. `backgrounds/bg-frostline-mid.png`**: Frostline middle layer · 1024 × 1536 · 768 × 1152 on screen · ink **3 px** · top-down · **transparent**
- Jagged **ice-canyon cliff edges** seen from above, with snow ridges on top, **only in the outer 20% on each side** (x 0–205 and x 819–1024).
- The middle (x 205–819) is fully see-through: alpha 0, no haze.
- Pale ice cliff faces `#A9C8E8`, snow on top `#E8F0FA`, deep blue `#1A2C4E` shadow in the cracks. Short icicles hang off the inner cliff edge, still inside the 20%.
- Tiles top to bottom.
- Used on Crackle Plains, and on Whiteout tinted grey, so give it light-against-dark contrast, not just color.
- Match: `backgrounds/bg-rustfall-canyon.png` (the same "edges only" build and 3 px ink, in ice instead of red rock).

**31. `backgrounds/bg-frostline-fortress-mid.png`**: ICE FORTRESS middle layer · 1024 × 1536 · 768 × 1152 on screen · ink **3 px** · top-down · **transparent**
- **Ice walls** with **battlements** along their inner edge, and **frozen pipes** with frosty joints and icicles, seen from above, **only in the outer 20% on each side**.
- The middle is fully see-through, alpha 0.
- Ice-brick wall tops `#5A7AA8` with lighter top faces `#8FAED4`, pipes `#8AA4C0` with white-blue frost.
- Tiles top to bottom. Nothing crosses the 20% line.
- Match: `backgrounds/bg-foundry-mid.png` (the same build, in ice).

**Batch 6 total: 6 files.**

---

## Batch 7: Props (14 files)

**Specs for all fourteen:** 512 × 512 canvas · 192 × 192 on screen · ink **5 px** · top-down · transparent.

**How the game places props** (we checked in play):
- Each prop's **center sits only 10–60 units from the screen edge**, so **about half of every prop hangs off-screen**. Put the part that tells you what it is **in the middle** of the canvas. It must read when only its left half or only its right half shows.
- The game gives each one a **small random tilt (up to 12° either way)** and a size between 85% and 110%. It never flips them. (Brief 07 said props aren't turned at all. That was wrong; sorry.)
- Draw them the way you drew the Rustfall props: seen from above at a slight angle so height reads, chunky ink, flat shading, light from the top-left, no cast shadow.
- Props are scenery. **No ring eyes, no Null gunmetal-and-lavender**, nothing that looks like a robot to shoot. The Signal Jammer (#21) has to be the only robot on the shore.
- **Vapor and mist are chunky comic puffs, opaque and inked**, like the smoke on `prop-foundry-stack.png`. No soft see-through haze.
- Lots of these are white on white snow. The ink and a blue snow shadow `#B4C8E0` carry them.
- Match: `props/prop-canyon-boulder.png` and `props/prop-canyon-crystals.png` (style, ink).

### Crackle Plains (also Whiteout and the Crystal Cave)

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 32 | `props/prop-frostline-ice-rock.png` | A blue-grey boulder with a snowy cap and 3–4 icicles hanging off its lower edge | Rock `#7A8CA8` / `#56657E`, snow `#E8F0FA`, icicles `#9FD4F5` | `prop-canyon-boulder.png` |
| 33 | `props/prop-frostline-crystals.png` | A cluster of 5–7 pale blue ice crystals poking out of a snow mound. Paler and bluer than the canyon's cyan crystals, on snow instead of red rock. | Crystals `#9FD4F5` / `#5FA8D8` with white highlights, snow `#E8F0FA` / `#B4C8E0` | `prop-canyon-crystals.png` |
| 34 | `props/prop-frostline-wreck.png` | A crashed Null scout ship frozen solid under the snow: a wedge body tipped on its side, one wing snapped off, half buried, an ice crust over it. **Its plating is faded to dull blue-grey and frosted over, and its eye socket is dark and empty** (no ring, no lavender), so nobody tries to shoot it. | Plating `#6A7488` / `#4E566A`, snow `#E8F0FA`, ice crust `#9FD4F5` | `prop-rustfall-wreck.png` |
| 35 | `props/prop-frostline-geyser.png` | A frost geyser: a round hole in the ice with a pale ice rim and dark water inside, and a chunky comic puff of white vapor rising from it, opaque and inked | Rim `#9FD4F5`, water `#0D1A30`, vapor white with `#B4C8E0` shading | `prop-foundry-stack.png` |
| 36 | `props/prop-frostline-drift.png` | A big wind-shaped snowdrift: a fat crescent with a sharp crest line and a blue shadow on its lower side | Snow `#E8F0FA`, white crest, shadow `#B4C8E0` | `prop-canyon-boulder.png` (volume) |

### Frozen Lake

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 37 | `props/prop-frostline-hole.png` | A round fishing hole in the ice: a rough white ice rim, dark water inside with one small shine, cracks running out around it. Keep the rim white and lumpy, never a smooth ring (it must not look like a ring eye). | Rim `#CFE6F8`, water `#0A1428`, cracks `#DFF0FF` | `prop-storm-heap.png` (a dark puddle with a light rim) |
| 38 | `props/prop-frostline-floe.png` | A flat chunk of broken ice floating on dark water: an uneven slab with a white top shine, a ring of dark water around it | Ice `#CFE6F8` with white, water `#0D1A30` | `prop-storm-heap.png` |
| 39 | `props/prop-frostline-snowbot.png` | A snowman made to look like a robot: two snowballs, a bucket for a head, bolt buttons, a twig antenna, a carrot nose. **Two dot eyes, never a ring eye.** Silly and friendly. | Snow `#E8F0FA`, bucket `#7A8796`, bolts `#5A6270`, carrot `#FF8A3A`, twig `#6A4A2A` | `prop-rustfall-wreck.png` (ink) |

### Whiteout

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 40 | `props/prop-frostline-pylon.png` | A tall marker pylon leaning in the wind, seen from above at an angle so its height reads: an orange-and-white striped pole and a frozen orange flag with frost on its edge, on a small dark base | Pole `#FF8A3A` and white, base `#5A6270` | `prop-storm-rod.png` (a tall mast seen from above) |
| 41 | `props/prop-frostline-sled.png` | An abandoned cargo sled: two steel runners, a wooden deck, a teal tarp tied over crates, dusted with snow | Runners `#C8D4E0`, wood `#8A5A32`, tarp `#3A7A78`, rope `#D8C08A`, snow `#E8F0FA` | `prop-canyon-scaffold.png` (wood) |

### The Ice Fortress

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 42 | `props/prop-frostline-pillar.png` | A thick six-sided ice pillar seen from above at an angle, with a round riveted metal cap | Ice `#9FC4E8` / `#D8ECFF`, cap `#5A6A80`, rivets `#C8D4E0` | `prop-foundry-stack.png` (a round thing seen from above) |
| 43 | `props/prop-frostline-cannon.png` | A frost cannon on a little wall mount, **frozen shut**: an ice plug in its muzzle, icicles under the barrel. **The barrel points to the top of the canvas** (away from the player), never down or sideways. Left-right symmetric, so it works at either edge. Just decoration: it never shoots. | Metal `#6A7A90` / `#4A5668`, ice `#9FD4F5` | `prop-storm-dish.png` (a machine on a base) |
| 44 | `props/prop-frostline-vent.png` | A coolant vent grate: a dark box with steel slats, puffing chunky comic puffs of cold cyan mist, opaque and inked | Box `#3A4658`, slats `#8A98AA`, mist `#BFF4FF` with `#7FE8FF` shading | `prop-foundry-stack.png` |
| 45 | `props/prop-frostline-warning.png` | A red warning beacon on an icy post, seen from above. The game makes it blink, so **draw the light as a plain red dome**: flat `#E8443A`, one small white highlight, no painted glow. **Put the dome on the exact canvas center (256, 256)**: the game lays its blinking light there. A yellow-and-black hazard collar around the post. | Post `#9FC4E8`, dome `#E8443A`, collar `#F2C230` and `#211A2B` | `prop-foundry-warning.png` |

**Batch 7 total: 14 files.**

---

## Decisions we made for you

Questions we found while writing this brief, already answered so you never have to stop and ask.

1. **This order also covers the five Rustfall-shop weapon pictures** (Wishbone and Wrench Saw). They're the last open rows in Priority 2.
2. **No sounds.** `ASSETS.md` lists sounds for these weapons and songs for Frostline, but says sounds aren't for you.
3. **Each new gun has one color family** (Batch 1 table): icon block, mount and Wingbot cousin match. The old guns keep amber, teal and coral.
4. **The Wrench Saw blade's trim is pale gold `#FFD277`, not amber.** `ASSETS.md` says "amber trim", but guns never use the hull amber (rule 9).
5. **"Gunmetal" on player gear means steel grey.** `ASSETS.md` calls the Wrench Saw boom and the Saw Bot body "gunmetal". Use the gun greys instead, so nothing of ours looks like Null's.
6. **The Boom Tube's stripes are red and white, not yellow and black.** They match the missile's striped nose, and keep strong yellow off the ship.
7. **The Wrench Saw blade is its own picture.** It sits on the mount's hub in the Hangar and spins a short way ahead of it in levels. The hub must look right both ways.
8. **One tube on the Boom Tube mount.** At higher power, two to four missiles fly side by side. The game handles that; the mount stays one fat tube.
9. **The missile is fatter and blunter than the Rocket Pod's rocket**, with a striped nose, so kids tell them apart. The Mini Boom fires the same picture at 70%.
10. **Shop icons show at 104 units** (64 on the results screen), and locked ones are a dark silhouette. That's why every icon needs a shape you know in solid black.
11. **The Thunder Toaster's sparks are `#C49BFF`**, the color of its engine flame in the game.
12. **Friendly eyes are cyan lenses.** The Saw Bot gets a cyan lens, never a ring eye.
13. **The Snowplow turret sits on the exact canvas center and has no ring eye.** The body has the eye, like the Crawler and its turret.
14. **The Skater has no painted speed lines.** The game swings it to face where it flies, so its front (the bottom) must be obvious. Speed comes from the shape.
15. **The Frost Mine has 8 evenly spaced spikes** and its ring eye in the middle, so it looks right at every angle.
16. **The Signal Jammer is mostly gunmetal, with a lit red light.** The placeholder's pale base vanished on the snow. The game doesn't blink its light, so paint it on.
17. **No prop has a ring eye or Null's colors.** The frozen wreck is faded blue-grey with a dead eye socket. The snowbot has two dot eyes.
18. **The Blizzard Blower's fan is shown face-on**, tilted toward us, with motion arcs on the blades. Its ring eye sits on the still hub in the center.
19. **Boss gun spots are exact** (Batch 5). They're copied from the code, which fires from those spots.
20. **The Cryo Sentinel loses its right shoulder plate** (canvas right) in the damaged pose. The left one stays exactly as in the base pose, so the set lines up.
21. **Frosty sparks are white and pale cyan**, never yellow or fire.
22. **Canyon cracks and coolant channels sit 20–27% in from each side**, just inside the mid layers. Placed further out, the mid layers would hide them.
23. **The Crackle Plains ground also shows alone** (the purple Crystal Cave, the story scenes). Finish its outer edges and give it strong light-dark contrast.
24. **The Whiteout lane is never lighter than `#7F8CA2`.** The game lays white blizzard streaks on top.
25. **The lake shores stay plain, bright snow** where the Jammers stand (around x 96 and x 928).
26. **Props hang half off the screen edge** and get a small tilt. Put the part that tells you what it is in the middle.
27. **The warning beacon's dome sits on the exact canvas center**, where the game lays its blinking light.
28. **The frost cannon points up, away from the player.** A cannon aimed at you would look like an enemy.
29. **Vapor and mist are opaque inked puffs**, like the foundry smokestack's smoke.
30. **No new story art.** Frostline's story uses your existing portraits over the Crackle Plains ground.

---

## Before you send

- [ ] **45 files**: 5 for Priority 2 and 40 for Priority 4. Tick them off in the checklist below.
- [ ] **Filenames exact:** all lowercase, hyphens, `.png`, exactly the name after the last `/` in the checklist (for example `enemy-frostline-flurry.png`). No `-final`, no `(1)`, no spaces, no extra words.
- [ ] **Sizes:** the canvas exactly as listed. Square sprites may be 1024 × 1024 instead (then multiply every px number in this brief by 1024 ÷ the listed width). The three Cryo Sentinel poses all at the same size. Grounds and mid layers exactly 1024 × 1536.
- [ ] **Transparency:** real alpha wherever Alpha says "yes", with all four corners fully see-through. No checkerboard, no white fringe or halo. The four grounds have no transparency at all.
- [ ] **Padding:** about 10% empty on every side of each sprite, and the object reaches it on its longest side. In the Sentinel set, the farthest point is the same in every pose.
- [ ] **Facing:** mounts, Wingbots (except the Saw Bot) and the missile face UP. Robots and bosses face DOWN. "Any angle" pictures (blade, Saw Bot, turret, Frost Mine) are round and evenly lit.
- [ ] **Fixed spots:** mount muzzles on the nose-tip line (y ≈ 64), the Snowplow socket on the center, boss gun spots as in Batch 5, the beacon dome on the center.
- [ ] **Light from the top-left**, no cast shadows, glows kept tight.
- [ ] **Ink** at the width listed for each file, in `#211A2B`, as the outermost edge.
- [ ] **Colors:** robots gunmetal + lavender top plane + one ring eye + frost. Guns and Wingbots never amber, never Null's colors. Props never ring eyes or Null's colors. Pink only on enemy shots (so nowhere in this order).
- [ ] **Tiling:** the four grounds and the two mid layers repeat top to bottom with no seam (stack two copies to check). The middle 40% stays calm.
- [ ] **Squint test:** every robot, shop icon and Wingbot reads as a solid black shape at game size.
- [ ] **No text in any picture.**
- [ ] **Original and kid-friendly:** no famous look-alikes, only Null's robots as enemies, nothing scary.
- [ ] **One file per picture.** No sprite sheets as the delivery.

**How to package it:**
1. One ZIP named `spark-runners-art-09.zip`, with all PNGs at its top level, **no folders inside**. Our prep script reads each file name and finds the right folder by itself. It skips anything inside a folder.
2. With it, one preview PDF (or PNG contact sheets) showing each batch at game size on a dark background, next to the reference picture it matches. Please include:
   - each new gun's icon, mount and shot side by side, plus its Wingbot cousin,
   - the six robots and the Jammer as solid black silhouettes, next to the Rustfall robots,
   - the three Sentinel poses side by side on the same grid,
   - each ground with its mid layer on top, as two stacked copies (so we can see the seam).
3. If one reply can't hold everything, send the batches in order, each as `spark-runners-art-09-batch-N.zip`, with the same rules.

---

## Checklist: every file in this order

| # | ☐ | Priority | File | Canvas | On screen | Ink | View | Alpha | Batch |
|---|---|---|---|---|---|---|---|---|---|
| 1 | ☐ | 2 | `icons/icon-nose-wishbone.png` | 256×256 | 96×96 (104 in the shop) | 5 px | 3/4 view | yes | 1 |
| 2 | ☐ | 2 | `ships/mount-nose-wishbone.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | 1 |
| 3 | ☐ | 2 | `icons/icon-nose-wrench-saw.png` | 256×256 | 96×96 (104 in the shop) | 5 px | 3/4 view | yes | 1 |
| 4 | ☐ | 2 | `ships/mount-nose-wrench-saw.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | 1 |
| 5 | ☐ | 2 | `bullets/blade-wrench-saw.png` | 256×256 | 72×72, up to 96×96 | 7 px | top-down, any angle | yes | 1 |
| 6 | ☐ | 4 | `icons/icon-nose-boom-tube.png` | 256×256 | 96×96 (104 in the shop) | 5 px | 3/4 view | yes | 1 |
| 7 | ☐ | 4 | `ships/mount-nose-boom-tube.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | 1 |
| 8 | ☐ | 4 | `bullets/shot-player-missile.png` | 128×128 | 16×40 | 6 px | top-down, faces UP | yes | 1 |
| 9 | ☐ | 4 | `icons/icon-nose-nail-gun.png` | 256×256 | 96×96 (104 in the shop) | 5 px | 3/4 view | yes | 1 |
| 10 | ☐ | 4 | `ships/mount-nose-nail-gun.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | 1 |
| 11 | ☐ | 4 | `icons/icon-power-thunder-toaster.png` | 256×256 | 96×96 (104 in the shop) | 5 px | 3/4 view | yes | 1 |
| 12 | ☐ | 4 | `ships/wing-saw-bot.png` | 256×256 | 56×56 | 9 px | top-down, any angle | yes | 2 |
| 13 | ☐ | 4 | `ships/wing-mini-boom.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | 2 |
| 14 | ☐ | 4 | `ships/wing-wishbone-jr.png` | 256×256 | 48×48 | 11 px | top-down, faces UP | yes | 2 |
| 15 | ☐ | 4 | `enemies/enemy-frostline-flurry.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | 3 |
| 16 | ☐ | 4 | `enemies/enemy-frostline-skater.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | 3 |
| 17 | ☐ | 4 | `enemies/enemy-frostline-plow.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | 3 |
| 18 | ☐ | 4 | `enemies/enemy-frostline-plow-turret.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | 3 |
| 19 | ☐ | 4 | `enemies/enemy-frostline-icebreaker.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | 3 |
| 20 | ☐ | 4 | `enemies/enemy-frostline-mine.png` | 512×512 | 96×96 | 11 px | top-down, any angle | yes | 3 |
| 21 | ☐ | 4 | `enemies/enemy-frostline-jammer.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | 4 |
| 22 | ☐ | 4 | `bosses/miniboss-frostline-blizzard-blower.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | 5 |
| 23 | ☐ | 4 | `bosses/boss-frostline-cryo-sentinel.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 5 |
| 24 | ☐ | 4 | `bosses/boss-frostline-cryo-sentinel-attack.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 5 |
| 25 | ☐ | 4 | `bosses/boss-frostline-cryo-sentinel-damaged.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 5 |
| 26 | ☐ | 4 | `backgrounds/bg-frostline-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 6 |
| 27 | ☐ | 4 | `backgrounds/bg-frostline-lake-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 6 |
| 28 | ☐ | 4 | `backgrounds/bg-frostline-storm-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 6 |
| 29 | ☐ | 4 | `backgrounds/bg-frostline-fortress-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 6 |
| 30 | ☐ | 4 | `backgrounds/bg-frostline-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | 6 |
| 31 | ☐ | 4 | `backgrounds/bg-frostline-fortress-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | 6 |
| 32 | ☐ | 4 | `props/prop-frostline-ice-rock.png` | 512×512 | 192×192 | 5 px | top-down | yes | 7 |
| 33 | ☐ | 4 | `props/prop-frostline-crystals.png` | 512×512 | 192×192 | 5 px | top-down | yes | 7 |
| 34 | ☐ | 4 | `props/prop-frostline-wreck.png` | 512×512 | 192×192 | 5 px | top-down | yes | 7 |
| 35 | ☐ | 4 | `props/prop-frostline-geyser.png` | 512×512 | 192×192 | 5 px | top-down | yes | 7 |
| 36 | ☐ | 4 | `props/prop-frostline-drift.png` | 512×512 | 192×192 | 5 px | top-down | yes | 7 |
| 37 | ☐ | 4 | `props/prop-frostline-hole.png` | 512×512 | 192×192 | 5 px | top-down | yes | 7 |
| 38 | ☐ | 4 | `props/prop-frostline-floe.png` | 512×512 | 192×192 | 5 px | top-down | yes | 7 |
| 39 | ☐ | 4 | `props/prop-frostline-snowbot.png` | 512×512 | 192×192 | 5 px | top-down | yes | 7 |
| 40 | ☐ | 4 | `props/prop-frostline-pylon.png` | 512×512 | 192×192 | 5 px | top-down | yes | 7 |
| 41 | ☐ | 4 | `props/prop-frostline-sled.png` | 512×512 | 192×192 | 5 px | top-down | yes | 7 |
| 42 | ☐ | 4 | `props/prop-frostline-pillar.png` | 512×512 | 192×192 | 5 px | top-down | yes | 7 |
| 43 | ☐ | 4 | `props/prop-frostline-cannon.png` | 512×512 | 192×192 | 5 px | top-down | yes | 7 |
| 44 | ☐ | 4 | `props/prop-frostline-vent.png` | 512×512 | 192×192 | 5 px | top-down | yes | 7 |
| 45 | ☐ | 4 | `props/prop-frostline-warning.png` | 512×512 | 192×192 | 5 px | top-down | yes | 7 |

**Totals:** Priority 2: 5. Priority 4: 40. **All together: 45.**
