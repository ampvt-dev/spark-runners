# Frostline: notes for the designer

World 2. An icy blue moon split by deep canyon cracks. Emperor Null wants the
whole moon as an ice pack for his overheating robot brain.

Exact filenames, sizes and ink widths are in `ASSETS.md` (Priority 4, the
"Frostline" groups). This page is about the feel. The game already draws
code placeholders for everything, so you can compare against them in play.

## Mood and palette

- Cold, bright and clean, but still "Junkyard Comic": chunky ink lines, flat shading, top-left light.
- World accent: **#A1C7EF** (pale ice blue). Snow #E8F0FA, snow shadow #B4C8E0, deep crack blue #1A2C4E, cold glow #7FE8FF.
- Null's robots keep their gunmetal (#66557F), light top plane (#B3A3D3) and ring eye (#C59BF0). Add frost: white-blue tips, icicles, snow on top edges. Never pink: pink is only for enemy shots.
- Every ground keeps a **darker, calm middle lane**, so pink bullets stay easy to see. Bright snow belongs at the edges.

## Levels (one look each)

| Level | Place | Ground | Mid layer | Weather and light |
|---|---|---|---|---|
| 1 Crackle Plains | Snowfields | `bg-frostline-far`: white snow at the edges, long jagged canyon cracks glowing pale blue inside, wind ripples, blue-grey lane | `bg-frostline-mid`: ice-canyon cliffs with snowy tops | gentle snow |
| 2 Frozen Lake | A frozen lake at night | `bg-frostline-lake-far`: dark glassy ice, white cracks, frozen bubbles, snowy shores | none | snow, northern lights (green and purple ribbons near the top) |
| 3 Whiteout | The plains in a blizzard | `bg-frostline-storm-far`: grey-white, drifts, half-buried rocks, wind streaks | the canyon cliffs again, tinted grey | blizzard: snow blowing sideways |
| 4 The Ice Fortress | Null's fortress | `bg-frostline-fortress-far`: ice-brick floor, steel rails, cyan coolant channels at the edges | `bg-frostline-fortress-mid`: ice walls with battlements, frozen pipes | snow, a cold cyan glow pulsing at the edges |
| Secret: Crystal Cave | Under the lake | the level 1 ground, tinted purple | none | purple shimmer |

Props are scattered along the edges: ice rocks, crystals, a frozen wreck, frost
geysers and drifts (plains); fishing holes, floes and a silly robot-shaped
snowman (lake); marker pylons and an abandoned sled (whiteout); ice pillars,
frozen cannons, coolant vents and a blinking warning beacon (fortress).
Props must never look like robots: no ring eyes, no Null purple.

## Robots

| Robot | Size | Gimmick | Silhouette tip |
|---|---|---|---|
| Flurry | small | The basic swarmer: flies in formations, single ice pellets | Six-armed snowflake, ring eye in the hub |
| Skater | small | Fast swooper, rides two ice-skate blades | Lean pointy wedge between two long blades |
| Snowplow | medium | Ground tank, its turret aims at you | Treads + a big V plow blade at the front (bottom). Turret is a separate round picture |
| Icebreaker | large | Heavy hoverer, wide fan of shots | Huge drill prow pointing down, frosted armor |
| Frost Mine | medium | **The new trick**: drifts down spinning, then pops a ring of slow shots | Round, icicle spikes all around. The code spins it, so light it evenly |
| Signal Jammer | medium | **Secret** (see below). Never shoots | Squat radio tower, red light, hazard stripes |

## Bosses

**Blizzard Blower** (mini-boss, end of Whiteout). One giant caged fan facing
the player, snow cannons on both sides. Its wind **pushes you away**, so the
player has to fly toward it. Draw the blades mid-spin with motion lines (the
code can't spin them). Two phases, same picture.

**Cryo Sentinel** (world boss, end of The Ice Fortress). A towering old
ice-guard robot seen from above: broad frosted shoulders with a cannon each,
a helmet with one big ring eye, a chest plate. Three poses on the same canvas:

1. `boss-frostline-cryo-sentinel`: standing guard, chest sealed.
2. `-attack`: chest plate swung open, a glowing cyan frost core inside (it breathes in and pulls you closer).
3. `-damaged`: cracked ice armor, one shoulder plate missing, frosty sparks.

Shot positions are fixed in code, so keep the shoulder cannons about 27% out
from the middle and a little below center, and the chest core low on the body.

**Signature moves and weak points.** The Blizzard Blower blows a **wall of
snow** down the screen with one gap to fly through (a sweep). The Cryo
Sentinel **charges** down its lane, breathes a sweeping **wall of frost** in
phase 2, and still charges when it's wobbly. Its two **shoulder cannons** are
weak points: each fires its own fan of ice, and while they're on, shots at the
middle just go *clink*. Weak points are separate pictures, drawn on top of the
boss at fixed spots (see "Frostline boss parts" in ASSETS.md). When one is
shot off it bursts into bolts, and the game draws a broken, sparking stub
where it was, so the boss's own pictures can keep showing it.

## The secret (noticeable, not obvious)

On Frozen Lake, Null has put four **Signal Jammer** towers right at the very
edges of the screen, by the shore. They don't shoot, so they're easy to fly
past. Scrap all four and the droid hears a hidden signal: the **Crystal Cave**
opens. The mentor drops a clue before the level ("Something's jamming my
radio. Keep an eye on the shore.").

So the Jammer must clearly read as **something to shoot** (ring eye, Null's
purple, a blinking red light), but sit at the edge where a kid has to choose to
go and get it. Keep the edge props near it calmer so it stands out a little.

## Shop parts added in the depth pass (tier 2)

| Part | Slot | Unlocked by | Look |
|---|---|---|---|
| Snow Globe | Shield Core | Whiteout | A glass snow globe on a little wooden base, with a tiny ship and swirling snow inside |
| Snow Owl | Hull | The Ice Fortress | A round, fluffy-looking fighter with broad rounded wings like a snowy owl, two big round "eye" lights on the nose, icy white-blue plates |

*Depth pass: every world's shop is one **tier** stronger than the last, and its robots are tougher to match. Numbers: [new-weapons.md](new-weapons.md#the-power-curve-depth-pass).*
