# Art brief 11: the finale (and everything else still missing)

**Here's the last order.** The game is now built all the way to the end, and past it:

- **Null Citadel** (World 6): Emperor Null's clockwork space station. Polished halls, conveyor belts, a giant clock and a throne room, everything lined up perfectly. At the end, Null isn't destroyed: he reboots as **NUL-1**, the little tidy-up robot he used to be.
- **The Junk Dimension** (the secret world): where Null "tidied away" everything he didn't like. Odd socks, lone boots, empty teapots, a rubber duck. A toy box tipped over in space.
- **Supernova** (the second round): after beating Null, the whole game can be played again, tougher and in star-gold. It adds three gold parts to the shop.
- **The Far Rift** (World 7, Supernova only): a crackling tear in space where **Static Prime** lives, a giant old TV-set robot that has been shouting "HELLO?" for ages. Beating it is the **true ending**, and the reward is the legendary **Rift Runner** hull.

This brief orders **every picture still missing for these four parts**, plus **one redraw**: Sir Lintsalot, at the size the game really shows him. We also checked every other row in `ASSETS.md`. Everything else is already delivered, already ordered in briefs 08–10, or drawn by code. So after this brief, every picture in the game has an order.

The game already draws a code placeholder for each picture, so nothing is blocked. Your pictures replace them.

If briefs 08, 09 or 10 aren't finished yet, send them first: their worlds come earlier in the game. See "Still owed from earlier briefs" below.

**How to read this brief**
- Canvas sizes are in pixels (**px**) on the picture you deliver. On-screen sizes are in game **units**: the iPad screen is 768 units wide and 1024 tall.
- Every number below comes from `ASSETS.md` and the game's code. In a few places `ASSETS.md` describes a picture a little differently from how the game uses it (for example the Vac Pup, which the game spins, or the Cabinet Tank's turret socket). This brief follows the game. If anything here ever seems to disagree with `ASSETS.md`, this brief wins.
- Positions like "(215, 695)" are measured on **your** canvas, from its top-left corner, at the listed canvas size.
- "Match" names a picture you already delivered (in `public/assets/`). Use it for ink weight, shading and colors so the new one looks like part of the same game.
- Work through the batches in order. Each batch ends with its file count. Null Citadel and the Junk Dimension are Priority 4. Supernova, the Far Rift and the Rift Runner are Priority 5. The Lintsalot redraw is Priority 2 (from the secrets group).

## The count

| Part | Batch | What | Files |
|---|---|---|---|
| Null Citadel | 20 | Robots | 7 |
| | 21 | Bosses: the Cuckoo Clock and Emperor Null | 7 |
| | 22 | Grounds and layers | 6 |
| | 23 | Props | 14 |
| | 24 | Shop parts | 4 |
| | 25 | The ending: NUL-1 | 2 |
| | | **Null Citadel total** | **40** |
| Junk Dimension | 26 | Robots | 4 |
| | 27 | Redraw: Sir Lintsalot | 1 |
| | 28 | Grounds and layers | 3 |
| | 29 | Props | 7 |
| | 30 | Shop parts | 2 |
| | | **Junk Dimension total** | **17** |
| Supernova | 31 | The Supernova Hangar parts | 4 |
| | | **Supernova total** | **4** |
| Far Rift | 32 | Robots | 7 |
| | 33 | Bosses: the Loading Wheel and Static Prime | 5 |
| | 34 | Grounds and layers | 5 |
| | 35 | Props | 7 |
| | 36 | Story: Static Prime | 3 |
| | 37 | The true ending: the Rift Runner | 4 |
| | | **Far Rift total** | **31** |
| | | **Total in this order** | **92** |

**Not in this order:**
- The two rows marked *"Code draws it; art optional"*: the Cog Cannon shot `shot-player-cog` and the Star Shower shot `shot-player-star`. Skip them.
- **Sounds.** `ASSETS.md` lists 14 songs for these worlds (`music-null-citadel` through `music-static-prime`), but under "Sounds (not for the ChatGPT designer)". They come from somewhere else.
- **No elite robot pictures.** Supernova's gold "elite" robots are your normal pictures with a gold outline and tint added by the game. (An old planning table in `ASSETS.md` still mentions `-elite.png` files, Supernova "nova" hulls and a gold UI set. None of those are in the game.)
- **No new boss pictures for Supernova.** Each boss's extra Supernova phase reuses its last picture, tinted gold by the game.
- **No ending or true-ending story pictures.** The game shows these scenes with portraits over a ground (and the true ending in your hangar). The planned `scene-ending-*` and `scene-true-ending-*` pictures aren't used.
- **No code-drawn screens.** The Supernova unlock scene, the gold SUPERNOVA switch, the gold map, the credits, the Spark shield bubble and the Supernova Gold paint are all drawn by the game.
- **No planet redos.** Your Null Citadel, Junk Dimension and Far Rift planets still fit these worlds.
- **No new ground for Topsy-Turvy Night.** That secret level uses your `bg-rustfall-night-far`.
- **Phone screens** need nothing extra. Grounds and mid layers already repeat top to bottom.

## Still owed from earlier briefs

These are still open. They aren't repeated here. Please send them first, in this order.

| Brief | What | Files still owed |
|---|---|---|
| 08 | The 10 hull redos (Scrapper 2–4, Dune Hopper 1–4, Tin Turtle 2–4) | 10 |
| 09 | Frostline and the new weapons | 45 |
| 10 | Verdance, Coral Deep and Neon Bazaar | 119 |
| | **Total still owed** | **174** |

With this brief, that makes **266 files** to go: 174 from briefs 08–10 and 92 here.

## Rules that still stand (from briefs 01–10)

These come from the reviews of your past deliveries. Check every file against them.

1. **Style: Junkyard Comic.** Chunky ink outlines in `#211A2B`, flat cel shading (a base tone plus one shadow tone, small highlights), light always from the **top-left**, no cast shadows (the game adds drop shadows), glows kept tight inside or right at the outline.
2. **Ink is measured on screen:** 2 units for normal pictures (3 for bosses). Each file below gives the exact width in px on your canvas. If you work at 1024 px instead, multiply by 1024 ÷ the delivered width.
3. **Facing.** The player's ship, Wingbots and gun mounts face **UP**. Null's robots face **DOWN**, toward the player, still lit from the top-left. "Any angle" means the game spins or turns it freely, so make it round and evenly lit (light rim all the way around). The game never flips anything. Besides "any angle" pictures, it only turns robots that swing to face where they fly (see "How the game uses these pictures"), and props (a small tilt).
4. **Robots:** gunmetal `#66557F`, a light top plane `#B3A3D3` on the upper-left faces (so they show on dark lanes), one ring eye `#C59BF0`.
5. **Pink is for enemy shots.** Nothing in a level may look like a round pink disc except an enemy shot. In these worlds that means: no pink jewels or lamps in the Citadel, no pink socks or toys in the Junk Dimension, no pink test-card bars in the Far Rift. See "Pink, in every world" below.
6. **Backgrounds:** far layers are 1024 × 1536 and **must tile top to bottom**. Keep the **middle 40% dark and low-detail**, so bullets are easy to see. Bright color and detail go at the edges.
7. **No animation frames.** The game does bobbing, pulsing, spinning, flicker and explosions.
8. **Sets are edits of the first picture**, on the same canvas with the same center (here: the two Cuckoo Clocks, the five Emperor Nulls, the four Static Primes, the two NUL-1s, the three Static Prime portraits and the four Rift Runners).
9. **Guns and Wingbots never use the hull enamel amber `#F6A436`.** Paint jobs don't recolor them, so amber would clash with a blue ship. Pale gold `#FFD277` and brass trim are fine.
10. **Player gear never looks like Null's.** No gunmetal-with-lavender, no ring eyes, no pink on guns, shots or Wingbots. Friendly eyes and lenses are cyan.
11. **Stay original.** No look-alikes of famous movie or game spaceships, robots, characters or logos. No real vacuum, toy or TV brands.
12. **Real transparency.** No checkerboard painted in, no white fringe or halo, no background color. Our prep script rejects a "transparent" file whose corners are solid.
13. **Kid-friendly.** Only Null's robots (and Static Prime) are ever enemies, and nothing gets hurt: robots burst into bolts and gears. No blood, no fire on people, nothing scary for a 7-year-old. **The Far Rift is spooky-silly, never scary:** think a haunted-house ride made of tin foil. Static Prime is a grumpy old telly, not a monster. Emperor Null is a fussy tidy-up robot, not a villain.
14. **Keep a set's face.** Each later picture in a set is an edit of the first. It adds to it and never replaces what makes it that thing.
15. **Fixed spots stay where the brief puts them.** Turret sockets, boss gun spots, the farthest point of each boss set, cog centers, the nose-tip line on gun mounts and the hull's fixed points are exact. Keep other details out of them.
16. **If the brief names it, make it big enough to see.** Check each picture at its on-screen size before you send it.
17. **The squint test.** Fill each robot solid black and shrink it to its on-screen size. A kid should still name it, and tell it apart from every other robot, including Rustfall's and the ones from briefs 09 and 10.

### Pink, in every world

Pink round shapes are **only** enemy shots (white-hot center, pink `#FF9FBD`, rim `#FF428D`). So:
- **Null Citadel:** the crown jewel is a violet diamond. Lamps, buttons and gems are violet, brass or white.
- **Junk Dimension:** socks are teal, orange and gold. The toy-block "red" is an orange-red `#D8553A`. Balls in the junk heaps are striped or patterned, never plain round discs.
- **Far Rift:** no pink anywhere. Test-card bars are white, yellow, cyan, green, blue and violet. Static is square specks and stripes, never round dots.
- **Supernova:** star-gold `#FFD277` and white. Stars are five-pointed or four-pointed, never round dots.

### Nothing in the scenery may look like a ring eye

A dark round hole with a light ring around it reads as a robot eye. These worlds are full of round things, so:
- **Gears and cogs** have a hex nut, a bolt or spokes in the middle, never a dark hole with a light ring.
- **Buckets, teapots, shoes and dishes** show a light inside (a mop head, cream glaze, an insole, a lit dish), or are tipped so the opening faces sideways.
- **Bells, pendulum weights, pillar tops and wood knots** are drawn at an angle, engraved, square, or as long streaks.
- **Speakers** on robots and bosses are slatted grilles, not round dark holes. **One ring eye per robot.**
- Rings of lights (the loading ring) are broken rings of separate squares, tilted into an oval. Never a smooth light ring around a dark middle.

---

## How the game uses these pictures (all four parts)

**Robots that turn.** The game turns a robot to face where it flies when it swoops, or when it crosses the screen from the side. Most small robots also cross the screen now and then as "flyers". So every robot needs an **obvious front at the bottom of the canvas**, and must still look right turned on its side. No painted speed lines: a turned robot would drag them sideways.

| Turned often | Turned now and then | Never turned |
|---|---|---|
| Stapler, Belt Crawler (always crosses sideways), Sock Bot, Scrambler | Tidy-Bot, Dust Bunny Bot, Blip (as flyers) | Ground tanks (their turrets aim), Alarm Clock, Wind-Up Bot, Boot Tank, Big Hum, Spark Plug, and every boss |

**Spinners.** The **Cog Spinner** and **Echo Bot** spin all the time and fire little rings of three. The rings start from where the robot is facing, so the shots leave at **3, 7 and 11 o'clock** on your picture (straight right, down-left and up-left, evenly spaced). Put the barrels or emitters there. The **Vac Pup** Wingbot spins too, very fast.

**Where robot shots come out.** A robot without a turret fires from a spot straight below its middle. Each robot below gives that spot as "shots leave from about y …". Put the muzzle, nozzle or mouth there. Rings of shots come from the middle of the robot.

**Turrets.** The two ground tanks (Cabinet Tank, Rabbit Ears) are a body plus a separate turret picture. The game places the turret **exactly on the body's canvas center** and turns it to aim at the player. The turret's barrels point DOWN in your picture, and the shots come out just past their tips.

**Supernova elites.** In Supernova, the robot leading each formation (and every 4th loose flyer) is a gold **elite**. The game makes it from your normal picture: it fills a copy of the robot's outline with gold, 16% bigger, pulsing behind it, and tints the robot a light gold. So there are **no elite pictures** to make. Just keep each robot's outline clean and solid, with no thin loose bits, so its gold outline looks neat.

**Bosses and fixed spots.** Bosses fire from exact spots in the code. Our prep script keeps your canvas center and scales the picture until its farthest point touches the 10% padding. So:
- Make each boss **reach the padding line** (51 px in from the edge on a 512 canvas, 102 px on a 1024 canvas) on at least one side.
- In a set of poses, **the farthest point must be the same in every pose**, or the poses won't line up. Nothing new in a later pose (a bird, clippers, sound rings, sparks) may reach past it.
- Then the gun spots below land where the code fires from. Rings and spirals of shots always come out of the canvas center.
- The game draws no wind, magnet pull or sound effect for "pull" and "push" fights. Your picture is what tells the kid.
- In Supernova, every boss except Static Prime gets one extra phase: its last picture, tinted gold by the game. Nothing to draw.
- The game never turns or flips a boss. Bosses face DOWN.

**Grounds and mid layers.** The game stacks layers: ground (slowest), a see-through mid layer, edge props, cloud shadows, weather, a color shade and moving light. You make the ground and mid layers. The game adds the rest.
- Grounds: **1024 × 1536**, solid, **tile top to bottom** (test by stacking two copies). The **middle 40% (x 307–717) stays dark and calm**.
- Mid layers cover the **outer 20% on each side** (x 0–205 and x 819–1024), except the Junk Dimension's, which covers 18% (x 0–184 and x 840–1024). Their middle is fully see-through: alpha 0, no haze.
- On a level with a mid layer, put the ground features that matter (carpet trim, cracks, belts) **just inside the mid layer's line**, about 20–27% in from each side (x 205–276 and x 748–819). Further out, the mid layer hides them.
- Some grounds are also **used alone**: behind the story scenes (with a dark veil over them), or tinted a color. Those are marked. Finish their outer 20% and give them strong light-against-dark contrast.

**Props.** Specs for every prop: **512 × 512 canvas · 192 × 192 on screen · ink 5 px · top-down · transparent**.
- Each prop's **center sits only 10–60 units from the screen edge**, so **about half of every prop hangs off-screen**. Put the part that tells you what it is **in the middle** of the canvas. It must read when only its left half or only its right half shows.
- The game gives each one a **small random tilt (up to 12° either way)** and a size between 85% and 110%. It never flips them.
- Draw them like the Rustfall props: seen from above at a slight angle so height reads, chunky ink, flat shading, top-left light, no cast shadow.
- Props are scenery. **No ring eyes, no Null gunmetal-and-lavender**, nothing that looks like a robot to shoot.
- **Cogs turn.** In Conveyor Works and The Clock Tower, any prop with "cog" in its name slowly spins **around its exact canvas center (256, 256)**. Draw cogs perfectly round, centered, and evenly lit.
- **Signs glow.** Any prop with "sign" in its name gets a soft glow behind it in violet or brass, and every few seconds it "flickers off" (the game tints it dark for a moment). Draw the sign tubes **lit**. Don't paint a big halo.
- There are no warning-light props in this order.

