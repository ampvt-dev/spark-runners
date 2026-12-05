# The Junk Dimension: notes for the designer

The secret world. A pocket of space where everything Emperor Null ever
"tidied away" ends up: odd socks, lone shoes, empty teapots, toy blocks, a
rubber duck, one bolt that fits nothing. It's silly, not spooky: a toy box
tipped over in space.

Exact filenames, sizes and ink widths are in `ASSETS.md` (Priority 4, the
"Junk Dimension" groups). This page is about the feel. The game already
draws code placeholders for everything (src/data/worlds/junk-dimension/looks/),
so you can compare against them in play.

## How you get there

The Junk Dimension is **off the flight path** on the galaxy map. Until you
find enough secrets it's a pale "???" planet that says **"Find 5 more
secrets!"** (counting down as you find them). Tapping it says "Something strange is out here...".

**The rule: find 5 secrets, from any world.** Each secret counts once, and
the count comes from the saved list of found secrets, so it still works
after a save-code restore. The number lives in one place:
`JUNK_DIMENSION_SECRETS_NEEDED` in src/data/worlds/junk-dimension/index.ts.
(The game has 8 secrets so far; Rustfall alone has 4.)

Once it's open, its own trail is one level, **The Lost Sock Nebula**, with
three secret levels round it. All three secrets hide back in **Rustfall**:

| Secret | Where | What you do | Opens |
|---|---|---|---|
| The Odd Drone | Junk Run (Rustfall 1), near the end | Scrap the one teal-and-gold drone before it zooms off the screen | The Odd Sock Drawer |
| Spark Keys | Scrap Storm (Rustfall 3) | Grab all 3 gold keys that drift down (at the left, then right, then left) | The Lost and Found |
| The Cracked Wall | Scrapjaw's Den (Rustfall 4), halfway | Fly right into the glowing cracked wall at the left edge | Topsy-Turvy Night |

Cadets get a droid hint the moment each one shows up. The secret that
brings your total to 5 also says "A strange new planet appeared on the map!"
on the results screen.

## The six pictures that were already made

All six are in and used. Thank you!

| Picture | Used for |
|---|---|
| `enemy-rustfall-drone-odd` | The Odd Drone in Junk Run (it also flies in the Junk Dimension) |
| `pickup-spark-key` | The 3 spark keys in Scrap Storm, a bit bigger than a pickup |
| `fx-spark-glow` | The soft gold glow behind each key (it pulses) and on the cracked wall |
| `prop-rustfall-cracked-wall` | The cracked wall in Scrapjaw's Den |
| `bg-rustfall-night-far` | The ground of Topsy-Turvy Night (tinted moonlit purple) |
| `enemy-secret-vacuum` | **Sir Lintsalot**, the world boss |

**One request:** the vacuum arrived at 256×256. The game shows him at 224
across, so a crisper **512×512 redraw** would help. Same pose, same file
name. His gun spots are fixed in code: the two side brushes about 70 out
and 80 down from his middle, and the dust hole just below his nose.

## Mood and palette

- A deep purple void with slow purple and gold swirls. Junk floats at the edges.
- World accent: **gold #F2C230** on **void purple #170F2C** (the middle lane) to **#3B2860** (toward the edges). Socks and toys add teal #3FB8A8, orange #F08A3A and sky blue #6AA8E8.
- **Pink round discs are ONLY robot bullets.** No pink socks, no pink balls, no round pink lamps. The toy-block "red" is an orange-red.
- **The middle lane stays dark and calm** in every ground, so bullets are easy to see.
- Props must never look like robots: the rubber duck has a simple dot eye, never a ring eye.
- Null's robots keep their gunmetal, light top plane and ring eye, then wear junk on top (a sock, a boot, a wind-up key).

## Levels (each one breaks a rule)

| Level | The rule it breaks | Ground | Light |
|---|---|---|---|
| The Lost Sock Nebula (trail, boss) | **Sideways currents:** lots of robots drift in from the left and right edges | `bg-junk-dimension-far` + `bg-junk-dimension-mid` | slow gold aurora |
| Secret: The Odd Sock Drawer | **Scrap rush:** swarms of Dust Bunny Bots that never shoot; scrap counts triple until you clear it | `bg-junk-dimension-drawer-far` | none |
| Secret: The Lost and Found | **Time limit:** a one-minute clock at the top; the doors close at 0:00, robots or not. A loudspeaker makes silly lost-and-found announcements. Memory Chip 13 is here | the void, tinted warm and golden | sunbeams |
| Secret: Topsy-Turvy Night | **Upside down:** the ground scrolls the wrong way and robots sneak up from below | the real `bg-rustfall-night-far`, scrolling backwards | moonlit shade |

