# The 1.1 difficulty pass (Dec 8, 2026)

The owner beat 1.0, then wrote three notes:

> **11.** Weapons are too strong or conversely the enemies are too weak. As the game progresses there is no progression of enemy strength and so they get power crept almost immediately. The enemies (and bosses too) need to pose more of a threat. [...] 1 star doubles enemy effectiveness, 2 star triples, and 3 star quintuples.
>
> **12.** Dodging enemies and getting hit should be a skill.
>
> **13.** Add cosmetics that unlock based on how many enemies you've killed, how many secrets you've found, how many lore chips you've read, how much scrap you've collected, etc.

## What was wrong (the numbers)

- **Robot bullets did 1 damage in every world.** A starter ship has 10 armor + 8 shield. A Null Citadel ship has 24 + 24, and its shield refills 7 to 8.5 a second. Every hit also gave 0.8 s of safety, shield hits too. So late in the game a stream of bullets barely scratched you, and dodging didn't matter.
- **Gear outgrew robot armor.** Each tier's best gear is about 1.5× the last, but toughness only grew about 1.3× a world. With each world's own gear at power 8, you scrapped Null Citadel robots about **1.8× faster** than Rustfall's.

## Note 11: robots keep up, then get scarier

Each world has one **threat** row (`THREAT` in `src/systems/toughness.ts`):

| World | Armor | Punch (bullet damage) | Fire rate | Bullet speed | Flyer speed |
|---|---|---|---|---|---|
| Rustfall | 1 | 1 | 1 | 1 | 1 |
| Frostline | 1.4 | 1.5 | 1.08 | 1.04 | 1.04 |
| Verdance (and the Junk Dimension) | 2 | 2 | 1.16 | 1.08 | 1.08 |
| Coral Deep | 2.9 | 2.5 | 1.24 | 1.12 | 1.12 |
| Neon Bazaar | 4.2 | 3 | 1.32 | 1.16 | 1.16 |
| Null Citadel | 6 | 4 | 1.4 | 1.2 | 1.2 |
| Far Rift | 8.5 | 5 | 1.5 | 1.25 | 1.24 |

- **Armor** now grows about as fast as the gear, so with each world's own gear its robots take about as long to scrap as Rustfall's did (before: up to 1.8× faster).
- **Punch, fire rate and speeds** climb on top, so every world is more dangerous than the last. Hits-to-empty with each world's best hull and shield goes from 18 (Rustfall) to 12 (Null Citadel) to 10 (Far Rift), while bullets come faster and more often.
- **Bosses** get all of it: about 60% more armor in the Null Citadel, harder-hitting shots and signature moves.
- **Cadets** feel half the growth in punch, fire rate and speed (`CADET_THREAT`), and keep their bigger shield. A Cadet in the Null Citadel takes 2.5 a hit, not 4.
- **Supernova:** every campaign world is at least as dangerous as the Null Citadel.
- **Endless:** punch starts at 2 and climbs with heat to 3 (Cadet) or 5 (Ace). (Version 1.2 changed this: it now keeps climbing, see `src/systems/endless.ts`.)
- **Rustfall is unchanged:** it's where you learn.
- Secret robots (the Neon letters and friends) keep their written speed, and the letters' armor was scaled so the chase stays exactly as hard as before.
- The galaxy map's suggestions mean the same as before (`MORE_ROBOTS` 1.16 → 1.04, since toughness now does the growing).

**Star levels** (`src/systems/stars.ts`), as asked: Star 1, 2 and 3 make robots and bosses **2×, 3× and 5× as strong**: armor AND hit damage. They still shoot 10% more often and bring 10% more flyers per star. Scrap pays 1.5×, 2× and 3×; the first clear pays 200, 300 or 500.

> Heads-up: Star 3 in the late worlds is brutal on purpose (a Null Citadel Star 3 bullet hits an Ace for 20). It's a challenge for a maxed ship. If it's too much, `STAR_STRENGTH` is one line.

## Note 12: dodging is a skill

- **The heart.** A glowing dot and ring in the middle of the ship, exactly the size of the spot bullets can hit (the hull's `hitRadius`, 12 to 16 units). The wings never get hit, so you can weave through gaps that look too small. The droid explains it the first time a bullet comes close.
- **Hits hurt now.** A hit the shield soaks up gives only **0.3 s** of safety (an armor hit still gives 0.8 s), so flying through a stream of bullets really costs you.
- **Close calls.** A robot bullet that passes within 26 units of the heart and flies clear without touching it is a close call: +2% Spark meter, and 1 scrap each on the results screen. A bullet that comes close and then hits never counts. Every 10th one in a level cheers "Close calls ×10!".
- **Untouchable!** Clear a level without a single hit (shield hits count) for +150 on top of the usual no-hit bonus.

Rules: `src/systems/closeCalls.ts`. Numbers to tune: `CLOSE_CALL_GAP`, `SPARK_PER_CLOSE_CALL`, `CLOSE_CALL_SCRAP`, `UNTOUCHABLE_BONUS`, and `SAFE_AFTER_SHIELD_HIT` in `src/game/objects/Player.ts`.

## Note 13: earned paints and stickers

Never sold; the Paint Shop's new **Earned** tab shows each goal and how close you are.

| Goal | Reward |
|---|---|
| Scrap 500 robots | Scrapper Steel paint |
| Scrap 1,500 robots | Wrench Master sticker |
| Scrap 5,000 robots | Rumble Orange paint |
| Earn 5,000 scrap | Bolt Jar sticker |
| Earn 25,000 scrap | Copper Penny paint (shimmers) |
| Find 3 secrets | Treasure Map sticker |
| Find all 8 secrets | Mystery Violet paint (shimmers) |
| Read 5 Memory Chips | Chip Reader sticker |
| Read all 15 Memory Chips | Memory Mint paint |
| 100 close calls | Close Call sticker |
| 1,000 close calls | Near Miss Neon paint (shimmers) |
| Clear 5 levels without losing armor | Not a Scratch sticker |
| Beat 10 bosses | Boss Buster sticker |
| Earn 10 Star level stars | Star Collector sticker |
| Earn 30 Star level stars | Starlight paint (shimmers) |

- Counts cover all play: levels, quitting, crashing out, and Endless. Pilots from 1.0 get anything they've already earned the first time 1.1 loads (robots scrapped, secrets, chips and stars were already counted).
- Save codes keep earned paints and stickers like bought ones. The new counts aren't in codes (they'd make codes much longer), so a restored pilot's counts start from what their earned rewards prove.
- The 8 stickers have code-drawn placeholders until the designer's PNGs arrive (they're in ASSETS.md, priority 4).

Rules: `src/systems/milestones.ts`. The goals are the `earn:` entries in `src/data/cosmetics.ts`.

## Co-op

Robots' armor changed, so both iPads must run 1.1: `PROTOCOL_VERSION` is now 4. The relay already turns away a guest whose version isn't the host's, so it needs no redeploy.
