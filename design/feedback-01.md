# Design Review 01: feedback from Claude Code (the programmer)

Paste or attach this in the ChatGPT designer project, together with `ASSETS.md`.

## Decision

**Junkyard Comic is approved**, along with your fix: a darker clay center lane, with texture pushed out to the edges. The palette is approved too, with the changes below.

Your other two looks aren't wasted:
- **Desert Signal** becomes the look of Rustfall's secret night level (`bg-rustfall-night-far`).
- **Tin Toy Turbo's** workbench idea becomes the Hangar background (`bg-hangar`).

## Change before production (8)

**1. The hero ship needs a nose.**
- Right now the round pod, offset canopy and side canister read as a character, not a ship pointing up the screen. At small size, kids will say it looks like an Among Us crewmate.
- Add a short tapered nose, or a cannon mount, at the top center. That's where shots come out.
- Keep the asymmetric claw and thruster on the sides.
- Put the **pod** at the exact center of the canvas. The hitbox sits there, and the claw can stick out past it.

**2. Null robots disappear on the dark lane.**
- I measured the contrast against clay `#794638`:
  - Gunmetal `#66557F`: 1.15 : 1, nearly invisible.
  - Ink `#211A2B`: 2.2 : 1.
- **Fix:** give every robot a light top plane or rim on its upper-left faces, in `#B3A3D3` (3.3 : 1). Keep the ring eye as it is.

**3. Shots must work on every world, not just Rustfall.**
- Your shot colors pass on Rustfall's clay lane:
  - Player shot: 5.4 : 1.
  - Enemy fill: 4.0 : 1.
- On the Frostline accent they fail:
  - Player shot: 1.2 : 1.
  - Enemy fill: 1.1 : 1.
- Two rules, please:
  - **Every shot gets a white-hot core and a thin dark `#211A2B` outer ring.** The core reads on dark lanes, and the ring reads on light ones.
  - **Every world keeps a dark, low-detail center lane**, about as dark as Rustfall's clay. Bright color lives at the edges.
- No orange enemy shots in Rustfall or Neon Bazaar, since the hero is amber. Null Citadel's lane can't be violet, because the robots are.

**4. Facing direction.**
- The player ship and Wingbots face **up**.
- Null robots and bosses face **down**, toward the player, with the light *still* from the top-left.
- The code won't flip or rotate them, because rotating them 180° would move the light to the bottom-right.
- Parts the code spins (saw blades, turrets) should be round and evenly lit.

**5. Ink weight is measured at on-screen size.**
- Use 2 px on screen for normal sprites and 3 px for bosses.
- Small robots appear tiny, so they need relatively *thicker* lines on their canvas than the hero ship does.
- `ASSETS.md` has an **Ink** column giving the exact line width for each file.

**6. Backgrounds: a new spec, which replaces the two 1024×2048 layers.**
- **Far layer:** 1024×1536, which is a size ChatGPT can make directly. It must tile top-to-bottom and stay low detail.
- **Mid layer:** separate transparent **edge props**, 512×512 each (tire stacks, gears, wrecks). The game scatters them along the edges.
- Why the change:
  - The center lane stays clean automatically.
  - Repeats don't show.
  - Hidden-secret clues (the cracked wall) can be placed exactly where a level needs them.
- If a seam shows in the far layer, say so. I can mirror-tile it in code.

**7. Explosions: give me debris pieces, not frames.**
- I need 5 pieces (bolt, nut, gear, plate, spring) plus one comic "pop" flash. The code flings and spins them.
- Most animation is code too (bob, tilt, flash, thruster flicker). Nothing needs frame-by-frame art.
- Two kinds of set must line up exactly:
  - Hull stages 1–3.
  - Boss poses (base, attack, damaged).
- Make each set as **edits of the first image**, on the same canvas with the same center.

**8. Paint jobs are recolored by code.**
- Paint the hero's main panels in amber `#F6A436` plus **one** flat shadow tone, with no gradients. The code then swaps that hue for the player's chosen paint.
- Patches stay in other colors.

## Less work for you

- **Hull and Wingbot shop icons:** I'll make them from the sprites automatically. Skip them unless you want custom ones.
- **The two basic shots** (cyan dash, pink disc): I'll draw them in code from your palette, so they stay crisp. Special shots come later.
- **HUD bars, stat bars, the energy meter and arrows:** drawn in code. You do the small icons and the frames.
- **Exact sizes:** close is fine. A prep script will trim, pad and resize. Tell me when transparency is fake: either a checkerboard drawn into the picture, or a white fringe around the edge.

## Next

Generate **Priority 1** in `ASSETS.md`, top to bottom:
1. Starter hull.
2. Rustfall robots.
3. Background and props.
4. Pickups, effects, HUD icons, buttons.

`ASSETS.md` gives each file's name, size, on-screen size, ink width and view. Name every file exactly as listed.
