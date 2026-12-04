/**
 * MISSIONS: the map of Rustfall. Pick a level and launch!
 *
 *  - Gold star = cleared.  Glowing = open.  Grey with a lock = not yet.
 *  - The boss level is the big skull-ish node at the end.
 *  - Secret levels sit off the trail. A "???" node appears once you've cleared
 *    the level a secret hides in; tap it for a hint. Find the secret to open it.
 *  - If you left a level halfway (closed the app), you can carry on
 *    from its last checkpoint.
 */
import Phaser from 'phaser';
import { GAME_W, setupCamera } from '../config/display';
import { PALETTE } from '../data/palette';
import { LEVELS } from '../data/levels';
import { getLevel } from '../data/registry';
import { WORLDS } from '../data/worlds';
import { playSound } from '../game/audio';
import { music } from '../game/music';
import { activeProfile } from '../game/session';
import { isSecretLevel, secretSource } from '../systems/secrets';
import { isLevelOpen } from '../systems/unlocks';
import type { Profile } from '../systems/save';
import { addText, box, Button } from '../ui/widgets';
import { drawMenuBackground } from './menuBackground';
import { playStories, replayStory } from './StoryScene';

/** Where each level sits on the map (a winding trail up the screen). */
const NODE_SPOTS = [
  { x: 210, y: 650 },
  { x: 540, y: 520 },
  { x: 250, y: 380 },
  { x: 520, y: 230 },
];

/** Where each secret level sits, off the trail. */
const SECRET_SPOTS: Record<string, { x: number; y: number }> = {
  'rustfall-vault': { x: 650, y: 680 },
};

export class MissionsScene extends Phaser.Scene {
  private profile!: Profile;
  private selected = '';
  private panelParts: Phaser.GameObjects.GameObject[] = [];
  private rings = new Map<string, Phaser.GameObjects.Arc>();

  constructor() {
    super('Missions');
  }

  create(): void {
    setupCamera(this);
    drawMenuBackground(this);
    music.play(this, 'hangar');
    this.profile = activeProfile();
    this.panelParts = [];
    this.rings = new Map();

    const world = WORLDS[0];
    const progress = this.profile.campaign;
    addText(this, GAME_W / 2, 60, world.name, 56, '#FFD277');
    addText(this, GAME_W / 2, 112, world.blurb, 22, '#E8DCCB');
    new Button(this, 100, 60, '< Hangar', () => this.scene.start('Hangar'), { width: 170, height: 60, size: 22, style: 'quiet' });

    // The trail between the nodes: dashes, gold where you've already been
    const g = this.add.graphics();
    for (let i = 1; i < world.levels.length; i++) {
      const a = NODE_SPOTS[i - 1];
      const b = NODE_SPOTS[i];
      const done = progress.levelsDone.includes(world.levels[i - 1]);
      g.fillStyle(done ? PALETTE.supernovaGold : 0x5a4e72, 1);
      const steps = 12;
      for (let s = 1; s < steps; s++) g.fillCircle(a.x + ((b.x - a.x) * s) / steps, a.y + ((b.y - a.y) * s) / steps, 5);
    }

    // The level nodes, then any secret ones
    world.levels.forEach((id, i) => this.node(id, i));
    for (const id of world.secretLevels ?? []) this.secretNode(id, g);

    // Start on the newest open level (or the checkpoint level, if there is one)
    const open = world.levels.filter((id) => isLevelOpen(progress, WORLDS, id));
    const resume = progress.checkpoint?.level;
    this.select(resume && open.includes(resume) ? resume : open.find((id) => !progress.levelsDone.includes(id)) ?? open[open.length - 1]);
  }

