/**
 * MISSIONS: the map of Rustfall. Pick a level and launch!
 *
 *  - Gold star = cleared.  Glowing = open.  Grey with a lock = not yet.
 *  - The boss level is the big skull-ish node at the end.
 *  - Secret levels sit off the trail. A "???" node appears once you've cleared
 *    the level a secret hides in; tap it for a hint. Find the secret to open it.
 *  - If you left a level halfway (closed the app), you can carry on
 *    from its last checkpoint.
 *  - "Play together" opens the co-op lobby. While playing together, the host
 *    picks missions here and both iPads launch at once (the guest waits in
 *    the lobby).
 *  - If today's play time is used up (src/game/playClock.ts), launching shows
 *    "That's all for today!" instead. A grown-up can add 15 minutes.
 *
 * On a tall phone the title bar and the info panel move to the screen's
 * edges and the trail stretches out between them (src/systems/screenLayout.ts).
 *
 * SUPERNOVA: with the galaxy map's gold switch on, this map shows the pilot's
 * Supernova progress (src/systems/supernova.ts), the title line says so in
 * gold, and "Play together" is hidden (Supernova is for flying alone).
 *
 * STAR LEVELS (src/systems/stars.ts): a beaten level's panel has a star
 * picker (src/ui/starPicker.ts): Normal, or Star 1–3, tougher and paying
 * more. Its node shows a gold star for each star cleared. Flying alone only:
 * in co-op the picker is hidden.
 */
import Phaser from 'phaser';
import { GAME_W, setupCamera } from '../config/display';
import { PALETTE } from '../data/palette';
import { LEVELS } from '../data/levels';
import { getLevel } from '../data/registry';
import type { World } from '../data/types';
import { WORLDS } from '../data/worlds';
import { addArt, hasRealArt, loadBigArt } from '../game/art';
import { playSound } from '../game/audio';
import { music } from '../game/music';
import { coop } from '../game/coop/coopSession';
import { activeProfile } from '../game/session';
import { timeIsUpNow } from '../game/playClock';
import { crewLine, worldDifficulty } from '../systems/coop';
import { currentWorld, isWorldOpen, secretSpot, trailSpots, type Spot } from '../systems/galaxy';
import { isSecretLevel, secretSource } from '../systems/secrets';
import { isLevelOpen } from '../systems/unlocks';
import { isPlaying, progressOf, worldsFor } from '../systems/supernova';
import type { Profile } from '../systems/save';
import { pinBottom, pinTop, spread, type MenuLayout } from '../systems/screenLayout';
import { showAllDoneCard } from '../ui/playTimeCards';
import { addText, box, Button } from '../ui/widgets';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';
import { starsCleared, starsToPlay, topStarOpen } from '../systems/stars';
import { PICKER_W, pickStars, pickedStars, starMarks, starPicker } from '../ui/starPicker';
import { DroidTips } from '../ui/DroidTips';
import { playStories, replayStory } from './StoryScene';

/** Where a secret level sits, if not beside its level (see secretSpot in src/systems/galaxy.ts). */
const SECRET_SPOTS: Record<string, Spot> = {
  'rustfall-vault': { x: 650, y: 680 },
  'verdance-grotto': { x: 650, y: 680 }, // its long name would cover Canopy Run's node on the left
  // The Junk Dimension's secrets hide in Rustfall, so they sit round its one big level
  'junk-dimension-drawer': { x: 170, y: 250 },
  'junk-dimension-lost-found': { x: 598, y: 250 },
  'junk-dimension-night': { x: 384, y: 660 },
};

/** The world you looked at last, so coming back from a level shows the same map. */
let lastWorldId: string | null = null;

export class MissionsScene extends Phaser.Scene {
  private profile!: Profile;
  private selected = '';
  private alive = false; // true while this screen is up (co-op messages can arrive after it closes)
  private panelParts: Phaser.GameObjects.GameObject[] = [];
  private rings = new Map<string, Phaser.GameObjects.Arc>();
  private world!: World;
  private spots: Spot[] = []; // where each trail level sits (a winding trail up the screen)
  private m!: MenuLayout; // where things go on this screen (see setupCamera)
  private tips!: DroidTips;