The clock, the loudspeaker box, the backwards scrolling and the glows are
all drawn by the game. No art needed for those.

## Robots

| Robot | Size | Gimmick | Silhouette tip |
|---|---|---|---|
| Sock Bot | small | The basic swarmer, aimed single shots | A little robot snug inside a striped odd sock, face peeking out of the toe |
| Dust Bunny Bot | small | Big tumbling swarms, never shoots | A fluffy lint ball with two antenna "ears" tipped in gold. A robot, not an animal |
| Wind-Up Bot | medium | Wobbly walker, fires a little fan; sometimes drops a shield | Boxy tin toy robot with a big gold wind-up key in its back |
| Boot Tank | large | Slow and tough, wide fans of shots; sometimes drops a power-up or repair | One old boot on tank treads, laces sticking up like antennas |
| Odd Drone | small | Never shoots. Rare and quick. Scrap it for a Spark Shard (fills the Spark meter) | Already drawn (`enemy-rustfall-drone-odd`) |

## Boss: Sir Lintsalot

A giant round robot vacuum, Null's "tidy-up knight". He takes tidying VERY
seriously. One picture for all three phases (the game shakes and tints him):

1. **Tidy Up:** his side brushes fling shots round and round, and he shoos out Dust Bunny Bots.
2. **Super Suck:** he pulls your ship toward him, puffs rings of shots and calls in Sock Bots.
3. **Bag Full:** his dust bag bursts! He blows you away, and everything comes out at once.

He is an original character. Please don't make him look like any real
vacuum brand: no logos, no real product shapes.

**Signature moves and weak points.** Sir Lintsalot's two **spinning side
brushes** are weak points in phase 1 (his aimed shots come from them), and he
**zooms forward** down his lane like a robot vacuum (a charge). In phase 2 a
**wall of lint** sweeps down with one gap, and in phase 3 he drops **lint
balls** that land, blink and pop (a drop). Weak points are separate pictures,
drawn on top of the boss at fixed spots (see "Junk Dimension boss parts" in
ASSETS.md). When one is shot off it bursts into bolts, and the game draws a
broken, sparking stub where it was, so the boss's own pictures can keep
showing it.

## New in the shop (no new hulls)

- **Vac Pup** (Wingbot, 1700 scrap, after The Lost Sock Nebula): a happy little robot vacuum puppy that nibbles nearby robots. `wing-vac-pup`, drawn like the hero ship (amber paint, no ring eye: it's on your side).
- **Couch Cushion** (Shield Core, 1600 scrap, after The Lost and Found): big and squishy, but slow to fluff back up after a hit. `icon-shield-couch-cushion`.

## Still drawn by code (the designer's list)

Everything below is in ASSETS.md with a ⬜, and the game draws a
placeholder until it arrives:

- Robots: `enemy-junk-dimension-sock`, `-dust-bunny`, `-windup`, `-boot`
- Grounds: `bg-junk-dimension-far`, `bg-junk-dimension-drawer-far`, and the see-through `bg-junk-dimension-mid`
- Props: `prop-junk-dimension-sock`, `-shoe`, `-teapot`, `-duck`, `-bolt`, `-blocks`, `-cushion`
- Shop: `wing-vac-pup`, `icon-shield-couch-cushion`
- Songs (made in code, not by the designer): `junk-dimension`, `junk-drawer`, `junk-night`, `lintsalot`

## Story

"Secret Chapter: The Junk Dimension": one short scene before and after each
of its four levels (src/data/worlds/junk-dimension/story.ts). Memory Chip 13,
"Log Thirteen: Away", reveals that Null kept one odd sock. It was the
mentor's.

## Open questions

- The galaxy map gets crowded as more worlds arrive. The Junk Dimension
  takes a planet spot like any world, just with no path to it. If the map
  needs a special corner for hidden worlds later, that's a small change in
  src/scenes/GalaxyScene.ts.
- The Vac Pup's "Locked. Clear The Lost Sock Nebula to unlock!" shop text gives away a level
  name before you've found the world. A mild spoiler; fine for now?
