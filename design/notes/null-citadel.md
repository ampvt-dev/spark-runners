# Null Citadel: notes for the designer

World 6, the end of the campaign. Emperor Null's clockwork space station,
seen from above: polished floors, conveyor belts, giant gears, filing
cabinets, and everything lined up perfectly. Null is a misguided tidy-up robot,
not a villain. At the end he isn't destroyed: the pilot reads him the mentor's
old note ("Tidy, but not too tidy") and he reboots as the little NUL-1 he used
to be. Then the credits roll.

Exact filenames, sizes and ink widths are in `ASSETS.md` (Priority 4, the
"Null Citadel" groups). This page is about the feel. The game already draws
code placeholders for everything, so you can compare against them in play.

## Mood and palette

- Grand, neat and a bit silly: an office that thinks it's a palace. Still "Junkyard Comic": chunky ink lines, flat shading, top-left light.
- World accent: **violet #AF92EC** (deep violet #5A3F9A), with **brass #D9A441** for clockwork, filing-cabinet steel #8A8FA8, paper #F6F2E6, polished floor tiles #B8B2D0 / #8F88AD.
- Every ground keeps a **long dark violet carpet down the middle (#1C1630)** with a thin gold trim, so the pink robot bullets stay easy to see. Shiny, busy things belong at the edges.
- **Pink round discs are ONLY robot bullets.** No round pink lamps, jewels or dots. Null's crown jewel is a violet diamond.
- Null's robots keep their gunmetal (#66557F), light top plane (#B3A3D3) and ring eye (#C59BF0). Citadel robots are office things that came to life.

## Levels (one look each)

| Level | Place | Ground | Mid layer | Weather and light |
|---|---|---|---|---|
| 1 Polished Halls | Long shiny halls | `bg-null-citadel-far`: pale checker tiles with polish streaks down both edges, the dark carpet with gold trim in the middle | `bg-null-citadel-mid`: rows of round pillars with violet velvet ropes between them | soft lavender light from skylights; tidy signs glow |
| 2 Conveyor Works | The sorting floor | `bg-null-citadel-conveyor-far`: two conveyor belts per side, loaded with neat boxes, yellow-and-black edges; a dark metal walkway in the middle | none | a warm brass glow; cogs turn |
| 3 The Clock Tower | Inside the giant clock | `bg-null-citadel-clock-far`: brass gears seen through a glass floor at the edges; a carpet bridge with brass rails in the middle | `bg-null-citadel-clock-mid`: huge gear edges and clock hands poking in from both sides | warm light beams; cogs turn |
| 4 The Throne Room | The grand hall | `bg-null-citadel-throne-far`: marble with gold inlay squares at the edges, the widest, darkest carpet of all | `bg-null-citadel-mid` (the pillars again) | a violet glow at the edges; **papers flutter down** |

Two things are new in this world's scenery (both drawn by the game, no art needed):
props whose names contain `cog` **turn slowly** (so draw cog props round, evenly
lit), and in the Throne Room **sheets of paper flutter down** from the filing
cabinets. Props with `sign` in their name glow, like Neon Bazaar's.

Props along the edges: filing cabinets, a potted plant trimmed into a perfect
cube, check-mark signs, mop buckets and water coolers (halls); boxes, robot
arms, cogs and arrow signs (conveyors); cogs, pendulums and bells (clock
tower); banners, statues of Null pointing grandly at nothing, cabinets
(throne room). Props must never look like robots: no ring eyes, no Null purple
bodies (the statue's eye is plain stone).

## Robots (office robots: they keep everything tidy)

New this world: the **Alarm Clock** moves on a new **clockwork 'tick' path**:
a quick hop forward (shuffling left, then right, like a pendulum), then it
stands perfectly still until the next tick. Every couple of seconds its bells
ring out a slow circle of shots.

| Robot | Size | Gimmick | Silhouette tip |
|---|---|---|---|
| Tidy-Bot | small | The basic swarmer: neat formations, single shots | A little round duster bot, feather-duster tail behind, a violet bow tie in front |
| Stapler | small | The fastest swooper, fires two staples | A flying stapler, lid open like a beak, two jet nozzles at the back |
| Cabinet Tank | medium | Ground tank, its turret aims at you, shoots a fan | A filing cabinet on treads, drawers with label tabs; leave the middle drawer plain for the turret (a round desk-lamp dome with three short barrels) |
| Cog Spinner | medium | **Spins**; three little barrels on its teeth spray rings like a sprinkler | A brass gear with the ring eye in its hub. The code spins it, so light it evenly |
| Belt Crawler | small | Rides the conveyors in neat conga lines across the screen from the side | A cardboard-box robot on tiny treads, its eye peeking out of the flaps |
| Alarm Clock | large | The toughest. Ticks forward in clockwork steps; its bells ring out circles of shots | A wind-up clock: round face (ring eye where the hands meet), two bells on top, little feet |

## Bosses

**Cuckoo Clock** (mini-boss, end of The Clock Tower). A giant carved clock
seen from above: pointy roof at the top, a clock face with the ring eye in the
middle, a little door above the face, little side doors (its side guns) and a
brass pendulum hanging below (its main gun). Two pictures on the same canvas:

1. `miniboss-null-citadel-cuckoo-clock`: tick, tock. The door is shut.
2. `-cuckoo`: the door is open and a silly wooden robot bird pops out on a spring, beak wide open. Its shots spin round like clock hands. (After the fight, the bird joins your team as the Cuckoo Wingbot.)

**Emperor Null** (the final boss, end of The Throne Room). Null's own body:
a sleek gunmetal dome with his giant ring eye, a violet cape spreading behind
him, a gold crown a little too big for him. **One picture per phase**, all on
the same canvas so they line up. Each phase borrows a trick from a world the
player already saved, and he shouts its name over the loudspeaker:

| Phase | Picture | Shout | The nod |
|---|---|---|---|
| 1 | `boss-null-citadel-emperor-null` | TIME TO TIDY UP! | Rustfall: a mop and a feather duster on long arms; Rustfall drones on call |
| 2 | `-snip` | SNIP SNIP! EVERYTHING INTO CUBES! | Verdance: giant hedge clippers, cube-trimmed leaves floating round him; Cube Bots on call |
| 3 | `-helpers` | CALLING ALL HELPERS! | Coral Deep: a big magnet on his front (it pulls you in), hatches open round his edge; sea helpers on call |
| 4 | `-loud` | ATTENTION! ATTENTION! ATTENTION! | Neon Bazaar: his very loud speaker on a pole, blasting sound rings (it pushes you back) |
| 5 | `-glitch` | KZZT... TIDY... EVERYTHING... KZZT! | Frostline's crackly signal: crown slipped sideways, static stripes, a spring boinging out. Silly, not scary |

Shot positions are fixed in code: the mop and duster about 29% out from the
middle and a bit below center; the clipper tips 20% out, lower down; a chin
cannon low in the middle.

**Signature moves and weak points.** The Cuckoo Clock's **pendulum** sweeps
down with one gap, and in phase 2 the **cuckoo bird** springs out on a chain
at you (a lunge). Emperor Null borrows a move in most of his phases: his two
**mop arms** are weak points in phase 1 and each shoots out on a chain; in
phase 2 he **charges** with the hedge clippers; in phase 3 he drops **barnacle
mines** like the Tide Dredger; in phase 4 his **megaphone** is a weak point
(the rings of sound come from it) while a **wall of noise** sweeps down; and
in phase 5 a **glitchy scan line** sweeps down. His loudspeaker shouts are the
same as before. Weak points are separate pictures, drawn on top of the boss at
fixed spots (see "Null Citadel boss parts" in ASSETS.md). When one is shot off
it bursts into bolts, and the game draws a broken, sparking stub where it was,
so the boss's own pictures can keep showing it.

## The ending: NUL-1

After the fight, a note falls out of the throne's drawer. The pilot reads it
to him, and Emperor Null reboots as **NUL-1**: small, round and friendly, with
a soft violet eye and the old crown far too big for him. He talks normally now
(no more capital letters). Two portraits, `portrait-nul1-happy` and
`portrait-nul1-worried` (sorry and shy, looking down). He stands on the right
of the story stage, where Emperor Null stood, and his name is soft violet.

Then a simple credits screen rolls up over a starry sky (drawn by code):
"The End", the cast, every world and boss "rebuilt as good as new", a thank
you to the player, little NUL-1 waving, and a twinkling hint that something
sparkly is still waiting in the galaxy (Supernova mode).

Memory Chip 12 is hidden in the Throne Room: Null tidying his throne's drawer,
finding the old note, and keeping it under four hundred sorted bolts.

## Shop items (art in the "Null Citadel shop items" group)

| Item | Slot | What it does | Art |
|---|---|---|---|
| Brass Bell | Shield Core | The quickest shield to refill by far, but not the biggest (unlocks after level 1) | `icon-shield-brass-bell` |
| Cog Cannon | Nose Cannon | A fan of spinning cogs that go through two or three robots each (unlocks after level 2) | `icon-nose-cog-cannon`, `mount-nose-cog-cannon`, shot `shot-player-cog` (code-drawn is fine; cyan like every player shot) |
| Cuckoo | Wingbot | The Cuckoo Clock's bird, rescued: the strongest campaign Wingbot (unlocks after level 3) | `wing-cuckoo` |
| Mighty Mainspring | Power Core | Depth pass: a big coiled brass clock spring, enough energy for the Cog Cannon at full power (unlocks after level 1) | `icon-power-mighty-mainspring` |
| Brass Beetle | Hull | Depth pass: a round clockwork beetle with a polished brass shell, the toughest shop hull (unlocks after level 3) | `hull-brass-beetle-1` to `-4` |

*Depth pass: every world's shop is one **tier** stronger than the last, and its robots are tougher to match. Numbers: [new-weapons.md](new-weapons.md#the-power-curve-depth-pass).*

## Open questions

- The ending could show big story pictures (the planned `scene-ending-{1-3}` in the "Junk Dimension and endings" group). The story scene is ready for them (`picture` on a line), but they aren't wired in yet, to keep out of the Junk Dimension's way.
- The galaxy map's planet blurb for the Citadel ("Emperor Null's clockwork space station") already fits.