  constructor() {
    super('Missions');
  }

  /** The worlds on the map in this mode (the Far Rift only in Supernova). */
  private get worlds(): World[] {
    return worldsFor(this.profile, WORLDS);
  }

  /** Loads this screen's big background picture before it's drawn. */
  preload(): void {
    loadBigArt(this, menuBackgroundArt());
  }

  create(data: { worldId?: string } = {}): void {
    this.alive = true;
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => (this.alive = false));
    // A co-op guest waits in the lobby; the host picks the missions
    if (coop.active && !coop.isHost) {
      this.scene.start('Coop');
      return;
    }
    const m = (this.m = setupCamera(this));
    drawMenuBackground(this);
    music.play(this, 'hangar');
    this.profile = activeProfile();
    this.panelParts = [];
    this.rings = new Map();

    const progress = progressOf(this.profile);
    const remembered = this.worlds.find((w) => w.id === (data.worldId ?? lastWorldId));
    const world = remembered && isWorldOpen(progress, this.worlds, remembered) ? remembered : currentWorld(progress, this.worlds);
    this.world = world;
    lastWorldId = world.id;
    // The trail runs up the screen (stretched taller on a phone)
    this.spots = trailSpots(world.levels.length, spread(m, 230), spread(m, 650));
    const title = addText(this, GAME_W / 2, pinTop(m, 60), world.name, 56, '#FFD277');
    // A long world name (like The Junk Dimension) shrinks to fit between the two buttons
    const titleRoom = GAME_W - 400;
    if (title.width > titleRoom) title.setScale(titleRoom / title.width);
    const together = coop.active;
    const names = coop.others.flatMap((p) => (p.card ? [p.card.name] : []));
    const partnerLine = names.length > 0 ? `Playing with ${crewLine(names)}!` : 'Waiting for your co-pilot...';
    const supernova = isPlaying(this.profile);
    if (supernova && !together) addText(this, GAME_W / 2, pinTop(m, 112), 'SUPERNOVA: gold robots, extra waves, lots more scrap!', 22, '#FFE9A8');
    else addText(this, GAME_W / 2, pinTop(m, 112), together ? partnerLine : world.blurb, 22, together ? '#9BE7FF' : '#E8DCCB');
    new Button(this, 100, pinTop(m, 60), '< Galaxy', () => this.scene.start('Galaxy'), { width: 170, height: 60, size: 22, style: 'quiet' });
    if (!supernova || together) {
      new Button(this, GAME_W - 100, pinTop(m, 60), together ? 'Co-op' : 'Together', () => this.scene.start('Coop'), { width: 170, height: 60, size: 22, style: together ? 'go' : 'normal' });
    }

