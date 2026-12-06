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
 *
 * SUPERNOVA (src/systems/supernova.ts): the first visit after beating the
 * campaign plays Supernova's unlock scene. After that, a gold switch under
 * the title flips between the campaign and Supernova. In Supernova the map
 * shows Supernova progress, gold stars, and the Far Rift (locked until
 * Emperor Null is beaten in Supernova).
 *
 * READY BADGES (src/systems/power.ts): every open planet has a little pill
 * that compares your Ship Power with what that world suggests: green "Ready",
 * yellow "Tough", or red "Upgrade!". The robots never change to match your
 * ship; the badge just tells you how your ship measures up.
 *
 * ENDLESS (src/ui/EndlessGate.ts): after the true ending, a swirly warp ring
 * in an empty patch of sky opens Endless mode.
 */
import Phaser from 'phaser';
import { GAME_W, setupCamera } from '../config/display';
import { LEVELS } from '../data/levels';
import { MEMORY_CHIPS } from '../data/memoryChips';
import { PALETTE, WORLD_ACCENT } from '../data/palette';
import type { World } from '../data/types';
import { WORLDS } from '../data/worlds';
import { hasRealArt, loadBigArt } from '../game/art';
import { playSound } from '../game/audio';
import { music } from '../game/music';
import { activeProfile, commit } from '../game/session';
import { isPlaying, needsSupernovaIntro, progressOf, setPlaying, worldsFor } from '../systems/supernova';
import { readiness, shipPowerOf, suggestedPower, type Readiness } from '../systems/power';
import { galaxySpots, isWorldOpen, worldStats, type Spot } from '../systems/galaxy';
import { secretsToGo } from '../systems/unlocks';
import { pinBottom, pinTop, spread, type MenuLayout } from '../systems/screenLayout';
import { drawEndlessGate } from '../ui/EndlessGate';
import { fullScreenPicture } from '../ui/screenFill';
import { addText, Button } from '../ui/widgets';
import { drawMenuBackground, menuBackgroundArt } from './menuBackground';

/** Each world's planet color on the map: its accent color (the same one the designer uses). */
const PLANET_COLORS: Record<string, number> = WORLD_ACCENT;

/** The ready badge's words and pill color for each answer (green, yellow, red). */
const BADGES: Record<Readiness, { words: string; color: number }> = {
  ready: { words: 'Ready', color: 0x4fa84a },
  tough: { words: 'Tough', color: 0xd99a1e },
  upgrade: { words: 'Upgrade!', color: PALETTE.heroPatch },
};


export class GalaxyScene extends Phaser.Scene {
  private note?: Phaser.GameObjects.Text;
  private labels: Phaser.Geom.Rectangle[] = []; // where each planet's name and stats are written
  private m!: MenuLayout; // where things go on this screen (see setupCamera)

  constructor() {
    super('Galaxy');
  }

  /** Loads this screen's big background picture before it's drawn. */
  preload(): void {
    loadBigArt(this, hasRealArt('bg-galaxy-map') ? ['bg-galaxy-map'] : menuBackgroundArt());
  }

