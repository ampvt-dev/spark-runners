# Spark Runners

An original, kid-friendly vertical space shooter for iPad. A junkyard kid and a nervous droid build a starfighter from scrap and take on Emperor Null's robot armada.

The plan, schemas and milestones are in [PLAN.md](PLAN.md). The art list for the designer is in [ASSETS.md](ASSETS.md).

## Run it

You need Node.js 20.19 or newer.

```bash
npm install
npm run dev
```

Open http://localhost:5173 on this computer.

**Controls:**
- Drag anywhere to fly. Firing is automatic.
- When the ring around the **Spark** button (bottom right of the cockpit) is full, tap it for a **Spark Burst**.
- Once you own a Tail Gun, tap its button in the cockpit to switch between shooting backwards and sideways.
- On a computer you can also use the arrow keys or WASD, B for Spark Burst, T to switch the Tail Gun, and P to pause.

**What's in it so far (M3):**
- **Story, Chapter 1: Rustfall.** A prologue, a short talking scene before each level, and scenes after each clear, ending with "End of Chapter 1". Each scene plays once; the Missions screen has a **Story** button to watch it again.
- **Two pilots** (one per kid), each with a name, a picture and Cadet or Ace difficulty.
- **The Hangar:** all 7 slots, buy/sell with a 75% trade-in, power levels for the Nose Cannon and Tail Gun, and an energy meter (green, yellow, red).
- **Four Rustfall levels:** *Junk Run*, *Crawler Canyon*, *Scrap Storm* (the Magnet Crane mini-boss) and *Scrapjaw's Den* (the boss), picked on the Missions map.
- **A cockpit dashboard** along the bottom of the screen, plus droid tips the first time you meet each thing.
- **Chiptune music** for every screen and level, made in code. There's a music on/off button on the title and pause screens.
- **Layered, scrolling backgrounds** (ground, ridges or canyon walls, cloud shadows, dust and storms).

## Test on the iPad (same Wi-Fi)

1. Run `npm run dev`.
2. In a second terminal, run `npm run ipad` and scan the QR code with the iPad camera.

This is good for testing gameplay. It can't install to the home screen or work offline, because iPad Safari only allows that over HTTPS. Use the GitHub Pages link for those.

## Install on the iPad (GitHub Pages)

Every push to `main` builds the game and publishes it with [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

One-time setup:
1. Create a GitHub repo and push this folder to it.
2. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.

The game then appears at `https://<your-user>.github.io/<repo-name>/`.

To install it, open that link in Safari on the iPad, tap **Share**, then **Add to Home Screen**. When a new version is out, the title screen shows an **Update game** button.

## Adding art from the designer

1. Drop the files into `art-inbox/`, named exactly as in ASSETS.md (for example `enemy-rustfall-drone.png`).
2. Run `npm run prep-art`.

The script:
- checks that transparent files really are transparent;
- fixes the padding without moving the picture's center;
- resizes each file to spec and copies it into `public/assets/`;
- updates the ✅ marks in ASSETS.md.

Files already at the right size can go straight into `public/assets/` instead. Anything that's still missing shows up as a placeholder shape, so the game always runs.

## Scripts

| Command | What it does |
|---|---|
| `npm run dev` | Runs the game locally (also reachable over Wi-Fi) |
| `npm run ipad` | Shows the Wi-Fi address and a QR code for the iPad |
| `npm test` | Runs the unit tests |
| `npm run build` | Builds the installable version into `dist/` |
| `npm run assets` | Rewrites ASSETS.md from `src/data/assets.ts` |
| `npm run prep-art` | Processes new art in `art-inbox/` |

## Where things live

| Folder | What's in it |
|---|---|
| `src/data/` | All game content: hulls, weapons, cores, robots, bosses, levels, songs, scenery, **the story** (`story.ts`), the droid and mentor names (`names.ts`), the asset list. Safe to edit! |
| `src/config/` | Tuning numbers (speeds, spawn rates) and screen settings |
| `src/systems/` | Pure game rules with no Phaser, covered by the tests: saving, energy, scrap, the shop, unlocks, story rules, music notes, formations, paths, the level timeline |
| `src/game/` | Things that live in the game world: the ship, robots, bosses, bullets, effects, scenery layers, the music player |
| `src/scenes/` | One file per screen: title, pilots, hangar, missions, story, level, pause... |
| `src/ui/` | The cockpit dashboard, droid tips, buttons and text |
| `public/assets/` | The designer's art and sounds |
| `design/` | Design reviews and feedback for the designer |
