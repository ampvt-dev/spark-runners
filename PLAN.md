# Spark Runners — Build Plan

Status: **approved Dec 2, 2026.** My recommended defaults stand for D1–D5 (section 5) until you say otherwise. M0 is done; M1 is next.

---

## 1. Tech stack (as specified, with versions)

| Piece | Choice | Why |
|---|---|---|
| Engine | Phaser **3.90** | The final 3.x release. Stable, and the most tutorials for a kid to learn from. (Phaser 4 exists; not worth switching for this.) |
| Language / build | TypeScript + Vite 8 | Fast reload. Types catch typos in the data files. |
| PWA | `vite-plugin-pwa` (manifest + Workbox service worker) | Home-screen install, full-screen, offline. |
| Tests | Vitest | Same config as Vite. |
| Save | `localStorage`, versioned, with migrations + export/import save code | No backend. |
| Hosting | GitHub Pages via a GitHub Action (see decision D1) | Free HTTPS, needed for install/offline. |

Your machine already has Node 20.20, npm 10.8, git and `gh`. `gh` is logged in as `ampvt-dev`, but that login has expired. You'll need to log in again before we deploy (end of M1).

### Screen and rendering
- **Logical size 768×1024** (portrait, 3:4). All game code uses these units. The playfield, spawns, physics and co-op messages always use them, on every screen.
- **Rendered at 2× (1536×2048)** with the camera zoomed, so the 512 px art stays sharp on Retina iPads. Logic doesn't change.
- `Scale.FIT` + centered. Extra space on non-3:4 iPads (e.g. iPad Pro 11") gets a themed border, not stretched gameplay.
- **Taller screens (phones) get a taller view, not a bigger world.** `src/systems/screenLayout.ts` measures the screen: the view is always 768 units wide and as tall as the screen's shape needs (1024 on a 3:4 iPad, about 1660 on an iPhone, at most 1800). Shapes within 16 units of 3:4 count as an iPad, so iPads look exactly as before. Menu cameras stay centered on the 768×1024 frame, so the extra height is split above (negative y) and below it.
- **One layout helper for every menu.** `setupCamera()` returns a `MenuLayout`, and scenes place things with three functions: `pinTop(m, y)` (headers and Back buttons, moved to just below the notch), `pinBottom(m, y)` (bottom buttons, moved to just above the home bar) and `spread(m, y)` (the middle, stretched evenly between them). All three return `y` unchanged on an iPad. Use them on group anchors (a card, a panel), not on every line inside a group.
- **The level on a phone** (`src/systems/hudLayout.ts`, `setupLevelCamera()`): an opaque band above the field holds the progress or boss bar, the field is the same 768×864 as on an iPad, and below it a "Drag here to fly" pad sits above the cockpit (anchored to the home bar). The droid's tips go in the pad. The ship's lowest point (`hud.dashTop`) is never below 864, so both co-op games always agree. If a screen is too short for the band and pad, the iPad layout is used.
- **Readable on a phone.** On small screens (fewer than 0.8 points per unit) `addText` grows text to at least 12 points (at most 1.5×), and `Button` touch areas grow to at least 44 points. Scenes with tight cards (Hangar shop, Parents, Memory Chips) use a taller phone card size from a small `ipad`/`phone` table at the top of the file.
- **Full-screen pictures** (`src/ui/screenFill.ts`): on a phone the picture is shown screen-wide, and its top and bottom rows are stretched (the same texture, cropped) to fill the rest, fading darker. No extra textures, to save memory.
- **Memory on phones:** a phone's canvas only gets as many dots as its screen has (`renderScaleFor`), so a big iPhone's canvas is about the size of an iPad's, not 2× of a taller view.
- **Safe areas:** read from a hidden `#safe-area` div in index.html, padded with `env(safe-area-inset-*)`. In development `?safe=47,34` pretends there's a notch and a home bar.
- **Sideways phones:** index.html shows "Turn me back!" (a CSS media query: landscape, short, touch screen), and `src/ui/screenWatch.ts` pauses a level. Other size changes (iPad split screen, a resized window) are used by the next screen that opens; the title, pilots and galaxy screens redraw at once.

### iOS rules baked in from M1
- Audio unlocks on the first tap (title screen says "Tap to start").
- `visibilitychange` / `pagehide` → pause the game and save.
- No double-tap zoom, no rubber-band scroll, no text selection (CSS + meta tags).

---

## 2. Folder structure

```
Tyrian-Adjacent/
├─ index.html
├─ package.json  vite.config.ts  tsconfig.json
├─ PLAN.md  README.md  ASSETS.md (generated)
├─ design/                 ← design reviews and feedback for the designer
├─ public/
│  ├─ assets/              ← the designer's PNGs and sounds go here, named as ASSETS.md says
│  │  ├─ ships/ enemies/ bosses/ bullets/ fx/ pickups/
│  │  ├─ backgrounds/ portraits/ icons/ ui/ audio/
│  └─ pwa/                 ← home-screen icons, splash
├─ src/
│  ├─ main.ts              ← Phaser game config, scene list
│  ├─ config/              ← ONE place for every tuning number
│  │  ├─ tuning.ts         ← sell-back %, power-level cost curve, no-damage bonus...
│  │  └─ difficulty.ts     ← Cadet / Ace / Supernova multipliers, carry-over switch
│  ├─ data/                ← all game content. The kids can edit these safely.
│  │  ├─ types.ts          ← the schemas below
│  │  ├─ hulls.ts  noseCannons.ts  tailGuns.ts  shieldCores.ts
│  │  ├─ powerCores.ts  wingbots.ts  cosmetics.ts
│  │  ├─ enemies.ts  bosses.ts  worlds.ts  memoryChips.ts
│  │  ├─ names.ts          ← droid + mentor names (rename in one line)
│  │  ├─ dialogue/         ← cutscenes, tutorials, hints, quips
│  │  ├─ levels/           ← one file per level: rustfall-1.ts, rustfall-secret-1.ts...
│  │  └─ assets.ts         ← THE asset manifest (key → file, size, placeholder)
│  ├─ systems/             ← pure logic, NO Phaser imports → unit-testable
│  │  ├─ energy.ts  economy.ts  save.ts  unlocks.ts  secrets.ts
│  │  ├─ registry.ts       ← looks up items/enemies/levels by id, validates data at boot
│  │  └─ difficulty.ts     ← combines Cadet/Ace × Supernova into final numbers
│  ├─ game/                ← things that live in Phaser
│  │  ├─ input.ts  bulletPool.ts  patterns.ts  collisions.ts  pickups.ts  audio.ts
│  │  └─ objects/          ← Player, Enemy, Boss, Wingbot, Bullet
│  ├─ scenes/              ← Boot, Preload, Title, ProfileSelect, GalaxyMap, Hangar,
│  │                         Briefing, Level, Results, Settings, Parent
│  └─ ui/                  ← Button, Bar, ItemCard, EnergyMeter, DialogueBox, Toast
├─ scripts/
│  └─ gen-assets-md.ts     ← writes ASSETS.md from data/assets.ts, so they never disagree
└─ tests/                  ← save, energy, economy, unlocks, secrets
```

The key rule is that **`systems/` never imports Phaser.** Energy math, prices, saving and unlocks are plain TypeScript functions. That makes them easy to test, and easy for an 11-year-old to read without learning Phaser first.

---

## 3. Data schemas

These go in `src/data/types.ts`. All numbers are *base* values. Difficulty multipliers are applied on top by `systems/difficulty.ts`, never written into the item data.

### 3.1 Shared item fields

```ts
type SlotKind = 'hull' | 'nose' | 'tail' | 'shield' | 'power' | 'wing';
type Tier = 'normal' | 'supernova';

interface BaseItem {
  id: string;            // 'nose.rivet-blaster'
  slot: SlotKind;
  name: string;          // "Rivet Blaster"
  blurb: string;         // one line, ≤ 12 words, shown on the item card
  icon: string;          // asset key for the 256×256 shop icon
  price: number;         // scrap
  tier: Tier;
  unlock: UnlockRule;    // when it shows up in the shop
}

type UnlockRule =
  | { kind: 'start' }
  | { kind: 'world'; world: WorldId }          // shop stock grows as worlds unlock
  | { kind: 'secret'; secret: SecretId }       // rare gear, secret levels only
  | { kind: 'supernova' }                      // Supernova Hangar tier
  | { kind: 'trueEnding' };                    // legendary hull
```

### 3.2 The 7 slots

```ts
// 1. Hull: armor, speed, look
interface Hull extends BaseItem {
  slot: 'hull';
  armor: number;          // max armor; does NOT regenerate during a level
  speed: number;          // max ship speed, px/sec
  hitRadius: number;      // forgiving hitbox (smaller than the sprite)
  sprite: string;         // asset key; stages 1–3 for visual upgrades
}

// One weapon power level. Nose Cannons and Tail Gun modes have 11 of these.
interface WeaponStats {
  fireRate: number;       // volleys per second (if energy allows)
  energyPerShot: number;  // drawn from the shared Power Core pool
  damage: number;         // per projectile
  shots: Shot[];          // the projectiles in one volley
}
interface Shot {
  angle: number;          // degrees, 0 = straight ahead
  speed: number;
  offsetX: number;        // spawn offset from the ship's nose
  kind: 'bolt' | 'laser' | 'homing' | 'wave' | 'spread' | 'pierce';
}

// 2. Nose Cannon: power levels 1–11
interface NoseCannon extends BaseItem {
  slot: 'nose';
  levels: WeaponStats[];  // exactly 11
}

// 3. Tail Gun: one power level, two fire modes toggled in flight
interface TailGun extends BaseItem {
  slot: 'tail';
  modes: [TailMode, TailMode];
}
interface TailMode {
  label: string;          // "Back" / "Sides"
  levels: WeaponStats[];  // exactly 11
}

// 4. Shield Core
interface ShieldCore extends BaseItem {
  slot: 'shield';
  capacity: number;        // shield points, absorbed before armor
  rechargePerSec: number;  // points/sec when energy is available
  energyPerPoint: number;  // Power Core energy per shield point recharged
  rechargeDelay: number;   // seconds after a hit before recharge starts
}

// 5. Power Core
interface PowerCore extends BaseItem {
  slot: 'power';
  outputPerSec: number;    // energy added to the pool each second
  capacity: number;        // max stored energy (the HUD energy bar)
}

// 6 + 7. Wingbots (left and right are separate slots)
interface Wingbot extends BaseItem {
  slot: 'wing';
  fits: 'left' | 'right' | 'either';
  mirrorOf?: string;       // id of its mirrored partner, for paired sets
  sprite: string;
  behavior:
    | { kind: 'drone';    weapon: WeaponStats }                    // always firing
    | { kind: 'charge';   chargeSecs: number; weapon: WeaponStats } // builds up, big shot
    | { kind: 'launcher'; ammo: number; weapon: WeaponStats }       // refills each level
    | { kind: 'orbiter';  radius: number; blocksPerSec: number };   // eats enemy bullets
}
```

Wingbots use their own small battery, not the shared pool. That keeps the energy meter about the three things a kid can reason about: guns and shield. *(Tunable: one flag in `tuning.ts` makes them draw from the pool.)*

### 3.3 Player save data

```ts
interface Loadout {
  hull: string;  nose: string;  noseLevel: number;          // 1–11
  tail: string | null;  tailLevel: number;
  shield: string;  power: string;
  wingL: string | null;  wingR: string | null;
  paint: string;  decal: string | null;
}

interface Profile {
  slot: 1 | 2;                       // one per kid
  name: string;  avatar: string;
  difficulty: 'cadet' | 'ace';
  scrap: number;
  loadout: Loadout;
  paid: Record<string, number>;      // scrap actually paid per equipped item, power levels included
                                     //   → refund = floor(paid × SELL_BACK_RATE)
  cosmeticsOwned: string[];
  campaign: Progress;
  supernova: Progress & { unlocked: boolean; farRiftUnlocked: boolean; trueEnding: boolean };
  campaignBeaten: boolean;
  tutorialsSeen: string[];           // droid explains each system once
  stats: { playSecs: number; robotsScrapped: number };
}

interface Progress {
  levelsDone: string[];
  levelsOpen: string[];              // includes "???" secret nodes once found
  secretsFound: string[];
  memoryChips: string[];
  checkpoint?: { level: string; time: number; armor: number };
}

interface SaveFile {
  version: number;                   // bump + add a migration whenever the shape changes
  profiles: [Profile | null, Profile | null];
  settings: { music: number; sfx: number };
}
```

Refunds are based on what you *actually paid*. So a Cadet who bought at Cadet prices gets 75% of Cadet prices back, and nobody can buy cheap and sell dear.

### 3.4 Economy and energy rules (the tested core)

**Energy, every frame**
1. `pool += powerCore.outputPerSec × dt`, capped at `capacity`. In-level power-ups add a boost that pays for the extra hunger, so a pickup never makes things worse.
2. Nose Cannon fires if its cooldown is ready **and** `pool ≥ energyPerShot`.
3. Tail Gun, the same way.
4. Shield recharges with what's left, but always leaves the guns their next volley plus a quarter of the pool.

**Running dry (the stall)** *(added after the Dec 4 playtest: "not much punishment for not having energy")*
- If a gun wants a shot and the pool can't pay, the Power Core **stalls**: guns and shield both stop, and the core refills at half speed until the pool is a third full.
- The cockpit flashes LOW POWER!, the energy gauge turns red, a sputter plays, and the droid explains the first time.

**Hangar meter**
- `guns = (nose drain + tail drain) ÷ core output`; `total = guns + shield drain ÷ core output`. A gun's drain is fire rate × energy per shot.
- Red when the guns alone are over 100% (the core will stall). Yellow when only the total is over 100% (fine: the shield refills slower while you shoot). Green otherwise.
- The bar shows the guns' part in the meter color and the shield's part in blue. The shop's Power up panel says "Next power: too hungry!" before you buy a level that would go red.
- The best Power Core (Thunder Toaster, 56/s) can run every Nose Cannon at power 11, so a bought power level is never a downgrade (tested in `tests/balance.test.ts`). When it goes red, the droid says "Too hungry! Get a bigger Power Core, or guns stall."

**Prices**
- `price = item.price × difficulty.priceMult`
- `powerLevelCost(n) = item.price × POWER_CURVE[n] × priceMult`. The curve lives in `tuning.ts` and rises steeply near level 11.

**Selling**
- `refund = floor(paid × SELL_BACK_RATE)`, starting at 0.75.
- Buying into an occupied slot auto-sells the old item: Tyrian-style trade-in, shown on the card as "Trade-in +120". See decision D5.
- *Replaced by the garage on Dec 6, 2026 (see D5): nothing is sold or traded in, and swapping parts you own is free.*

**Scrap earned**
- Robots: `enemy.scrap × scrapMult`. Bigger robots drop more.
- Level-complete bonus, no-damage bonus, and hidden caches.

**Failing a level**
- You keep `scrapEarnedThisRun × keepOnFail`: Cadet 1.0, Ace 0.5.
- You retry from the last checkpoint. There is no game over.

### 3.5 Difficulty config (one file)

```ts
const DIFFICULTY = {
  cadet: { enemyArmor: 0.8, bulletSpeed: 0.7, enemyFireRate: 1.0, waveDensity: 0.85, priceMult: 0.75,
           scrapMult: 1.0, keepOnFail: 1.0, magnet: true,
           startPowerCore: 'power.dynamo', bonusShield: 1.5 },   // Ace has to buy the Dynamo
  // Ace got harder after the Dec 4 playtest ("Ace felt easy")
  ace:   { enemyArmor: 1.25, bulletSpeed: 1.15, enemyFireRate: 1.3, waveDensity: 1.2, priceMult: 1.0,
           scrapMult: 1.0, keepOnFail: 0.5, magnet: false },
};
// Supernova stacks ON TOP of Cadet/Ace, so the 8-year-old can play Supernova too.
const SUPERNOVA = { enemyArmor: 1.6, bulletSpeed: 1.25, waveDensity: 1.4,
                    scrapMult: 2.5, extraWaves: true, eliteVariants: true };
const SUPERNOVA_CARRY_OVER = true;   // keep gear + scrap (decision D4)
```

### 3.6 Levels, enemies, secrets

```ts
interface Level {
  id: string;  world: WorldId;  name: string;
  background: { far: string; mid: string; scroll: number; reverse?: boolean };
  music: string;
  lengthSecs: number;                       // 180–300
  checkpoints: number[];                    // timeline seconds
  waves: Wave[];                            // the timeline (mostly symmetric formations)
  flyers: Flyers;                           // random stragglers between waves
  triggers: SecretTrigger[];
  boss?: string;
  rules?: { scrapRush?: boolean; timeLimit?: number };  // secret levels break the rules
}

interface Wave {
  at: number;                    // seconds into the level
  enemy: string;  count: number;
  formation: 'line' | 'v' | 'arc' | 'column' | 'box' | 'pincer' | 'circle';
  path: string;                  // a named movement path in game/patterns.ts
  x: number;  spacing?: number;
  mirror?: boolean;              // also spawn a copy flipped left↔right (symmetric waves)
  supernovaOnly?: boolean;       // extra waves
  tag?: string;                  // e.g. 'odd-robot' for secret triggers
}

// Between the planned waves, a few loose "flyers" cross the screen on their own.
interface Flyers {
  enemies: string[];             // which robots may appear as flyers
  every: [number, number];       // seconds between flyers (random in range)
  quietNear: number;             // no flyers this many seconds before/after a big wave
}

interface SecretTrigger {
  id: string;
  kind: 'destroyTagged' | 'flyThrough' | 'sparkKeys' | 'bossTimer' | 'fork';
  params: Record<string, number | string>;  // area box, tag, key positions, seconds...
  destination: string;           // secret level id (it becomes a "???" node)
  hint: { cadet: string; ace: string };     // clear hint vs. riddle
}

interface Enemy {
  id: string;  name: string;  sprite: string;
  armor: number;  scrap: number;  speed: number;  hitRadius: number;
  attack: AttackPattern;          // aimed, spread, ring, laser, none...
  drops?: { kind: PickupKind; chance: number }[];
  elite?: { sprite: string; armor: number; attack: AttackPattern };  // Supernova variant
}

interface Boss {
  id: string;  name: string;  sprite: string;
  phases: BossPhase[];            // each: armor, attacks, movement, a droid line
                                  // the boss health bar shows one segment per phase
  supernovaPhase: BossPhase;      // the extra phase in Supernova
  needsSparkBurst?: boolean;      // Static Prime's final shield
}
```

### 3.7 Asset manifest (the bridge to the designer)

```ts
interface AssetEntry {
  key: string;                    // 'hull.scrapper'
  file: string;                   // 'assets/ships/hull-scrapper.png'
  size: [number, number];         // pixels the designer delivers, e.g. [512, 512]
  display: [number, number];      // size on screen in game units, e.g. [96, 96]
  view: 'top-down' | 'three-quarter' | 'flat-ui' | 'background';
  transparent: boolean;
  desc: string;                   // one line for ASSETS.md
  placeholder: { shape: 'ship' | 'robot' | 'circle' | 'rect' | 'diamond'; color: number };
}
```

**Changed in Design Review 01:** backgrounds are now a 1024×1536 far layer that tiles vertically, plus transparent edge **props** (512×512) that the game scatters along the edges. This replaces the two 1024×2048 layers. Explosions are now debris pieces animated by code, instead of animation frames.

At load time, any file that's missing is drawn as its placeholder shape under the same key. Art can arrive one file at a time, and every new PNG shows up on the next reload with no code change. A build step lists which files actually exist, so missing ones don't cause 404s. `npm run assets` regenerates ASSETS.md from this manifest.

---

## 4. Milestones (with suggested changes)

| # | Contents | Changes from the bible |
|---|---|---|
| **M0 ✅** | Approve this plan → write **ASSETS.md v1** right away (priority set: starter hull, Wingbot, 5 Rustfall robots, Scrapjaw, Rustfall backgrounds, bullets, pickups, HUD, title/buttons, droid portrait) | **New.** You're running the designer in parallel, so they get a real file list before any code exists. |
| **M1 ✅** *(live on GitHub Pages Dec 2)* | Scaffold, PWA, touch movement (relative drag), auto-fire, 1 enemy type, placeholder art, pause on background, tap-to-unlock audio with synth bleeps, **deployed to GitHub Pages** | **Deploy moved up from "later".** iPad Safari won't register a service worker over plain `http://` LAN, so install/offline can only be tested on HTTPS. LAN (`vite --host`) is still used for quick tests. |
| **M2 ✅** *(built Dec 3)* | Level timeline with **symmetric formation waves + random flyers**, 5 enemy types, pickups, scrap drops, **full HUD** (armor/shield/energy/scrap bars + weapon panel: Nose Cannon name and power pips, Tail Gun mode, Wingbots), level progress bar, results screen, **checkpoints + retry**, **save manager v1 + tests** | Saving and checkpoints moved earlier, so scrap from the results screen actually persists. Formations, flyers and the weapon panel added after the M1 playtest. **Also pulled forward:** the Power Core energy pool and Shield Core recharge (from M3, because the HUD shows them) and a basic Spark meter + Spark Burst (from M4). **Power-up pickups** raise the Nose Cannon one level for the rest of the level only; bought power levels arrive with the Hangar in M3. Wiping out a whole formation drops a bonus (every 5th one is a power-up). |
| **M3** *(built Dec 4)* | Hangar with all 7 slots + preview, energy meter, power levels, buy/sell with trade-in, 2 pilot profiles (name + avatar), Cadet/Ace, **droid first-time tutorials**, energy + economy + shop + unlock tests. **Also pulled forward from M4/M5:** Rustfall complete (4 levels, the Magnet Crane mini-boss, Scrapjaw with a **segmented boss health bar**), the Missions map, **story scenes for Chapter 1** (portrait + ≤ 12-word lines, tested), a **cockpit dashboard HUD**, **chiptune music** made in code, and **layered parallax backgrounds** | Pulled forward after the M2 playtest: the kids wanted the store, more levels, music, deeper backgrounds and a story you play through. The HUD moved into a cockpit dashboard at the bottom of the screen. |
| **M4** *(started Dec 4)* | ✅ **Parent area** (hold the logo 3 s): save codes, restore, Cadet/Ace switch, delete. ✅ **Save-code export/import** (`saveCode.ts`: bit-packed, CRC-10 typo check, Crockford base 32, ~25 letters; catalog lists are append-only and tested). ✅ **First secret level + data-driven trigger system** (`destroyTagged` triggers on tagged waves; the 3 Glint Drones in Crawler Canyon open *Junk Vault*, a 75 s scrap level with 2× scrap on its first clear; "???" node and hints on the Missions map). ✅ Secret + save-code tests. ⏳ **Balance pass** on the shop and levels, waiting for the kids' playtest notes | Parent area and save export moved here from M3. **Settings** (Fast graphics, Steady 30 fps) was pulled forward from M5 because the old iPad froze. |
| **M5** | Galaxy map (with "???" nodes and secrets-left counts), cosmetics (paint + decals), Memory Chips that tell the backstory | Story scenes moved to M3. Settings moved to M4. |
| **M6a** | Frostline + Verdance, their shops and secrets, real audio pipeline | **M6 split in three.** It's 5 worlds plus systems, too big to test as one drop. |
| **M6b** | Coral Deep + Neon Bazaar, their shops and secrets | |
| **M6c** | Null Citadel + multiphase Emperor Null, reboot ending, Junk Dimension, all Memory Chips, polish pass | |
| **M7a** | Supernova unlock cutscene, star-gold theme, multipliers, elite enemies, extra boss phases, Supernova Hangar tier | **M7 split in two**, same reason. |
| **M7b** | The Far Rift (4 levels), Static Prime (Spark Burst final phase), true ending, legendary hull + gold paint | |
| *(opt.)* | Two-player co-op on one iPad | Only if you choose it (D2). The architecture is ready for it from M1. |

**After every milestone I'll give you:**
- The exact iPad test steps: LAN URL + QR code, and the Pages URL.
- What changed, and what's next.
- An updated README and ASSETS.md.

**Unit tests** (bible item 5) cover:
- Save: round-trip, version migration, corrupt-data recovery, export/import code.
- Energy: supply vs. demand, throttling, the meter thresholds.
- Economy: prices × difficulty, power-level costs, refunds of what was paid, trade-in, scrap rewards, keep-on-fail.
- Unlocks: secret levels → "???" nodes, the Junk Dimension threshold, Supernova after Null, World 7 after Supernova Null, carry-over switch.

**Code style for a young reader**
- Short files.
- A plain-English comment at the top of every file ("This file decides how much a cannon costs").
- No clever one-liners.
- Data files commented so the kids can invent their own weapons.

**Git**
- I'll `git init` at the start of M1 and commit at the end of each milestone, once you've played it. Pages deploys from GitHub, so this is required for D1.

---

## 5. Decisions for you (my recommendation first)

- **D1 — Hosting:** **GitHub Pages** (deploys automatically from the repo on every push). Netlify works too. Either way it's needed at the end of M1. For Pages, run `gh auth login` again; the current login has expired.
- **D2 — Co-op:** **Make it co-op-*ready* from the start, build it after M6.** Input, player, HUD and Wingbot code take a player index, so adding Player 2 later is a feature, not a rewrite. It costs almost nothing now.
  - ✅ **Built, then grown to 4 pilots (Dec 2026).** Each pilot plays on their own iPad, joined through the relay (`relay/`) with one 4-letter code. The host's iPad decides what counts (robot hits, boss, checkpoints, retries); each iPad flies its own ship and keeps its own scrap. The rules are in `src/systems/coop.ts`; the game side is in `src/game/coop/`.
- **D3 — Droid and mentor names:** These are placeholders in `data/names.ts`, so the kids can decide any time.
  - Droid ideas to vote on: *Sprocket, Fizzle, Widget, Nibs.*
  - Mentor ideas: keep *Old Kestrel*, or *Granny Rivet, Captain Mags.*
- **D4 — Supernova carry-over:** **Keep gear + scrap**, as the bible says. It's one switch, so you can flip it after playtesting.
- **D5 — Shop model:** **Tyrian-style:** one item per slot, and buying a replacement trades in the old one at 75%. The alternative is a "garage" that keeps everything you've bought, so you can swap freely. That's friendlier for experimenting, but it weakens the scrap economy.
  - **Switched to the garage after playtesting (Dec 6, 2026).** Playtester note 10: "I was scared to try different weapons... it looked like I would lose scrap to trade in weapons." Now you keep every part you buy, swapping between owned parts is free, nothing is sold back (so trying a part never loses scrap), each Nose and Tail gun keeps its own power level, and one Wingbot can ride on either wing or both. Ship looks and Ship Power count only the parts on the ship. Save code version 4 stores the garage. See `src/systems/hangar.ts`.
- **D6 — After the finale (decided Dec 5, 2026):** first **4-player online co-op**, then an **Endless mode** (unlocks after the Far Rift; keeps getting harder until you're knocked out) with a **world leaderboard** on Cloudflare, separate from the co-op relay. Leaderboard names are **made-up callsigns** like "Turbo Otter", never a pilot's real name, so nothing personal goes online.
  - ✅ **4-player co-op built (Dec 6, 2026).** Host + up to 3 guests; the lobby shows each pilot's picture, name, ship and ready state. Robots and bosses get tougher with more pilots: armor ×1, ×1.4, ×1.8, ×2.2 for 1–4 pilots, on top of the world's toughness and Cadet/Ace (`CREW_TOUGHNESS` in `src/systems/coop.ts`). Robots aim at the nearest ship. The level goes back to the checkpoint only when every ship is down. Anyone pausing pauses everyone. A guest leaving doesn't stop the others; the host leaving lets everyone finish the level alone. The relay holds 4 per room, turns a 5th away, and only seats games on the host's version (`PROTOCOL_VERSION` 3, sent as `?v=` when joining; an older game is asked to update). Play-time limits stay per iPad.
  - **No typing, ever.** A callsign is one word from a fixed, hand-checked list of friendly adjectives plus one from a list of friendly nouns ("Turbo" + "Otter"). Kids pick or re-roll; there is no text box.
  - **The server only stores two numbers** (which adjective, which noun) and rejects anything else, so even a hand-made request can't save a word that isn't on the lists. The leaderboard shows names built from the server's own copy of the lists.
  - **Tests check the lists:** every word is on the approved list, none is on a blocklist, and every adjective + noun pair is read once by a grown-up before the lists ship (no pair that reads rude or mean by accident).
  - **Status (Dec 6, 2026):** ✅ **Endless built** (galaxy-map warp ring after the true ending; `src/systems/endless.ts`, `endlessPlan.ts`, `endlessTimeline.ts`, `src/game/endless/`, `src/scenes/EndlessScene.ts`). ✅ **Leaderboard built and live:** 24 × 24 callsign words (`src/data/callsigns.ts`), the Cloudflare Worker + D1 in `leaderboard/` (deployed Dec 6, 2026 at spark-runners-leaderboard.hunter-a20.workers.dev), the leaderboard screen and the grown-ups' Online scores switch. ✅ **Word pairs approved** by a grown-up (Dec 6, 2026; fingerprint `4534bca4` saved as `APPROVED_PAIRS_FINGERPRINT`). ✅ **Shipped in 1.0** (Dec 6, 2026): the deploy workflow sets `VITE_LEADERBOARD_URL`, so the published game shows the leaderboard. 4-player co-op shipped in the same release.
- **D7 — Play time (decided Dec 5, 2026), right after the finale:** ✅ **Built** (rules in `src/systems/playTime.ts`, the clock in `src/game/playClock.ts`, the cards in `src/ui/playTimeCards.ts`, the grown-ups screen in `src/scenes/PlayTimeScene.ts`; see the README's "For grown-ups: play time").
  - **Break reminders** like the Wii: after a set time (default 30 min; grown-ups pick off/20/30/45/60), the droid suggests a stretch at the next natural stop (level end or pause), never mid-level. "Keep going" appears after about 10 seconds.
  - **Daily limit** per pilot (optional; off by default), reset at midnight. A 5-minute warning; the pilot always finishes the level they're in, and co-op pilots finish the mission together. A grown-up can add 15 minutes.
  - Only time actually playing counts (not when the game is in the background).
  - A grown-ups "Play time" screen with today's minutes per pilot. The grown-ups area gets a simple grown-up question (like a math problem) on top of holding the logo.
  - It's a gentle house rule, not a lock: point parents to iOS Screen Time for a hard limit.
- **D8 — Gameplay depth pass (decided Dec 5, 2026), before 4-player co-op and Endless:** from a playtester's notes. Each world should feel like a step up, and need the step up in gear.
  - **G1, one power curve.** Every part sits on its world's tier: each world's best gear is clearly stronger than the last world's (about 1.5× the damage a second at the same power level), and each world's robots and bosses get tougher to match (one `toughness` number per world, applied when they spawn). The Scatter Pipe comes down to its tier; the Boom Tube gets a bigger blast you can see. We borrow the *idea* of a big, felt power climb, never another game's weapons, names or numbers.
  - **G1, ship parts too.** A new hull, Power Core and Shield Core per world, each a real step up (more armor, more energy, quicker or bigger shields), at the end of their lists (save codes stay append-only).
  - **G1, Ship Power.** One number for how strong your ship is, shown in the Hangar, and a suggested power on each planet (green: ready, yellow: tough, red: upgrade first). Robots never scale to your gear, so every upgrade is felt.
  - **G2, bosses with personality.** Boss *parts* you shoot off first (armor plates, arm cannons, shield makers) before the core takes damage, and at least one **signature move** per boss with a warning flash first (Scrapjaw fires his jaw on a chain and reels it back; a crane swings its magnet across the lanes, with a gap to dodge through).
  - **G3, set pieces.** A library of situations, used 2–3 times a level: crossfire, a wall with one gap, snipers on the edges, a rush from behind, a minefield, escort a big robot, an ambush from both sides. Levels stop feeling like the same 3 patterns.
  - **G3, things on the ground to blow up.** Scrap heaps (drop scrap), gun turrets and little bases that scroll with the ground, themed per world; some shoot back.
  - Everything works in co-op, on Cadet and Ace, and in Supernova.
- **D9 — Ace stays tight; replays and Star levels pay for upgrades (decided Dec 6, 2026).** The owner: "Ace needing additional playthroughs to level up weapons is good. Maybe a star level for replaying levels that provides a slightly more difficult level with slightly better rewards." So Ace prices and scrap rewards stay as they are, **on purpose**: replaying levels is how pilots afford upgrades. To make those replays worth it, every beaten level can be replayed at **Star 1, 2 or 3** (each opens after the one before).
  - Each star: about +20% robot and boss armor, +10% fire rate, +10% flyers, and +25% scrap (robots, bosses, the clear bonus). The first clear of each star pays a one-time 100 × the star. All the numbers are in `src/systems/stars.ts`.
  - The campaign and Supernova keep their own stars (`Progress.stars`, also in save code version 4). Flying alone only for now: co-op plays at 0 stars until 4-player co-op settles.
  - **Changed in 1.1 (playtest note 11, Dec 8, 2026):** "Designing the star difficulty system was cool, but there was not change to the actual difficulty. 1 star doubles enemy effectiveness, 2 star triples, and 3 star quintuples." Now each star makes robots and bosses **2×, 3× or 5× as strong** (armor AND hit damage), still +10% fire rate and flyers a star; scrap pays 1.5×, 2× and 3×, and the first clear pays 200, 300 or 500.
- **D10 — The 1.1 difficulty pass (decided Dec 8, 2026, from the owner's notes after beating 1.0).** Full write-up: [design/notes/difficulty-1.1.md](design/notes/difficulty-1.1.md).
  - **Note 11, enemies keep up and get scarier.** A robot bullet used to do 1 damage in every world, while late shields held 24+ and refilled 8 a second, so nothing late in the game was a threat; and gear grew faster than robot armor. Each world now has a **threat** row (`THREAT` in `src/systems/toughness.ts`): armor grows about as fast as the gear (Rustfall 1 → Null Citadel 6 → Far Rift 8.5), and on top, **punch** (bullet damage 1 → 4 → 5), fire rate (up to 1.5×), bullet speed (up to 1.25×) and flying-robot speed (up to 1.24×) climb world by world. Bosses get all of it. Cadets feel half the growth in punch, fire and speed. Rustfall is unchanged. Endless gets punch too (2 → 5 with heat). Galaxy-map suggestions keep the same meaning (`MORE_ROBOTS` 1.16 → 1.04).
  - **Note 12, dodging is a skill.** The ship shows its **heart** (a glowing dot and ring: the only spot bullets can hit). A shield hit gives only 0.3 s of safety (an armor hit still 0.8 s), so streams of bullets really hurt. **Close calls** (a bullet whooshing past the heart without touching) fill the Spark meter and pay 1 scrap each; a level with no hits at all is **Untouchable!** (+150 on top of the no-hit bonus). Rules in `src/systems/closeCalls.ts`.
  - **Note 13, earned cosmetics.** 7 paints and 8 stickers can't be bought, only **earned**: robots scrapped, scrap earned, secrets found, Memory Chips read, close calls, levels cleared without losing armor, bosses beaten and stars. The Paint Shop's new **Earned** tab shows each goal and how close you are; the results screen cheers a new one. Rules in `src/systems/milestones.ts`. Co-op is now `PROTOCOL_VERSION` 4 (robots' armor changed, so both iPads must match).
  - **Update button, found after shipping 1.1 (Dec 8, 2026).** On a phone the title screen usually drew before the new version finished downloading, and a home-screen game that was only hidden never looked again, so **Update game** often didn't show. Now the game looks again whenever it comes back on screen (at most once a minute, every 10 minutes while open, and right away when co-op says it's too old), and the button pops in the moment the download finishes. Rules in `src/systems/updateCheck.ts`.
- **D12 — Endless gets serious (version 1.2, Dec 20, 2026).** The owner asked for it: the 3,000 scrap limit was "a miss", and Endless should challenge endgame weapons. Now there's no limit on scrap, robots' armor and punch keep doubling with no top, and bosses climb more slowly. How fast and how often robots shoot still tops out, so there's always a way to dodge. A test pilot flew two endgame Ace ships against the same robots under both rules: all four old runs were still going after 15 minutes, and all four new ones ended after 6 or 7. (Luck and gear matter: two other old runs ended at 4 and 5 minutes, one of them with guns that used up the shield's energy.) Same idea as Spark Runners 2 version 2.5, with gentler numbers, because this game's ships have less armor and shield.
- **D11 — Spark Runners 2 (started Dec 13, 2026).** Brainstorm and roadmap: [design/sequel/spark-runners-2.md](design/sequel/spark-runners-2.md). Recommended story *Lights Out* (someone is collecting the stars; she turns out to be Dot, the pilot's old night-light that NUL-1 threw away), a move for every ship, Gizmo mods and weapon evolution, light-and-dark levels, a growing Spark Station, race mode, and Level Lab in 2.1. Milestones S0–S8. **Decided Dec 13, 2026** (on the whiteboard): *Lights Out*, Countess Candela, Vega Vroom, the post-game mode is **Midnight**, a new repo, looks-only keepsakes from game 1, a second cockpit button for ship moves, race mode in 2.0 and Level Lab in 2.1.
