# Spark Runners

An original, kid-friendly vertical space shooter for iPad. A junkyard kid and a nervous droid build a starfighter from scrap and take on Emperor Null's robot armada.

**Version 1.2** (December 20, 2026): **Endless is a real challenge.** Its robots never stop getting tougher, so even the best ship meets its match, and you keep all the scrap you collect (the old limit was 3,000 a run).

**Version 1.1** (December 8, 2026): the difficulty pass from the 1.0 playtest. Every world's robots now hit harder, shoot more and keep up with your gear; Star levels make robots 2, 3 or 5 times as strong; your ship shows its **heart** (the only spot bullets can hit) and close calls pay; and 15 paints and stickers can only be **earned** by playing. See [design/notes/difficulty-1.1.md](design/notes/difficulty-1.1.md).

**Version 1.0**: the first shipped release (December 6, 2026, git tag `v1.0.0`): every world from Rustfall to the Far Rift, Supernova, rare power-ups, the garage, star levels, Endless mode with a kid-safe world leaderboard, and online co-op for up to 4 pilots. The title screen shows the version and build time at the bottom; the number lives in `package.json` (see `src/systems/version.ts`).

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

**What's in it so far:**
- **Play together online:** up to four pilots on four iPads fly the same mission, with robots that get tougher for each extra pilot. See [Play together](#play-together-online-co-op) below.
- **Worlds on a galaxy map:** Rustfall, then **Frostline**, an icy moon with 4 levels, 2 bosses and a secret Crystal Cave, then Verdance, Coral Deep, Neon Bazaar and the Null Citadel, plus the secret Junk Dimension and, in Supernova, the Far Rift (below). Tap **Fly!** for the current world's levels, and **< Galaxy** to pick a world. Each planet shows levels cleared, secrets still hidden and Memory Chips found.
- **World 3: Verdance**, a jungle planet where Null's robots trim every tree into a cube. 4 levels (*Canopy Run*, *Waterfall Gorge*, *The Hedge Maze* with the Big Snip mini-boss, and *The Cube Factory* with the Logger Walker), Story Chapter 3, and a secret Glowcap Grotto (watch your tail in the gorge!). The new trick: scrap a **Cube Bot** and it pops into four little Cubelets. New parts: the **Seed Spitter** Tail Gun, the **Bark Shield** and the **Bumble Bot** Wingbot. See [design/notes/verdance.md](design/notes/verdance.md).
- **Coral Deep (World 4):** an ocean planet of glowing reefs, kelp, shipwrecks and bubbling vents. 4 levels, the Octo-Mop mini-boss, the Tide Dredger boss, a secret Pearl Grotto, Chapter 4 of the story and Memory Chips 8–9. New robots include the Puffer Bot (it pops into a ring of shots, so scrap it from far away) and the Jelly Drone (swims in spurts). New parts: the **Bubble Wrap** shield, the **Torpedo Pup** Wingbot and the **Back Splash** Tail Gun. See [design/notes/coral-deep.md](design/notes/coral-deep.md).
- **World 5, Neon Bazaar:** a night-market city of rooftops, market lanes and flickering neon, in the rain. 4 levels, the Mega Register mini-boss, the Ad-Bot Blimp boss and a Secret Shop (scrap the flying letters O, P, E, N). Shop-robots shout sales pitches as they fly in, and the market loudspeaker announces silly sales. Story Chapter 5 ends pointing at the Null Citadel. New in its shop: **Bubble Wrap** (shield), the **Neon Noodle** (piercing neon tubes) and the **Firework Pod** (Wingbot). See [design/notes/neon-bazaar.md](design/notes/neon-bazaar.md).
- **World 6, the Null Citadel (the finale):** Emperor Null's clockwork space station, with polished halls, conveyor belts, a giant clock and the Throne Room, where cogs turn and papers flutter down. 4 levels (*Polished Halls*, *Conveyor Works*, *The Clock Tower* with the Cuckoo Clock mini-boss, and *The Throne Room*), then the final boss: **Emperor Null**, with 5 phases that each borrow a trick from a world you saved, and he shouts each one over the loudspeaker. New robots include the Alarm Clock (it ticks forward in clockwork steps and rings out circles of shots). Story Chapter 6 ends kindly: Null reboots as little **NUL-1**, then the credits roll, and the galaxy map opens Supernova mode. Memory Chip 12 hides in the Throne Room. New in its shop: the **Brass Bell** (shield), the **Cog Cannon** (spinning cogs that go through robots) and the **Cuckoo** (Wingbot). Beating the Throne Room beats the campaign (`FINAL_LEVEL` and `updateCampaignBeaten` in `src/systems/unlocks.ts`). See [design/notes/null-citadel.md](design/notes/null-citadel.md).
- **Set pieces and things on the ground to blow up:** every level throws 2 or 3 little situations at you (a crossfire, a wall of robots with one gap, snipers on the edges, a rush from behind, a minefield, an escort, an ambush from both sides, a conveyor that splits, a bombing run), and every world has its own **scrap heaps**, **gun turrets** and **little bases** sitting on the ground: snow forts, mossy stump cannons, sea domes, market stalls, clockwork pillboxes, cushion forts and glitch towers. Heaps burst into scrap, turrets shoot back, and bases always drop a power-up. Touching them never hurts: you fly right over. See [design/notes/ground-targets.md](design/notes/ground-targets.md).
- **Memory Chips:** glowing chips hidden in levels. Each one is an old log from Emperor Null's memory. Watch the ones you've found from the galaxy map (**Chips**).
- **Story, Chapter 1: Rustfall.** A prologue, a short talking scene before each level, and scenes after each clear, ending with "End of Chapter 1". Each scene plays once; the Missions screen has a **Story** button to watch it again.
- **Two pilots** (one per kid), each with a name, a picture and Cadet or Ace difficulty.
- **The Hangar:** all 7 slots, a garage that keeps every part you buy, power levels for the Nose Cannon and Tail Gun, and an energy meter (green, yellow, red). Red means the guns want more than the Power Core makes: in a level the core runs dry and **stalls** (guns and shield stop for a moment, LOW POWER! flashes). The **Power up** button warns you first if the next level is too hungry for your core, and Wingbot cards say **Uses no energy!** Long shop lists turn into pages (**<** and **>**), and new parts wear a **NEW!** tag.
- **The garage:** you keep every part you buy, so trying one never loses scrap. Shop cards say **Owned** (tap **Equip (free)** to swap it on), show the **Buy** price, or say **Locked**, and your scrap total is always at the top. Each Nose Cannon and Tail Gun keeps its own power level, even resting in the garage, and one Wingbot can ride on either wing or both. Nothing is sold back. Old saves and old save codes keep working: the parts on the ship become owned. (Changed after playtesting: kids were scared to try new weapons when buying one traded in the old one.)
- **Weird new weapons:** the **Wishbone** (shoots a V), the **Wrench Saw** (a spinning blade that chews robots up close, and eats bullets from power 5), the **Boom Tube** (slow-start missiles that go BOOM) and the **Nail Gun** (super fast, straight ahead only). New Wingbots too: the **Saw Bot**, **Wishbone Jr** and **Mini Boom** (hidden behind a secret). A fourth Power Core, the **Thunder Toaster** (Frostline), can run every cannon at full power. See [design/notes/new-weapons.md](design/notes/new-weapons.md).
- **The Paint Shop:** tap **Paint** (next to the Hull in the Hangar) for 9 paint colors (amber is free) and 8 stickers to buy with scrap. Tap one to try it on your ship first; anything you own, you can swap for free. Paint and stickers are just for looks, and your ship wears them in every level.
- **Earned paints and stickers (1.1):** the Paint Shop's **Earned** tab has 7 paints and 8 stickers you can't buy, only earn: scrap 500, 1,500 or 5,000 robots, earn 5,000 or 25,000 scrap, find 3 or all 8 secrets, read 5 or all 15 Memory Chips, make 100 or 1,000 close calls, clear 5 levels without losing armor, beat 10 bosses, earn 10 or 30 stars. Each locked one shows how close you are ("312/500"), a new one wears a NEW badge, and the results screen cheers when you earn one. Counts cover all your play, Endless too. Rules in `src/systems/milestones.ts`.
- **Ship looks:** every hull has 4 looks, from patched-up junk to a gleaming hero ship. The more scrap you've spent on parts, the cooler it looks. The guns you buy show on the ship, the engine flame takes your Power Core's color, and looks 3 and 4 glow and sparkle. The Hangar's star meter shows how close the next look is.
- **Stronger gear in every world (the power curve):** each world's shop sells parts for its **tier** (Rustfall 1 up to Null Citadel 6, the Junk Dimension 3, the Supernova Hangar 7), and the best gear of each tier is about **1.5 times** as strong as the tier before. Every world's robots keep up (**threat**, in `src/systems/toughness.ts`): their armor grows about as fast as the gear (Rustfall 1, Frostline 1.4, Verdance 2, Coral Deep 2.9, Neon Bazaar 4.2, Null Citadel 6, the Far Rift 8.5), and since 1.1 their bullets hit harder too (Rustfall 1 up to 4 in the Null Citadel and 5 in the Far Rift), they shoot more often and faster, and flying robots move faster, world by world. Bosses get all of it. Cadets feel half the extra punch, shooting and speed. Robots never change to match your ship. Missiles (Boom Tube, Mini Boom, Bubble Popper) hurt everything in their blast, with a gold boom ring. Every world from Frostline to the Null Citadel now has its own hull, Shield Core or Power Core too: the **Snow Owl**, **Tree Frog**, **Reef Ray**, **Neon Moth** and **Brass Beetle** hulls, the **Snow Globe** shield, the **Firefly Jar**, **Tide Turbine**, **Arcade Reactor** and **Mighty Mainspring** Power Cores (each one can feed the best cannon of its world), and two new cannons, the **Thistle Blaster** (Verdance: thorns that cross in front of you) and the **Bubble Popper** (Coral Deep: a fan of popping bubbles). See [design/notes/new-weapons.md](design/notes/new-weapons.md).
- **Ship Power:** the Hangar adds the whole ship up into one number (next to the ship, with a green **+12** when an upgrade raises it), and every open planet on the galaxy map wears a badge: green **Ready**, yellow **Tough** or red **Upgrade!** (`src/systems/power.ts`).
- **Four Rustfall levels:** *Junk Run*, *Crawler Canyon*, *Scrap Storm* (the Magnet Crane mini-boss) and *Scrapjaw's Den* (the boss), picked on the Missions map.
- **A cockpit dashboard** along the bottom of the screen, plus droid tips the first time you meet each thing.
- **Chiptune music** for every screen and level, made in code. There's a music on/off button on the title and pause screens.
- **A different place for every level:** sunny dunes, a red mining canyon with sunbeams, grey storm flats with lightning, and Scrapjaw's foundry with glowing molten metal. Each has its own ground, props and weather, in scrolling layers.
- **Settings** (title screen): **Fast** graphics and a **Steady** 30 frames a second, for older iPads.
- **A secret level:** something shiny hides in *Crawler Canyon*. Find it and a hidden level opens on the Missions map. The map shows a "???" after you clear the level it hides in, and the droid gives Cadets a hint.
- **Save codes and a grown-ups area** (see below).
- **More Rustfall secrets:** scrap the odd teal drone in *Junk Run* before it escapes, grab all 3 gold **spark keys** in *Scrap Storm*, and fly right into the glowing **cracked wall** in *Scrapjaw's Den*. Each opens a secret level in the Junk Dimension.
- **The Junk Dimension (secret world):** where everything Null threw away ends up. It's a "???" planet off the flight path until you've found **5 secrets** (from any world); the planet says how many more you need. One level, *The Lost Sock Nebula*, ends with the boss **Sir Lintsalot**, a giant robot vacuum. Three secret levels each break a rule: *The Odd Sock Drawer* (a scrap rush), *The Lost and Found* (a one-minute clock, plus Memory Chip 13) and *Topsy-Turvy Night* (everything scrolls the wrong way). New parts: the **Vac Pup** Wingbot and the **Couch Cushion** shield. See [design/notes/junk-dimension.md](design/notes/junk-dimension.md).
- **Supernova mode:** beat Emperor Null and a sparkly gold scene unlocks Supernova. Flip the gold **SUPERNOVA** switch on the galaxy map to fly every world again with its own progress: gold **elite** robots lead the formations, every boss has one more phase, some levels have extra waves, and scrap pays 2.5 times more. It stacks on Cadet or Ace, and your ship and scrap come along. A **Supernova Hangar tier** opens too: the **Star Shower** (a fan of gold stars), the **Star Halo** shield and the **Twinkle** Wingbot. See [design/notes/supernova.md](design/notes/supernova.md).
- **World 7, the Far Rift (Supernova only):** beat Emperor Null again in Supernova and a crackling tear in space opens. 4 hard levels of glitchy robots (TV-headed Blips that skip sideways, Scramblers, Echo Bots, Big Hums), the Loading Wheel mini-boss, Memory Chips 14 and 15, and the last boss of all, **Static Prime**: its final phase hides behind a Spark shield that only a **Spark Burst** can break (Spark Plug robots and the mentor drop Spark shards, so nobody gets stuck). Beat it for the **true ending**, the legendary **Rift Runner** hull and **Supernova Gold** paint. See [design/notes/far-rift.md](design/notes/far-rift.md).
- **Endless mode and the world leaderboard:** after the true ending, a swirly warp ring on the galaxy map opens **Endless**. Fly your own ship through every world in turn (waves, set pieces, ground targets and scenery from each), beat each world's guard to warp to the next. The robots' armor doubles about every two minutes and their bullets' punch every three or four, and that never stops. They also get more numerous and quicker to shoot for the first 4 to 6 minutes, then no more, so there's always a way to dodge (it's all gentler on Cadet). Score = robots scrapped + bosses + distance; each pilot keeps a best, and you keep all the scrap you collect. The **world leaderboard** uses only made-up callsigns like "Turbo Otter" (pick each word or re-roll, never typed), and sends only two word numbers and a score to a small server (`leaderboard/`, live since 1.0; its README says how to look after it). It stays off until a grown-up has read every word pair in [design/callsign-pairs.md](design/callsign-pairs.md) (approved Dec 6, 2026: the lists' fingerprint is saved in `src/config/leaderboard.ts`, so changing a word switches it off again) **and** the server is deployed (the published game hides the leaderboard until `VITE_LEADERBOARD_URL` is set); then the grown-ups area has an **Online scores** on/off switch for each iPad. Rules in `src/systems/endless*.ts`, `callsigns.ts` and `leaderboard.ts`.
- **Dodging is a skill (1.1):** the glowing dot and ring in the middle of your ship is its **heart**, the only spot robot bullets can hit, so you can weave through gaps that look too small. A hit the shield soaks up now gives only a short moment of safety (0.3 s; a hit that dents the armor still 0.8 s), so flying through bullets really hurts. A bullet that whooshes past your heart without touching it is a **close call**: it fills the Spark meter a little and pays 1 scrap on the results screen. Clear a level without being hit at all for **Untouchable!** (+150 on top of the no-hit bonus). Rules in `src/systems/closeCalls.ts`.
- **Play time:** stretch reminders, and an optional daily limit for each pilot (see below).
- **Bosses with personality:** every boss has a **signature move**: a **lunge** (a jaw, saw or mop shoots out on a chain and reels back in), a **sweep** (a wall of snow, bubbles or noise sweeps down with one gap to fly through), a **charge** (the whole boss dives down its lane) or a **drop** (mines that land, blink, then pop into a few shots). Each one flashes a warning first (a glow, a dotted line or a blinking shadow), and the droid says what to do the first time. Each world's main boss also has **weak points**: parts like Scrapjaw's jaw plates or the Cryo Sentinel's shoulder cannons, with a yellow target ring. While they're on, shots at the boss's middle just go *clink*; shoot them off (they crack, then burst into bolts) and the middle opens up. Parts that fired their own shots stop shooting, and where the boss's picture shows the part too, a broken, sparking stub is left behind. On Cadet the moves are slower, with longer warnings and wider gaps; on Ace they're quicker. In co-op the host's boss decides every move and the other iPad's boss follows it. The rules are in `src/systems/bossParts.ts` and `src/systems/bossMoves.ts`, the pictures and motion in `src/game/bossMoves/` and `src/game/objects/BossPart.ts`, and each boss's moves and parts in its world's `bosses.ts`.
- **Rare power-ups:** one or two robots in every level glow and wear a badge, and scrapping one always drops a rare power-up (tough robots very rarely drop one too). **Full Blast** puts every gun at power 11 for 10 seconds, the **Shimmer Shell** means nothing can hurt you for 5 seconds, and **Zoom Juice** makes the ship twice as fast for 20 seconds. A timer bar for each one shows at the top left, and two or three at once work fine. In co-op each pilot's power-up is just for their own ship. Also: power-ups grabbed in a level now cost **no extra energy** (the guns drain what the Hangar showed), and your shots glow and draw above the ground, so you can always see them. The rules are in `src/systems/boosts.ts` and `src/systems/energy.ts`, and each level's carriers are one `carriers:` line in its level file.
- **Star levels:** beaten a level? Replay it at **Star 1, 2 or 3** with the star picker on its Missions panel (each star opens once you clear the one before). Since 1.1, Star 1 makes the robots and bosses **twice** as strong, Star 2 **three times** and Star 3 **five times** (armor and hit damage both), plus 10% more shooting and flyers each star. They pay more too: 1.5×, 2× and 3× scrap from robots, bosses and the clear bonus, plus a one-time 200, 300 or 500 scrap the first time you clear each star. Gold stars under a level's map node show the best star cleared. The campaign and Supernova keep their own stars, and save codes keep them too. Flying alone only, for now. The numbers are in `src/systems/stars.ts`.

## Supported devices

- **iPad, standing up (portrait).** This is what the game is made for. Every iPad size works; iPads that aren't exactly 3:4 get a thin border.
- **iPhones and other phones, standing up.** The playfield is exactly the same as on an iPad (so co-op between a phone and an iPad is fair). The phone's extra height goes to things around it:
  - in a level, the progress bar sits in a band above the field, and a **drag pad** ("Drag here to fly") sits between the field and the cockpit, so your thumb doesn't cover the robots;
  - menus spread out to fill the screen, with titles and buttons kept clear of the notch and the home bar;
  - small words get bigger and buttons get bigger touch areas, so everything is readable and easy to tap.
- **Phone turned sideways:** the game shows **"Turn me back!"** and pauses a level until it's standing up again.
- **A computer browser** works too (arrow keys or WASD), in any window shape.

While developing, add `?safe=47,34` to the address to pretend the screen has a notch (47 points) and a home bar (34 points), for example `http://localhost:5173/?safe=47,34`. Phone sizes to try in the browser's device mode: 390 × 844, 430 × 932 and 375 × 667.

## For grown-ups: save codes

Hold the **Spark Runners logo** on the title screen for 3 seconds, then answer the grown-up question (a sum like "23 × 4" on a number pad; a wrong answer gets a new one), to open the **Grown-ups** area. For each pilot it shows:

- a **save code** like `8B8J-0Q5S-G000-0000-0010-00C0-4268-C3`. Write it down (or tap **Copy code**). If Safari clears the game, or you get a new iPad, tap **Restore** and type it in to get the pilot back with their scrap, ship parts, paint and stickers, cleared levels, secrets and Memory Chips. A typo is caught, so a wrong code never loads the wrong pilot. Codes written down before (from the M4 version) still work.
- **Make Ace / Make Cadet** to change difficulty, and **Delete** (tap twice).

The code changes as the pilot plays, so copy a fresh one now and then. It gets a little longer as the game grows.

Since Supernova, codes are **version 3**: they also keep whether the campaign is beaten, and Supernova's progress (its cleared levels, secrets and Memory Chips, the Far Rift and the true ending). A pilot without Supernova only adds a letter at most. Version 1 and 2 codes still work; a restored pilot starts with the Supernova switch off.

Star levels are in the code too (still version 4), and cost a pilot without any just one bit. Earned paints and stickers (1.1) are kept like bought ones. The counts behind them (robots, scrap, close calls...) aren't in codes, so a restored pilot's counts start from what their earned paints and stickers prove, and nothing earned is lost. The longest code of all (every part owned, every level cleared in both modes, mixed stars everywhere) is about 110 letters, shown on four lines; the restore screen takes up to 128.

## For grown-ups: play time

In the Grown-ups area, tap **Play time**:

- **Stretch reminder** (Off, 20, 30, 45 or 60 minutes; 30 to start with). After that much play, the droid suggests a stretch at the next natural stop: the end of a level, or the pause menu. Never in the middle of a level. **Keep going** appears after 10 seconds.
- **Daily limit**, for each pilot (Off, 30, 45, 60, 90 or 120 minutes; off to start with). The screen also shows the minutes played today.
  - With 5 minutes left, the droid says so during a level. When time runs out, the droid says "Time's up after this level", and the pilot **always finishes the level they're in** (trying again from a checkpoint, or Start over, count as the same level).
  - After that level, "That's all for today!" sends them to the Hangar instead of a new level. Starting a level from the map shows the same card.
  - **+15 min today** adds 15 minutes for today. The card has a small **Grown-up: +15 min** button too, behind the grown-up question.
  - A new day starts at midnight on the iPad's clock.
- **Playing together:** co-op pilots finish the mission together. A host whose time is up can't launch a new mission. A guest whose time is up tells the host's iPad "not ready", so no new mission launches for them, and their **Hangar** button leaves the co-op game.

Only real play counts: levels, the Hangar, the maps, story scenes and the co-op lobby, while the game is on screen. The title screen, the grown-ups area and the pause menu don't count, and nor does time with the game in the background. Play time is kept on this iPad, not in save codes.

It's a gentle house rule, not a lock. **For a hard lock, use Screen Time in the iPad's Settings.**

## Play together (online co-op)

Up to four pilots, each on their own iPad, one mission. Every iPad needs the internet; they don't need the same Wi-Fi.

1. On the Missions map, everyone taps **Together**.
2. One taps **Host a game** and reads out the 4-letter code. The others (up to three) tap **Join a game** and type it. The lobby shows each pilot's picture, name, ship, and whether they're ready.
3. The host picks any level they have open and taps **Launch together!** Everyone waiting in the lobby goes; anyone still in the Hangar catches the next mission.

You fight the same robots; each pilot keeps their own scrap. Each ship has a name tag in its pilot's color, and small bars in the top-left corner show how your co-pilots are doing. With more pilots the robots get tougher: armor ×1.4 for two pilots, ×1.8 for three, ×2.2 for four (on top of the world's toughness and Cadet or Ace). If anyone is a Cadet, the robots go easy (Cadet). A ship that goes down reboots in 5 seconds; only when every ship is down at once does everyone go back to the last checkpoint. Anyone can pause, and that pauses everyone; the game goes on once nobody is pausing. If a guest leaves, everyone else keeps flying. If the host leaves, everyone keeps their scrap and finishes the level alone.

