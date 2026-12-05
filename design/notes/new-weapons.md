# New weapons: four Nose Cannons and three Wingbots

*Balance notes for the lead. The numbers live in `src/data/noseCannons.ts` and `src/data/wingbots.ts`; the rules (missile speed, V angles, saw bites, blast reach) live in `src/systems/` and are tested in `tests/weapons.test.ts`.*

The playtester asked for "more variety or weird on-theme weapons". Each new gun plays differently, not just harder:

| Gun | What it's for | How it feels |
|---|---|---|
| **Wishbone** | Lining robots up on an arm | A V of shots with nothing up the middle. You fly a little to the side of a robot, not under it. |
| **Wrench Saw** | Getting brave and close | No bullets: a spinning blade in front of the nose bites everything it touches. From power 5 it eats robot bullets too. |
| **Boom Tube** | Leading a target | Slow missiles that creep for about 0.3 s, then kick in. A big hit plus a small blast that hurts nearby robots. |
| **Nail Gun** | Lots of tiny hits, straight ahead | The fastest fire rate, but forward only. It gets more columns, never wider angles. |

All seven are **appended** to the end of their lists, so old save codes still read the right parts.

## Prices and unlocks

| Part | Price | Power price | Unlocks after |
|---|---|---|---|
| Wishbone (nose) | 800 | 140 | Rustfall 2, *Crawler Canyon* |
| Wrench Saw (nose) | 1400 | 170 | Rustfall 4, *Scrapjaw's Den* |
| Boom Tube (nose) | 1800 | 200 | Frostline 1 |
| Nail Gun (nose) | 2200 | 220 | Frostline 2 |
| Saw Bot (wingbot) | 800 | — | Frostline 1 |
| Wishbone Jr (wingbot) | 900 | — | Frostline 3 |
| Mini Boom (wingbot) | 1200 | — | **Frostline's secret Crystal Cave** |

Prices continue the old curve (Scatter Pipe 500, Bolt Driver 1100). The Mini Boom is a reward for finding the secret cave, so a pilot who never finds it never sees it in the shop. The unlock test now accepts secret levels.

## Energy (the agreed cap)

Every new cannon uses Power Core energy. At power 1 each needs at most 13.5 energy a second, the same as the Bolt Driver (4.5 shots × 3). It rises with power like the old guns:

| Gun | Power 1 | Power 5 | Power 11 |
|---|---|---|---|
| Rivet Blaster (old) | 14.0 | 24.0 | 55.0 |
| Bolt Driver (old) | 13.5 | 20.0 | 39.0 |
| Wishbone | 13.3 | 27.0 | 56.0 |
| Wrench Saw | 13.3 (only while biting) | 27.0 | 54.0 |
| Boom Tube | 13.3 | 19.6 | 45.0 |
| Nail Gun | 13.5 | 25.2 | 55.8 |

The Wrench Saw pays energy per **bite**, so it costs nothing while it isn't touching anything. With the stall rule on main, a saw kept on a boss will run dry like any other gun. Watch for that in the balance pass.

## Damage per second (if every shot hits)

| Gun | Power 1 | Power 5 | Power 11 |
|---|---|---|---|
| Rivet Blaster (old) | 14 | 32 | 154 |
| Bolt Driver (old) | 14 | 30 | 98 |
| Wishbone | 28 (about 14 on one robot: one arm hits) | 54 | 192 (wide spread) |
| Wrench Saw | 21 | 45 | 144 |
| Boom Tube | 20 (incl. blast) | 53 | 174 (4 tubes, rarely all hit) |
| Nail Gun | 18 | 36 | 144 |

The Saw's high number is the price of risk: you must touch robots, and bosses shoot back. The Boom Tube's number assumes every missile hits. In a browser test with a simple autopilot (power 7, three tubes), about one volley in three landed a head-on hit, so real damage is well under the table.

## Level by level

