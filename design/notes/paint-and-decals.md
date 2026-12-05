# Notes for the next art brief: paint jobs and stickers

*For the lead to fold into the next numbered brief (feedback-07). Written for the designer.*

The Hangar now has a **Paint Shop**. Kids buy paint colors and stickers with scrap and see them on their ship right away, in the Hangar and in every level. There are 9 paints (amber is free) and 8 stickers.

The game already draws placeholder stickers, and it paints your hull art by itself. **Only the 8 stickers are new art.** Everything else below is a rule for future hulls.

## 1. Eight stickers (new art)

Names and sizes are in [ASSETS.md](../../ASSETS.md) (Priority 3, "Paint Shop stickers").

| File | Sticker |
|---|---|
| `decals/decal-star.png` | **Lucky Star:** a bold gold star |
| `decals/decal-zap.png` | **Zap Bolt:** a yellow lightning bolt |
| `decals/decal-gear.png` | **Gear Head:** a silver gear |
| `decals/decal-stripes.png` | **Speed Stripes:** two slanted racing stripes |
| `decals/decal-checker.png` | **Finish Flag:** a little black-and-white checkered flag |
| `decals/decal-happy-bolt.png` | **Happy Bolt:** the hex head of a bolt with a big smile and two dot eyes |
| `decals/decal-robo-pal.png` | **Robo Pal:** a friendly robot face with round eyes, a smile and an antenna |
| `decals/decal-spark.png` | **Super Spark:** the Spark Runners badge, a four-pointed gold spark with a white-hot middle |

**The big rule: they're tiny on the ship.** A sticker shows only 16 units wide (32 in the Hangar). It's also shown at about 73 units on the Paint Shop buttons, so it has to look good both big and small.
- **Round die-cut badges:** a colored disc, a thick white sticker edge, then the ink outline. The game's placeholders show the idea.
- One bold symbol per sticker. No words, no thin lines, no tiny details.
- 128 × 128, transparent, centered, with the usual 10% padding.
- Flat, facing the viewer (it's printed on the wing). Light from the top-left; keep any shine small.
- The game puts the **same** sticker on both wings and never flips it, so no arrows or left/right shapes.

## 2. How paint works (a rule for every hull, now and later)

The game repaints a hull by finding its **amber enamel #F6A436 and its one shadow tone**, then laying the paint color over just those dots, shadow included. The outline, canopy, patches, guns and engines keep their colors.

This already works on every hull you've delivered: no changes needed. For future hulls:
- Main panels: **#F6A436 plus one flat shadow tone**, no gradients (same as before).
- **Don't use amber or strong orange-yellow for anything that shouldn't change color:** lights, trim, stripes, glowing parts. Gold trim is fine if it's clearly paler (like #FFD277).
- Patches and other parts: coral, cream, grey, teal, plum... anything that isn't the enamel.

### Paint guides (only if a hull paints wrong)

If a hull ever needs exact control (say, an amber part that must stay amber), send a **paint guide**: `ships/hull-{name}-{look}-paint.png`, listed in ASSETS.md (Priority 3, "Paint guides").
- It's an **exact copy of that hull picture**: same canvas, same everything.
- Fill every paint area with **magenta #FF00FF**, and the paint's shadow tone with **#CC00CC**.
- Leave everything else exactly as it is: outline, canopy, patches, guns.
- Why a full copy and not a black-and-white mask: the art prep script lines pictures up by their outline. A full copy has the same outline as the hull, so it lines up perfectly.

No guides are needed today. Send one only when the lead reports a hull painting wrong.

## 3. Sticker spots (a rule for every hull, now and later)

Each hull has a **sticker spot** on each wing, mirrored left and right. Today's spots, measured from the canvas center in game units (the ship is 96 units across):

| Hull | Spot (out from the middle, down from the center) |
|---|---|
| Scrapper | 22 out, 9 down (on the wing panels) |
| Dune Hopper | 19 out, 15 down |
| Tin Turtle | 24 out, 10 down (on the side panels) |

- Keep a **calm, flat area about 16 units across** at each spot, on all 4 looks: no rivets, lights or guns there, so a sticker reads.
- For a new hull, tell the lead where its spot is (or leave a calm area mid-wing and the lead will measure it).

## Color reference (what the game paints)

Junkyard Amber (free) #F6A436, Rocket Red #E8443A, Sky Blue #5AA9FF, Zappy Lime #9FE04A, Grape Soda #9A6CF0, Bubblegum #FF7FB8, Lemon Zest #FFE04F, Snowcap White #F2F4FA, Robot Chrome #C4CCD8 (it shimmers). Gold paint stays saved for the true ending.