**Shop parts.** Specs:
- **Shop icons:** 256 × 256 · 96 × 96 in `ASSETS.md`, but the game really shows them at **104 × 104** on the shop card and **64 × 64** on the results screen · ink **5 px** · 3/4 view · transparent. **Locked items show as a dark grey silhouette**, so the outline alone must say what it is.
- **Nose mounts:** 256 × 256 · 40 × 40 on screen (80 × 80 in the Hangar) · ink **13 px** · top-down, faces UP · transparent. The canvas center sits 10 units behind the ship's nose tip, so **the nose tip falls at canvas y ≈ 64**. Muzzles go at or just above that line. Keep it inside about x 65–190, y 45–200, so it fits every hull's nose.
- **Wingbots:** 256 × 256 · 48 × 48 on screen · ink **11 px** · top-down, faces UP · transparent. **The Wingbot picture is also its shop icon** (shown at 104 units, dark grey when locked). They **fit either side**, so make them left-right symmetric. The game adds no flame to Wingbots, so paint any nozzle mouth glowing white-cyan, inside the outline. Their shots leave from the top.

**Hulls.** 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent. Look 1 is also its picture in the shop. The game paints the hull: it finds the **amber enamel `#F6A436` and its one flat shadow tone** and recolors exactly those, so everything else (canopy, trim, plates, crystals) keeps its color. Each hull has fixed points that must line up in all four looks (see Batch 37).

**Portraits.** 1024 × 1024 · 320 × 320 in `ASSETS.md` · ink **6 px** · 3/4 view · transparent. The story scene really shows them at **300 units**, over a round dark disc of the same size with an ink ring. So keep the character inside that circle, with the canvas corners empty. Baddies and their reformed selves stand on the **right** of the stage, so turn them a little to the left, like your Emperor Null portraits.

**Robot size classes** (from `ASSETS.md`):

| Class | Canvas | On screen | Ink |
|---|---|---|---|
| Small robot, turret | 256 × 256 | 64 × 64 | 8 px |
| Medium robot | 512 × 512 | 96 × 96 | 11 px |
| Large robot | 512 × 512 | 128 × 128 | 8 px |
| Mini-boss | 512 × 512 | 224 × 224 | 7 px |
| Boss | 1024 × 1024 | 448 × 448 | 7 px |

---

# World 6: Null Citadel

## Null Citadel at a glance (Batches 20–25)

- **Mood:** grand, neat and a bit silly: an office that thinks it's a palace. Still Junkyard Comic.
- **Palette:** world accent violet `#AF92EC` (deep violet `#5A3F9A`). Brass `#D9A441` (shadow `#9A6A24`) for clockwork, filing-cabinet steel `#8A8FA8`, paper `#F6F2E6`, polished floor tiles `#B8B2D0` / `#8F88AD`, conveyor belts `#3A3548`, and a **long dark carpet `#1C1630` with a thin gold trim** down the middle of every ground.
- **Null is a misguided tidy-up robot, not a villain.** Everything is perfectly lined up, and that's the joke.
- **Null's robots on the Citadel** keep gunmetal, the lavender top plane and the ring eye. They're **office things that came to life**: dusters, staplers, filing cabinets, gears, boxes, clocks.
- **No numbers or words** on clock faces: tick marks only.

| Level | Ground (far layer) | Mid layer | Props along the edges | The game adds |
|---|---|---|---|---|
| 1 Polished Halls | `bg-null-citadel-far` | `bg-null-citadel-mid` | cabinet, potted cube, tidy sign, mop bucket, water cooler | soft lavender skylight beams, the tidy signs glowing violet |
| 2 Conveyor Works | `bg-null-citadel-conveyor-far` | none | box (twice as often), robot arm, cog, arrow sign, big cog | a dark shade, a warm brass glow pulsing at the edges, cogs turning, signs glowing. **Belt Crawlers ride across in lines.** |
| 3 The Clock Tower | `bg-null-citadel-clock-far` | `bg-null-citadel-clock-mid` | cog (twice as often), pendulum, bell, big cog | a dark shade, warm light beams, cogs turning. **The Cuckoo Clock waits at the end.** |
| 4 The Throne Room | `bg-null-citadel-throne-far` | `bg-null-citadel-mid` | banner, statue, cabinet, tidy sign, potted cube | a dark shade, a violet glow pulsing at the edges, papers fluttering down, signs glowing. **Emperor Null waits at the end.** |

---

## Batch 20: Null Citadel robots (7 files)

All face **DOWN** unless they say otherwise. The Citadel is shiny and pale at the edges, so the ink and the lavender top plane do the work.

**1. `enemies/enemy-null-citadel-tidy.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Tidy-Bot**: the basic Citadel robot. It flies in neat formations and fires single shots. Dust, dust, dust!
- A **small round cleaning robot**: a gunmetal ball with the lavender top plane and **one ring eye in the middle**.
- A **feather duster for a tail**, fanning out behind it at the top: cream `#F6F2E6` feathers on a short violet `#AF92EC` grip.
- A little **violet bow tie** at the front (the bottom). Shots leave from about y 190, just under the bow tie.
- It crosses the screen as a flyer, so the game turns it now and then. The duster behind and the bow tie in front show which way it faces.
- Match: `enemies/enemy-rustfall-drone.png` (ink, gunmetal, size).

**2. `enemies/enemy-null-citadel-stapler.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Stapler**: the fastest Citadel swooper. It fires two staples at once.
- **The game swings it to face the way it flies**, so the front (the bottom of the canvas) must be obvious.
- A **flying office stapler**, lean and pointy, its **lid open like a beak pointing down** at you. Shots leave from about y 186, from inside the beak.
- Two tiny jet nozzles at the back (the top). The ring eye on the lid.
- Lid in gunmetal with the lavender top plane, the base in steel `#8A8FA8`.
- **No speed streaks.** (An older `ASSETS.md` asked for them, but a turned robot would drag them sideways.) Speed comes from the shape. Two short violet stripes painted **on the lid** are fine.
- Match: `enemies/enemy-rustfall-swooper.png`.

