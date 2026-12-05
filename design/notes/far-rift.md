# The Far Rift: notes for the designer

World 7, **Supernova only**. A crackling tear in space past the Null Citadel.
It opens when a pilot beats Emperor Null a second time, in Supernova mode, and
it stays hidden on the campaign's galaxy map. Inside lives the crackly signal
from Null's Memory Chips: **Static Prime**, a giant old TV-set robot that has
been shouting "HELLO?" into space for ages. Nobody answered, so it turned its
volume up until its noise scrambled everyone, NUL-1 too. Beating it is the
**true ending**: the signal stops and every robot is free.

Exact filenames, sizes and ink widths are in `ASSETS.md` (Priority 5, the
"Far Rift" groups). This page is about the feel. The game already draws code
placeholders for everything (`src/data/worlds/far-rift/looks/`), so you can
compare against them in play.

## Mood and palette

- **Spooky-silly, never scary.** Think a haunted-house ride made of tin foil, or a grumpy old telly. A 7-year-old should giggle, not hide.
- World accent: **rift blue-violet #8897FF**. Void #1A1238 (the calm middle), lighter violet #3A2A6A at the edges, crystal #6A78E8 with pale faces #C8D0FF, white-hot cracks #F4F0FF, grey-lavender TV snow #B8B0D0, old wooden TV cabinets #7A5A48.
- **Pink round discs are ONLY robot bullets.** No pink anywhere in this world. Static is square specks and stripes, never round dots.
- Every ground keeps a **dark, calm lane down the middle**. Glow, cracks and snow belong at the edges.
- Robots keep Null's gunmetal (#66557F), light top plane (#B3A3D3) and ring eye (#C59BF0). The Far Rift's twist: **old TVs, aerials and dishes**, and a "bad signal" look (blocks slid sideways, scan lines).

## Levels (one look each)

| Level | Ground | Mid layer | Weather and light |
|---|---|---|---|
| 1 The Tear | `bg-far-rift-far`: violet void, floating crystal bits, faint zig-zag cracks of light at both edges, a few stars | `bg-far-rift-mid`: jagged crystal shards and broken rock | static, a soft aurora |
| 2 Channel Snow | `bg-far-rift-snow-far`: TV snow thick at the edges, thinning to a dark middle, soft scan lines | none | static, cloud shadows |
| 3 Buffer Zone | `bg-far-rift-buffer-far`: a pale blue void that never finished loading: dotted half-drawn crystals, chunky blurry pixels, "please wait" dot rings | `bg-far-rift-mid` | static, a pale blue glow |
| 4 The Signal | `bg-far-rift-signal-far`: darkest violet, bright white-hot cracks down both edges, sparks | `bg-far-rift-mid` | static, flickers of light |

New in this world's scenery (drawn by the game, no art needed): **static
weather**, grey TV-snow specks and short glitchy lines that flicker at the
edges.

Props float along the edges: a tall glowing crystal, a cluster of shards, a
broken old TV (silly, not spooky), a little satellite dish on a rock, a clump
of big square "pixels", a small zig-zag tear with sparks, and a "loading ring"
of 8 dots, half of them dim. Props must never look like robots: no ring eyes.

## Robots (glitchy: they listened to the signal too long)

| Robot | Size | Gimmick | Silhouette tip |
|---|---|---|---|
| Blip | small | Basic swarmer on the new **glitch** path: drifts down, then skips sideways in one jump (middle, right, middle, left) | A little robot with an old TV for a head, one bent antenna, ring eye through soft static |
| Scrambler | small | Fast swooper (the game turns it to face where it flies) | Jumbled square pixel blocks, rows slid sideways, ring eye in the middle |
| Rabbit Ears | medium | Ground tank, its turret aims at you | Squat tank on treads. Turret is a separate round picture: a dome with two long antennas in a V and a short barrel |
| Echo Bot | medium | **Spins**; its rings come out of three emitters on the rim | Round satellite dish, ring eye in the middle. The code spins it, so light it evenly |
| Big Hum | large | Tough hoverer, wide fans | A chunky old TV on hover jets, fuzzy static, ring eye peeking through, knobs |
| Spark Plug | small | **Never shoots, always drops a Spark shard.** Rounder and friendlier than the others | A small robot hugging a big glowing gold spark plug |

