# Ground targets: notes for the designer

Things sitting ON the ground that you blow up as you fly over: **scrap heaps**,
**gun turrets** and **little bases**. Every world has one of each, themed to the
world. They scroll past with the ground, exactly as fast, so they look bolted
down. They can't hurt you by touching (ships and robot bullets fly right over
them), but turrets and bases shoot back.

Exact filenames, sizes and ink widths are in `ASSETS.md` (the "ground targets"
group of each world). The game already draws code placeholders for all of them
(`src/game/groundLooks.ts` plus each world's touches), so you can compare in play.

## The four pictures per world

| Picture | On screen | Notes |
|---|---|---|
| Heap (`ground-<world>-<heap>`) | 96 | A pile of junk with bright bits that glint, so it looks worth blasting. **No ring eye**: it's just junk. Blast it and it bursts into scrap. |
| Turret body (`ground-<world>-<turret>`) | 96 | A slab or base with a round collar in the middle. Leave the middle plain: the gun sits on top. One ring eye on its front edge (the bottom). |
| Turret gun (`ground-<world>-<turret>-gun`) | 64 | A round dome with its barrel(s) pointing **down**. The code spins it to aim at you, so make it round and evenly lit. |
| Base (`ground-<world>-<base>`) | 128 | A tough little bunker: thick walls, a roof, a gun slit at the front (the bottom) and **one big ring eye** on top. It always drops a power-up. |

## Rules

- Seen from straight above, sitting flat on the ground, with a soft shadow.
- Robot-made, Null-purple ring eye on turrets and bases, so they read as "shoot this".
- No pink anywhere: pink round dots are only robot bullets.
- No people or animals, and in Coral Deep no sea creatures: rocks, wrecks and glass domes only.
- They sit out toward the edges of the ground, so keep their colors friendly with each world's edge colors. The calm middle lane stays calm.

## Each world's three

| World | Heap | Turret | Base |
|---|---|---|---|
| Rustfall | Junk Heap | Gun Post | Scrap Fort (patched panels, a tattered flag) |
| Frostline | Frozen Junk (scrap frozen in ice) | Icicle Turret | Snow Fort |
| Verdance | Clippings Heap | Stump Cannon (a mossy stump with a cannon) | Hedge Bunker |
| Coral Deep | Wreck Heap | Rock Turret (a gun bolted to a rock) | Sea Dome (glass dome) |
| Neon Bazaar | Crate Stack | Sign Turret (a neon arrow sign) | Robo Stall (striped awning) |
| Null Citadel | Cog Pile (a perfectly neat cone) | Stamp Turret (a giant rubber stamp) | Clockwork Pillbox (clock face on the roof) |
| Junk Dimension | Lost Things Heap (buttons, keys, a sock) | Toy Box Turret | Cushion Fort |
| Far Rift | Pixel Heap | Glitch Tower | Static Bunker (stacked TVs full of static) |

## For coders

- Each world lists its three in the bottom of its `enemies.ts` (`*_GROUND_TARGETS`).
- A level puts them on the ground in its `ground` list, with the `g()` shortcut: `g(20, 'snow-fort', 150)` = at 20 seconds, at x = 150.
- How they work: `src/systems/groundTargets.ts` (no Phaser, so the tests cover it). In the game each one is a robot that never moves by itself (the `parked` path), so hits, co-op and Spark Bursts all just work.
- Levels also have **set pieces** now (`src/data/setPieces.ts`): crossfire, a wall with one gap, snipers on the edges, a rush from behind, a minefield, an escort, an ambush from both sides, a conveyor that splits, and a bombing run. Each level uses 2 or 3.