  create(): void {
    // Just beat the campaign? Supernova's sparkly unlock scene comes first (once)
    if (needsSupernovaIntro(activeProfile())) {
      this.scene.start('Supernova', { show: 'unlock' });
      return;
    }
    const m = (this.m = setupCamera(this));
    // The designer's deep-space picture if it has arrived, else the usual scrolling ground
    if (hasRealArt('bg-galaxy-map')) fullScreenPicture(this, 'bg-galaxy-map');
    else drawMenuBackground(this);
    music.play(this, 'hangar');
    const cx = GAME_W / 2;
    addText(this, cx, pinTop(m, 60), 'The Galaxy', 56, '#FFD277');
    const p = activeProfile();
    const worlds = worldsFor(p, WORLDS); // the Far Rift only shows in Supernova
    if (p.supernova.unlocked) this.supernovaSwitch(pinTop(m, 116));
    else addText(this, cx, pinTop(m, 112), "Emperor Null's robots are everywhere. Pick a world!", 22, '#E8DCCB');
    new Button(this, 100, pinTop(m, 60), '< Hangar', () => this.scene.start('Hangar'), { width: 170, height: 60, size: 22, style: 'quiet' });
    new Button(this, GAME_W - 100, pinTop(m, 60), 'Chips', () => this.scene.start('Chips'), { width: 170, height: 60, size: 22 });

    this.drawStars();
    const spots = galaxySpots(worlds.length, GAME_W, spread(m, 235), spread(m, 815));
    // The flight path between the worlds (hidden worlds are off the path).
    // It's drawn first so it sits under the planets, but its dots go on after
    // them, so they can leave a gap round every planet and every label.
    const g = this.add.graphics();
    this.labels = [];
    worlds.forEach((world, i) => {
      const before = worlds.slice(0, i).filter((w) => !w.hidden).pop(); // the world before it on the path
      this.planet(world, spots[i].x, spots[i].y, before);
    });
    drawEndlessGate(this, m, this.labels, spots); // Endless mode's warp ring, after the true ending (it finds an empty patch of sky)
    this.readyBadges(worlds, spots);
    const onPath: number[] = []; // the places (in `worlds`) of the worlds on the path
    worlds.forEach((world, i) => {
      if (!world.hidden) onPath.push(i);
    });
    for (let k = 1; k < onPath.length; k++) {
      const a = spots[onPath[k - 1]];
      const b = spots[onPath[k]];
      g.fillStyle(isWorldOpen(progressOf(p), worlds, worlds[onPath[k]]) ? PALETTE.supernovaGold : 0x5a4e72, 1);
      for (let s = 1; s < 14; s++) {
        const x = a.x + ((b.x - a.x) * s) / 14;
        const y = a.y + ((b.y - a.y) * s) / 14;
        if (!this.onPlanetOrLabel(x, y, spots)) g.fillCircle(x, y, 4);
      }
    }
    this.note = addText(this, cx, pinBottom(m, 960), '', 24, '#FF9F8F');
  }

  /** True when (x, y) is on a planet, or on the writing under one: a dot there would be in the way. */
  private onPlanetOrLabel(x: number, y: number, spots: Spot[]): boolean {
    const onDisc = spots.some((spot) => Math.hypot(x - spot.x, y - spot.y) < 80);
    const onLabel = this.labels.some((box) => Phaser.Geom.Rectangle.Contains(box, x, y));
    return onDisc || onLabel;
  }

  /** Writes a planet's label, and remembers where it is (so the path's dots go round it). */
  private label(x: number, y: number, text: string, size: number, color: string, originY = 0.5): void {
    const t = addText(this, x, y, text, size, color).setOrigin(0.5, originY);
    this.labels.push(Phaser.Geom.Rectangle.Inflate(t.getBounds(), 10, 6));
  }

  /**
   * The Supernova switch: gold and glowing when it's on. Flipping it redraws
   * the map for the other mode (each mode keeps its own progress).
   */
  private supernovaSwitch(y: number): void {
    const p = activeProfile();
    const on = isPlaying(p);
    const label = on ? 'SUPERNOVA: ON' : 'Supernova: off';
    const button = new Button(this, GAME_W / 2, y, label, () => {
      setPlaying(p, !on);
      commit();
      this.scene.restart();
    }, { width: 320, height: 56, size: 24, style: on ? 'gold' : 'quiet' });
    if (on) this.tweens.add({ targets: button.container, scale: 1.05, duration: 800, yoyo: true, repeat: -1, ease: 'Sine.easeInOut' });
  }

  /** A few twinkly stars behind the planets (gold ones in Supernova). */
  private drawStars(): void {
    const color = isPlaying(activeProfile()) ? PALETTE.supernovaGold : 0xffffff;
    for (let i = 0; i < 40; i++) {
      const star = this.add.circle(Phaser.Math.Between(20, GAME_W - 20), Phaser.Math.Between(spread(this.m, 160), spread(this.m, 900)), Phaser.Math.Between(1, 3), color, 0.6);
      this.tweens.add({ targets: star, alpha: 0.15, duration: Phaser.Math.Between(700, 1800), yoyo: true, repeat: -1 });
    }
  }

