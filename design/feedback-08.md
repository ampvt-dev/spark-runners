# Review 08: brief 07 is in the game, plus 10 hull redos

**Thank you!** All 74 files from brief 07 arrived, and every one is the right size, has real transparency and keeps the 10% padding. The scrolling grounds tile with no seam. 64 of the 74 are approved as they are and are already in the game.

**10 files need another pass: the hull looks.** They're all in Batch 1 below, with exactly what to change.

Attached: `design/notes/feedback-08-hulls.png`. It shows all 12 hull looks on the game's grid, with the fixed points drawn on:
- pink dot: nose tip
- green circle: where the nose cannon sits
- yellow circle: where the tail gun sits
- red dot: where the engine flame starts
- big blue circles: the two sticker spots

## Approved and in the game (64 files)

| Batch | What | Notes |
|---|---|---|
| 2 | Wingbots, gun mounts, the rocket | Great. They read clearly next to the ship. |
| 3 | Secret robots | Approved. The game doesn't use them yet (see "Stored for later"). |
| 4 | Level grounds and layers | Canyon, storm and foundry look great in play. The middle stays dark, so bullets are easy to see. |
| 5 | Props | All 17 sit nicely on the level edges. |
| 6 | Pickups, glows, Memory Chips | Approved. |
| 7 | Title screen and UI kit | The title screen is lovely. The pressed buttons now show when a kid taps. |
| 8 | Galaxy map | Now the background of the galaxy screen, and the level stops on every world map. |
| 9 | Story pictures | Now shown full screen behind the intro story, one per part. They look wonderful. |
| 10 | Paint Shop stickers | A tidy set. They read well big and small. |

**Stored for later.** These six are in the game files, but the features that use them aren't built yet. Nothing to do on your side: `enemy-rustfall-drone-odd`, `enemy-secret-vacuum`, `pickup-spark-key`, `fx-spark-glow`, `prop-rustfall-cracked-wall`, `bg-rustfall-night-far`.

**File size (optional).** The four big illustrations (`bg-title`, `scene-intro-1/2/3`) are 2.4–2.9 MB each. That's fine. If your tool can save them smaller with no visible change, please do, because kids download the game over wifi.

---

## Batch 1: Hull redos (10 files)

**Specs are the same as brief 07, Batch 1:**
- 512 × 512 canvas, 96 × 96 on screen, ink 11 px.
- Top-down, facing UP, transparent.
- The same fixed points as brief 07.

**What went well:** the outline now changes from look to look. The fixed points line up in all 12 files. And there's one flame nozzle at the bottom center.

**What went wrong:** each set lost its own look.
- The Scrapper and Tin Turtle looks 2–4 turned into a new ship instead of an upgraded look 1.
- All four Dune Hopper looks came out almost the same as Scrapper looks 2–4.

A kid who buys the Dune Hopper should see a new ship, not the one they already had.

### The rule for this pass: keep the ship's "face"

Each hull has a few features that make it that ship. **Keep them in all four looks.** Upgrades get added around them; they never replace them.

| Hull | Keep in looks 1–4 | Add with each look |
|---|---|---|
| **Scrapper** | The long, narrow fuselage of look 1. Its rounded teal canopy. Wings that start at the fuselage and sweep back, with a clear gap of the dark background between wing and tail. | Pods, boosters, fins and longer wings, all bolted onto that body. |
| **Dune Hopper** | A **needle**: a fuselage no wider than about 110 px, a long teardrop canopy, thin wings. Two sand-skid fins at the tail. | The same kind of upgrades, but it stays the slimmest, longest-looking ship. |
| **Tin Turtle** | The **round shield shell** of look 1: curved sides, a round back edge, the hex canopy, and the two big engine pods at the back corners. | Shoulder cannons, fins and more armor, around the round shell. It never turns into a box. |

**The squint test:** fill each look solid black and shrink it to 96 px. Then check two things:
- You can still tell look 1 from look 4.
- You can still tell the three ships apart at **every** look.

Right now, Scrapper 3 and Dune Hopper 3 are nearly the same black shape.

### Problems found in more than one file

1. **Sticker circles must sit on the wing.** Each blue circle on the sheet is a flat, calm area, 85 px across, that must sit fully on the wing's top surface. Today:
   - **Dune Hopper 1:** the circles hang off the back and outer edges of the wings. The wings are too small there.
   - **Dune Hopper 3:** the circles hang off the wings, and cyan lines run through them.
   - **Scrapper 3:** a cyan line and a cream wedge run through both circles.

   Make the wings deep enough (at least 90 px front to back) around each spot, and keep lines, plates and rivets out of the circles.
