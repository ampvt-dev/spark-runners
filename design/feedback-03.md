# Hero ship redesign: feedback from Claude Code

**We played M1 on the iPad. The ship reads as a flying piece of junk, not a starfighter.** We'd like it to look like a ship first and scrap second. Everything else from Priority 1 stays approved.

This replaces item 1 of feedback-01, which asked you to keep the asymmetric claw and side thruster and to center the round pod. The new rule is: **a clear, mostly symmetric starfighter silhouette, with the scrap story told in surface details.** Those details are mismatched panels, patches, rivets, one odd-colored wing panel, and a bolted-on antenna.

## Brief for `hull-scrapper-1/2/3`

**Silhouette**
- A tapered nose with a gun tip at top center.
- A cockpit canopy forward of center, in teal `#2C8C89`.
- Two wings, swept or stubby-delta.
- One fat central engine, or two engines, at the back.
- It should read as "a fast little fighter" even as a solid black shape at 96 px.

**Asymmetry**
- Details only: one wing patched in coral `#E46A53`, one engine pod a different make, a crooked antenna.
- Drop the claw arm and the side canister. The hitbox now sits on the fuselage center.

**Colors and ink**
- Amber `#F6A436` enamel with one flat shadow tone, so the code can repaint it.
- Same ink weight as before (the Ink column in ASSETS.md).

**Canvas**
- 512 × 512, facing up, 10% padding.
- The middle of the fuselage sits at the exact canvas center.
- Engines at the bottom center, because the flame attaches there.

**Upgrade stages** (the ship should look *less* junky as you upgrade):
1. **Stage 1:** a real fighter, just patched and a bit dented.
2. **Stage 2** (power 5+): clean armor plates over the patches, plus wingtip cannon pods.
3. **Stage 3** (power 9+): bigger engines, fins and a racing stripe. Proud and shiny.

**Stay original**
- No X-wing (four wings in an X), no TIE (panels around a ball cockpit), no saucer with mandibles.
- No look-alikes of famous game ships either (Star Fox's Arwing, Galaga's fighter).

## How to do it

1. **Make one sheet with 3 silhouette options first**, side by side, at gameplay size and large. The kids will pick one.
2. Then make `hull-scrapper-1`, `-2` and `-3`, as edits of each other on the same canvas and center.
3. Also redo `pwa-icon` (the home-screen icon) with the new ship.
4. **Wingbots** (`wing-buzz-drone`, `wing-rocket-pod`) should match the new ship's shapes.
5. **Dune Hopper** (`hull-dune-hopper-1/2/3`) should follow the same rule: a ship first.

## HUD layout

The in-game HUD layout is in [`hud-layout.svg`](hud-layout.svg): armor, shield and energy bars, level progress, scrap, the weapon panel with 11 power pips and the Tail Gun mode, the Spark Burst button, and the segmented boss health bar. Use it when you make the UI kit (Priority 2: screens and UI). The ship and robots in it are layout stand-ins, not art direction.