  /** One world: a planet, its name, and how far you've got. `before` is the world before it on the path. */
  private planet(world: World, x: number, y: number, before: World | undefined): void {
    const p = activeProfile();
    const progress = progressOf(p);
    const open = isWorldOpen(progress, worldsFor(p, WORLDS), world);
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
      if (world.hidden) this.label(x, y + r + 26, this.secretsHint(world), 20, '#B9AECB');
    } else {
      this.label(x, y + r + 26, world.name, 28, '#FFFFFF');
      const bits = [`${stats.done}/${stats.total} levels`];
      if (stats.secretsLeft > 0) bits.push(`${stats.secretsLeft} secret${stats.secretsLeft === 1 ? '' : 's'} left`);
      if (stats.chipsTotal > 0) bits.push(`${stats.chipsFound}/${stats.chipsTotal} chips`);
      // Two short lines, so the stats fit beside the other planets
      const line = `${bits[0]}\n${bits.slice(1).join(' · ')}`;
      this.label(x, y + r + 58, line.trim(), 18, '#B9AECB', 0.25);
    }

    disc.setInteractive({ useHandCursor: true }).on('pointerup', () => {
      if (!open) {
        playSound(this, 'sfx-ui-error');
        if (world.hidden) {
          this.note?.setText(`${this.secretsHint(world)} Something strange is out here...`);
          return;
        }
        const rift = world.supernovaOnly ? 'Beat Emperor Null in Supernova to open it!' : null;
        this.note?.setText(rift ?? (before ? `Beat ${before.name} to fly here!` : 'Not yet!'));
        return;
      }
      playSound(this, 'sfx-ui-tap');
      this.scene.start('Missions', { worldId: world.id });
    });
  }

  /**
   * The little "Ready" / "Tough" / "Upgrade!" pill on every open planet.
   * They're drawn after all the planets, so they know where all the
   * planets' writing is and can keep out of its way.
   */
  private readyBadges(worlds: World[], spots: Spot[]): void {
    const p = activeProfile();
    const power = shipPowerOf(p.loadout).total;
    worlds.forEach((world, i) => {
      if (!isWorldOpen(progressOf(p), worlds, world)) return;
      const suggested = suggestedPower(world.id, p.difficulty, isPlaying(p));
      this.readyBadge(BADGES[readiness(power, suggested)], spots[i], spots);
    });
  }

  /**
   * One badge. It goes at the planet's top left if there's room (the
   * finished star sits at its top right). If something is in the way, it
   * tries left of the planet, then just above it. Each place is given by
   * the pill's right end, so longer words grow to the left, away from the star.
   * It remembers where it went, like a label, so the path's dots go round it.
   */
  private readyBadge(badge: { words: string; color: number }, planet: Spot, spots: Spot[]): void {
    const r = 64; // a planet's size, the same as in planet()
    const words = addText(this, 0, 0, badge.words, 18, '#FFFFFF').setDepth(3);
    const w = words.width + 22;
    const h = words.height + 6;
    const tries = [
      { right: planet.x - r * 0.15, y: planet.y - r * 0.85 }, // top left
      { right: planet.x - r - 10, y: planet.y }, // left
      { right: planet.x + 8, y: planet.y - r - 10 - h / 2 }, // above
    ];
    // The space a pill needs, with a little gap round it
    const spaceAt = (spot: { right: number; y: number }) => new Phaser.Geom.Rectangle(spot.right - w - 8, spot.y - h / 2 - 6, w + 16, h + 12);
    const isFree = (space: Phaser.Geom.Rectangle): boolean => {
      if (space.left < 4 || space.right > GAME_W - 4 || space.top < pinTop(this.m, 150)) return false; // off the map, or on the title
      if (this.labels.some((label) => Phaser.Geom.Intersects.RectangleToRectangle(label, space))) return false;
      const others = spots.filter((spot) => spot !== planet);
      return !others.some((spot) => Phaser.Geom.Intersects.CircleToRectangle(new Phaser.Geom.Circle(spot.x, spot.y, r + 8), space));
    };
    const spot = tries.find((t) => isFree(spaceAt(t))) ?? tries[0];
    const x = spot.right - w / 2; // the pill's middle
    words.setPosition(x, spot.y);
    const pill = this.add.graphics().setDepth(2);
    pill.fillStyle(PALETTE.outline, 1).fillRoundedRect(x - w / 2 - 3, spot.y - h / 2 - 3, w + 6, h + 6, h / 2 + 3);
    pill.fillStyle(badge.color, 1).fillRoundedRect(x - w / 2, spot.y - h / 2, w, h, h / 2);
    this.labels.push(spaceAt(spot));
  }

  /** "Find 3 more secrets!": how far off a hidden world is. */
  private secretsHint(world: World): string {
    const n = secretsToGo(activeProfile().campaign, world);
    return `Find ${n} more secret${n === 1 ? '' : 's'}!`;
  }
}
