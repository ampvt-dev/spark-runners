# Art brief 05: ships that level up, and a new look for every level

**Thank you for the M3 art!** The cockpit, the story portraits, Scrapjaw, the Tin Turtle, the slot and shop icons, the hangar and the background layers are all in the game now. The cockpit looks great on the iPad.

After playing, the kids had two wishes:

1. **"The upgrades don't look cool."** Today a better ship looks like the same ship with more patches: "scrap bubbles". A ship should look **more high-tech the more it's upgraded**.
2. **"Every level looks the same."** All four levels used the same sandy ground. Each level should feel like **a different place**.

The game already does both with code-drawn placeholders, so you can see the idea and drop in art in any order. Names, sizes and canvases are in [ASSETS.md](../ASSETS.md) (Priority 1 and 2). Run every file past the "Rules for every picture" section at the top.

## 1. Ships get cooler as they're upgraded

Every hull now has **4 looks**. The look depends on how much scrap you've spent on parts: buy better parts and the ship changes, with a little celebration in the Hangar.

| Look | Name | What changes |
|---|---|---|
| 1 | **Junk** | Patched and taped, one engine. Today's starter ship. |
| 2 | **Fixed up** | Clean armor plates over the patches, small wingtip cannons, a second engine. The outline gets a little wider. |
| 3 | **High-tech** | Sleek new panels, glowing cyan energy lines, swept fins, bigger twin engines. The outline gets longer and sharper. |
| 4 | **Hero** | Polished white-and-amber armor, glowing power cores, longer wings with tip lights, three engines. |

**The big rule: the outline must change, not just the paint.** A kid should be able to tell look 1 from look 4 from across the room. Longer nose, wider wings, more engines, fins.

Also:
- **Same canvas and same center for all 4 looks** of a hull. The game swaps the picture in place.
- **No engine flames in the ship pictures.** The game adds the flame in the color of your Power Core, and makes it bigger as the look goes up. It also adds a glow and an engine sparkle trail at looks 3 and 4.
- **Leave the nose and tail plain.** The guns you buy are now separate pictures bolted on top (see below).

What we need:
- `hull-scrapper-2` and `-3`: **redo.** Today they're too close to look 1.
- `hull-scrapper-4`: new.
- `hull-tin-turtle-4`: new. Please check that Tin Turtle 2 and 3 follow the ladder above.
- `hull-dune-hopper-1` to `-4`: new. A slim, long sand-skimmer with thin swept wings.

The placeholders in the game show the ladder for all three hulls.

### Guns you can see

- `mount-nose-scatter-pipe`: three short barrels fanned out.
- `mount-nose-bolt-driver`: twin rails with a glowing core between them.
- `mount-tail-back-blaster`: a small turret.

These sit on top of the ship, pointing up (or back for the tail gun). They're small, 40 or 36 units on screen.

### Wingbots

`wing-*` are **little escort ships**, not balls: a small delta fighter for the Buzz Bot and a rocket pod for the Rocket Bot. They fly next to the hero, so match its style.

## 2. A new look for every level

Every Rustfall level now has its own ground, middle layer, props, colors, weather and moving light.

| Level | Place | Feel | Colors | Moving light (the game adds it) |
|---|---|---|---|---|
| 1. Junk Run | Sunny junkyard dunes | Bright, friendly | Warm sand, rust | none |
| 2. Crawler Canyon | Deep red mining canyon | Warm but shadowy | Red-brown rock, purple shadows, cyan crystals | Sunbeams slanting down |
| 3. Scrap Storm | Wet storm flats | Gloomy and windy | Grey-olive mud, steel blue, **no orange** | Lightning at the edges |
| 4. Scrapjaw's Den | Inside Scrapjaw's junk foundry | Hot, loud, the boss's home | Dark steel, hazard yellow, molten orange | Furnace glow, blinking beacons |

What we need:
- **Grounds:** `bg-canyon-far`, `bg-storm-far`, `bg-foundry-far`. Opaque, 1024 × 1536, and they must tile top to bottom. Keep the middle lane (the middle 40%) low-detail so bullets are easy to see.
- **Middle layer:** `bg-foundry-mid`. Transparent: girders, catwalks and pipes along both edges, with the middle fully see-through. The canyon reuses your `bg-rustfall-canyon` walls.
- **Props:** 512 × 512 each, seen from above, shown at 192.

| Level | Props |
|---|---|
| Canyon | `prop-canyon-boulder`, `-drill`, `-minecart`, `-crystals`, `-scaffold` |
| Storm | `prop-storm-rod`, `-dish`, `-fence`, `-heap`, `-tower` |
| Foundry | `prop-foundry-stack`, `-crusher`, `-conveyor`, `-barrels`, `-warning`, `-crane` |

The warning beacon blinks in the game, so draw its light as a plain red dome.

## 3. Sizes and older iPads

One of our iPads is older and was freezing. The game now has a **Fast graphics** setting. The build also shrinks every picture to twice its on-screen size, so you don't need to change how you work: keep delivering at the canvas sizes in ASSETS.md. Do keep the files tidy, though: no hidden layers and no huge empty margins.

## Order we'd like them in

1. `hull-scrapper-2`, `-3`, `-4` (every kid sees these first)
2. The three level grounds
3. `hull-dune-hopper-1` to `-4`, `hull-tin-turtle-4`
4. The gun mounts and wingbots
5. The foundry middle layer
6. The props