Only someone with your code can join, and a room holds four players (a fifth is told the game is full). Both games must be the same version: an older one is asked to tap **Update game** first. The games meet through a small relay server (`relay/`, on Cloudflare's free plan); it passes messages along and keeps nothing.

Testing on one computer: open tabs at `http://localhost:5173/?link=local` and they pass messages to each other, no relay needed (`src/net/localLink.ts`). Tabs share one save (two pilot slots), so for four different pilots use the local relay instead: run `npx wrangler dev` in `relay/`, then open the game in four browsers or private windows, which each keep their own save.

## Test on the iPad (same Wi-Fi)

1. Run `npm run dev`.
2. In a second terminal, run `npm run ipad` and scan the QR code with the iPad camera.

This is good for testing gameplay. It can't install to the home screen or work offline, because iPad Safari only allows that over HTTPS. Use the GitHub Pages link for those.

## If the game is slow or freezes

Older iPads can struggle. Try these, in order:

1. On the title screen, tap **Settings** and pick **Fast** and **Steady (30)**, then **Save and restart**. Fast draws the screen at half the detail and skips the weather and light effects. If a level keeps lagging, the droid suggests this too.
2. Play the GitHub Pages version (or `npm run build` then `npm run preview -- --host`, port 4173) instead of `npm run dev`. The dev server is heavier, and only the build shrinks the art to the size the game needs.

**How the game saves memory** (iPhones close a web page that uses too much, with "A problem repeatedly occurred"):
- The build shrinks every picture to twice its on-screen size. About 80 MB of pictures load at the start; `npm run build` warns if that goes over 120 MB.
- The big full-screen pictures (level grounds, the title, story pictures) load one screen at a time, and are let go when you leave. Each screen asks for its own in `preload()` with `loadBigArt()` (`src/game/art.ts`).
- Scrolling backgrounds move plain copies of one picture (`src/game/ScrollingLayer.ts`) instead of Phaser's TileSprite, which makes a big extra copy of each layer.

## Install on the iPad (GitHub Pages)

Every push to `main` builds the game and publishes it with [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml).

One-time setup:
1. Create a GitHub repo and push this folder to it.
2. In the repo, go to **Settings → Pages** and set **Source** to **GitHub Actions**.

The game then appears at `https://<your-user>.github.io/<repo-name>/`.

To install it, open that link in Safari on the iPad, tap **Share**, then **Add to Home Screen**. When a new version is out, the title screen shows an **Update game** button. The game looks for one each time it comes back on screen (at most once a minute, and every 10 minutes while it's open), and the button pops up the moment the download finishes (`src/systems/updateCheck.ts`).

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
| `npm run build` | Builds the installable version into `dist/`, with lighter copies of the art (`scripts/lean-art.ts`) |
| `npm run assets` | Rewrites ASSETS.md from `src/data/assets.ts` |
| `npm run prep-art` | Processes new art in `art-inbox/` |

## Where things live

| Folder | What's in it |
|---|---|
| `src/data/` | All game content: hulls, weapons, cores, songs, **paint and stickers** (`cosmetics.ts`), **Memory Chips** (`memoryChips.ts`), the droid and mentor names (`names.ts`), the asset list. Safe to edit! |
| `src/data/worlds/` | **One folder per world** (`rustfall/`, `frostline/`...): its levels, robots, bosses, story chapter, scenery, songs, art list and code-drawn looks. `worlds/index.ts` puts them together in play order |
| `src/config/` | Tuning numbers (speeds, spawn rates), screen settings, and the relay's address (`net.ts`) |
| `src/net/` | How two iPads talk: through the relay (`relayLink.ts`), between two browser tabs for testing (`localLink.ts`, add `?link=local` to the address), or a fake one for tests |
| `src/game/coop/` | Co-op inside a level: the partner's ship, sharing robots and hits, and the messages the two games send |
| `relay/` | The co-op relay server (a Cloudflare Worker). Its own README says how to deploy and test it |
| `src/systems/` | Pure game rules with no Phaser, covered by the tests: saving, **save codes** (`saveCode.ts`), **secrets** (`secrets.ts`), energy, scrap, the shop, unlocks, ship looks, paint and stickers (`cosmetics.ts`, `paintMask.ts`), graphics settings, **play time** (`playTime.ts`: break reminders, daily limits, the grown-up question), story rules, music notes, formations, paths, the level timeline |
| `src/game/` | Things that live in the game world: the ship (`ShipModel.ts`), robots, bosses, bullets, effects, scenery layers and lights, the music player, and the code-drawn placeholder art |
| `src/scenes/` | One file per screen: title, pilots, hangar, missions, story, level, pause, settings, the galaxy map (`GalaxyScene.ts`), the co-op lobby (`CoopScene.ts`), Memory Chips (`MemoryChipsScene.ts`), the Paint Shop (`PaintShop.ts`), the grown-ups area (`ParentsScene.ts`), its code keyboard (`SaveCodeScene.ts`) and play time (`PlayTimeScene.ts`)... |
| `src/ui/` | The cockpit dashboard, droid tips, buttons and text |
| `public/assets/` | The designer's art and sounds |
| `design/` | Design reviews and feedback for the designer, plus notes on each world (`design/notes/`) |