2. **Look 4 needs more "hero".** The brief asked for polished white `#F4F1EA` armor plates and pale gold `#FFD277` trim. Right now there are only small white slivers and no gold. Add:
   - real white plates on the nose and wing roots (big enough to see at 96 px),
   - thin gold trim lines along the plate edges.

   At least half of the top surface still stays amber.
3. **The Tin Turtle's coral side panels disappeared** in looks 2–4. In look 2, cover them with cream and grey armor plates (the plates should show). In looks 3 and 4, smooth amber panels are fine.

### The files

**1. `ships/hull-scrapper-2.png`** "Fixed up"
- Start from `hull-scrapper-1.png`: trace its fuselage, nose, canopy and wing roots exactly.
- Cover the coral and cream wing patches with cream and grey armor plates.
- Put a short cannon pod on each wingtip, plus two small side boosters beside the main engine.
- The outline changes only by the pods and boosters.

**2. `ships/hull-scrapper-3.png`** "High-tech"
- Look 2's body, with the wings re-cut sharper and swept further back.
- Add two swept tail fins, a slimmer nose (same tip) and a bigger engine, with cyan nozzle rings on the side engines.
- Keep the narrow fuselage and the gap between wing and tail.
- Cyan lines run along the leading edges of the wings, in front of the sticker circles, never through them.

**3. `ships/hull-scrapper-4.png`** "Hero"
- Look 3, plus the longest wings with white-cyan tip lights, three big engines, and two cyan power cores behind the canopy.
- White plates on the nose and wing roots, with gold trim.
- It should still look like a Scrapper.

**4. `ships/hull-dune-hopper-1.png`** "Junk" (start fresh; don't trace the Scrapper)
- A needle ship, about 110 px wide at most, with a long needle nose to a dark gun tip at y ≈ 51.
- A long teardrop teal canopy, about y 150–230.
- Thin swept wings from the middle of the fuselage back to tips near x 95 / 417, y ≈ 390.
- Each wing is at least 90 px deep around its sticker spot (155, 336) / (357, 336).
- Two small sand-skid fins near the tail, and one round nozzle at the bottom center, exit at y 437.
- Sand scratches, a cream nose patch, and a strip of grey tape (away from the sticker spot).

**5. `ships/hull-dune-hopper-2.png`** "Fixed up"
- Look 1, plus small wingtip cannon pods and two small side boosters.
- Cream and grey plates over the nose patch and the tape.

**6. `ships/hull-dune-hopper-3.png`** "High-tech"
- Look 2, with the wings swept further back and sharper, and two swept tail fins.
- Add bigger engines with cyan nozzle rings, plus cyan lines along the spine and wing leading edges.
- Keep it needle-slim: the fuselage stays about 110 px wide.

**7. `ships/hull-dune-hopper-4.png`** "Hero"
- Look 3, plus the longest wings with white-cyan tip lights, three big engines, and two cyan cores beside the canopy.
- White plates and gold trim.
- The fastest-looking ship in the game.

**8. `ships/hull-tin-turtle-2.png`** "Fixed up"
- Start from `hull-tin-turtle-1.png`: trace its round shell, nose nub, hex canopy, vent plate and the two engine pods exactly.
- Add short cannons on the front shoulders, cream and grey plates over the coral side panels, and a small center nozzle (exit at y 437).

**9. `ships/hull-tin-turtle-3.png`** "High-tech"
- Look 2, with the shell edges faceted (but the overall shape stays round), a sharper prow, and two swept fins at the back corners.
- Make the engine pods bigger, with cyan rings.
- The main shell stays amber.

**10. `ships/hull-tin-turtle-4.png`** "Hero"
- Look 3, plus short strong wings from the shell sides with tip lights, and three big engines across the back.
- Add cyan cores in the shoulders, white plates and gold trim.
- Still the widest, roundest, toughest ship.

**Batch 1 total: 10 files.**

---

## Before you send

- [ ] All 12 looks pass the squint test: look 1 vs look 4, and the three ships vs each other.
- [ ] Looks 2–4 keep each ship's "face" from the table above.
- [ ] Both sticker circles sit fully on the wing, with nothing inside them.
- [ ] Look 4 has white plates you can see at 96 px, plus gold trim, and is still at least half amber.
- [ ] The fixed points (nose tip, cannon, tail gun, nozzle) haven't moved.
- [ ] Exactly 512 × 512, real transparency, nothing past the padding line.