**3. `enemies/enemy-null-citadel-cabinet.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces DOWN · transparent
- **Cabinet Tank**: a filing cabinet on tank treads. It rolls down the carpet a little faster than the floor scrolls. Its turret turns to aim at you and fires fans of three.
- **Body only.** The turret (#4) is placed **exactly on the canvas center (256, 256)**. Keep a plain, round, dark turret socket about 210 px across there, with no eye, handles or labels in it. (An older `ASSETS.md` said "leave the top drawer plain". The game puts the turret in the middle, so the socket goes in the middle.)
- Seen from above: the cabinet's top in steel `#8A8FA8`, with the drawer fronts showing at the front (the bottom), neat handles and little paper label tabs `#F6F2E6`.
- Chunky gunmetal treads down both sides.
- The **ring eye** sits low on the body, peeking out of a half-open drawer between the socket and the front edge (around y 370).
- Gunmetal trim with the lavender top plane on its upper-left edges, so it reads as Null's robot.
- Match: `enemies/enemy-rustfall-crawler.png` (the same "body plus separate turret" build). It must look nothing like the filing-cabinet prop (#21): that one has no treads, no socket and no eye.

**4. `enemies/enemy-null-citadel-cabinet-turret.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, any angle · transparent
- The Cabinet Tank's turret. The game turns it to aim at the player.
- A **round desk-lamp dome**: the lamp shade seen from above, gunmetal with a brass `#D9A441` rim and a little knob on top.
- A **short triple barrel** (three barrels side by side) pointing DOWN. The barrel tips reach the bottom padding line (y ≈ 230): the shots come out just past there.
- Evenly lit, a light rim all the way around.
- **No ring eye** (the body has it), and no glowing bulb showing: a bright round bulb would look like an eye.
- Match: `enemies/enemy-rustfall-crawler-turret.png`.

**5. `enemies/enemy-null-citadel-cog.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, any angle · transparent
- **Cog Spinner**: a big brass gear that spins all the time and sprays little rings of three shots, like a sprinkler.
- **The game spins it**, so light it evenly: a light rim all the way around.
- 10–12 chunky teeth round the edge, in brass `#D9A441` with shadow `#9A6A24`. A **gunmetal hub** in the middle with the lavender top plane and the **ring eye**.
- **Three of its teeth carry little gun barrels pointing outward, at 3, 7 and 11 o'clock** (straight right, down-left and up-left). That's where the game fires from as it turns. (Our placeholder puts them somewhere else. Follow this brief.)
- Squint test: a gear with three spikes. It must look different from the cog props (#29, #30): those have no eye, no barrels and no gunmetal hub.
- Match: `enemies/enemy-rustfall-sawbot.png` (an evenly lit spinning robot).

**6. `enemies/enemy-null-citadel-crawler.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Belt Crawler**: rides the conveyor belts in long, neat lines, **always crossing the screen from the side**. It fires single shots.
- **The game turns it to face where it rides**, so it always shows on its side, nose first. The front (the bottom) must be obvious.
- A little **cardboard-box robot** `#C8A070` on tiny gunmetal treads down both sides, with a neat label and a strip of tape on top (the top of the canvas).
- The box flaps are open at the front (the bottom), and a gunmetal face with the **ring eye** peeks out between them. Shots leave from about y 186, just under the eye.
- **It must look like a robot, not a box.** Conveyor Works is full of boxes (on the ground and the box prop, #26). The treads, the lavender-lit gunmetal face and the ring eye are what tell them apart. The boxes have none of these.
- Match: `enemies/enemy-rustfall-drone.png` (size and ink).

**7. `enemies/enemy-null-citadel-alarm.png`**: 512 × 512 · 128 × 128 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Alarm Clock**: the toughest Citadel robot, and this world's new trick. It moves in **clockwork steps**: a quick hop forward with a shuffle to one side, then it stands perfectly still. Every couple of seconds its bells ring out a slow circle of 12 shots.
- A big round **clock face**, cream `#F6F2E6` with tick marks (no numbers), in a brass case `#D9A441`. The **ring eye is where the two hands meet, on the canvas center**. The circles of shots come out of there.
- **Two brass bells on top** (the top of the canvas), with a little striker between them. Two stubby feet at the bottom.
- A gunmetal body behind the face, with the lavender top plane on its upper-left edge.
- It fills its canvas: big and tough.
- Match: `enemies/enemy-rustfall-hauler.png` (the same size and weight).

**Batch 20 total: 7 files.**

---

## Batch 21: Null Citadel bosses (7 files)

**The Cuckoo Clock (#8–9).** The mini-boss at the end of The Clock Tower. "A giant Cuckoo Clock! When the bird pops out, dodge!" Phase 1 fires fans from its pendulum and aimed shots from its two side doors. Phase 2 is "CUCKOO!": the bird pops out, two streams of shots turn like clock hands, and rings of twelve come out (one for every hour).

**Specs for both:** 512 × 512 canvas · 224 × 224 on screen · ink **7 px** · top-down, faces DOWN · transparent.

**The layout, the same in both** (measured on your 512 canvas, center = 256, 256):

| Part | Where | Why |
|---|---|---|
| A **pointy carved roof** | at the top, its peak on the top padding line (y 51) | The farthest point at the top. |
| A little **door** | in the roof's gable, around (256, 130) | The bird pops out of it in #9. |
| The **clock face** with the ring eye | the hands meet at the ring eye, on the canvas center (256, 256) | Rings and spirals come out of here. |
| Two little **side doors** (small shuttered windows) | at the lower corners of the case, at **(96, 347)** and **(416, 347)** | Phase 1's aimed shots. |
| A **brass pendulum** | hanging below the case, its round bob at the bottom middle, the bob's lower edge on the padding line (y 461) | Phase 1's fans come out just below the bob, at **(256, 485)**. The farthest point at the bottom. |

- A carved wooden case `#8A5E3A` (shadow `#5E3E24`) with brass trim, and gunmetal fittings with the lavender top plane on the roof edge, so it still reads as Null's robot.
- Tick marks on the face, no numbers. The pendulum bob is engraved (a little sunburst), never a plain disc with a dark middle.
- The game's hit circle is about 217 px from the center, so the clock fills most of the canvas.
- Match: `bosses/miniboss-rustfall-magnet-crane.png` (mini-boss size, ink and detail level).

**8. `bosses/miniboss-null-citadel-cuckoo-clock.png`**: base picture
- Tick, tock. The little door is shut. The pendulum hangs straight down.

**9. `bosses/miniboss-null-citadel-cuckoo-clock-cuckoo.png`**: CUCKOO!
- **Make it as an edit of #8**, so it lines up exactly.
- The little door is open, and a **silly wooden robot bird** pops out on a coiled spring, beak wide open, two surprised dot eyes (not ring eyes: the clock has the ring eye).
- **The bird stays inside the roof's outline.** Nothing reaches past the roof peak or past #8's sides.
- The pendulum, side doors and face stay exactly as in #8.
- This bird later joins the player as the Cuckoo Wingbot (#38), so give it the same carving and beak.

**Emperor Null (#10–14).** The final boss of the campaign, at the end of The Throne Room. "It's Emperor Null himself! Let's un-tidy this emperor!" Null's own body, seen from above. **Five pictures, one per phase.** Each phase borrows a trick from a world the player already saved, and he shouts it over the loudspeaker.

**Specs for all five:** 1024 × 1024 canvas · 448 × 448 on screen · ink **7 px** · top-down, faces DOWN · transparent.

**Who he is:** follow your portrait (`portraits/portrait-null-neutral.png`): the **faceted, gem-cut head** with the giant ring eye, the high collar, and the shoulder pads with circuit lines. Seen from above, his head becomes a big faceted dome in the middle of the picture. Then add the boss things: a gold crown a bit too big for him, a violet cape, and two long arms.

**The layout, the same in all five** (measured on your 1024 canvas, center = 512, 512):

| Part | Where | Why |
|---|---|---|
| The **faceted head-dome** with the giant ring eye | the middle, the eye on the canvas center (512, 512) | It's the face. Rings and spirals come out of here. |
| A **gold crown**, a bit too big for him | on top of the dome, upper middle (around y 300), with a violet diamond jewel | It's funny. |
| The **high collar and shoulder pads** | round the dome, like the portrait | So he's the same robot. |
| A **violet cape** | spreading out behind him at the top, its two corners on the side padding lines (**x 102 and x 922**) | **The farthest point, the same in all five.** |
| Two long **arms** | reaching down and out from the shoulders | Phase 1 fires from the hands, at **(215, 695)** and **(809, 695)**. |
| A **chin cannon** | low in the middle, its mouth at **(512, 786)** | Phase 1's aimed shots. |

- Gunmetal facets with lavender top planes (like the violet facets of the portrait), cape in deep violet `#5A3F9A` with a violet `#AF92EC` lining, crown in brass-gold `#D9A441` with a bright highlight. The jewel is a violet diamond, never pink, never round.
- Everything neat and perfectly symmetrical. Funny, never scary.
- The game's hit circle is about 343 px from the center, so the body fills most of the canvas.
- Match: `portraits/portrait-null-neutral.png` (his look), and `bosses/boss-rustfall-scrapjaw.png` with its `-attack` and `-damaged` poses (boss size, ink, and a set built as edits).

**10. `bosses/boss-null-citadel-emperor-null.png`**: phase 1, TIME TO TIDY UP! (a Rustfall nod)
- His left hand holds a **mop** (a cream string mop head), his right hand a **feather duster** (cream feathers). The mop head and duster sit on the gun spots (215, 695) and (809, 695).
- Chin cannon at (512, 786).

**11. `bosses/boss-null-citadel-emperor-null-snip.png`**: phase 2, SNIP SNIP! EVERYTHING INTO CUBES! (a Verdance nod)
- **Make it as an edit of #10.**
- Both hands hold **giant hedge clippers** instead, blades angled down and in. **The blade tips are at (306, 786) and (718, 786)**: phase 2 fires its fans from there.
- Little **cube-trimmed leaves** float round him: small green `#6CBF4A` cubes with a shady face, inked. They stay inside the cape's farthest point.
- Spirals of shots come from the center.

**12. `bosses/boss-null-citadel-emperor-null-helpers.png`**: phase 3, CALLING ALL HELPERS! (a Coral Deep nod)
- **Make it as an edit of #10.**
- A **big horseshoe magnet** on his front, low in the middle where the chin cannon was: red `#E8443A` with steel tips, and a few short teal `#3FD8C0` pull lines curving in toward it, kept close to it. **It pulls the player in.** The game draws no pull effect, so the magnet and its lines tell the kid.
- **Little hatches open all round his edge** (on the collar and shoulders), where his sea helpers come out. Two of them, at **(283, 741)** and **(741, 741)**, have short cannon barrels poking out: phase 3's aimed shots.
- His hands are empty, held up as if he's calling.
- Rings of shots come from the center.

**13. `bosses/boss-null-citadel-emperor-null-loud.png`**: phase 4, ATTENTION! ATTENTION! ATTENTION! (a Neon Bazaar nod)
- **Make it as an edit of #10.**
- His VERY loud speaker: a **big brass megaphone horn on a short pole**, held out in front of him, low in the middle, its wide mouth facing down at you. A cyan `#4FF3FF` neon line round the horn's rim.
- **Three curved sound rings** in front of the horn's mouth, white-violet and inked. **The blast pushes the player away.** The game draws no effect, so the rings tell the kid.
- The horn and rings stay above the bottom padding (y 922) and inside the farthest point.
- Rings and spirals of shots come from the center.

**14. `bosses/boss-null-citadel-emperor-null-glitch.png`**: phase 5, KZZT... TIDY... EVERYTHING... KZZT! (Frostline's crackly signal)
- **Make it as an edit of #10**, mop and duster back in his hands, hanging loose.
- **The crown has slipped sideways** (still inside the farthest point).
- A few **static stripes** across him: short horizontal bands of white and violet, inked, like a bad picture.
- **The chin cannon hangs lower on a boinging spring**, its mouth at **(512, 832)**: phase 5 fires its wide fan from there.
- His ring eye "flickers": a static stripe runs through it, so half of the ring looks dimmer.
- A few white four-pointed sparks. Silly, not scary.

**Batch 21 total: 7 files.**

---

## Batch 22: Null Citadel grounds and layers (6 files)

**Specs for the four grounds (#15–18):** 1024 × 1536 canvas · 768 × 1152 on screen · ink — (no outline width set; small painted marks are fine) · top-down · **solid** (no transparency). Tile top to bottom; the middle 40% (x 307–717) stays dark and calm.

**Specs for the two mid layers (#19–20):** 1024 × 1536 · 768 × 1152 on screen · ink **3 px** · top-down · **transparent**. Only the outer 20% on each side (x 0–205 and x 819–1024). The middle is fully see-through. Tile top to bottom.

Match for the grounds: `backgrounds/bg-foundry-far.png` and `backgrounds/bg-canyon-far.png` (painterly flat style, calm lane, how far edge detail reaches in). Match for the mid layers: `backgrounds/bg-foundry-mid.png` and `backgrounds/bg-rustfall-canyon.png` (the "edges only" build and 3 px ink).

**15. `backgrounds/bg-null-citadel-far.png`**: POLISHED HALLS ground (level 1)
- Long, shiny halls seen from above: **pale checker floor tiles** along both edges and a **long dark carpet** down the middle.
- Lane: the carpet `#1C1630`, never lighter, with a faint woven texture. It runs from about x 276 to x 748.
- **A thin gold trim line** `#D9A441` along each carpet edge (at about x 276 and x 748), just inside the mid layer.
- Edges: checker tiles in `#B8B2D0` and `#8F88AD`, with soft white polish streaks running top to bottom. The tile rows must line up at the seam.
- **This ground is also used alone:** behind the Null Citadel story scenes and NUL-1's ending, with a dark veil over it. So finish the outer 20% too, and give it strong light-against-dark contrast.

**16. `backgrounds/bg-null-citadel-conveyor-far.png`**: CONVEYOR WORKS ground (level 2)
- The sorting floor seen from above: **two conveyor belts down each side**, loaded with neat boxes, and a **dark metal walkway** down the middle. **No mid layer** on this level, so everything shows.
- Lane: dark metal plates `#221C30` with faint, low-contrast seams, never lighter.
- Belts `#3A3548` with roller lines across them, and **yellow-and-black hazard stripes** (`#F2C230` and ink) along their edges. The inner belt sits at about x 200–300 and x 724–824, the outer belt at about x 30–180 and x 844–994.
- **Boxes** `#C8A070` with tape lines, evenly spaced and perfectly lined up. **Keep them plain**: no eyes, no faces, no treads. The Belt Crawlers that ride across this ground must stand out.
- Space the boxes so the pattern repeats at the seam.

**17. `backgrounds/bg-null-citadel-clock-far.png`**: THE CLOCK TOWER ground (level 3)
- Looking down **through a glass floor at giant brass gears and coiled clock springs** along both edges. A **dark carpet bridge with brass rails** down the middle.
- Lane: the carpet `#1C1630`, never lighter, from about x 280 to x 744.
- **Brass rails** `#D9A441` along both sides of the bridge, at about x 276 and x 748, just inside the mid layer.
- Edges: gears in brass `#D9A441` / `#9A6A24` and springs, seen through glass, with a few long white glass glints. **Gear hubs are hex nuts or spokes**, never a dark hole with a light ring.
- The Cuckoo Clock fights over this ground. Keep the lane quiet.

**18. `backgrounds/bg-null-citadel-throne-far.png`**: THE THRONE ROOM ground (level 4)
- A grand hall seen from above: **pale marble with gold inlay squares** along the edges, and **the widest, darkest carpet of all** down the middle.
- Lane: carpet `#160F28`, the darkest in the Citadel, from about x 230 to x 794, with a gold `#D9A441` trim at both edges.
- Edges: marble `#ECE6F0` with soft grey veins `#C4BCD4`, gold inlay squares in neat rows.
- Emperor Null fights over this ground, and the game drops papers fluttering down over it. Keep the lane quiet.

**19. `backgrounds/bg-null-citadel-mid.png`**: Null Citadel middle layer (Polished Halls and The Throne Room)
- **Rows of polished pillars with violet velvet ropes** between them, hugging both edges, perfectly spaced.
- **Square pillars**, seen from above: a square capital with a beveled edge, pale stone `#B8B2D0` with a lighter top face and a thin gold band. (Our placeholder used round pillar tops. Light round discs read as bullets, and with a dark middle as eyes, so make them square.)
- Velvet ropes in deep violet `#5A3F9A` running from pillar to pillar along each edge, with a gentle sag and a little gold hook at each end.
- Space the pillars so the pattern divides 1536 evenly (for example one every 256 or 384 px), so it tiles.
- Nothing crosses the 20% line.

**20. `backgrounds/bg-null-citadel-clock-mid.png`**: THE CLOCK TOWER middle layer
- **Huge brass gear edges and clock hands** poking in from both sides.
- The gears' middles sit off the canvas edge, so only their toothed rims show, teeth pointing in. No hubs.
- Long clock hands (brass, with a dark ink edge) point in toward the middle and stop at the 20% line.
- Brass `#D9A441` / `#9A6A24` with a few bright glints. Nothing crosses the 20% line.

**Batch 22 total: 6 files.**

---

## Batch 23: Null Citadel props (14 files)

Specs, placement and rules: see **Props** in "How the game uses these pictures". Several of these are round things seen from above: check every one against "Nothing in the scenery may look like a ring eye".

### Polished Halls (and The Throne Room)

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 21 | `props/prop-null-citadel-cabinet.png` | A tall filing cabinet seen from above at a slight angle, its drawers in a neat row, **one drawer open** showing tidy paper folders. No treads, no eye: it must never look like the Cabinet Tank. | Steel `#8A8FA8` / `#5E6478`, paper `#F6F2E6`, brass handles `#D9A441` | `prop-foundry-barrels.png` |
| 22 | `props/prop-null-citadel-potted-cube.png` | A plant in a pot, trimmed into a **perfect cube** (a Verdance joke). The cube fills the pot, so no dark soil ring shows. | Leaves `#6CBF4A` / `#2F6A34`, pot violet `#5A3F9A` with a gold band | `prop-canyon-boulder.png` (volume) |
| 23 | `props/prop-null-citadel-sign-tidy.png` | A sign board with a **big check mark in a box**, drawn as a lit violet tube. The game adds the glow and the flicker. | Board `#2A2350` with a brass edge, tube `#AF92EC` with a white core | `prop-foundry-warning.png` (a thing on a post) |
| 24 | `props/prop-null-citadel-mop-bucket.png` | A **square** janitor's mop bucket on little wheels, with a wringer, and a mop standing in it perfectly straight. The cream mop head fills the opening: no dark water ring. | Bucket `#F2C230` / `#C89A20`, mop `#F6F2E6`, handle wood `#8A5E3A` | `prop-foundry-barrels.png` |
| 25 | `props/prop-null-citadel-water-cooler.png` | An office water cooler on a white stand, tipped toward us so you see the **ridged blue bottle's side**, not a round disc. A neat stack of paper cups on the side. No dark cap dot. | Bottle `#7AC8F0` with white shine, stand `#F4F1EA` / `#C8C0D8` | `prop-canyon-scaffold.png` (a tall thing seen at an angle) |

### Conveyor Works

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 26 | `props/prop-null-citadel-box.png` | A cardboard box with tape across it and a white label that just says **BOX** (one of only two bits of text in this order). No eyes, no treads: it must never look like a Belt Crawler. | Cardboard `#C8A070` / `#9A7A50`, tape `#E8D8B0`, label white | `prop-foundry-barrels.png` |
| 27 | `props/prop-null-citadel-robot-arm.png` | A yellow factory robot arm seen from above, bolted to a round base plate, its claw holding a box. Joints are plain hex bolts. It's machinery: no eye, no face. | Arm `#F2C230` / `#C89A20`, base `#5E6478`, box `#C8A070` | `prop-foundry-crane.png` |
| 28 | `props/prop-null-citadel-sign-arrow.png` | An arrow sign made of a lit violet tube on a dark board, **pointing DOWN** (along the belts, the way the boxes travel). The game adds the glow and the flicker, and never flips it. | Board `#2A2350`, tube `#AF92EC` with a white core | `prop-foundry-warning.png` |

### Cogs (Conveyor Works and The Clock Tower)

The game spins these round **the exact canvas center (256, 256)**. Make them perfectly round and centered, lit evenly with a light rim all round.

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 29 | `props/prop-null-citadel-cog.png` | A brass cog with chunky teeth (10–12) and a **hex nut** in the middle. No eye, no barrels: it must never look like the Cog Spinner. | Brass `#D9A441` / `#9A6A24`, nut steel `#8A8FA8` | `prop-rustfall-gear.png` |
| 30 | `props/prop-null-citadel-cog-big.png` | A **big** brass cog with five or six spokes and a bolt in the middle. It fills more of its canvas than #29. | Brass `#D9A441` / `#9A6A24`, bolt steel `#8A8FA8` | `prop-rustfall-gear.png` |

### The Clock Tower

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 31 | `props/prop-null-citadel-pendulum.png` | A brass pendulum lying in view: a big round weight in the middle (engraved with a little sunburst, never a plain disc with a dark middle) on a long rod running up to a small hinge. | Brass `#D9A441` / `#9A6A24`, rod `#8A8FA8` | `prop-rustfall-gear.png` |
| 32 | `props/prop-null-citadel-bell.png` | A big brass bell in a little wooden yoke, **tipped at an angle** so you see its flared side and the clapper peeking out under the rim. Never a round disc with a dark hole. | Brass `#D9A441` / `#9A6A24`, yoke `#8A5E3A` | `prop-canyon-drill.png` (a metal thing with volume) |

### The Throne Room

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 33 | `props/prop-null-citadel-banner.png` | A long violet banner hanging from a short gold pole, with a **gold crown stitched on it** and a pointed tail. | Banner `#5A3F9A` / `#AF92EC` edge, gold `#D9A441`, the jewel a violet diamond | `prop-storm-fence.png` (cloth and poles) |
| 34 | `props/prop-null-citadel-statue.png` | A little **statue of Emperor Null** on a square plinth, striking a grand pose, pointing at nothing in particular. Carved in warm marble, with a gold crown. **His eye is plain smooth stone**: no ring, no dark middle, no gunmetal. It's a statue, not a robot. | Marble `#EDE6DA` / `#C2B8A8`, crown `#D9A441` | `prop-rustfall-tower.png` (a tall thing seen from above) |

**Batch 23 total: 14 files.**

---

## Batch 24: Null Citadel shop parts (4 files)

**What the new parts do**, so the pictures tell the story:

| Part | Slot | Unlocked by | How it plays |
|---|---|---|---|
| **Brass Bell** | Shield Core | Polished Halls | "Ding! Bounces back faster than any other shield." Not the biggest, but the quickest to refill. |
| **Cog Cannon** | Nose Cannon | Conveyor Works | A fan of spinning cogs that each go right through two or three robots. Up to 7 cogs at full power. |
| **Cuckoo** | Wingbot | The Clock Tower | The Cuckoo Clock's bird, rescued and on your side. Hard-hitting shots straight ahead. "Cuckoo! Cuckoo!" |

| Part | Family color (plus one shadow tone) |
|---|---|
| Brass Bell | brass `#D9A441`, shadow `#9A6A24`, a violet `#AF92EC` ribbon bow, a cyan `#43EDFF` glowing edge |
| Cog Cannon | steel `#8A90A0`, shadow `#5E6472`, brass `#D9A441` cogs, a white-cyan muzzle glint |
| Cuckoo | carved wood `#9A6A3E`, shadow `#5A3A22`, a pale gold `#FFD277` beak, cyan `#43EDFF` eyes |

**35. `icons/icon-shield-brass-bell.png`**: 256 × 256 · 96 × 96 (104 in the shop, 64 on results) · ink **5 px** · 3/4 view · transparent
- The same **dome-on-a-riveted-base** shape as your Tin Dome and Hubcap icons, so it reads as a Shield Core. Here **the dome is a shiny brass bell**, its flared rim sitting on the base.
- A **violet ribbon bow** on the bell's top. A glowing cyan edge where the bell meets the base.
- **Little ring-ring lines** round it: two or three short curved strokes on each side. Never dots.
- Silhouette when locked: a bell on a base.
- Match: `icons/icon-shield-tin-dome.png` and `icons/icon-shield-hubcap.png`.

**36. `icons/icon-nose-cog-cannon.png`**: 256 × 256 · 96 × 96 (104 in the shop, 64 on results) · ink **5 px** · 3/4 view · transparent
- **Cog Cannon**: a chunky steel gun on a chunky block, barrel pointing up and to the right like your other Nose Cannon icons.
- A **round drum of brass cogs** sitting on top of the gun, teeth showing round its edge.
- **One brass cog loaded at the muzzle**, half poking out, with a white-cyan glint.
- Silhouette when locked: a barrel with a gear at its tip and a round drum on top.
- Match: `icons/icon-nose-bolt-driver.png`.

**37. `ships/mount-nose-cog-cannon.png`**: 256 × 256 · 40 × 40 (80 in the Hangar) · ink **13 px** · top-down, faces UP · transparent
- The Cog Cannon bolted on the nose, seen from above: a **short steel barrel pointing UP**, with a **little round drum of brass cogs** behind it (teeth showing round its edge).
- The **muzzle on the nose-tip line** (x 128, y ≈ 56–64), with a white-cyan glint.
- At higher power it fires up to seven cogs side by side. The game handles that; the mount stays one barrel.
- Keep it inside about x 65–190, y 45–200. Steel and brass, never hull amber.
- Match: `ships/mount-nose-bolt-driver.png`.

**38. `ships/wing-cuckoo.png`**: 256 × 256 · 48 × 48 on screen (104 as its shop icon) · ink **11 px** · top-down, faces UP · transparent
- **Cuckoo**: the little wooden robot bird from the Cuckoo Clock (#9), now on YOUR side.
- Seen from above, flying UP: **beak pointing up** (its shots leave from the beak), two little carved wings spread out (one pose, mid-flap), a short tail at the bottom with a glowing white-cyan nozzle in it.
- The same carving and beak as the bird in #9, but **two cyan eyes**: it's a friend now.
- Wood `#9A6A3E`, never hull amber. Left-right symmetric.
- Match: `ships/wing-buzz-drone.png` (Wingbot ink and shading).

**Batch 24 total: 4 files.**

---

## Batch 25: The ending: NUL-1 (2 files)

After the final fight, the pilot reads Emperor Null an old note from the mentor ("Tidy, but not too tidy"), and Null **reboots as NUL-1**, the little tidy-up robot he used to be. He talks normally now (no more capital letters), stands on the right of the story stage where Emperor Null stood, and comes back in the Far Rift and the true ending.

**Specs for both:** 1024 × 1024 · 320 × 320 in `ASSETS.md` (300 in the story frame) · ink **6 px** · 3/4 view · transparent.

**NUL-1 is Emperor Null's opposite.** Emperor Null is big, tall and faceted, with sharp corners and a fierce ring eye. NUL-1 is **small, round and soft**:
- A **round body** with a round head, no facets and no high collar. Paler than Null: light gunmetal `#8A7AA8` with a lavender `#C9BEE0` top plane.
- One **big curious eye**: a soft violet ring `#C59BF0` with a big white sparkle in it. Gentle, never fierce.
- A small smile line on his face plate.
- A **tiny feather duster** (cream feathers).
- **Emperor Null's crown, far too big for him**, slipping down over the top of his eye. It still shows most of the eye.
- He stands on the right, so turn him a little to the left, like Null's portrait. Keep him inside the round frame.

**39. `portraits/portrait-nul1-happy.png`**: happy
- Eye wide and bright, the sparkle big, a happy curve under the eye, the duster held up cheerfully.
- Match: `portraits/portrait-null-neutral.png` (ink, shading, and that he's the same robot) and `portraits/portrait-droid-happy.png` (a happy face).

**40. `portraits/portrait-nul1-worried.png`**: worried and sorry
- **Make it as an edit of #39**, same canvas.
- His eye looks down, the lid tilted sorry. He holds the duster shyly in both hands, close to his chest. The crown has slipped a little further over his eye.

**Batch 25 total: 2 files.**

---

# The secret world: the Junk Dimension

## Junk Dimension at a glance (Batches 26–30)

- **Mood:** silly, not spooky: a toy box tipped over in space. Everything Null ever "tidied away" ends up here.
- **Palette:** world accent gold `#F2C230` (soft gold `#FFD277`) on void purple `#170F2C` (the middle lane) to `#3B2860` (toward the edges), with purple swirls `#6A4AA8`. Socks and toys add teal `#3FB8A8`, orange `#F08A3A`, sky blue `#6AA8E8` and toy red `#D8553A` (an orange-red, never pink). Old leather `#8A5A32`, drawer wood `#9A6A3E` / `#5A3A22`, cushion cloth `#8A6AC8`.
- **Null's robots here** keep gunmetal, the lavender top plane and the ring eye, then **wear junk on top**: a sock, a boot, a wind-up key.
- **How you get there:** it's off the flight path on the galaxy map. It opens after the player finds 5 secrets.

| Level | Ground (far layer) | Mid layer | Props along the edges | The game adds |
|---|---|---|---|---|
| The Lost Sock Nebula | `bg-junk-dimension-far` | `bg-junk-dimension-mid` | sock, shoe, teapot, duck, bolt, blocks | drifting shadows, slow gold aurora curtains. Robots drift in from the sides. **Sir Lintsalot waits at the end.** |
| Secret: The Odd Sock Drawer | `bg-junk-dimension-drawer-far` | none | sock (three times as often), cushion, bolt, blocks | the shadows of more socks drifting overhead. Swarms of Dust Bunny Bots. |
| Secret: The Lost and Found | `bg-junk-dimension-far`, **tinted warm gold** | `bg-junk-dimension-mid`, tinted the same | duck, blocks, teapot, cushion, shoe, bolt | gold sunbeams, a one-minute clock |
| Secret: Topsy-Turvy Night | your `bg-rustfall-night-far` (nothing new) | none | sock, shoe, bolt, teapot, cushion (**tinted moonlit blue-violet**) | everything scrolls UP, robots sneak up from below |

---

## Batch 26: Junk Dimension robots (4 files)

All face **DOWN** unless they say otherwise.

**41. `enemies/enemy-junk-dimension-sock.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Sock Bot**: the basic Junk Dimension robot. It fires aimed single shots. It lost its other sock, and it's still looking.
- A little gunmetal robot **snug inside a striped odd sock**, like a sleeping bag: the sock's cuff at the top (the back), the toe at the bottom (the front).
- Its round gunmetal face **peeks out of the toe**, with the **ring eye**. Shots leave from about y 190, just under the eye.
- Stripes in teal `#3FB8A8`, orange `#F08A3A` and gold `#F2C230`. Never pink.
- Two stubby thruster arms poking out of the sock's sides.
- It crosses the screen a lot (as a flyer, and in sideways waves), so the game turns it often. The face at the toe shows the front.
- It must look different from the sock prop (#49): the prop is an empty, floppy sock with no robot and no face.
- Match: `enemies/enemy-rustfall-drone.png`.

**42. `enemies/enemy-junk-dimension-dust-bunny.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, any angle · transparent
- **Dust Bunny Bot**: it **never shoots**. It comes in big tumbling swarms, and it's easy scrap.
- A **fluffy grey ball of lint** `#A8A2B8` / `#7A7490`, with a **lumpy, tufty outline**. Never a smooth round disc.
- **Two antenna "ears"** on top, tipped with small gold `#F2C230` balls, and the **ring eye** in the middle, in a little gunmetal rim.
- **A robot, not an animal:** no animal face, no paws, no tail. The gunmetal antenna bases and the eye's rim show it's one of Null's.
- The game turns it as it crosses the screen, so light it evenly, with a light rim all round.
- Match: `enemies/enemy-rustfall-sawbot.png` (an evenly lit robot).

**43. `enemies/enemy-junk-dimension-windup.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces DOWN · transparent
- **Wind-Up Bot**: an old tin toy robot. It zig-zags about and fires little fans of three, until it needs winding again. Sometimes it drops a shield.
- A **boxy tin toy robot** seen from above, with a **big gold `#F2C230` wind-up key** sticking out of its back (the top of the canvas).
- Little claw hands out to both sides, an orange `#F08A3A` painted stripe across its body, rivets, a few toy-like dents.
- The **ring eye** on its face, toward the front. Shots leave from about y 352: put a little toy-cannon mouth there.
- Tin in gunmetal with the lavender top plane.
- Match: `enemies/enemy-rustfall-bunker.png` (size and ink).

**44. `enemies/enemy-junk-dimension-boot.png`**: 512 × 512 · 128 × 128 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Boot Tank**: big, slow and tough. It fires wide fans of four, and sometimes drops a power-up or a repair. Somewhere, its other boot is very sad.
- **One lonely old brown boot** `#8A5A32` (shadow `#5E3E24`), seen from above and rebuilt as a tank: **treads down both sides**, the **toe pointing down** at you.
- **Laces criss-cross** up the middle, and the two lace ends stick up at the top like antennas.
- A **gunmetal robot core** fills the boot's opening at the top, with the lavender top plane. No dark hole shows.
- The **ring eye on the toe cap**. Shots leave from about y 362: a small cannon slot just under the eye.
- It fills its canvas.
- It must look nothing like the shoe prop (#50): that's a low shoe with no treads, no core and no eye.
- Match: `enemies/enemy-rustfall-hauler.png`.

**Batch 26 total: 4 files.**

---

## Batch 27: Redraw: Sir Lintsalot (1 file)

**45. `enemies/enemy-secret-vacuum.png`** (redraw): 512 × 512 · 224 × 224 on screen · ink **7 px** · top-down, **faces DOWN** · transparent
- **Sir Lintsalot**: a giant round robot vacuum, Null's "tidy-up knight" and the boss of the Junk Dimension, at the end of The Lost Sock Nebula. He takes tidying VERY seriously.
- You drew him at 256 × 256 (brief 07). The game shows him **224 units across**, as big as a mini-boss, so he looks soft. Please **redraw him at 512 × 512**. Same character, same colors, same file name and folder (`enemies/`).
- **He faces DOWN** and is lit from the top-left. An older `ASSETS.md` said "any angle", but the game never turns bosses.
- He fights in three phases with this one picture: Tidy Up (his brushes fling shots), Super Suck (he pulls you in) and Bag Full (he blows you away). So give him a neutral, very determined look.

**The layout** (measured on your 512 canvas, center = 256, 256):

| Part | Where | Why |
|---|---|---|
| A **round body** with a bumper ring round its rim | centered on the canvas | It's him. |
| The **dial** | on his top edge, its top on the top padding line (y 51) | The farthest point at the top. Keep it from the old picture. |
| **One ring eye** | in the middle of his top, near the center (256, 256) | Rings and spirals of shots come out of the center. |
| Two **side brushes** | hubs at about **(100, 410)** and **(412, 410)**, each about 100 px across, poking out from under his lower-left and lower-right rim | His shots come from **(96, 439)** and **(416, 439)**, on the brushes. Their bristles touch the side and bottom padding lines: they're the farthest point at the bottom. |
| The **dust hole** | a **wide slot** across his front, centered at **(256, 393)**, about 120 px wide | Phase 2's aimed shots. In the old picture the dust hole is round and reads as a second eye, so make it a wide slot. |

- Brushes: three or four bristle tufts in a star, drawn mid-spin with curved motion arcs inside them.
- A small **feather-duster plume** next to the dial, like a knight's crest. It stays inside the padding.
- His dust bag zipped shut on his back (the top), between the dial and the rim.
- The game's hit circle is about 217 px from the center, so he fills most of the canvas.
- He's an original character: no logos, no real vacuum brand shapes.
- Match: your `enemies/enemy-secret-vacuum.png` (keep him the same character) and `bosses/miniboss-rustfall-magnet-crane.png` (mini-boss ink and detail).

**Batch 27 total: 1 file.**

---

## Batch 28: Junk Dimension grounds and layers (3 files)

**Specs for the two grounds (#46–47):** 1024 × 1536 · 768 × 1152 on screen · ink — · top-down · **solid**. Tile top to bottom; the middle 40% (x 307–717) stays dark and calm.

**Specs for the mid layer (#48):** 1024 × 1536 · 768 × 1152 on screen · ink **3 px** · top-down · **transparent**. Only the **outer 18%** on each side (x 0–184 and x 840–1024). The middle is fully see-through. Tile top to bottom.

Match: `backgrounds/bg-rustfall-night-far.png` (a dark, calm lane) and `backgrounds/bg-rustfall-canyon.png` (mid layer build).

**46. `backgrounds/bg-junk-dimension-far.png`**: THE VOID ground (The Lost Sock Nebula and The Lost and Found)
- **Deep purple space** seen from above, with **slow purple `#6A4AA8` and gold `#F2C230` swirls** toward both edges, **faint floating junk silhouettes** (socks, bolts, a shoe) very dim in the distance, and **tiny gold sparkles** drawn as four-point stars (never round dots).
- Lane: void `#170F2C`, never lighter, with only the faintest swirl. The edges brighten toward `#3B2860`.
- Put the brightest swirls at about 18–25% in from each side (x 184–256 and x 768–840), just inside the mid layer.
- **This ground is also used alone** behind the Junk Dimension story scenes, and **tinted warm gold** in The Lost and Found. So finish the outer edges too, and give it strong light-against-dark contrast.

**47. `backgrounds/bg-junk-dimension-drawer-far.png`**: THE ODD SOCK DRAWER ground (secret level)
- Looking down **into a giant wooden drawer**: long wooden boards with grain along both edges, dark side walls with a lit top edge, and a **dark purple felt lining** down the middle. **No mid layer** on this level.
- Lane: felt `#1E1434`, never lighter, with a soft felt texture.
- Boards `#9A6A3E` with grain lines running top to bottom, walls `#5A3A22`. **Wood knots are long oval streaks**, never round dark spots with a light rim.
- A few soft **fluff specks**: small, lumpy, cream-grey, never round blobs.
- Swarms of grey Dust Bunny Bots fly here. Keep the felt dark so they stand out.

**48. `backgrounds/bg-junk-dimension-mid.png`**: Junk Dimension middle layer (The Lost Sock Nebula and The Lost and Found)
- **Dim heaps of lost things** hugging both edges: crates, balls, books, hats, broken toys, odd socks.
- Shaded deep purple, with a **thin gold `#FFD277` rim of light on their inner side** (facing the middle).
- **Balls are striped or patterned**, never plain round discs, never pink.
- Nothing crosses the 18% line.

**Batch 28 total: 3 files.**

---

## Batch 29: Junk Dimension props (7 files)

Specs, placement and rules: see **Props** in "How the game uses these pictures". These float along the edges of every Junk Dimension level. In Topsy-Turvy Night the game tints them moonlit blue-violet, so give them strong ink and a clear light side.

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 49 | `props/prop-junk-dimension-sock.png` | An **odd sock** lying flat and floppy: stripes, a pale cuff, and a small frayed hole in the toe (a lumpy edge with darker teal inside, never a round dark hole). Empty: no robot, no face. | Teal `#3FB8A8`, orange `#F08A3A`, gold `#F2C230`, cuff `#F6F2E6` | `prop-storm-heap.png` (a soft thing lying flat) |
| 50 | `props/prop-junk-dimension-shoe.png` | **A single old brown shoe** seen from above, laces undone and flopping out. A cream insole shows in the opening (light inside). Low: no treads, no eye. | Leather `#8A5A32` / `#5E3E24`, insole `#E8D8B0` | `prop-canyon-boulder.png` (volume) |
| 51 | `props/prop-junk-dimension-teapot.png` | A teal **teapot with no lid**, a gold band, a spout and a handle, **tipped on its side** so its open top faces sideways and shows a cream glazed inside. Empty. Never a dark round opening. | Teal `#3FB8A8` / `#2C8478`, band `#F2C230`, glaze `#F6F2E6` | `prop-foundry-barrels.png` |
| 52 | `props/prop-junk-dimension-duck.png` | A bright yellow **rubber duck toy**, orange beak, one simple black dot eye with a white glint (a toy, never a ring eye). Floating along, happy as ever. | Duck `#FFD24A` / `#E0A82A`, beak `#F08A3A` | `prop-canyon-boulder.png` |
| 53 | `props/prop-junk-dimension-bolt.png` | **A big steel bolt that fits nothing**: a six-sided head (its flat top face lit, no hole) and a threaded shaft, lying at an angle. | Steel `#8A90A0` / `#5E6472`, a white glint | `prop-rustfall-pipes.png` (metal) |
| 54 | `props/prop-junk-dimension-blocks.png` | **Three wooden toy blocks** in a little heap, each showing one chunky white letter on top: **A, B and C** (the only other text in this order). | Orange-red `#D8553A`, sky blue `#6AA8E8`, gold `#F2C230`, letters white | `prop-foundry-barrels.png` (a small stack) |
| 55 | `props/prop-junk-dimension-cushion.png` | A **squashed couch cushion** with gold piping round its edge and four button dimples (little puckers with a small button, not dark holes). | Cloth `#8A6AC8` / `#62489A`, piping `#F2C230` | `prop-storm-heap.png` |

**Batch 29 total: 7 files.**

---

## Batch 30: Junk Dimension shop parts (2 files)

| Part | Slot | Unlocked by | How it plays |
|---|---|---|---|
| **Couch Cushion** | Shield Core | The Lost and Found (a secret) | "Big and squishy. Slow to fluff back up after a hit." Found down the back of the galaxy's sofa. |
| **Vac Pup** | Wingbot | The Lost Sock Nebula | Sir Lintsalot's little pup. It spins beside your ship and nibbles robots that touch it. "Good pup!" |

| Part | Family color (plus one shadow tone) |
|---|---|
| Couch Cushion | cloth `#8A6AC8`, shadow `#62489A`, gold piping `#F2C230`, a soft gold `#FFD277` shield glow |
| Vac Pup | teal `#3FB8A8`, shadow `#2C8478`, a cream `#F6F2E6` bumper, pale gold `#FFD277` ears, a cyan `#43EDFF` glass face |

**56. `icons/icon-shield-couch-cushion.png`**: 256 × 256 · 96 × 96 (104 in the shop, 64 on results) · ink **5 px** · 3/4 view · transparent
- A **big puffy couch cushion** sitting on the same riveted shield base as your Tin Dome and Hubcap (the cushion is the "dome").
- Gold piping round its edge, four button dimples, a soft squashed look.
- A **soft gold shield glow**, kept right at the outline.
- Silhouette when locked: a puffy pillow on a base. It must look different from the Brass Bell (#35), and from Bubble Wrap and the Umbrella (brief 10).
- Match: `icons/icon-shield-tin-dome.png`.

**57. `ships/wing-vac-pup.png`**: 256 × 256 · 48 × 48 on screen (104 as its shop icon) · ink **11 px** · top-down, **any angle** · transparent
- **Vac Pup**: a happy little robot-vacuum puppy. It flies beside your ship and **spins fast**, like the Saw Bot from brief 09, nibbling robots that touch it.
- **The game spins it about two and a half turns a second**, so make it **round and evenly lit**, with a light rim all round. (An older `ASSETS.md` said "faces UP". The game spins it.)
- A round vacuum body seen from above: a teal top with a **cream bumper ring** all round its rim, and a ring of little bristle tufts peeking out from under the bumper (they'll blur nicely as it spins).
- In the middle, a **cyan glass dome face** with two happy cyan eyes. No ring eye: it's on your side.
- **Two floppy pale gold ears** lying flat on its top, either side of the face.
- **Not amber.** An older `ASSETS.md` said "the hero's amber paint", but Wingbots never use the hull amber (rule 9).
- It's also its own shop icon, where it stands still. It should look cute at 104 units: a tiny, friendly Sir Lintsalot.
- Match: `ships/wing-buzz-drone.png` (Wingbot ink and shading) and your `enemies/enemy-secret-vacuum.png` (his pup).

**Batch 30 total: 2 files.**

---

# Supernova

## Supernova at a glance (Batch 31)

- **What it is:** the game's second round. After beating Emperor Null, a sparkly gold scene unlocks Supernova. With the gold switch on, every world plays again with tougher robots, gold elite leaders, an extra boss phase and lots more scrap. Beating Null again opens the Far Rift.
- **Everything is star-gold:** pale gold `#FFD277` (shadow `#D6AE5A`) with white sparkles and polished white `#F4F1EA`. **Never the hull amber** (rule 9). Stars are five-pointed; sparkles are four-pointed. Never round dots.
- **Three new parts** appear in the shop with a gold SUPERNOVA tag. They should look **clearly better than normal gear**: gold trim, little stars, a soft glow kept at the outline.
- The unlock scene, the switch and the gold map are drawn by the game. No art.

| Part | Slot | Unlocked by | How it plays |
|---|---|---|---|
| **Star Shower** | Nose Cannon | Supernova | "A whole fan of shooting stars. Make a wish!" Gold stars that each go through two robots: 3 at power 1, up to 8 at power 11. |
| **Star Halo** | Shield Core | Supernova | "A ring of starlight. It heals up super fast!" The quickest shield of all to refill. |
| **Twinkle** | Wingbot | Supernova | "A tiny star buddy." It fires a quick V of two gold sparkles. |

---

## Batch 31: The Supernova Hangar parts (4 files)

**58. `icons/icon-nose-star-shower.png`**: 256 × 256 · 96 × 96 (104 in the shop, 64 on results) · ink **5 px** · 3/4 view · transparent
- **Star Shower**: a gold gun on a polished white block with gold trim, barrel pointing up and to the right like your other Nose Cannon icons.
- The barrel opens into a **wide fan-shaped muzzle**, like a trumpet bell flattened into a fan.
- **Four or five little gold five-point stars** spilling out of it, with a few white sparkles.
- Clearly fancier than normal gear. Silhouette when locked: a barrel opening into a fan, with stars.
- Match: `icons/icon-nose-scatter-pipe.png` (a wide muzzle) and `icons/icon-nose-bolt-driver.png`.

**59. `ships/mount-nose-star-shower.png`**: 256 × 256 · 40 × 40 (80 in the Hangar) · ink **13 px** · top-down, faces UP · transparent
- Star Shower bolted on the nose, seen from above: a **short gold barrel pointing UP**, opening into a **wide fan-shaped muzzle** (about 100 px wide) on the nose-tip line (y ≈ 56–64), with a white-cyan glint inside it like every gun.
- A small five-point star on the barrel's back.
- It fires up to eight stars side by side. The game handles that; the mount stays one barrel.
- Keep it inside about x 65–190, y 45–200. Pale gold, never hull amber.
- Match: `ships/mount-nose-scatter-pipe.png`.

**60. `icons/icon-shield-halo.png`**: 256 × 256 · 96 × 96 (104 in the shop, 64 on results) · ink **5 px** · 3/4 view · transparent
- **Star Halo**: the riveted shield base with a small polished white dome generator on it, and **a glowing gold ring of light floating above it**, seen at the icon angle (so it's an oval).
- The ring glows gold with a white core. Glow kept tight.
- **Three or four little five-point stars** round the ring.
- Silhouette when locked: a base with a floating ring above it.
- Match: `icons/icon-shield-tin-dome.png`.

**61. `ships/wing-twinkle.png`**: 256 × 256 · 48 × 48 on screen (104 as its shop icon) · ink **11 px** · top-down, faces UP · transparent
- **Twinkle**: a tiny **five-point star robot**, one point straight up. Chubby, rounded points in pale gold with a white shine.
- **Two little cyan eyes** in the middle (friendly, never a ring eye) and a small smile.
- A **small twin barrel** on the top point: its V of two sparkles leaves from there.
- A glowing white-cyan nozzle at the bottom, between the two lower points.
- Left-right symmetric. It's also its own shop icon.
- Match: `ships/wing-buzz-drone.png`.

**Batch 31 total: 4 files.**

---

# World 7: the Far Rift

## Far Rift at a glance (Batches 32–37)

- **Supernova only.** A crackling tear in space past the Null Citadel. It opens when a pilot beats Emperor Null a second time, in Supernova.
- **Mood: spooky-silly, never scary.** Think a haunted-house ride made of tin foil, or a grumpy old telly. A 7-year-old should giggle, not hide.
- **Palette:** world accent rift blue-violet `#8897FF`. Void `#1A1238` (the calm middle), lighter violet `#3A2A6A` at the edges, crystal `#6A78E8` with pale faces `#C8D0FF`, white-hot cracks `#F4F0FF`, grey-lavender TV snow `#B8B0D0`, old wooden TV cabinets `#7A5A48` (light `#A88468`), TV screens `#2A2848`.
- **No pink anywhere.** Static is square specks and stripes, never round dots.
- **Robots** keep Null's gunmetal, the lavender top plane and the ring eye. The Far Rift's twist: **old TVs, aerials and dishes**, and a "bad signal" look (blocks slid sideways, scan lines). They listened to the signal too long.

| Level | Ground (far layer) | Mid layer | Props along the edges | The game adds |
|---|---|---|---|---|
| 1 The Tear | `bg-far-rift-far` | `bg-far-rift-mid` | crystal, shards, old TV, pixels, mini tear | TV-static specks and glitchy lines at the edges, a blue-violet aurora |
| 2 Channel Snow | `bg-far-rift-snow-far` | none | old TV (twice as often), dish, pixels, crystal | static, cloud shadows, a dark shade |
| 3 Buffer Zone | `bg-far-rift-buffer-far` | `bg-far-rift-mid` | loading ring, shards, pixels, crystal | static, a pale blue glow pulsing at the edges. **The Loading Wheel waits at the end.** |
| 4 The Signal | `bg-far-rift-signal-far` | `bg-far-rift-mid` | mini tear, dish, crystal, shards, old TV | static, flashes of lightning, a dark shade. **Static Prime waits at the end.** |

---

## Batch 32: Far Rift robots (7 files)

All face **DOWN** unless they say otherwise.

**62. `enemies/enemy-far-rift-blip.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Blip**: the basic Far Rift robot. It drifts down, then **skips sideways in one glitchy jump**. It fires single shots.
- A little robot whose **head is an old TV set** `#7A5A48`, with **one bent antenna**. The screen `#2A2848` shows the **ring eye** through soft static (square specks).
- A small gunmetal body with two stubby fins behind the TV (at the top), and a little nozzle at the front: shots leave from about y 190.
- It also crosses as a flyer, so the game turns it now and then. The antenna on top and the nozzle in front show the way.
- It must look different from Big Hum (#67): Blip is small, with one bent antenna and no knobs.
- Match: `enemies/enemy-rustfall-drone.png`.

**63. `enemies/enemy-far-rift-scrambler.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Scrambler**: a fast swooper that fires two shots as it passes.
- **The game swings it to face the way it flies**, so the front (the bottom) must be obvious.
- A robot made of **jumbled square pixel blocks**, gunmetal with lavender tops, arranged roughly in a **wedge pointing down**. A few rows are **slid sideways**, like a bad signal.
- The **ring eye** in the middle. Shots leave from about y 190, at the wedge's tip.
- **Every block touches another.** No loose floating blocks (they'd read as debris or shots), and no speed lines.
- Match: `enemies/enemy-rustfall-swooper.png`.

**64. `enemies/enemy-far-rift-rabbit-ears.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces DOWN · transparent
- **Rabbit Ears**: a squat ground tank crawling over the rift's crystal floor, like the base of an old TV aerial. Its turret turns to aim at you and fires fans of three.
- **Body only.** The turret (#65) is placed **exactly on the canvas center (256, 256)**. Keep a plain, round, dark turret socket about 210 px across there.
- Chunky treads down both sides, a squat boxy base with a wood-grain front panel `#7A5A48` and two little dials, gunmetal sides with the lavender top plane.
- The **ring eye** low on the body, between the socket and the front (around y 370).
- Match: `enemies/enemy-rustfall-crawler.png`.

**65. `enemies/enemy-far-rift-rabbit-ears-turret.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, any angle · transparent
- The Rabbit Ears turret. The game turns it to aim at the player.
- A **round gunmetal dome** with **two long rabbit-ear antennas in a V**, pointing back (up the canvas) like ears, their tips just inside the top padding.
- A **short barrel pointing DOWN** at the front, its tip on the bottom padding line (y ≈ 230): the shots come out just past there.
- Evenly lit dome, a light rim all the way around. **No ring eye**: the body has it.
- Match: `enemies/enemy-rustfall-crawler-turret.png`.

**66. `enemies/enemy-far-rift-echo.png`**: 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, any angle · transparent
- **Echo Bot**: a spinning satellite-dish robot. It throws back whatever it hears: little rings of three, spun round like a sprinkler.
- **The game spins it all the time**, so keep it round and evenly lit.
- A shallow gunmetal dish with faint, lighter grooves, and the **ring eye** in the middle on a short feed arm. The grooves stay faint so they never look like more eyes.
- **Three little cone emitters on the rim, pointing outward, at 3, 7 and 11 o'clock.** The game fires from there as it turns. (Our placeholder puts them somewhere else. Follow this brief.)
- Squint test: a disc with three nubs. Different from the Cog Spinner (gear teeth) and the dish prop (#82: tilted, on a rock, no eye).
- Match: `enemies/enemy-rustfall-sawbot.png` (an evenly lit spinning robot).

**67. `enemies/enemy-far-rift-hum.png`**: 512 × 512 · 128 × 128 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Big Hum**: a big chunky old TV set that hovers and hums. Tough; it fires wide fans of five, and pays out power-ups when scrapped.
- A boxy wooden TV cabinet `#7A5A48` / `#A88468` with a **curved screen full of fuzzy static** (square specks), the **ring eye peeking through** in the middle.
- **Two big knobs** at one side, **a little bent antenna** on top, two hover jets underneath at the sides (their glow blue-violet, kept inside the outline).
- A gunmetal frame round the screen, with the lavender top plane, so it reads as one of Null's robots.
- A speaker slot under the screen: shots leave from about y 395.
- It fills its canvas. It must look different from Static Prime: Big Hum has one antenna, knobs and jets; Static Prime has two long antennas and speaker grilles.
- Match: `enemies/enemy-rustfall-hauler.png`.

**68. `enemies/enemy-far-rift-spark-plug.png`**: 256 × 256 · 64 × 64 on screen · ink **8 px** · top-down, faces DOWN · transparent
- **Spark Plug**: a small, friendly-ish robot hugging a big glowing spark plug. It **never shoots**, and it **always drops a Spark shard** when scrapped. Static Prime keeps calling them in while its Spark shield is up, so kids learn "scrap the Spark Plugs!"
- A small round gunmetal robot with stubby arms wrapped round a **big spark plug**: a white ceramic body `#F4F1EA`, a steel hex nut, and a **glowing gold `#FFD277` tip** with a tiny white spark, pointing down. Glow kept tight.
- Its ring eye is **rounder and friendlier** than the others: a full round ring with a white sparkle, no frowning lid.
- The gold spark is the brightest thing on it. Kids should *want* to scrap it.
- Match: `enemies/enemy-rustfall-glint.png` (the gold shine of a "scrap me" robot).

**Batch 32 total: 7 files.**

---

## Batch 33: Far Rift bosses (5 files)

**69. `bosses/miniboss-far-rift-loading-wheel.png`**: 512 × 512 · 224 × 224 on screen · ink **7 px** · top-down, faces DOWN · transparent
- **Loading Wheel**, the mini-boss at the end of Buffer Zone. "It's still loading! Scrap it before it finishes!" Phase 1 fires spirals while it "loads", and aimed shots from two gun pods. Phase 2 ("Ninety-nine percent!") spins faster and rings out. One picture for both.
- A big round **"please wait" wheel**: a round gunmetal disc filling the canvas, reaching the padding all round, with **one big ring eye in the middle (256, 256)**. Spirals and rings come out of there.
- **8 glowing blocks round the rim**, getting brighter clockwise from dim violet `#3A2A6A` to white-hot `#F4F0FF`, like a loading sign. Draw them as **chunky rounded squares** (big pixels), about 60 px across, centered at **(323, 94), (418, 189), (418, 323), (323, 418), (189, 418), (94, 323), (94, 189) and (189, 94)**. Not round dots: round light blobs read as bullets.
- **Two gun pods** in the gaps at the lower left and lower right, at **(119, 393)** and **(393, 393)**: short barrels pointing down.
- Silly, not scary: an impatient, bored wheel.
- The game's hit circle is about 206 px from the center.
- It must look nothing like the loading-ring prop (#85): that's a flat, tilted ring of lights with no disc and no eye.
- Match: `bosses/miniboss-rustfall-magnet-crane.png`.

**Static Prime (#70–73).** The final boss of the whole game, at the end of The Signal. "Static Prime! The loudest thing in space. Cover your ears!" A **huge old TV-set robot** seen from above. It has been shouting "HELLO?" into space for ages, and nobody answered, so it turned its volume up and up. **Imposing but spooky-SILLY: a grumpy old telly, not a monster.** One picture per phase. Beating it is the true ending.

**Specs for all four:** 1024 × 1024 canvas · 448 × 448 on screen · ink **7 px** · top-down, faces DOWN · transparent.

**The layout, the same in all four** (measured on your 1024 canvas, center = 512, 512):

| Part | Where | Why |
|---|---|---|
| A **wide wooden TV cabinet** `#7A5A48` / `#A88468` | its sides on the side padding lines (**x 102 and x 922**) | **The farthest point, the same in all four.** |
| The **curved screen** with the giant **ring eye** glowing through it | the middle, the eye on the canvas center (512, 512) | Rings and spirals come out of here. |
| Two long **rabbit-ear antennas** in a V | on top, their tips at about y 130, a little below the top padding | Phase 2's sparks need room above the tips. |
| Two **speaker grilles** | either side of the screen, centered at **(238, 603)** and **(786, 603)** | The fans of static come from here (phases 1 and 4). |
| A **mouth-like speaker slot** | under the screen, at **(512, 832)** | Aimed shots (phase 1) and a fan (phase 4). |
| **Knobs** and little **hover jets** | knobs at the screen's corners, jets under the cabinet, above the bottom padding (y 922) | |

- **The speakers are grilles, not round holes.** Draw each as a round brass-rimmed panel filled with horizontal slats, like an old radio, with no dark middle. Round speaker cones with dark centers would read as two more ring eyes.
- Gunmetal trim with lavender top planes along the cabinet's top edge and round the screen, so it reads as a robot to shoot.
- The game's hit circle is about 389 px from the center, so the TV fills most of the canvas.
- Match: `bosses/boss-rustfall-scrapjaw.png` and its `-attack` and `-damaged` poses (boss size, ink, and a set built as edits).

**70. `bosses/boss-far-rift-static-prime-1.png`**: phase 1, "Tuning in"
- The screen full of **soft violet static** `#8897FF` on `#2A2848` (square specks and gentle scan lines), the ring eye glowing through it. Antennas straight, speaker grilles shut.

**71. `bosses/boss-far-rift-static-prime-2.png`**: phase 2, "Channel surfing"
- **Make it as an edit of #70.**
- The screen shows **colorful test-card bars**: white, yellow, cyan, green, blue and violet. No pink, no red. The ring eye stays in front of them.
- **The antenna tips spark**: small white-and-blue four-point sparks joined to the tips. They stay below the top padding (y 102).

**72. `bosses/boss-far-rift-static-prime-3.png`**: phase 3, "Full volume"
- **Make it as an edit of #70.**
- **The speaker grilles have swung open** like little doors, showing bright vibrating cones: pale brass with a light cap in the middle, never a dark hole.
- **Little sound rings** beside each speaker: two or three curved arcs, white-violet and inked. **Its noise pushes the player away.** The game draws no effect, so the rings tell the kid. They stay inside the cabinet's sides (x 102–922).
- **The cabinet is shaking**: a few short shake lines at its corners (inside the outline), and a dent or two in the wood.

**73. `bosses/boss-far-rift-static-prime-4.png`**: phase 4, "Spark shield"
- **Make it as an edit of #70.**
- The screen **almost white with static** `#F4F0FF`. The ring eye still shows through, as a darker violet ring.
- **Cracks of light at the cabinet's edges**: thin white zig-zags in the wood, inside the outline.
- **Don't draw a shield bubble.** The game draws a crackly violet bubble about 447 px from the center, round the whole TV, until a Spark Burst pops it.
- Keep the speakers and mouth slot where they were: this phase fires from (238, 603), (786, 603) and (512, 832).

**Batch 33 total: 5 files.**

---

## Batch 34: Far Rift grounds and layers (5 files)

**Specs for the four grounds (#74–77):** 1024 × 1536 · 768 × 1152 on screen · ink — · top-down · **solid**. Tile top to bottom; the middle 40% (x 307–717) stays dark and calm.

**Specs for the mid layer (#78):** 1024 × 1536 · 768 × 1152 on screen · ink **3 px** · top-down · **transparent**. Only the outer 20% on each side (x 0–205 and x 819–1024). The middle is fully see-through. Tile top to bottom.

Match: `backgrounds/bg-storm-far.png` and `backgrounds/bg-rustfall-night-far.png` (dark, calm lanes), and `backgrounds/bg-rustfall-canyon.png` (mid layer build).

**74. `backgrounds/bg-far-rift-far.png`**: THE TEAR ground (level 1)
- A **deep violet-blue void** seen from above, with **floating crystal shards** and **faint zig-zag cracks of light** along both edges, and a few tiny stars (four-pointed, never round dots).
- Lane: void `#1A1238`, never lighter. The edges lift toward `#3A2A6A`.
- Cracks in white-hot `#F4F0FF` with a blue-violet `#8897FF` glow kept tight. Put the brightest ones at about 20–27% in (x 205–276 and x 748–819), just inside the mid layer.
- **This ground is also used alone** behind the Far Rift story scenes, with a dark veil. So finish the outer 20% too, and give it strong light-against-dark contrast.
- Never pink round blobs.

**75. `backgrounds/bg-far-rift-snow-far.png`**: CHANNEL SNOW ground (level 2)
- The void covered in **pale TV snow** at both edges, with soft horizontal scan lines, fading to a darker, calm middle lane. **No mid layer** on this level.
- Snow `#B8B0D0` as **tiny square specks**, never round dots. Thick in the outer 25%, thinning out by 30%.
- Lane: `#1E1840`, never lighter, with only a few faint specks.
- The speckle must repeat at the seam.

**76. `backgrounds/bg-far-rift-buffer-far.png`**: BUFFER ZONE ground (level 3)
- A pale blue void that **"never finished loading"**: half-drawn crystal outlines (dotted lines), chunky blurry pixel blocks and broken "please wait" rings of square dots along the edges.
- Edges: pale blue `#9FB4E8` with lighter blocks `#C8D0FF`. Lane: darker blue-violet `#1E1A44`, never lighter.
- The rings of dots stay at the edges, tilted into ovals, and are made of separate squares. Never a smooth light ring round a dark middle.
- The Loading Wheel fights over this ground.

**77. `backgrounds/bg-far-rift-signal-far.png`**: THE SIGNAL ground (level 4)
- The heart of the rift: the **darkest violet** `#0E0A22`, with **bright white-hot zig-zag cracks** running down both edges and a blue-violet glow round them (kept tight).
- Put the main cracks at about 20–27% in from each side (x 205–276 and x 748–819), just inside the mid layer. Smaller cracks underneath, further out.
- Sparks as small four-point stars joined to the cracks.
- Lane: very dark, `#0E0A22`, never lighter. Static Prime fights over this ground.

**78. `backgrounds/bg-far-rift-mid.png`**: Far Rift middle layer (The Tear, Buffer Zone and The Signal)
- **Big jagged crystal shards and broken rock** floating along both edges, lit blue-violet.
- Crystals `#6A78E8` with pale faces `#C8D0FF` and white edges, rock in dark grey-violet `#3A3450`.
- Points stop at the 20% line. The middle is fully see-through.

**Batch 34 total: 5 files.**

---

## Batch 35: Far Rift props (7 files)

Specs, placement and rules: see **Props** in "How the game uses these pictures". Everything floats in space here, so props don't need ground under them.

| # | File | What it shows | Key colors | Match |
|---|---|---|---|---|
| 79 | `props/prop-far-rift-crystal.png` | A **tall glowing rift crystal** with a bright white core, sharp and angular, two small crystals at its foot. Glow kept tight. Used in all four levels. | Crystal `#6A78E8`, faces `#C8D0FF`, core `#F4F0FF` | `prop-canyon-crystals.png` |
| 80 | `props/prop-far-rift-shards.png` | A **cluster of 6–8 small crystal shards** floating close together, each one inked and angular, catching the light. No round bits. | `#6A78E8`, `#C8D0FF`, white glints | `prop-canyon-crystals.png` |
| 81 | `props/prop-far-rift-old-tv.png` | A **broken old TV set** drifting in space, tilted: a screen of static (square specks) with a crack across the glass, **one bent antenna**, a loose cable curling out the back. Silly, not spooky. **No eye, no gunmetal, no jets**: it's junk, not a Blip or Big Hum. | Cabinet `#7A5A48` / `#A88468`, screen `#2A2848` with `#B8B0D0` specks | `prop-rustfall-wreck.png` (a broken machine) |
| 82 | `props/prop-far-rift-dish.png` | A **small old satellite dish on a lumpy rock**, tilted so you see it at an angle (an oval, not a circle), its inside lit pale, a thin feed arm with a tiny light at its tip. No dark middle. | Dish `#C8D0FF` / `#8A90B0`, rock `#3A3450`, light `#F4F0FF` | `prop-storm-dish.png` |
| 83 | `props/prop-far-rift-pixels.png` | A **floating clump of big square "pixels"**, like a glitch made real: one inked clump with a few blocks slid sideways. | Blue `#6A78E8`, violet `#8897FF`, white `#F4F0FF` | `prop-canyon-crystals.png` |
| 84 | `props/prop-far-rift-mini-tear.png` | A **small zig-zag tear in space**, white-hot in the middle with blue-violet edges, and tiny four-point sparks joined to it. | Core `#F4F0FF`, edges `#8897FF`, a dark rim `#1A1238` | `prop-canyon-crystals.png` (glow kept tight) |
| 85 | `props/prop-far-rift-loading-ring.png` | Buffer Zone only: a **ring of 8 square "dots"** lying flat in space, tilted into an oval, half of them lit and half dim, like a "please wait" sign. Separate squares, never a smooth ring. No disc, no hub, no eye: it must not look like the Loading Wheel. | Lit `#C8D0FF` / white, dim `#3A2A6A` | `prop-canyon-crystals.png` |

**Batch 35 total: 7 files.**

---

## Batch 36: Far Rift story: Static Prime (3 files)

Static Prime talks in the Far Rift's story scenes, in CAPITALS and KZZT, until its static clears at the true ending. ("Can I stay? I know lots of songs. Good ones now.") It stands on the right of the stage, like the other baddies.

**Specs for all three:** 1024 × 1024 · 320 × 320 in `ASSETS.md` (300 in the story frame) · ink **6 px** · 3/4 view · transparent. Same canvas for all three. Turn him a little to the left, and keep him inside the round frame.

**86. `portraits/portrait-static-prime-neutral.png`**: neutral
- The giant old TV-set robot's face, matching the boss: the wooden cabinet, a screen of soft violet static with the big ring eye glowing through it, two rabbit-ear antennas, a slatted speaker grille at each side.
- **Loud and lonely, not scary.** A grumpy old telly that has waited a very long time.
- Match: `portraits/portrait-scrapjaw-neutral.png` and `portraits/portrait-null-neutral.png` (a big robot portrait: ink and shading).

**87. `portraits/portrait-static-prime-happy.png`**: happy (after the true ending)
- **Make it as an edit of #86.**
- **The static clears** to a bright, clean blue `#8897FF` screen showing a simple smiling face drawn in white light: two happy arcs for eyes and a big smile. The ring eye is gone: it's free now.
- Antennas perked up straight.

**88. `portraits/portrait-static-prime-worried.png`**: worried
- **Make it as an edit of #86.**
- **Wobbly static lines** across the screen, the ring eye smaller and looking down, **antennas drooping** to the sides.

**Batch 36 total: 3 files.**

---

## Batch 37: The true ending: the Rift Runner (4 files)

**The Rift Runner** is the true ending's reward: the one-of-a-kind legendary hull, free in the Hangar after beating Static Prime. "One of a kind. It flew through the Rift and back!" It's the toughest and zippiest ship in the game. At the true ending the game also gives the pilot the **Supernova Gold paint** and puts it on, so a kid will often see the Rift Runner in gold first.

**Specs for all four:** 512 × 512 · 96 × 96 on screen · ink **11 px** · top-down, faces UP · transparent. Look 1 is also its picture in the shop.

**The fixed points, the same in all four looks** (measured on your 512 canvas, like the sheet in `design/notes/feedback-08-hulls.png`):

| Point | Where |
|---|---|
| Nose tip | **(256, 51)**, on the top padding line |
| Nose cannon | centered at **(256, 85)**. Gun mounts bolt on here, and their muzzles poke a little past the tip. |
| Tail gun | centered at **(256, 373)** |
| Engine flame starts | **(256, 448)**: one round nozzle at the bottom center |
| Sticker spots | two flat, calm circles **85 px across**, centered at **(139, 320)** and **(373, 320)**, fully on the wings' top surface |

**The Rift Runner's face, kept in all four looks:** a **sleek arrowhead**; **wing tips that sweep FORWARD**; a **split tail** (two short tail prongs either side of the engine). Upgrades get added around these. They never replace them.

**Paint rules (the game repaints this hull):**
- The body is **amber enamel `#F6A436` plus one flat shadow tone**, as on your other hulls. The game recolors exactly those two. **At least half of the top surface stays amber** in every look, so the paint shows.
- The **star-gold trim is pale gold `#FFD277`**, as thin lines with ink on both sides. Keep it pale: its shadow no deeper than `#E3BE6E`. A deeper, stronger gold would get repainted with the enamel. With the gold paint on, the inked trim lines still show.
- Canopy in the same teal as your other hulls. White plates `#F4F1EA`. Rift crystals blue-violet `#8897FF` / `#C8D0FF`. None of these get painted.
- Each wing is at least 90 px deep round its sticker spot. Lines, plates, crystals and rivets stay out of the sticker circles.
- **Squint test:** you can tell look 1 from look 4, and the Rift Runner from the Scrapper, Dune Hopper and Tin Turtle at every look.

**89. `ships/hull-rift-runner-1.png`**: LOOK 1
- The sleek arrowhead, forward-swept wing tips and split tail, in amber, with a teal canopy and **one star-gold trim line** running from the nose down the spine.
- One round nozzle at the bottom center. Already cool at look 1.

**90. `ships/hull-rift-runner-2.png`**: LOOK 2
- Look 1, plus **small wingtip cannons** and a **pair of small side engines** beside the main nozzle (paint their mouths glowing white-cyan, inside the outline).
- **The gold trim now runs down both wings too**, along their front edges, in front of the sticker circles, never through them.

**91. `ships/hull-rift-runner-3.png`**: LOOK 3
- Look 2, with **longer, sharper wings** and tips.
- **Glowing blue-violet rift crystals set into the wings**, between the sticker spots and the wing tips. Glow kept tight.

**92. `ships/hull-rift-runner-4.png`**: LOOK 4 "Legend"
- Look 3, plus **polished white armor plates** on the nose and wing roots (big enough to see at 96 units), each edged with a thin gold trim line.
- **Three engines**: the main nozzle plus two bigger side engines.
- **Crystal wingtip lights.**
- The coolest ship in the whole game, and still a Rift Runner. Still at least half amber.
- Match: `ships/hull-scrapper-1.png` (ink, enamel, shadow tone and canopy) and `design/notes/feedback-08-hulls.png` (the fixed points).

**Batch 37 total: 4 files.**

---

## Decisions we made for you

Questions we found while writing this brief, already answered so you never have to stop and ask.

1. **One order, four parts, 92 files** (91 new, 1 redraw). Work part by part, in batch order. It's fine to send one part at a time. Send briefs 08–10 first.
2. **No sounds.** `ASSETS.md` lists songs for these worlds, but says sounds aren't for you.
3. **No elite robot pictures.** The game draws Supernova's elites from your normal pictures: a gold copy of the outline, 16% bigger, pulsing behind the robot, plus a light gold tint. Keep every robot's outline clean and solid.
4. **No extra Supernova boss pictures.** Each boss's extra phase is its last picture, tinted gold by the game. Static Prime has no extra phase.
5. **The Spark shield is drawn by the game.** Static Prime's phase 4 picture shows only the white screen and the cracks of light.
6. **No ending pictures, no new screens.** The ending and true ending use portraits over a ground (and the hangar). The Supernova unlock scene, the gold switch, the gold map and the credits are drawn by code.
7. **No planet redos.** Your Null Citadel, Junk Dimension and Far Rift planets still fit.
8. **Emperor Null follows your portrait.** On the boss, his head is the same faceted, gem-cut dome with the giant ring eye, the high collar and the shoulder pads, plus a gold crown a bit too big for him and a violet cape. An older `ASSETS.md` said "a sleek gunmetal dome": make it faceted, like the portrait.
9. **NUL-1 is Emperor Null's opposite.** Small, round, soft and paler, with a gentle violet eye and a big white sparkle, a smile, a tiny duster, and the crown far too big for him. Null is tall, faceted and fierce.
10. **Emperor Null's farthest point is the cape's two corners** (x 102 and x 922), the same in all five phases. Everything new (clippers, leaves, magnet, horn, sound rings, the slipped crown) stays inside.
11. **His "speaker on a pole" is held out in front of him**, low in the middle, its mouth facing down at you. From above, a raised pole wouldn't read.
12. **His phase 5 chin cannon hangs lower on a spring**, at (512, 832), where phase 5 fires from.
13. **Pull and push fights are told by your art.** Null's magnet and sound rings, and Static Prime's sound rings, show the kid what's happening. The game moves the player but draws no effect.
14. **One ring eye per robot.** Static Prime's speakers are slatted grilles, Sir Lintsalot's dust hole is a wide slot, the Cuckoo bird has dot eyes, and Echo Bot's dish grooves stay faint.
15. **Static Prime's farthest point is its cabinet sides** (x 102 and x 922). Its antennas stop a little below the top padding so phase 2's sparks fit.
16. **The Loading Wheel's 8 lights are rounded squares**, turned so none of them sits on the lower diagonals: the two gun pods sit in the gaps there. Round light dots would read as bullets.
17. **The Cog Spinner's barrels and Echo Bot's emitters are at 3, 7 and 11 o'clock**, where the game fires from as they spin. Our placeholders put them somewhere else.
18. **Turrets have no ring eye**, and the socket is on the exact canvas center. The Cabinet Tank's socket goes in the middle of the cabinet, not on "the top drawer" (an older `ASSETS.md`).
19. **No speed streaks on robots the game turns.** The Stapler's "speed streaks" become two short stripes painted on its lid. The Scrambler has none.
20. **The Belt Crawler always crosses sideways**, so it always shows on its side. Its treads, gunmetal face and ring eye make it a robot. The boxes on the belts and the BOX prop have none of these.
21. **The Vac Pup spins and isn't amber.** The game spins it like the Saw Bot, so it's round and evenly lit ("any angle", not "faces UP"). It's teal, cream and pale gold, not "the hero's amber paint" (rule 9).
22. **Sir Lintsalot is redrawn at 512, facing DOWN**, not "any angle": the game never turns bosses. Same character, same file name.
23. **The Cuckoo bird stays inside the clock's outline**, and the pendulum bob is the clock's farthest point at the bottom. The shots come out just below the bob.
24. **Text: only two exceptions.** "BOX" on the box prop, and A, B and C on the toy blocks. Clock faces have tick marks, test cards have plain bars, signs show shapes.
25. **Props never look like robots or ring eyes.** The mop bucket is square, the teapot is tipped with a light inside, the shoe shows its insole, the bell and the dish are tilted, the pendulum bob is engraved, the pillars are square, the statue's eye is plain stone, the old TV has no eye.
26. **Cog props spin round their exact canvas center.** Draw them perfectly round, centered and evenly lit.
27. **Signs are drawn lit.** The game adds the violet or brass glow and the flicker. The Citadel arrow sign points DOWN, along the belts.
28. **The Citadel mid layer has square pillars.** Round light pillar tops read as bullets, and as eyes with a dark middle.
29. **Ground features sit just inside the mid layers:** 20–27% in from each side in the Citadel and the Far Rift, 18–25% in the Junk Dimension.
30. **Grounds used alone** need finished edges and strong contrast: Polished Halls (story and the ending), The Void (story, and tinted warm gold in The Lost and Found), The Tear (story).
31. **The Far Rift is spooky-silly.** Static is square specks and stripes, test-card bars have no pink, and every TV is grumpy or silly, never creepy.
32. **Star-gold is pale gold `#FFD277`**, never amber. Brass `#D9A441` is for Citadel things and the Cog Cannon's cogs only.
33. **Shields keep their family.** The Brass Bell, the Couch Cushion and the Star Halo all sit on the riveted shield base: the bell and the cushion are the dome, the halo floats above a small dome.
34. **The Rift Runner is painted by the game.** Amber plus one shadow tone, at least half the top surface amber, the gold trim pale and inked so it still shows when the whole ship is gold. No paint guide needed.
35. **Portraits are shown at 300 units in a round frame** (an older `ASSETS.md` says 320). Keep NUL-1 and Static Prime inside the circle, turned a little to the left.

---

## Before you send

- [ ] **92 files**: 40 Null Citadel, 17 Junk Dimension (16 new and the Lintsalot redraw), 4 Supernova, 31 Far Rift (including the 4 Rift Runner looks). Tick them off in the checklist below.
- [ ] **Filenames exact:** all lowercase, hyphens, `.png`, exactly the name after the last `/` in the checklist (for example `enemy-null-citadel-tidy.png`). No `-final`, no `(1)`, no spaces, no extra words. The Lintsalot redraw keeps its old name, `enemy-secret-vacuum.png`.
- [ ] **Sizes:** the canvas exactly as listed. Square sprites may be 1024 × 1024 instead (then multiply every px number in this brief by 1024 ÷ the listed width). Each set's pictures all at the same size. Grounds and mid layers exactly 1024 × 1536.
- [ ] **Transparency:** real alpha wherever Alpha says "yes", with all four corners fully see-through. No checkerboard, no white fringe or halo. The 10 grounds have no transparency at all.
- [ ] **Padding:** about 10% empty on every side of each sprite, and the object reaches it on its longest side. In each boss set, the farthest point is the same in every picture (the clock's roof and pendulum, Null's cape corners, Static Prime's cabinet sides).
- [ ] **Facing:** robots and bosses face DOWN. "Any angle" pictures (the two turrets, the Cog Spinner, Echo Bot, the Dust Bunny Bot and the Vac Pup) are round and evenly lit. Mounts, the other Wingbots and the Rift Runner face UP. Shop icons and portraits are 3/4 view.
- [ ] **Fixed spots:** turret sockets on the center, boss gun spots as listed, cog props centered, the spinners' barrels at 3, 7 and 11 o'clock, mount muzzles on the nose-tip line (y ≈ 64), the Rift Runner's five fixed points in all four looks.
- [ ] **Light from the top-left**, no cast shadows, glows kept tight.
- [ ] **Ink** at the width listed for each file, in `#211A2B`, as the outermost edge.
- [ ] **Colors:** robots gunmetal + lavender top plane + **one** ring eye. Player gear never amber, never Null's colors. Props never ring eyes or Null's colors. **Pink nowhere in this order.** Static as square specks.
- [ ] **Tiling:** the 10 grounds and 4 mid layers repeat top to bottom with no seam (stack two copies to check). The middle 40% stays calm. Mid layers stay inside their outer 20% (18% in the Junk Dimension).
- [ ] **Squint test:** every robot, shop icon and Wingbot reads as a solid black shape at game size. The Belt Crawler doesn't look like a box, Big Hum doesn't look like Blip or Static Prime, the Rift Runner doesn't look like any other hull.
- [ ] **No text** except "BOX" and the A, B, C on the toy blocks.
- [ ] **Original and kid-friendly:** no famous look-alikes, no brands, only Null's robots and Static Prime as enemies, nothing scary.
- [ ] **One file per picture.** No sprite sheets as the delivery.

**How to package it:**
1. One ZIP per part: `spark-runners-art-11-null-citadel.zip`, `spark-runners-art-11-junk-dimension.zip` (with the Lintsalot redraw), `spark-runners-art-11-supernova.zip`, `spark-runners-art-11-far-rift.zip` (with the Rift Runner). All PNGs at the top level of each ZIP, **no folders inside**. Our prep script reads each file name and finds the right folder by itself. It skips anything inside a folder.
2. With each ZIP, one preview PDF (or PNG contact sheets) showing each batch at game size on a dark background, next to the reference picture it matches. Please include:
   - the robots as solid black silhouettes, next to the Rustfall robots, and the Belt Crawler next to the BOX prop,
   - each boss set side by side on the same grid, with the gun spots marked, and Emperor Null's five phases stacked so we can see the cape corners line up,
   - each ground with its mid layer on top, as two stacked copies (so we can see the seam), plus The Void tinted warm gold,
   - each shop icon at 104 and at 64, and as a dark silhouette, and the Vac Pup turned to three different angles,
   - NUL-1 next to your Emperor Null portrait, and the three Static Prime portraits side by side,
   - the four Rift Runner looks with the fixed points drawn on, once in amber and once recolored blue, plus Sir Lintsalot old and new side by side.
3. If one reply can't hold a whole part, send its batches in order, each as `spark-runners-art-11-batch-N.zip`, with the same rules.

---

## Checklist: every file in this order

| # | ☐ | Part | File | Canvas | On screen | Ink | View | Alpha | Batch |
|---|---|---|---|---|---|---|---|---|---|
| 1 | ☐ | Null Citadel | `enemies/enemy-null-citadel-tidy.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | 20 |
| 2 | ☐ | Null Citadel | `enemies/enemy-null-citadel-stapler.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | 20 |
| 3 | ☐ | Null Citadel | `enemies/enemy-null-citadel-cabinet.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | 20 |
| 4 | ☐ | Null Citadel | `enemies/enemy-null-citadel-cabinet-turret.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | 20 |
| 5 | ☐ | Null Citadel | `enemies/enemy-null-citadel-cog.png` | 512×512 | 96×96 | 11 px | top-down, any angle | yes | 20 |
| 6 | ☐ | Null Citadel | `enemies/enemy-null-citadel-crawler.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | 20 |
| 7 | ☐ | Null Citadel | `enemies/enemy-null-citadel-alarm.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | 20 |
| 8 | ☐ | Null Citadel | `bosses/miniboss-null-citadel-cuckoo-clock.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | 21 |
| 9 | ☐ | Null Citadel | `bosses/miniboss-null-citadel-cuckoo-clock-cuckoo.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | 21 |
| 10 | ☐ | Null Citadel | `bosses/boss-null-citadel-emperor-null.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 21 |
| 11 | ☐ | Null Citadel | `bosses/boss-null-citadel-emperor-null-snip.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 21 |
| 12 | ☐ | Null Citadel | `bosses/boss-null-citadel-emperor-null-helpers.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 21 |
| 13 | ☐ | Null Citadel | `bosses/boss-null-citadel-emperor-null-loud.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 21 |
| 14 | ☐ | Null Citadel | `bosses/boss-null-citadel-emperor-null-glitch.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 21 |
| 15 | ☐ | Null Citadel | `backgrounds/bg-null-citadel-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 22 |
| 16 | ☐ | Null Citadel | `backgrounds/bg-null-citadel-conveyor-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 22 |
| 17 | ☐ | Null Citadel | `backgrounds/bg-null-citadel-clock-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 22 |
| 18 | ☐ | Null Citadel | `backgrounds/bg-null-citadel-throne-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 22 |
| 19 | ☐ | Null Citadel | `backgrounds/bg-null-citadel-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | 22 |
| 20 | ☐ | Null Citadel | `backgrounds/bg-null-citadel-clock-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | 22 |
| 21 | ☐ | Null Citadel | `props/prop-null-citadel-cabinet.png` | 512×512 | 192×192 | 5 px | top-down | yes | 23 |
| 22 | ☐ | Null Citadel | `props/prop-null-citadel-potted-cube.png` | 512×512 | 192×192 | 5 px | top-down | yes | 23 |
| 23 | ☐ | Null Citadel | `props/prop-null-citadel-sign-tidy.png` | 512×512 | 192×192 | 5 px | top-down | yes | 23 |
| 24 | ☐ | Null Citadel | `props/prop-null-citadel-mop-bucket.png` | 512×512 | 192×192 | 5 px | top-down | yes | 23 |
| 25 | ☐ | Null Citadel | `props/prop-null-citadel-water-cooler.png` | 512×512 | 192×192 | 5 px | top-down | yes | 23 |
| 26 | ☐ | Null Citadel | `props/prop-null-citadel-box.png` | 512×512 | 192×192 | 5 px | top-down | yes | 23 |
| 27 | ☐ | Null Citadel | `props/prop-null-citadel-robot-arm.png` | 512×512 | 192×192 | 5 px | top-down | yes | 23 |
| 28 | ☐ | Null Citadel | `props/prop-null-citadel-sign-arrow.png` | 512×512 | 192×192 | 5 px | top-down | yes | 23 |
| 29 | ☐ | Null Citadel | `props/prop-null-citadel-cog.png` | 512×512 | 192×192 | 5 px | top-down | yes | 23 |
| 30 | ☐ | Null Citadel | `props/prop-null-citadel-cog-big.png` | 512×512 | 192×192 | 5 px | top-down | yes | 23 |
| 31 | ☐ | Null Citadel | `props/prop-null-citadel-pendulum.png` | 512×512 | 192×192 | 5 px | top-down | yes | 23 |
| 32 | ☐ | Null Citadel | `props/prop-null-citadel-bell.png` | 512×512 | 192×192 | 5 px | top-down | yes | 23 |
| 33 | ☐ | Null Citadel | `props/prop-null-citadel-banner.png` | 512×512 | 192×192 | 5 px | top-down | yes | 23 |
| 34 | ☐ | Null Citadel | `props/prop-null-citadel-statue.png` | 512×512 | 192×192 | 5 px | top-down | yes | 23 |
| 35 | ☐ | Null Citadel | `icons/icon-shield-brass-bell.png` | 256×256 | 96×96 (104 in the shop) | 5 px | 3/4 view | yes | 24 |
| 36 | ☐ | Null Citadel | `icons/icon-nose-cog-cannon.png` | 256×256 | 96×96 (104 in the shop) | 5 px | 3/4 view | yes | 24 |
| 37 | ☐ | Null Citadel | `ships/mount-nose-cog-cannon.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | 24 |
| 38 | ☐ | Null Citadel | `ships/wing-cuckoo.png` | 256×256 | 48×48 (104 as icon) | 11 px | top-down, faces UP | yes | 24 |
| 39 | ☐ | Null Citadel | `portraits/portrait-nul1-happy.png` | 1024×1024 | 320×320 (300 in the frame) | 6 px | 3/4 view | yes | 25 |
| 40 | ☐ | Null Citadel | `portraits/portrait-nul1-worried.png` | 1024×1024 | 320×320 (300 in the frame) | 6 px | 3/4 view | yes | 25 |
| 41 | ☐ | Junk Dimension | `enemies/enemy-junk-dimension-sock.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | 26 |
| 42 | ☐ | Junk Dimension | `enemies/enemy-junk-dimension-dust-bunny.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | 26 |
| 43 | ☐ | Junk Dimension | `enemies/enemy-junk-dimension-windup.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | 26 |
| 44 | ☐ | Junk Dimension | `enemies/enemy-junk-dimension-boot.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | 26 |
| 45 | ☐ | Junk Dimension | `enemies/enemy-secret-vacuum.png` (redraw) | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | 27 |
| 46 | ☐ | Junk Dimension | `backgrounds/bg-junk-dimension-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 28 |
| 47 | ☐ | Junk Dimension | `backgrounds/bg-junk-dimension-drawer-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 28 |
| 48 | ☐ | Junk Dimension | `backgrounds/bg-junk-dimension-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | 28 |
| 49 | ☐ | Junk Dimension | `props/prop-junk-dimension-sock.png` | 512×512 | 192×192 | 5 px | top-down | yes | 29 |
| 50 | ☐ | Junk Dimension | `props/prop-junk-dimension-shoe.png` | 512×512 | 192×192 | 5 px | top-down | yes | 29 |
| 51 | ☐ | Junk Dimension | `props/prop-junk-dimension-teapot.png` | 512×512 | 192×192 | 5 px | top-down | yes | 29 |
| 52 | ☐ | Junk Dimension | `props/prop-junk-dimension-duck.png` | 512×512 | 192×192 | 5 px | top-down | yes | 29 |
| 53 | ☐ | Junk Dimension | `props/prop-junk-dimension-bolt.png` | 512×512 | 192×192 | 5 px | top-down | yes | 29 |
| 54 | ☐ | Junk Dimension | `props/prop-junk-dimension-blocks.png` | 512×512 | 192×192 | 5 px | top-down | yes | 29 |
| 55 | ☐ | Junk Dimension | `props/prop-junk-dimension-cushion.png` | 512×512 | 192×192 | 5 px | top-down | yes | 29 |
| 56 | ☐ | Junk Dimension | `icons/icon-shield-couch-cushion.png` | 256×256 | 96×96 (104 in the shop) | 5 px | 3/4 view | yes | 30 |
| 57 | ☐ | Junk Dimension | `ships/wing-vac-pup.png` | 256×256 | 48×48 (104 as icon) | 11 px | top-down, any angle | yes | 30 |
| 58 | ☐ | Supernova | `icons/icon-nose-star-shower.png` | 256×256 | 96×96 (104 in the shop) | 5 px | 3/4 view | yes | 31 |
| 59 | ☐ | Supernova | `ships/mount-nose-star-shower.png` | 256×256 | 40×40 | 13 px | top-down, faces UP | yes | 31 |
| 60 | ☐ | Supernova | `icons/icon-shield-halo.png` | 256×256 | 96×96 (104 in the shop) | 5 px | 3/4 view | yes | 31 |
| 61 | ☐ | Supernova | `ships/wing-twinkle.png` | 256×256 | 48×48 (104 as icon) | 11 px | top-down, faces UP | yes | 31 |
| 62 | ☐ | Far Rift | `enemies/enemy-far-rift-blip.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | 32 |
| 63 | ☐ | Far Rift | `enemies/enemy-far-rift-scrambler.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | 32 |
| 64 | ☐ | Far Rift | `enemies/enemy-far-rift-rabbit-ears.png` | 512×512 | 96×96 | 11 px | top-down, faces DOWN | yes | 32 |
| 65 | ☐ | Far Rift | `enemies/enemy-far-rift-rabbit-ears-turret.png` | 256×256 | 64×64 | 8 px | top-down, any angle | yes | 32 |
| 66 | ☐ | Far Rift | `enemies/enemy-far-rift-echo.png` | 512×512 | 96×96 | 11 px | top-down, any angle | yes | 32 |
| 67 | ☐ | Far Rift | `enemies/enemy-far-rift-hum.png` | 512×512 | 128×128 | 8 px | top-down, faces DOWN | yes | 32 |
| 68 | ☐ | Far Rift | `enemies/enemy-far-rift-spark-plug.png` | 256×256 | 64×64 | 8 px | top-down, faces DOWN | yes | 32 |
| 69 | ☐ | Far Rift | `bosses/miniboss-far-rift-loading-wheel.png` | 512×512 | 224×224 | 7 px | top-down, faces DOWN | yes | 33 |
| 70 | ☐ | Far Rift | `bosses/boss-far-rift-static-prime-1.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 33 |
| 71 | ☐ | Far Rift | `bosses/boss-far-rift-static-prime-2.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 33 |
| 72 | ☐ | Far Rift | `bosses/boss-far-rift-static-prime-3.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 33 |
| 73 | ☐ | Far Rift | `bosses/boss-far-rift-static-prime-4.png` | 1024×1024 | 448×448 | 7 px | top-down, faces DOWN | yes | 33 |
| 74 | ☐ | Far Rift | `backgrounds/bg-far-rift-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 34 |
| 75 | ☐ | Far Rift | `backgrounds/bg-far-rift-snow-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 34 |
| 76 | ☐ | Far Rift | `backgrounds/bg-far-rift-buffer-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 34 |
| 77 | ☐ | Far Rift | `backgrounds/bg-far-rift-signal-far.png` | 1024×1536 | 768×1152 | — | top-down | **solid** | 34 |
| 78 | ☐ | Far Rift | `backgrounds/bg-far-rift-mid.png` | 1024×1536 | 768×1152 | 3 px | top-down | yes | 34 |
| 79 | ☐ | Far Rift | `props/prop-far-rift-crystal.png` | 512×512 | 192×192 | 5 px | top-down | yes | 35 |
| 80 | ☐ | Far Rift | `props/prop-far-rift-shards.png` | 512×512 | 192×192 | 5 px | top-down | yes | 35 |
| 81 | ☐ | Far Rift | `props/prop-far-rift-old-tv.png` | 512×512 | 192×192 | 5 px | top-down | yes | 35 |
| 82 | ☐ | Far Rift | `props/prop-far-rift-dish.png` | 512×512 | 192×192 | 5 px | top-down | yes | 35 |
| 83 | ☐ | Far Rift | `props/prop-far-rift-pixels.png` | 512×512 | 192×192 | 5 px | top-down | yes | 35 |
| 84 | ☐ | Far Rift | `props/prop-far-rift-mini-tear.png` | 512×512 | 192×192 | 5 px | top-down | yes | 35 |
| 85 | ☐ | Far Rift | `props/prop-far-rift-loading-ring.png` | 512×512 | 192×192 | 5 px | top-down | yes | 35 |
| 86 | ☐ | Far Rift | `portraits/portrait-static-prime-neutral.png` | 1024×1024 | 320×320 (300 in the frame) | 6 px | 3/4 view | yes | 36 |
| 87 | ☐ | Far Rift | `portraits/portrait-static-prime-happy.png` | 1024×1024 | 320×320 (300 in the frame) | 6 px | 3/4 view | yes | 36 |
| 88 | ☐ | Far Rift | `portraits/portrait-static-prime-worried.png` | 1024×1024 | 320×320 (300 in the frame) | 6 px | 3/4 view | yes | 36 |
| 89 | ☐ | Far Rift | `ships/hull-rift-runner-1.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 37 |
| 90 | ☐ | Far Rift | `ships/hull-rift-runner-2.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 37 |
| 91 | ☐ | Far Rift | `ships/hull-rift-runner-3.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 37 |
| 92 | ☐ | Far Rift | `ships/hull-rift-runner-4.png` | 512×512 | 96×96 | 11 px | top-down, faces UP | yes | 37 |

**Totals:** Null Citadel: 40. Junk Dimension: 17 (16 new and the Lintsalot redraw). Supernova: 4. Far Rift: 31 (including the 4 Rift Runner looks). **All together: 92.** Still owed from briefs 08–10: 174.

**This is the last brief.** With it, every picture in the game has an order; from here on we'll only send reviews and fixes.
