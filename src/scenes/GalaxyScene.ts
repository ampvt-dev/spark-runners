/**
 * THE GALAXY MAP: every world on one screen.
 *
 * Open worlds show their name and how far you've got (levels cleared,
 * secrets still hidden, Memory Chips found). Worlds you can't reach yet are
 * a dark "???" planet. Tap an open world to see its levels.
 * A hidden world (the Junk Dimension) is off the flight path: a "???" planet
 * that says how many more secrets you need, until you've found enough.
 *
 * On a tall phone the title bar goes to the top edge and the planets spread
 * out to fill the screen (src/systems/screenLayout.ts).
 */
import Phaser from 'phaser';
import { GAME_W, isSmallScreen, setupCamera } from '../config/display';
import { LEVELS } from '../data/levels';
import { MEMORY_CHIPS } from '../data/memoryChips';
import { PALETTE, WORLD_ACCENT } from '../data/palette';
import type { World } from '../data/types';
import { WORLDS } from '../data/worlds';
import { hasRealArt, loadBigArt } from '../game/art';
import { playSound } from '../game/audio';
import { music } from '../game/music';
import { activeProfile } from '../game/session';
import { galaxySpots, isWorldOpen, worldStats } from '../systems/galaxy';
import { secretsToGo } from '../systems/unlocks';
import { pinBottom, pinTop, spread, type MenuLayout } from '../systems/screenLayout';
import { fullScreenPicture } from '../ui/screenFill';
import { addText, Button } from '../ui/widgets';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';

/** Each world's planet color on the map: its accent color (the same one the designer uses). */
const PLANET_COLORS: Record<string, number> = WORLD_ACCENT;

export class GalaxyScene extends Phaser.Scene {
  private note?: Phaser.GameObjects.Text;
  private m!: MenuLayout; // where things go on this screen (see setupCamera)

  constructor() {
    super('Galaxy');
  }

  /** Loads this screen's big background picture before it's drawn. */
  preload(): void {
    loadBigArt(this, hasRealArt('bg-galaxy-map') ? ['bg-galaxy-map'] : menuBackgroundArt());
  }

  create(): void {
    const m = (this.m = setupCamera(this));
    // The designer's deep-space picture if it has arrived, else the usual scrolling ground
    if (hasRealArt('bg-galaxy-map')) fullScreenPicture(this, 'bg-galaxy-map');
    else drawMenuBackground(this);
    music.play(this, 'hangar');
    const cx = GAME_W / 2;
    addText(this, cx, pinTop(m, 60), 'The Galaxy', 56, '#FFD277');
    addText(this, cx, pinTop(m, 112), "Emperor Null's robots are everywhere. Pick a world!", 22, '#E8DCCB');
    new Button(this, 100, pinTop(m, 60), '< Hangar', () => this.scene.start('Hangar'), { width: 170, height: 60, size: 22, style: 'quiet' });
    new Button(this, GAME_W - 100, pinTop(m, 60), 'Chips', () => this.scene.start('Chips'), { width: 170, height: 60, size: 22 });

    this.drawStars();
    const spots = galaxySpots(WORLDS.length, GAME_W, spread(m, 250), spread(m, 800));
    // The flight path between the worlds (hidden worlds are off the path)
    const g = this.add.graphics();
    const onPath: number[] = []; // the places (in WORLDS) of the worlds on the path
    WORLDS.forEach((world, i) => {
      if (!world.hidden) onPath.push(i);
    });
    for (let k = 1; k < onPath.length; k++) {
      const a = spots[onPath[k - 1]];
      const b = spots[onPath[k]];
      g.fillStyle(isWorldOpen(activeProfile().campaign, WORLDS, WORLDS[onPath[k]]) ? PALETTE.supernovaGold : 0x5a4e72, 1);
      for (let s = 1; s < 14; s++) {
        const x = a.x + ((b.x - a.x) * s) / 14;
        const y = a.y + ((b.y - a.y) * s) / 14;
        // Leave a gap round each planet and the name under it
        const nearA = Math.hypot(x - a.x, y - a.y) < 80;
        const nearB = Math.hypot(x - b.x, y - b.y) < 80 || (Math.abs(x - b.x) < 140 && y > b.y && y < b.y + 150);
        if (!nearA && !nearB) g.fillCircle(x, y, 4);
      }
    }
    WORLDS.forEach((world, i) => this.planet(world, spots[i].x, spots[i].y, i));
    this.note = addText(this, cx, pinBottom(m, 960), '', 24, '#FF9F8F');
  }