**Wrench Saw** (bites a second, damage a bite, blade reach in front of the muzzle, blade radius):
power 1: 7/s, 3 dmg, reach 40, radius 30 → power 5: 9/s, 5 dmg, radius 34, **eats shots** → power 11: 12/s, 12 dmg, reach 50, radius 40. The blade picture grows with power (72 → 96 units).

**Boom Tube** (missiles creep at 140 for `kickAfter`, then reach 1000 within 0.12 s):
power 1: 1 tube, 1.4/s, 10 dmg, blast 50 / 4 dmg, kick 0.3 s → power 4: 2 tubes → power 7: 3 tubes → power 10: 4 tubes → power 11: 1.5/s, 20 dmg, blast 80 / 9 dmg, kick 0.2 s.

**Wishbone** (speed 1150): power 1: one arm each side at 10°, 7/s, 2 dmg → power 6: a second arm at 24° → power 10: inner arm doubled → power 11: arms at 14°, 28°, 42°.

**Nail Gun** (speed 1500, columns 10 apart): power 1: 1 column, 18/s, 1 dmg → power 4: 2 columns → power 7: 3 → power 9: 2 dmg → power 11: 4 columns.

## Wingbots: about a third of a same-price cannon

Wingbots use their own battery (no Power Core energy), like the Buzz Drone and Rocket Pod.

| Wingbot | Price | Behaves | Damage a second | Compared with |
|---|---|---|---|---|
| Saw Bot | 800 | A small spinning blade, out to the side and a bit ahead. Bites what it touches, 4 times a second, 2 dmg. | 8 (touching) | Wishbone 800: 28 (14 on one robot) |
| Wishbone Jr | 900 | A tiny V (±9°), 4.5 times a second, 1 dmg a shot. | 9 (both arms) | Wishbone 800 / Bolt 1100 |
| Mini Boom | 1200 | A small slow-start missile every 1.4 s: 7 dmg plus a 44-wide blast of 3. It only fires when a robot is up ahead, at most 110 to the side. | about 7 | Bolt Driver 1100: 14, Wrench Saw 1400: 21 |

Playtesters said the old side bots "didn't do much", so none of these is under a third. The Saw Bot is kept under half the Wrench Saw (a test checks this).

## Co-op

Saw bites and missile blasts go through `hitRobot` / `hitBoss`, like bullets, so they reach the partner's iPad in the hit batch. A partner's saw and missiles only make sparks and blasts on your screen; the real damage comes from their iPad.

## Art (placeholders are in the game now)

All in [ASSETS.md](../../ASSETS.md) under "New weapons" (Rustfall shop at Priority 2, Frostline shop at Priority 4).

| File | Size | On screen |
|---|---|---|
| `icons/icon-nose-wishbone.png`, `-wrench-saw`, `-boom-tube`, `-nail-gun` | 256 × 256 | 96 |
| `ships/mount-nose-wishbone.png`, `-wrench-saw`, `-boom-tube`, `-nail-gun` | 256 × 256 | 40 |
| `bullets/blade-wrench-saw.png` | 256 × 256 | 72, up to 96 at power 11. Must be perfectly round: the code spins it. |
| `bullets/shot-player-missile.png` | 128 × 128 | 16 × 40 (the Mini Boom shows it at 70%) |
| `bullets/shot-player-chevron.png` | 128 × 128 | 16 × 20 (code-drawn is fine) |
| `bullets/shot-player-nail.png` | 128 × 128 | 6 × 24 (code-drawn is fine) |
| `ships/wing-saw-bot.png` | 256 × 256 | 56, round (the whole bot spins) |
| `ships/wing-mini-boom.png`, `ships/wing-wishbone-jr.png` | 256 × 256 | 48 |
| `audio/sfx-saw-bite`, `sfx-missile-launch`, `sfx-boom` | — | synth stand-ins play for now |

## For the balance pass

- The old guns weren't touched.
- If running dry starts to hurt more, the Wishbone and Nail Gun at power 11 (about 56 a second) are the thirstiest new guns, like the Rivet Blaster.
- The Wrench Saw's shot-eating from power 5 is strong against bullet-heavy bosses. If it's too safe, move `eatsShots` to power 7.
