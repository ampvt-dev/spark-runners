# Coral Deep: notes for the designer

World 4. An ocean planet. The ship skims low over glowing reefs, kelp forests,
shipwrecks and bubbling vents, seen from above through clear water. Emperor
Null built helper robots to tidy it faster, and they follow orders a bit too
well: shells polished until they sparkle, pebbles sorted into rows.

Exact filenames, sizes and ink widths are in `ASSETS.md` (Priority 4, the
"Coral Deep" groups). This page is about the feel. The game already draws
code placeholders for everything, so you can compare against them in play.

## Mood and palette

- Bright, bubbly and friendly, still "Junkyard Comic": chunky ink lines, flat shading, top-left light.
- World accent: **#49B4A7** (sea teal). Deep water #0D2A4A, shallow water #2A7A8E, sand #D8C8A0, vent glow #5FFFF0.
- **Coral rule:** reefs are ORANGE (#FF8A3A), PURPLE (#9A6AE0), TEAL (#3FD8C0) and YELLOW (#FFD24A). **Never pink blobs**: pink round discs are only ever enemy shots. Brain coral must be lumpy and wrinkly, never a smooth disc.
- Null's robots keep their gunmetal (#66557F), light top plane (#B3A3D3) and ring eye (#C59BF0). Add sea touches: teal fins, yellow trim, glass domes.
- Every ground keeps a **dark, calm lane of deep water down the middle**, so pink bullets stay easy to see. Bright reefs belong at the edges.
- Sea creatures are scenery only (a starfish, shells, kelp). They are never enemies and never get hurt. Robot fish are fine.

## Levels (one look each)

| Level | Place | Ground | Mid layer | Weather and light |
|---|---|---|---|---|
| 1 Glow Reef | Shallow reefs | `bg-coral-deep-far`: teal shallows at the edges with orange, purple, teal and yellow reefs, sand ripples, deep blue lane | `bg-coral-deep-mid`: lumpy reef ledges hugging both edges | bubbles, pale teal light rays, a faint blue-green water tint |
| 2 Kelp Forest | A kelp forest | `bg-coral-deep-kelp-far`: dark green-blue floor, kelp roots, mossy rocks | `bg-coral-deep-kelp-mid`: long wavy kelp fronds leaning in from the edges | bubbles, green light rays |
| 3 Shipwreck Shoals | Sandy shallows with old wrecks | `bg-coral-deep-wreck-far`: sand edges around a deep blue-grey water lane, ripples, planks, coins, neat stone stacks | the reef ledges again | bubbles, light rays, ground and ledges tinted a little grey (props keep their colors) |
| 4 The Bubbling Vents | A deep trench | `bg-coral-deep-vents-far`: black rock, glowing teal cracks, vent holes, Null's dredge tracks | `bg-coral-deep-trench-mid`: steep trench walls with teal streaks | bubbles, a warm teal glow pulsing at the edges |
| Secret: Pearl Grotto | A hidden cave | the level 1 ground, tinted pearly purple | none | bubbles, a soft shimmer |

Props are scattered along the edges: brain, fan and tube corals, a polished
shell and a starfish (reef); kelp clumps and pebbles sorted into rows (kelp);
a broken wooden ship, a barrel, a treasure chest and an anchor (wreck); vent
chimneys, a piece of dredge pipe and a blinking warning buoy (vents); giant
clams with pearls (grotto). Props must never look like robots: no ring eyes,
no Null purple.

## Robots

| Robot | Size | Gimmick | Silhouette tip |
|---|---|---|---|
| Buffer Fish | small | The basic swarmer: swims in formations, single shots | Little robot fish, a round spinning polishing pad on its nose |
| Row Bot | small | Swims across the screen in neat conga lines, nose to tail | Slim fish with a ruler for a back fin. The code turns it to face where it swims |
| Jelly Drone | medium | **New trick**: swims in spurts (push, pause, push), fires small fans | Teal glass dome over gunmetal, feather-duster tentacles trailing up |
| Puffer Bot | medium | **New trick**: POPS into a ring of slow shots when scrapped. Scrap it from far away! | Round and puffed up, stubby yellow spines all around. Light it evenly |
| Sweeper Sub | medium | Ground tank on the sea floor, its turret aims at you | Treads + a wide vacuum brush at the front (bottom). Turret is a separate round picture |
| Stacker Crab | large | Heavy hoverer, wide fans of shots | Huge claws reaching down, a neat tower of pebbles on its back |
| Periscope Peeker | small | **Secret** (see below). Never shoots | Round spy sub with a periscope in the middle |

## Bosses

**Octo-Mop** (mini-boss, end of Shipwreck Shoals). A round robot head with one
big ring eye and eight long arms swirling out like a whirlpool, six ending in
fluffy mop heads and two in squirt nozzles (where it shoots from, about 31% out
from the middle near the bottom). Phase 1 its whirlpool **pulls you in**;
phase 2 it spins the other way and **pushes you out**. Silly, never scary: think
a very keen cleaner, not an octopus monster.

**Tide Dredger** (world boss, end of The Bubbling Vents). A huge dredging
machine seen from above: a wide hull with side floats, two big pipes, a little
smokestack puffing bubbles, a cockpit dome with Null's ring eye, two claw
scoops on arms, and a big round suction nozzle at the front. Three poses on the
same canvas:

1. `boss-coral-deep-tide-dredger`: working, nozzle closed with a grate.
2. `-attack`: grate swung open, a swirling teal whirlpool inside (it sucks you closer).
3. `-damaged`: clogged and leaky: dents, a bent claw, seaweed and an old boot in the nozzle, water spraying from a cracked pipe.

Shot positions are fixed in code, so keep the claw scoops about 29% out from
the middle and a little below center, and the nozzle low in the middle.

**Signature moves and weak points.** Octo-Mop flings a **mop arm** out on a
chain (a lunge; the mop head is its own picture). The Tide Dredger's two
**claw scoops** are weak points in phase 1 (each fires its own fan of shots),
and it dumps **barnacle mines** that land, blink, then pop into a ring of
shots (a drop). In phase 2 a **wall of bubbles** sweeps down with one gap, and
in phase 3 it **charges** down its lane. Weak points are separate pictures,
drawn on top of the boss at fixed spots (see "Coral Deep boss parts" in
ASSETS.md). When one is shot off it bursts into bolts, and the game draws a
broken, sparking stub where it was, so the boss's own pictures can keep
showing it.

## The secret (noticeable, not obvious)

In the Kelp Forest, three **Periscope Peekers** sneak UP from behind the
player, right at the left and right edges of the screen. They never shoot, so
they're easy to miss: you have to check behind you. Scrap all three and the
**Pearl Grotto** opens. The mentor drops a clue before the level ("My sonar
keeps pinging behind you. Check your tail."), and a Tail Gun makes it easier.

So the Peeker must clearly read as **something to shoot** (ring eye, Null's
purple, a glinting periscope), and look right while moving up the screen
(it's round for that reason).

## Shop (unlocked by Coral Deep levels)

- **Bubble Wrap** (Shield Core, after Glow Reef): a shield generator wrapped in shiny bubble wrap.
- **Torpedo Pup** (Wingbot, after Kelp Forest): a little round robot-puppy sub with floppy fin ears and a torpedo tube nose.
- **Back Splash** (Tail Gun, after Shipwreck Shoals): a chunky backwards nozzle with a wide fan-shaped spray head.

Added in the depth pass (tier 4):

- **Bubble Popper** (Nose Cannon, after Glow Reef): a round brass bubble-blower gun; its bubbles bob out, then zoom off and pop, hurting everything nearby.
- **Tide Turbine** (Power Core, after Kelp Forest): a little underwater turbine with sea-green blades spinning in a swirl of water and bubbles.
- **Reef Ray** (hull, after The Bubbling Vents): a flat fighter with very wide, smooth wings like a stingray gliding, sea-teal plates.

*Depth pass: every world's shop is one **tier** stronger than the last, and its robots are tougher to match. Numbers: [new-weapons.md](new-weapons.md#the-power-curve-depth-pass).*
