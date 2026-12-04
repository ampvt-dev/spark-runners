# M3 art brief: the cockpit, the story cast, and Rustfall complete

**We played M2 on the iPad.** The frame rate was smooth and level 1 was easy but fine. The HUD worked, but we pictured it as **part of the bottom of the screen, like a cockpit**. M3 adds that, plus the Hangar store, 4 Rustfall levels with two bosses, chiptune music, layered backgrounds, and **a story you play through**.

Every picture below is already in the game as a code-drawn placeholder, so you can deliver them in any order. Names, sizes and canvases are in [ASSETS.md](../ASSETS.md) (Priority 2). Run every file past the "Rules for every picture" section at the top.

## 1. Cockpit dashboard: `ui-cockpit` (do first)

The layout is in [`hud-cockpit.svg`](hud-cockpit.svg). It replaces [`hud-layout.svg`](hud-layout.svg) for the in-game HUD.

- **Canvas:** 1536 × 320, opaque. It shows at 768 × 160 along the bottom of the screen.
- **Paint:** a riveted junkyard console in dark plum metal with amber trim, and a raised screen housing in the middle (x 266–502 in game units).
- **Leave plain:** the dark recesses for the gauges, the teal screen glass, and the two round button housings. The game draws the bars, power pips, words and buttons on top.
- **Mood:** chunky and friendly, like something built in a garage. Not sleek sci-fi.

## 2. The story cast

The story scenes show a big round portrait (320 × 320) for whoever is talking: friends on the left, baddies on the right. These are the faces kids will see most outside of gameplay.

| Files | Who | Notes |
|---|---|---|
| `portrait-droid-{neutral,happy,worried,panic}` | **Sprocket** (name may still change), the droid co-pilot | Nervous but brave, and the comic relief. Must not look like any famous movie droid. |
| `portrait-kestrel-{neutral,happy,worried}` | **Old Kestrel**, the mentor | Gruff old junkyard owner and retired ace pilot. Goggles on the forehead, big gloves. "Happy" is secretly proud: trying not to smile. |
| `portrait-null-{neutral,happy,worried}` | **Emperor Null**, the villain | A cold, sleek robot brain with one huge ring eye. Dramatic, never scary. "Happy" is smug; "worried" is glitching and annoyed. |
| `portrait-scrapjaw-neutral` | **Scrapjaw**, Null's boss on Rustfall | A huge junk robot that is mostly jaw. Silly-menacing. It should match the boss sprite. |
| `portrait-hero-{1-6}-neutral` | The six pilot pictures | Junkyard kids in patched flight suits, with a range of skin tones and hair. Gender-neutral. |

All of them share one style: three-quarter view, the same ink weight, a plain circle-friendly background.

## 3. Rustfall complete

- **Magnet Crane** (`miniboss-rustfall-magnet-crane`): a robot crane with a big electromagnet. In the game it pulls your ship toward it.
- **Scrapjaw** (`boss-rustfall-scrapjaw`, `-attack`, `-damaged`): a giant salvage crawler with scoop jaws. Make all three as edits of one pose on the same canvas, so they line up exactly.
- **New robots:**
  - `enemy-rustfall-zapper`: a fast, narrow diving robot with twin prongs.
  - `enemy-rustfall-bunker`: a squat pillbox dug into the sand. It's a body only, because it borrows the Crawler's turret.
- **New hull:** `hull-tin-turtle-1/2/3`, the slow, heavily armored ship. Follow the feedback-03 rule: a ship first, scrap second.
- **Shop icons:** `icon-nose-bolt-driver` and `icon-power-turbo-kettle` are new. All shop icons should read at 96 px.
- **Shots:** `shot-player-pellet` (round) and `shot-player-bolt` (long). These are optional; the code draws good ones.

## 4. Background layers (parallax)

Each level now stacks layers that scroll at different speeds: the ground (slowest), then a see-through middle layer, edge props, cloud shadows, and weather (fastest).

- `bg-rustfall-mid`: **transparent**, 1024 × 1536. Dune ridges and half-buried scrap hugging both edges (the outer 20% on each side). The middle stays fully see-through. It must tile top to bottom.
- `bg-rustfall-canyon`: the same idea, but with tall layered rock walls seen from above (the outer 22% on each side).
- `fx-cloud`: a soft, fuzzy cloud blob. The game tints it dark and see-through, and drifts it across the level as a shadow.

## 5. The Hangar

- `bg-hangar`: a cozy junkyard workbench, full-screen. Keep the top-middle calm, because the ship sits there. The bottom half is covered by the 7 part tiles and the green **Fly!** button.
- `slot-*` icons (7): simple, bold shapes for Hull, Nose Cannon, Tail Gun, Shield Core, Power Core and the left and right Wingbots. The placeholders show the idea.

## Order we'd like them in

1. `ui-cockpit`
2. Droid and Kestrel portraits
3. Null and Scrapjaw portraits
4. Scrapjaw (3 poses) and the Magnet Crane
5. Zapper, Bunker, Tin Turtle
6. Background layers and `fx-cloud`
7. Hangar background, slot icons, shop icons
8. Hero avatars

Music is made in code for now (a chiptune player), so no music files are needed. If you'd like to try real tracks later, the names are in the Sounds section of ASSETS.md, and any file that's there replaces the code version.
