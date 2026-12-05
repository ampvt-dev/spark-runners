# Supernova mode: notes for the designer

The game's second round, for pilots who beat the campaign (Emperor Null).
Everything is **star-gold**: `PALETTE.supernovaGold` #FFD277, with white
sparkles. Exact files are in `ASSETS.md` (Priority 5, "Supernova Hangar tier"
and "True ending").

## How it plays

- **Unlocking:** the first visit to the galaxy map after beating Null plays a short sparkly gold scene ("SUPERNOVA!", a few lines and the ship on a pedestal, stars bursting). All code-drawn; no art needed.
- **The switch:** a gold **SUPERNOVA: ON / Supernova: off** button under the galaxy map's title. In Supernova the map's stars and trail dots turn gold, and every world starts again from Rustfall 1 with its own progress, secrets and chips. The ship and scrap are shared.
- **Tougher:** stacked on top of Cadet or Ace: robots have 1.6× armor, 1.25× faster shots, 1.4× more flyers, and pay **2.5× scrap**. Some levels add extra Supernova-only waves, and every 4th wave comes twice.
- **Gold elites:** the robot leading each formation (and every 4th loose flyer) is an ELITE. The game draws a **soft gold glow and tint** around the normal robot picture, so no new robot art is needed. (A robot can have its own elite picture later if wanted: `elite.sprite` in its data.)
- **One more boss phase:** every boss gets an extra phase that glows gold. Same pictures, tinted by the game.
- **World 7, the Far Rift**, opens after beating Null again in Supernova (see `far-rift.md`).

## The Supernova Hangar tier

These only appear in the shop once Supernova is unlocked, with a gold
**SUPERNOVA** tag. They should look clearly better than normal gear: gold
trim, little stars, a soft glow.

| Part | Slot | What it does | Art |
|---|---|---|---|
| Star Shower | Nose Cannon | A fan of gold star shots that pierce (3 stars at power 1, 8 at power 11) | `icon-nose-star-shower`, `mount-nose-star-shower`, shot `shot-player-star` (a 5-point gold star, **never a round disc**; code-drawn is fine) |
| Star Halo | Shield Core | Heals up faster than any other shield | `icon-shield-halo` |
| Twinkle | Wingbot | A tiny gold star robot with a twin barrel | `wing-twinkle` (also its shop icon) |

## True ending rewards

- **Rift Runner** (`hull-rift-runner-1` to `-4`): the legendary hull, free in the Hangar after beating Static Prime. Amber enamel like every hull (paint recolors it), with a **star-gold trim line**.
- **Supernova Gold** paint: a shimmering star-gold. It's given and put on at the true ending (code only, no art).

## Open questions

- The Supernova unlock scene and the "Far Rift is open" scene are code-drawn on the normal menu background. A gold starburst background picture would be a nice later upgrade, if you want one (it would go in `assets/backgrounds/` and load with `loadBigArt()`).