  /** A few twinkly stars behind the planets. */
  private drawStars(): void {
    for (let i = 0; i < 40; i++) {
      const star = this.add.circle(Phaser.Math.Between(20, GAME_W - 20), Phaser.Math.Between(spread(this.m, 160), spread(this.m, 900)), Phaser.Math.Between(1, 3), 0xffffff, 0.6);
      this.tweens.add({ targets: star, alpha: 0.15, duration: Phaser.Math.Between(700, 1800), yoyo: true, repeat: -1 });
    }
  }

  /** One world: a planet, its name, and how far you've got. */
  private planet(world: World, x: number, y: number, index: number): void {
    const progress = activeProfile().campaign;
    const open = isWorldOpen(progress, WORLDS, world);
    const stats = worldStats(progress, world, LEVELS, MEMORY_CHIPS);
    const finished = stats.done === stats.total;
    const r = 64;

    // The designer's planet picture if it has arrived (map/planet-<world>.png), else a code-drawn one
    const art = `planet-${world.id}`;
    let disc: Phaser.GameObjects.Image | Phaser.GameObjects.Arc;
    if (this.textures.exists(art)) {
      disc = this.add.image(x, y, art).setDisplaySize(r * 2.2, r * 2.2);
      if (!open) disc.setTint(0x2c2440); // a dark silhouette until you can fly there
    } else {
      this.add.circle(x, y, r + 5, PALETTE.outline);
      disc = this.add.circle(x, y, r, open ? PLANET_COLORS[world.id] ?? 0x8a8a9a : 0x2c2440);
      this.add.circle(x - r * 0.3, y - r * 0.3, r * 0.35, 0xffffff, open ? 0.18 : 0.05); // a shine
    }
    // A gentle pulse: 6% bigger than its own size (a picture's scale isn't 1, so multiply, don't set 1.06)
    if (open && !finished) this.tweens.add({ targets: disc, scale: disc.scale * 1.06, duration: 900, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
    if (finished) this.add.star(x + r * 0.75, y - r * 0.75, 5, 12, 28, 0xfff3b0).setStrokeStyle(4, PALETTE.outline);

    if (!open) {
      addText(this, x, y, '???', 34, world.hidden ? '#D8C4FF' : '#7D7290');
      // A hidden world whispers how to find it
      if (world.hidden) addText(this, x, y + r + 26, this.secretsHint(world), 20, '#B9AECB');
    } else {
      addText(this, x, y + r + 26, world.name, 28, '#FFFFFF');
      const bits = [`${stats.done}/${stats.total} levels`];
      if (stats.secretsLeft > 0) bits.push(`${stats.secretsLeft} secret${stats.secretsLeft === 1 ? '' : 's'} left`);
      if (stats.chipsTotal > 0) bits.push(`${stats.chipsFound}/${stats.chipsTotal} chips`);
      // On a phone the text is bigger, so it goes on two lines to fit beside the other planets
      const line = isSmallScreen() ? `${bits[0]}\n${bits.slice(1).join(' · ')}` : bits.join(' · ');
      addText(this, x, y + r + 58, line.trim(), 18, '#B9AECB').setOrigin(0.5, isSmallScreen() ? 0.25 : 0.5);
    }

    disc.setInteractive({ useHandCursor: true }).on('pointerup', () => {
      if (!open) {
        playSound(this, 'sfx-ui-error');
        if (world.hidden) {
          this.note?.setText(`${this.secretsHint(world)} Something strange is out here...`);
          return;
        }
        const before = WORLDS.slice(0, index).filter((w) => !w.hidden).pop(); // the world before it on the path
        this.note?.setText(before ? `Beat ${before.name} to fly here!` : 'Not yet!');
        return;
      }
      playSound(this, 'sfx-ui-tap');
      this.scene.start('Missions', { worldId: world.id });
    });
  }

  /** "Find 3 more secrets!": how far off a hidden world is. */
  private secretsHint(world: World): string {
    const n = secretsToGo(activeProfile().campaign, world);
    return `Find ${n} more secret${n === 1 ? '' : 's'}!`;
  }
}