## Bosses

**Loading Wheel** (mini-boss, end of Buffer Zone). A giant "please wait"
wheel: a ring of 8 glowing dots getting brighter round the circle, on a
gunmetal hub with one big ring eye, two gun pods low on the hub (about 27% out
and below center). Spirals of shots "while it loads". Silly: it's at 99%!

**Static Prime** (the final boss, end of The Signal). A huge old TV-set robot
seen from above: a wide wooden cabinet, a curved screen full of soft violet
static with a giant ring eye glowing through, two long rabbit-ear antennas in
a V on top, a round **speaker cone either side of the screen** (gun spots, about
27% out and a bit below the middle) and a **mouth-like speaker slot** under the
screen (gun spot, about 31% below the middle). One picture per phase, same
canvas:

1. `-1` "Tuning in": soft violet static.
2. `-2` "Channel surfing": colorful test-card bars (no pink!), antennas sparking.
3. `-3` "Full volume": speakers blasting sound rings, the cabinet shaking, a dent or two. Its noise **pushes you away**.
4. `-4` "Spark shield": the screen almost white with static, cracks of light at the edges. The crackly violet **shield bubble is drawn by the game** on top, so don't draw one.

### The Spark shield (taught kindly, never a softlock)

Static Prime's last phase starts behind a shield that bullets bounce off.
**Only a Spark Burst breaks it.** So nobody gets stuck:

- The mentor explains it before the fight; the droid explains it again when the shield goes up and points at the Spark meter.
- Spark Plugs fly in early in the level (so kids meet them first), and Static Prime keeps calling them in during the shield phase. Each one drops a Spark shard.
- If the meter still isn't full, the mentor **beams a Spark shard down** every few seconds ("catch!"), and the droid reminds you what to do now and then.
- In co-op, the partner's Spark Burst breaks it too.

**Signature moves and weak points.** The Loading Wheel sends a **loading bar**
sweeping down with one gap. Static Prime's two **volume knobs** are weak
points in phase 1, while a **scan line** rolls down the screen; in phase 2 it
**charges** down its lane, and in phase 3 it drops **static blobs** that land,
blink and pop. The Spark shield phase has no weak points or moves, so the
Spark Burst stays the star. Weak points are separate pictures, drawn on top of
the boss at fixed spots (see "Far Rift boss parts" in ASSETS.md). When one is
shot off it bursts into bolts, and the game draws a broken, sparking stub
where it was, so the boss's own pictures can keep showing it.

## The story and the true ending

Chapter 7 has a scene before and after each level, an opening scene (the rip
in space appears) and the **true ending** in the hangar: Null's head is quiet
at last, every robot in the galaxy stops tidying and waves, and Static Prime
asks to stay ("I know lots of songs. Good ones now."). Static Prime stands on
the right like the other baddies, and talks in CAPITALS and KZZT until its
static clears.

Portraits: `portrait-static-prime-neutral` (static, ring eye), `-happy` (the
static clears to a bright smiling screen, antennas perked up), `-worried`
(wobbly static lines, antennas drooping).

Memory Chips 14 (in Channel Snow) and 15 (in The Signal) tell the signal's side:
Null traced it to the tear, and Static Prime's own log is just "HELLO? HELLO?".

## Rewards

- **Rift Runner** (legendary hull, free in the shop after the true ending): a sleek arrowhead with swept wing tips and a split tail, the toughest and zippiest ship in the game. Four looks; look 4 "Legend" is the coolest ship in the game.
- **Supernova Gold** paint: given and put on at the true ending. Never sold, hidden in the Paint Shop until it's yours.

## Songs

`far-rift` (The Tear, floaty), `channel-snow` (fizzy gallop), `buffer-zone`
(stop-start, like something loading), `the-signal` (a slow, big march) and
`static-prime` (the last fight: loud, heroic and a little silly). The game
plays the synth versions until real music arrives.