  private node(id: string, index: number): void {
    const level = getLevel(id);
    const { x, y } = NODE_SPOTS[index];
    const progress = this.profile.campaign;
    const done = progress.levelsDone.includes(id);
    const open = isLevelOpen(progress, WORLDS, id);
    const r = level.boss ? 70 : 52;

    const ring = this.add.circle(x, y, r + 12, 0x000000, 0).setStrokeStyle(6, 0xffffff).setVisible(false);
    this.rings.set(id, ring);
    this.add.circle(x, y, r + 4, PALETTE.outline);
    const color = done ? PALETTE.supernovaGold : open ? PALETTE.heroEnamel : 0x4a4058;
    const disc = this.add.circle(x, y, r, color);
    if (open && !done) this.tweens.add({ targets: disc, scale: 1.08, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });

    // What's on the node: a number, a star, a lock, or a boss face
    const mark = !open ? 'LOCK' : level.boss ? '!' : `${index + 1}`;
    addText(this, x, y - 2, mark, !open ? 22 : level.boss ? 64 : 48, open ? '#FFFFFF' : '#7D7290');
    if (done) this.add.star(x + r * 0.7, y - r * 0.7, 5, 10, 24, 0xfff3b0).setStrokeStyle(4, PALETTE.outline);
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

  /** A secret level's node: hidden, then "???" (with a hint), then open once you find the secret. */
  private secretNode(id: string, trail: Phaser.GameObjects.Graphics): void {
    const spot = SECRET_SPOTS[id];
    const source = secretSource(id, LEVELS);
    if (!spot || !source) return;
    const progress = this.profile.campaign;
    const found = progress.secretsFound.includes(source.secret.id);
    if (!found && !progress.levelsDone.includes(source.level.id)) return; // not even a whisper yet

    // A dotted path from the level the secret hides in
    const from = NODE_SPOTS[WORLDS[0].levels.indexOf(source.level.id)];
    trail.fillStyle(found ? PALETTE.supernovaGold : 0x5a4e72, 1);
    for (let s = 2; s < 10; s += 2) trail.fillCircle(from.x + ((spot.x - from.x) * s) / 10, from.y + ((spot.y - from.y) * s) / 10, 4);

    const { x, y } = spot;
    const r = 44;
    const ring = this.add.circle(x, y, r + 12, 0x000000, 0).setStrokeStyle(6, 0xffffff).setVisible(false);
    this.rings.set(id, ring);
    this.add.circle(x, y, r + 4, PALETTE.outline);
    const done = progress.levelsDone.includes(id);
    const disc = this.add.circle(x, y, r, found ? 0x9b6bff : 0x3a2f52);
    if (found && !done) this.tweens.add({ targets: disc, scale: 1.08, duration: 700, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    addText(this, x, y - 2, found ? '?' : '???', found ? 44 : 24, found ? '#FFFFFF' : '#9D90B0');
    if (done) this.add.star(x + r * 0.7, y - r * 0.7, 5, 10, 24, 0xfff3b0).setStrokeStyle(4, PALETTE.outline);
    addText(this, x, y + r + 24, found ? getLevel(id).name : 'Secret?', 22, found ? '#D8C4FF' : '#7D7290');
    disc.setInteractive({ useHandCursor: true }).on('pointerup', () => {
      playSound(this, 'sfx-ui-tap');
      this.select(id);
    });
  }

  /** Shows the selected level's info panel at the bottom. */
  private select(id: string): void {
    this.selected = id;
    for (const [levelId, ring] of this.rings) ring.setVisible(levelId === id);
    for (const obj of this.panelParts) obj.destroy();
    this.panelParts = [];
    const keep = <T extends Phaser.GameObjects.GameObject>(obj: T): T => {
      this.panelParts.push(obj);
      return obj;
    };

    const level = getLevel(id);
    const cx = GAME_W / 2;
    const done = this.profile.campaign.levelsDone.includes(id);
    keep(box(this, cx, 900, 720, 220));

    // A secret level you haven't found yet: just a hint
    if (isSecretLevel(id, WORLDS) && !isLevelOpen(this.profile.campaign, WORLDS, id)) {
      const hint = secretSource(id, LEVELS)?.secret.hint;
      keep(addText(this, cx, 840, 'A secret level!', 34, '#D8C4FF'));
      if (hint) keep(addText(this, cx, 915, `Hint: ${this.profile.difficulty === 'ace' ? hint.ace : hint.cadet}`, 24, '#E8DCCB').setWordWrapWidth(640));
      return;
    }
    keep(addText(this, cx, 822, level.name + (level.boss ? '  (Boss!)' : ''), 34, level.boss ? '#FF9F8F' : '#FFD277'));
    keep(addText(this, cx, 868, `"${level.intro}"`, 22, '#E8DCCB').setWordWrapWidth(660));

    // Watch this level's story again
    const seen = [level.story?.before, level.story?.after].filter((s): s is string => !!s && this.profile.storySeen.includes(s));
    if (seen.length > 0) {
      keep(new Button(this, cx + 290, 822, 'Story', () => replayStory(this, seen, 'Missions'), { width: 110, height: 50, size: 20, style: 'quiet' }).container);
    }

    const checkpoint = this.profile.campaign.checkpoint;
    const canResume = checkpoint && checkpoint.level === id && checkpoint.time > 0;
    if (canResume) {
      keep(new Button(this, cx - 170, 950, 'From the start', () => this.launch(0), { width: 300, height: 76, size: 26 }).container);
      keep(new Button(this, cx + 170, 950, 'Continue!', () => this.launch(checkpoint.time), { width: 300, height: 76, size: 30, style: 'go' }).container);
    } else {
      keep(new Button(this, cx, 950, done ? 'Play again' : 'Launch!', () => this.launch(0), { width: 380, height: 80, size: 36, style: 'go' }).container);
    }
  }

  private launch(startAt: number): void {
    playSound(this, 'sfx-ui-buy');
    const start = { levelId: this.selected, startAt };
    // From the start: play the level's story first (the first time only)
    if (startAt === 0) playStories(this, [getLevel(this.selected).story?.before], 'Level', start);
    else this.scene.start('Level', start);
  }
}
