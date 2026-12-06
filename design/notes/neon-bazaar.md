# Neon Bazaar: notes for the designer

World 5. A night-market city planet seen from above: rooftops, crowded market
lanes, neon signs, stalls and hover-carts. This is where Null bought a crown
and a very loud speaker, and EMPEROR NULL was born. Now he is buying up every
robot part in the market and shipping it all to his Citadel.

Exact filenames, sizes and ink widths are in `ASSETS.md` (Priority 4, the
"Neon Bazaar" groups). This page is about the feel. The game already draws
code placeholders for everything, so you can compare against them in play.

## Mood and palette

- Night, wet streets, buzzing signs, but still "Junkyard Comic": chunky ink lines, flat shading, top-left light.
- World accent: **neon cyan #4FF3FF and neon violet #B46CFF**, with a little amber #FFC85A so the market isn't all blue. Night #1A1530, street #14121F, rooftops #3A3352. (The galaxy map's WORLD_ACCENT for Neon Bazaar is neon cyan #4FD8E8.)
- **THE NEON RULE: pink round discs are ONLY robot bullets.** All neon is **lines, letters, arrows and shapes**: tubes, outlines, trim, zig-zags. Never pink dots, never round pink lamps, never bulb strings.
- Every ground keeps a **dark street down the middle**, so bullets stay easy to see. Neon belongs at the edges.
- Null's robots keep their gunmetal (#66557F), light top plane (#B3A3D3) and ring eye (#C59BF0). Shop-robots add shop things: price tags, parcels, awnings, glass fronts, megaphones.

## Levels (one look each)

| Level | Place | Ground | Mid layer | Weather and light |
|---|---|---|---|---|
| 1 Rooftop Run | Rooftops | `bg-neon-bazaar-far`: flat roofs with vents and skylights down both edges, neon trim lines, the dark street far below | `bg-neon-bazaar-mid`: building edges with a zig-zag neon tube and sign boxes hanging over the street | drizzle, signs flicker |
| 2 Market Lanes | The market | `bg-neon-bazaar-lanes-far`: paving, rows of striped stall awnings, crates, puddles with neon reflections (as lines) | none | drizzle, signs flicker |
| 3 Midnight Madness | The big plaza | `bg-neon-bazaar-plaza-far`: big diamond tiles, giant screens at the edges, rain ripples | none | heavy rain, lightning |
| 4 Billboard Sky | High above the city | `bg-neon-bazaar-towers-far`: tower tops far below, helipads and warning stripes, car lights in a tiny street | `bg-neon-bazaar-towers-mid`: skyscraper tops with ladders, antenna masts and billboard frames | drizzle, a violet glow pulsing at the edges |
| Secret: The Secret Shop | A dusty old shop | the level 2 ground, tinted warm and dusty | none | no rain, warm amber lamplight |

Two things are new in this world's scenery (both drawn by the game, no art needed):
**rain** streaks down the screen, and props whose names contain `sign`
**glow and flicker** in the level's neon colors. So sign props should be drawn
as clear tube outlines on a dark box, lit as if switched on.

Props are scattered along the edges: air-conditioners, water tanks, antennas
and neon signs (rooftops); stalls, umbrellas, crates, handcarts and puddles
(lanes); giant screens (plaza); billboards and dishes (towers); dusty shelves
and a rug with a sleeping robot cat (Secret Shop). Props must never look like
robots: no ring eyes, no Null purple bodies.

## Robots (shop-robots: they shout sales as they fly in)

