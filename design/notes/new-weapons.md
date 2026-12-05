# New weapons: four Nose Cannons and three Wingbots

*Balance notes for the lead. The numbers live in `src/data/noseCannons.ts` and `src/data/wingbots.ts`; the rules (missile speed, V angles, saw bites, blast reach) live in `src/systems/` and are tested in `tests/weapons.test.ts`.*

*The depth pass moved every part onto one power curve, so the numbers in the tables below are the old ones. The numbers now are in [The power curve (depth pass)](#the-power-curve-depth-pass) at the end.*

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

## The power curve (depth pass)

*The gameplay depth pass. Tiers: `src/data/tiers.ts`. Toughness: `src/systems/toughness.ts`. Ship Power: `src/systems/power.ts`. All checked in `tests/power.test.ts`.*

**Tiers.** Each world's shop sells gear for one tier: Rustfall 1, Frostline 2, Verdance 3, Coral Deep 4, Neon Bazaar 5, Null Citadel 6, the Junk Dimension 3 (you can reach it around Verdance), the Supernova Hangar 7.

**The curve.** A tier's best cannon does about 16 damage a second at power 1 in tier 1, and **1.5 times** as much for each tier after that. Each power level adds about a quarter (power 11 is about 10 times power 1). Every cannon needs about 12.75 energy a second at power 1; at power 11 it needs about what its own tier's best Power Core makes, so **every Power Core can feed the best cannon of its own world**. Each part keeps its style, so a few sit a little under the curve: the Rivet Blaster (0.875), the **Scatter Pipe (0.8: it hits everything, so each pellet is weaker; it was far too strong)**, the Bolt Driver and the Wishbone (0.95). Tail Guns are about a third of their tier's cannon, Wingbots about 8 × 1.5 for each tier after the first. Prices climb with tier.

**Missiles** (Boom Tube, Mini Boom, Bubble Popper) now have a real blast: blast damage is about 0.6 of the hit, and the Boom Tube's blast grows from 75 to 130 wide. Every blast shows a cheap, code-drawn gold **boom ring** (`src/game/fx.ts`).

**Toughness.** A robot's or boss's armor is multiplied by its world's toughness when it arrives (two lines in `LevelScene.ts`, beside Cadet/Ace): Rustfall 1, Frostline 1.25, Verdance 1.6, Coral Deep 2.1, Neon Bazaar 2.8, Null Citadel 3.7, Junk Dimension 1.6, Far Rift 5. In Supernova every world is at least as tough as the Null Citadel, with Supernova's 1.6 on top. Robots never look at your ship.

**Ship Power** adds the ship up into one number: damage a second (nose, tail, wings; a gun the Power Core can't keep up with counts less) plus armor, shield and energy. Each world suggests a Ship Power (a ship part that grows by tier, plus a damage part that grows with toughness). The galaxy map badge is green **Ready** from 90% of the suggestion, yellow **Tough** from 60%, red **Upgrade!** below that.

| World | Suggested on Cadet | on Ace | in Supernova (Ace) |
|---|---|---|---|
| Rustfall | 53 | 51 | 301 |
| Frostline | 93 | 115 | 352 |
| Verdance | 122 | 156 | 411 |
| Coral Deep | 164 | 215 | 476 |
| Neon Bazaar | 224 | 304 | 551 |
| Null Citadel | 310 | 432 | 636 |
| Junk Dimension | 122 | 156 | 411 |
| Far Rift | 443 | 635 | 955 |

For comparison: a new ship is 51 (Ace) or 53 (Cadet); each tier's best gear (cannon at power 5, Tail Gun at power 3, two Wingbots) is about 117, 156, 220, 304, 415, 565 and 780 for tiers 1 to 7. So on Ace the last world's gear at power 5 is Ready, gear from two worlds back is Tough, and the starter ship says Upgrade! from Frostline on.

**Browser check (Ace, simple autopilot, 30 seconds of *Glow Reef*):** the starter ship scrapped 15 of 37 robots; tier-4 gear (Bubble Popper and Back Splash at power 5, Reef Ray, Bubble Wrap, Tide Turbine, two Torpedo Pups) scrapped 35 of 36. Rustfall plays as before (its toughness is 1 and the Rivet Blaster's power 1 is unchanged).

**New parts** (appended to the end of their lists, so old save codes still read the right parts):

| World | New parts |
|---|---|
| Frostline | **Snow Owl** hull (Frostline 4), **Snow Globe** shield (Frostline 3) |
| Verdance | **Tree Frog** hull (Verdance 4), **Firefly Jar** Power Core (Verdance 1), **Thistle Blaster** cannon (Verdance 2: thorns that start out wide and cross in front of the ship) |
| Coral Deep | **Reef Ray** hull (Coral Deep 4), **Tide Turbine** Power Core (Coral Deep 2), **Bubble Popper** cannon (Coral Deep 1: a fan of bubbles that bob out, then zoom and pop) |
| Neon Bazaar | **Neon Moth** hull (Neon Bazaar 4), **Arcade Reactor** Power Core (Neon Bazaar 2) |
| Null Citadel | **Brass Beetle** hull (Null Citadel 3), **Mighty Mainspring** Power Core (Null Citadel 1) |

Art rows are in [ASSETS.md](../../ASSETS.md) under "Depth pass" (Priority 4); code-drawn placeholders are in the game now.

**Every part now:**

| Nose Cannon | Tier | Unlocks after | Price | Power price | Damage a second, power 1 / 6 / 11 | Energy a second, power 1 / 11 |
|---|---|---|---|---|---|---|
| Rivet Blaster | 1 | start | 0 | 100 | 14 / 44 / 140 | 13 / 38 |
| Scatter Pipe | 1 | rustfall-1 | 500 | 120 | 13 / 41 / 131 | 13 / 38 |
| Wishbone | 1 | rustfall-2 | 800 | 140 | 15 / 48 / 152 | 13 / 38 |
| Bolt Driver | 1 | rustfall-3 | 1100 | 160 | 15 / 48 / 152 | 13 / 38 |
| Wrench Saw | 1 | rustfall-4 | 1400 | 170 | 16 / 51 / 161 | 13 / 38 |
| Boom Tube | 2 | frostline-1 | 1800 | 200 | 24 / 76 / 243 | 13 / 52 |
| Nail Gun | 2 | frostline-2 | 2200 | 220 | 24 / 76 / 243 | 13 / 52 |
| Thistle Blaster | 3 | verdance-2 | 2600 | 240 | 36 / 115 / 365 | 13 / 68 |
| Bubble Popper | 4 | coral-deep-1 | 3000 | 250 | 53 / 172 / 546 | 13 / 85 |
| Neon Noodle | 5 | neon-bazaar-3 | 3500 | 270 | 82 / 255 / 819 | 13 / 104 |
| Cog Cannon | 6 | null-citadel-2 | 4200 | 300 | 123 / 393 / 1247 | 13 / 128 |
| Star Shower | 7 | supernova | 5000 | 340 | 186 / 572 / 1848 | 13 / 132 |

| Tail Gun | Tier | Unlocks after | Price | Damage a second, power 1 / 6 / 11 | Energy a second, power 1 / 11 |
|---|---|---|---|---|---|
| Back Blaster | 1 | rustfall-1 | 300 | 6 / 18 / 58 | 4 / 20 |
| Seed Spitter | 3 | verdance-1 | 1900 | 13 / 40 / 128 | 3 / 24 |
| Back Splash | 4 | coral-deep-3 | 2400 | 20 / 60 / 193 | 3 / 28 |

| Wingbot | Tier | Unlocks after | Price | Damage a second |
|---|---|---|---|---|
| Buzz Drone | 1 | start | 350 | 7 |
| Rocket Pod | 1 | rustfall-2 | 700 | 8 |
| Saw Bot | 2 | frostline-1 | 800 | 8 |
| Wishbone Jr | 2 | frostline-3 | 900 | 11 |
| Mini Boom | 2 | frostline-cave | 1200 | 12 |
| Bumble Bot | 3 | verdance-grotto | 1500 | 16 |
| Vac Pup | 3 | junk-dimension-1 | 1700 | 18 |
| Torpedo Pup | 4 | coral-deep-2 | 2000 | 27 |
| Firework Pod | 5 | neon-bazaar-shop | 2400 | 40 |
| Cuckoo | 6 | null-citadel-3 | 2900 | 60 |
| Twinkle | 7 | supernova | 3400 | 91 |

| Hull | Tier | Unlocks after | Price | Armor | Speed |
|---|---|---|---|---|---|
| Scrapper | 1 | start | 0 | 10 | 900 |
| Dune Hopper | 1 | rustfall-2 | 600 | 7 | 1150 |
| Tin Turtle | 1 | rustfall-3 | 1300 | 16 | 720 |
| Snow Owl | 2 | frostline-4 | 1700 | 16 | 940 |
| Tree Frog | 3 | verdance-4 | 2200 | 18 | 980 |
| Reef Ray | 4 | coral-deep-4 | 2700 | 20 | 1020 |
| Neon Moth | 5 | neon-bazaar-4 | 3200 | 22 | 1060 |
| Brass Beetle | 6 | null-citadel-3 | 3800 | 24 | 1100 |
| Rift Runner | 7 | true ending | 0 | 26 | 1180 |

| Shield Core | Tier | Unlocks after | Price | Size | Recharge a second | Wait after a hit (s) |
|---|---|---|---|---|---|---|
| Tin Dome | 1 | start | 0 | 8 | 2 | 1.5 |
| Hubcap | 1 | rustfall-1 | 450 | 12 | 3 | 1.2 |
| Snow Globe | 2 | frostline-3 | 1200 | 15 | 3.5 | 1.15 |
| Couch Cushion | 3 | junk-dimension-lost-found | 1600 | 20 | 2.5 | 1.8 |
| Bark Shield | 3 | verdance-3 | 1900 | 18 | 4 | 1.1 |
| Bubble Wrap | 4 | coral-deep-1 | 2300 | 22 | 4.5 | 1 |
| Umbrella | 5 | neon-bazaar-1 | 2800 | 26 | 5 | 0.95 |
| Brass Bell | 6 | null-citadel-1 | 3400 | 24 | 7 | 0.7 |
| Star Halo | 7 | supernova | 4000 | 24 | 8.5 | 0.6 |

| Power Core | Tier | Unlocks after | Price | Energy a second | Battery |
|---|---|---|---|---|---|
| Battery Can | 1 | start | 0 | 18 | 40 |
| Dynamo | 1 | start | 400 | 28 | 60 |
| Turbo Kettle | 1 | rustfall-2 | 1000 | 40 | 80 |
| Thunder Toaster | 2 | frostline-2 | 2400 | 56 | 100 |
| Firefly Jar | 3 | verdance-1 | 2800 | 72 | 120 |
| Tide Turbine | 4 | coral-deep-2 | 3200 | 90 | 140 |
| Arcade Reactor | 5 | neon-bazaar-2 | 3600 | 110 | 160 |
| Mighty Mainspring | 6 | null-citadel-1 | 4200 | 136 | 190 |