    // Co-op host: redraw the launch button when a co-pilot is (or stops being) ready
    if (together) {
      coop.refreshHello();
      const stops = [coop.on((msg) => msg.type === 'ready' && this.select(this.selected)), coop.onStatus(() => this.select(this.selected))];
      this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => stops.forEach((stop) => stop()));
    }

    // The trail between the nodes: dashes, gold where you've already been
    const g = this.add.graphics();
    for (let i = 1; i < world.levels.length; i++) {
      const a = this.spots[i - 1];
      const b = this.spots[i];
      const done = progress.levelsDone.includes(world.levels[i - 1]);
      g.fillStyle(done ? PALETTE.supernovaGold : 0x5a4e72, 1);
      const steps = 12;
      for (let s = 1; s < steps; s++) g.fillCircle(a.x + ((b.x - a.x) * s) / steps, a.y + ((b.y - a.y) * s) / steps, 5);
    }

    // The level nodes, then any secret ones
    world.levels.forEach((id, i) => this.node(id, i));
    for (const id of world.secretLevels ?? []) this.secretNode(id, g);

    // Start on the newest open level (or the checkpoint level, if there is one)
    const open = world.levels.filter((id) => isLevelOpen(progress, this.worlds, id));
    const resume = progress.checkpoint?.level;
    this.select(resume && open.includes(resume) ? resume : open.find((id) => !progress.levelsDone.includes(id)) ?? open[open.length - 1]);

    // Beaten a level? The droid explains Star levels (once), just above the star picker.
    // Not in co-op: they're for flying alone
    this.tips = new DroidTips(this, pinBottom(m, 846), 250);
    if (!together && progress.levelsDone.length > 0) this.tips.once(this.profile, 'starLevels');
  }

  private node(id: string, index: number): void {
    const level = getLevel(id);
    const { x, y } = this.spots[index];
    const progress = progressOf(this.profile);
    const done = progress.levelsDone.includes(id);
    const open = isLevelOpen(progress, this.worlds, id);
    const r = level.boss ? 70 : 52;

    const ring = this.add.circle(x, y, r + 12, 0x000000, 0).setStrokeStyle(6, 0xffffff).setVisible(false);
    this.rings.set(id, ring);
    const color = done ? PALETTE.supernovaGold : open ? PALETTE.heroEnamel : 0x4a4058;
    const disc = this.nodeDisc(x, y, r, level.boss ? 'map-node-boss' : 'map-node-level', color, open);
    if (open && !done) this.tweens.add({ targets: disc, scale: disc.scale * 1.08, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

    // What's on the node: a number, a star, a lock, or a boss face
    const mark = !open ? 'LOCK' : level.boss ? '!' : `${index + 1}`;
    addText(this, x, y - 2, mark, !open ? 22 : level.boss ? 64 : 48, open ? '#FFFFFF' : '#7D7290');
    if (done) this.add.star(x + r * 0.7, y - r * 0.7, 5, 10, 24, 0xfff3b0).setStrokeStyle(4, PALETTE.outline);
    starMarks(this, x, y + r - 2, starsCleared(progress, id)); // a gold star for each Star level cleared
    addText(this, x, y + r + 26, level.name, 22, open ? '#FFFFFF' : '#7D7290');

    disc.setInteractive({ useHandCursor: true }).on('pointerup', () => {
      if (!open) {
        playSound(this, 'sfx-ui-error');
        return;
      }
      playSound(this, 'sfx-ui-tap');
      this.select(id);
    });
  }

  /**
   * The round stop under a level's number: the designer's node picture if it has
   * arrived, else a code-drawn disc. The white level node takes the state's color
   * (gold done, amber open, grey locked); the boss and secret nodes keep their own
   * colors and just go dark while locked.
   */
  private nodeDisc(x: number, y: number, r: number, art: string, color: number, open: boolean): Phaser.GameObjects.Image | Phaser.GameObjects.Arc {
    if (hasRealArt(art)) {
      const img = addArt(this, x, y, art);
      if (art === 'map-node-level') img.setTint(color);
      else if (!open) img.setTint(0x6b6080);
      return img;
    }
    this.add.circle(x, y, r + 4, PALETTE.outline);
    return this.add.circle(x, y, r, color);
  }

  /** A secret level's node: hidden, then "???" (with a hint), then open once you find the secret. */
  private secretNode(id: string, trail: Phaser.GameObjects.Graphics): void {
    const source = secretSource(id, LEVELS);
    if (!source) return;
    const from: Spot | undefined = this.spots[this.world.levels.indexOf(source.level.id)];
    const fixed = SECRET_SPOTS[id];
    // Its secret hides in another world (like the Junk Dimension's, in Rustfall)? Then it needs a fixed spot here.
    if (!from && !fixed) return;
    const spot = fixed ? { x: fixed.x, y: spread(this.m, fixed.y) } : secretSpot(from!, GAME_W);
    const progress = progressOf(this.profile);
    const found = progress.secretsFound.includes(source.secret.id);
    if (!found && !progress.levelsDone.includes(source.level.id)) return; // not even a whisper yet

    // A dotted path from the level the secret hides in (if it's on this map)
    trail.fillStyle(found ? PALETTE.supernovaGold : 0x5a4e72, 1);
    if (from) for (let s = 2; s < 10; s += 2) trail.fillCircle(from.x + ((spot.x - from.x) * s) / 10, from.y + ((spot.y - from.y) * s) / 10, 4);

    const { x, y } = spot;
    const r = 44;
    const ring = this.add.circle(x, y, r + 12, 0x000000, 0).setStrokeStyle(6, 0xffffff).setVisible(false);
    this.rings.set(id, ring);
    const done = progress.levelsDone.includes(id);
    const disc = this.nodeDisc(x, y, r, 'map-node-secret', found ? 0x9b6bff : 0x3a2f52, found);
    if (found && !done) this.tweens.add({ targets: disc, scale: disc.scale * 1.08, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    addText(this, x, y - 2, found ? '?' : '???', found ? 44 : 24, found ? '#FFFFFF' : '#9D90B0');
    if (done) this.add.star(x + r * 0.7, y - r * 0.7, 5, 10, 24, 0xfff3b0).setStrokeStyle(4, PALETTE.outline);
    starMarks(this, x, y + r - 2, starsCleared(progress, id));
    addText(this, x, y + r + 24, found ? getLevel(id).name : 'Secret?', 22, found ? '#D8C4FF' : '#7D7290');
    disc.setInteractive({ useHandCursor: true }).on('pointerup', () => {
      playSound(this, 'sfx-ui-tap');
      this.select(id);
    });
  }

  /** Shows the selected level's info panel at the bottom. */
  private select(id: string): void {
    if (!this.alive || !id) return; // (screen closed, or no level picked yet: nothing to show)
    this.selected = id;
    if (coop.active) coop.send({ type: 'picking', levelId: id });
    for (const [levelId, ring] of this.rings) ring.setVisible(levelId === id);
    for (const obj of this.panelParts) obj.destroy();
    this.panelParts = [];
    const keep = <T extends Phaser.GameObjects.GameObject>(obj: T): T => {
      this.panelParts.push(obj);
      return obj;
    };

    const level = getLevel(id);
    const cx = GAME_W / 2;
    const progress = progressOf(this.profile);
    const done = progress.levelsDone.includes(id);
    const dy = pinBottom(this.m, 900) - 900; // the panel sits at the bottom of the screen (0 on an iPad)
    keep(box(this, cx, dy + 900, 720, 220, isPlaying(this.profile) ? PALETTE.supernovaGold : PALETTE.heroEnamel));

    // A secret level you haven't found yet: just a hint
    if (isSecretLevel(id, this.worlds) && !isLevelOpen(progress, this.worlds, id)) {
      const hint = secretSource(id, LEVELS)?.secret.hint;
      keep(addText(this, cx, dy + 840, 'A secret level!', 34, '#D8C4FF'));
      if (hint) keep(addText(this, cx, dy + 915, `Hint: ${this.profile.difficulty === 'ace' ? hint.ace : hint.cadet}`, 24, '#E8DCCB').setWordWrapWidth(640));
      return;
    }
    keep(addText(this, cx, dy + 822, level.name + (level.boss ? '  (Boss!)' : ''), 34, level.boss ? '#FF9F8F' : '#FFD277'));
    keep(addText(this, cx, dy + 868, `"${level.intro}"`, 22, '#E8DCCB').setWordWrapWidth(660));

    // Watch this level's story again
    const seen = [level.story?.before, level.story?.after].filter((s): s is string => !!s && this.profile.storySeen.includes(s));
    if (seen.length > 0) {
      keep(new Button(this, cx + 290, dy + 822, 'Story', () => replayStory(this, seen, 'Missions'), { width: 110, height: 50, size: 20, style: 'quiet' }).container);
    }

    if (coop.active) {
      // Everyone who's ready flies (anyone in the Hangar stays in the lobby)
      const ready = coop.canLaunch;
      const flying = coop.launchCrew.length;
      const everyone = 1 + coop.others.length;
      const waiting = coop.others.flatMap((p) => (p.card && !p.ready ? [p.card.name] : []));
      let label = waiting.length === 1 ? `Waiting for ${waiting[0]}...` : 'Waiting for co-pilots...';
      if (ready) label = flying === everyone ? 'Launch together!' : `Launch ${flying} of ${everyone} pilots!`;
      keep(new Button(this, cx, dy + 950, label, () => this.launchTogether(), { width: 460, height: 80, size: ready ? 32 : 26, style: 'go' }).setEnabled(ready).container);
      return;
    }

    const checkpoint = progress.checkpoint;
    const canResume = checkpoint && checkpoint.level === id && checkpoint.time > 0;
    if (canResume) {
      const stars = starsToPlay(progress, id, checkpoint.stars); // a Star level carries on at the same star
      keep(new Button(this, cx - 170, dy + 950, 'From the start', () => this.launch(0, stars), { width: 300, height: 76, size: 26 }).container);
      keep(new Button(this, cx + 170, dy + 950, stars ? `Continue Star ${stars}!` : 'Continue!', () => this.launch(checkpoint.time, stars), { width: 300, height: 76, size: stars ? 26 : 30, style: 'go' }).container);
    } else if (topStarOpen(progress, id) > 0) {
      this.starButtons(id, dy + 950, keep);
    } else {
      keep(new Button(this, cx, dy + 950, done ? 'Play again' : 'Launch!', () => this.launch(0), { width: 380, height: 80, size: 36, style: 'go' }).container);
    }
  }

  /** A beaten level: the star picker on the left, and a button to fly it on the right. */
  private starButtons(id: string, y: number, keep: <T extends Phaser.GameObjects.GameObject>(obj: T) => T): void {
    const progress = progressOf(this.profile);
    const stars = starsToPlay(progress, id, pickedStars(id));
    const half = 336; // from the middle of the panel to each end of the row
    const pick = (n: number) => {
      pickStars(id, n);
      this.select(id); // redraw the panel with the new pick
    };
    for (const button of starPicker(this, GAME_W / 2 - half, y, topStarOpen(progress, id), stars, pick)) keep(button);
    const goW = 2 * half - PICKER_W - 12; // the rest of the row, after a little gap
    const goX = GAME_W / 2 + half - goW / 2;
    keep(new Button(this, goX, y, stars ? `Play Star ${stars}!` : 'Play again', () => this.launch(0, stars), { width: goW, height: 80, size: 30, style: 'go' }).container);
  }

  /**
   * Co-op: every ready pilot's iPad launches the selected mission (no story
   * scenes, so nobody waits). If anyone is a cadet, the whole world is cadet.
   */
  private launchTogether(): void {
    if (!coop.canLaunch) return;
    if (this.playTimeIsUp()) return;
    playSound(this, 'sfx-ui-buy');
    const crew = coop.launchCrew;
    const guests = crew.flatMap((seat) => coop.card(seat)?.difficulty ?? []);
    const world = worldDifficulty(this.profile.difficulty, ...guests);
    coop.send({ type: 'start', levelId: this.selected, startAt: 0, world, crew });
    this.scene.start('Level', { levelId: this.selected, startAt: 0, coop: { world, crew } });
  }

  private launch(startAt: number, stars = 0): void {
    if (this.playTimeIsUp()) return;
    playSound(this, 'sfx-ui-buy');
    const start = { levelId: this.selected, startAt, stars };
    // From the start: play the level's story first (the first time only)
    if (startAt === 0) playStories(this, [getLevel(this.selected).story?.before], 'Level', start);
    else this.scene.start('Level', start);
  }

  /**
   * No new mission once today's play time is used up: "That's all for today!"
   * instead. (Its Hangar button also leaves co-op, so the co-pilot isn't left waiting.)
   */
  private playTimeIsUp(): boolean {
    if (!timeIsUpNow()) return false;
    showAllDoneCard(this, () => this.scene.start('Hangar'));
    return true;
  }
}