New this world: shop-robots shout short **sales pitches** ("COLD SODA! 99
BOLTS!") in floating text as they arrive, and the market's **loudspeaker**
announces silly sales in a box at the top of the screen. Both are drawn by the
game.

| Robot | Size | Gimmick | Silhouette tip |
|---|---|---|---|
| Price Tag | small | The basic swarmer: formations, single shots | A pointed tag aimed at you, the tag's hole is the ring eye, a string tail, a "%" |
| Rush Courier | small | The fastest swooper, fires a pair of shots | Wedge drone with two rotor pods and a parcel on its back |
| Cart Tank | medium | Ground tank, its turret aims at you, shoots a fan | Hover food-cart on treads, striped awning at the back, soup pots at the front. Turret is a separate round picture (a ladle dome, three short barrels) |
| Sign Spinner | medium | **Spins** like a street-corner sign twirler, and its rings come out of the spinning sign like a sprinkler | A hub drone holding one long arrow sign. The code spins it, so light it evenly |
| Vending Bot | large | Tough, slow hoverer. **Scrapping it pays out prizes** (power-ups, shields, repairs) | A flying vending machine: glass front full of cans, coin slot, prize chute at the bottom |
| Auctioneer | large | The toughest: quick fans of shots ("GOING ONCE! GOING TWICE!") | A broad robot behind a podium, megaphones on both shoulders, a bow tie, a raised gavel |
| Neon Letters O, P, E, N | medium | **Secret** (see below). Never shoot | One big chunky letter of cyan neon tube on a dark frame, small ring eye, side jets |

## Bosses

**Mega Register** (mini-boss, end of Midnight Madness). A giant flying cash
register: a number display along the top (showing 999) with the ring eye in
it, rows of chunky keys, a cash drawer sliding out at the bottom (its coin
cannon) and a coin chute low on each side. Phase 1 spits fans of coins;
phase 2 is a CLEARANCE SALE: a whirl of shots, and it calls in Vending Bots
that pay out prizes. One picture for both phases.

**Ad-Bot Blimp** (world boss, end of Billboard Sky). Null's advertising blimp
seen from above: a fat violet balloon with tail fins at the top, neon stripes
along it (lines!), a screen on an arm at each side showing Null's face, and a
gondola underneath with the ring eye. Three poses on the same canvas:

1. `boss-neon-bazaar-ad-bot-blimp`: the ad break.
2. `-attack`: loudspeakers swung out on arms all around, blasting sound rings. Its blast **pushes you away**.
3. `-damaged`: taped-up patches, one screen cracked and fuzzy, the balloon saggy, air hissing out. The leak **pulls you in**.

Shot positions are fixed in code, so keep the side screens about 29% out from
the middle and a bit below center, and the gondola low in the middle.

**Signature moves and weak points.** The Mega Register's **cash drawer**
shoots out on a chain (a lunge), and in phase 2 it drops **coin bags** that
land, blink and burst into shots (a drop). The Ad-Bot Blimp's two **side
screens** are weak points in phase 1 (each fires its own fan of shots), while
a **giant banner ad** sweeps down with one hole to fly through. In phase 2 it
drops bargain bags, and in phase 3 it **zooms** down its lane, leaking air (a
charge). Weak points are separate pictures, drawn on top of the boss at fixed
spots (see "Neon Bazaar boss parts" in ASSETS.md). When one is shot off it
bursts into bolts, and the game draws a broken, sparking stub where it was, so
the boss's own pictures can keep showing it.

## The secret (noticeable, not obvious)

On Market Lanes, a shop's sign has come loose: its four **neon letters**
(O, P, E, N) zip sideways across the top of the screen one at a time, at
different moments in the level. They never shoot, but they're quick and tough
for a sign, so shots up the middle only scuff them as they pass: a kid has to
choose to chase each one. The loudspeaker stays quiet while a letter flies. Scrap all four (in any order) and the
**Secret Shop** opens. The droid drops a clue before the level ("There's a
secret shop here. Its sign keeps flying away!").

So each letter must read **as its letter at a glance** and as **something to
shoot** (ring eye on the frame, robot jets), and stay neon cyan, never pink.

In the Secret Shop, the heroes find an old receipt: one crown, one very loud
speaker, paid for by NUL-1. Memory Chip 11 is hidden there too.

## Shop items (art in the "Neon Bazaar shop items" group)

| Item | Slot | What it does | Art |
|---|---|---|---|
| Umbrella | Shield Core | The biggest shield so far, and the quickest to refill (unlocks after level 1) | `icon-shield-umbrella` |
| Neon Noodle | Nose Cannon | Long neon tubes that pierce rows of robots; the hungriest cannon so far (unlocks after level 3) | `icon-nose-neon-noodle`, `mount-nose-neon-noodle`, shot `shot-player-noodle` (code-drawn is fine) |
| Firework Pod | Wingbot | A stronger Rocket Pod: 16 homing fireworks, and it builds more (unlocks after the Secret Shop) | `wing-firework-pod` |
| Arcade Reactor | Power Core | Depth pass: enough energy for the Neon Noodle at full power (unlocks after level 2) | `icon-power-arcade-reactor` |
| Neon Moth | Hull | Depth pass: big swept moth wings edged in cyan and violet neon, never pink (unlocks after level 4) | `hull-neon-moth-1` to `-4` |

*Depth pass: every world's shop is one **tier** stronger than the last, and its robots are tougher to match. Numbers: [new-weapons.md](new-weapons.md#the-power-curve-depth-pass).*

## Open questions

- Settled: `WORLD_ACCENT['neon-bazaar']` in `src/data/palette.ts` is now neon cyan #4FD8E8, not the old amber #EAB368. It colors the galaxy map and briefing art.
- Settled: the galaxy map planet row in `ASSETS.md` now says "a rainy night-market city … cyan and violet neon". The delivered `map/planet-neon-bazaar.png` is still the old asteroid market with a pink sign, so brief 10 orders a redo (Batch 19).
