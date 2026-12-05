/**
 * THE HUD: a cockpit dashboard along the bottom of the screen, plus a thin
 * strip along the top.
 *
 *  Dashboard, left:    armor, shield and energy gauges
 *  Dashboard, middle:  the weapon screen (Nose Cannon + power pips, Tail Gun, Wingbots)
 *  Dashboard, right:   Tail Gun switch and the big Spark Burst button
 *  Top:                level progress (or the boss's health bar), scrap, pause
 *
 * The layout is drawn in design/hud-cockpit.svg. If the designer's
 * 'ui-cockpit' picture exists, it's used as the dashboard; otherwise the
 * code draws one.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, safeInsets } from '../config/display';
import { PALETTE } from '../data/palette';
import { addArt, artScale, hasRealArt, tex } from '../game/art';
import { addText, roundButton } from './widgets';

export interface HudSetup {
  levelName: string;
  checkpoints: number[]; // as fractions of the level, 0–1
  noseName: string;
  powerLevels: number; // 11
  tail: { name: string; modes: [string, string]; icons: [string, string] } | null;
  wings: [string | null, string | null]; // Wingbot names, left and right
  onPause: () => void;
  onSpark: () => void;
  onTail: () => void;
}

export interface HudState {
  armor: number;
  armorMax: number;
  shield: number;
  shieldMax: number;
  energy: number;
  energyMax: number;
  stalled: boolean; // the Power Core ran dry and is restarting (guns and shield stop)
  scrap: number;
  progress: number; // 0–1
  spark: number; // 0–1
  noseLevel: number;
  tailMode: number;
  ammo: [number | null, number | null]; // rockets left in each Wingbot (null = no ammo needed)
  boss?: { phase: number; fraction: number };
  fps?: number;
}

const COLORS = {
  ink: PALETTE.outline,
  metal: 0x2e2640,
  metalLight: 0x4a3f63,
  recess: 0x1b1527,
  empty: 0x3a2f4a,
  armor: PALETTE.heroPatch,
  shield: 0x8fd8ff,
  energy: PALETTE.supernovaGold,
  pip: PALETTE.playerShot,
  amber: PALETTE.heroEnamel,
  screen: 0x0e2a2e,
  screenEdge: PALETTE.canopy,
  boss: PALETTE.enemyShotRim,
};

/** Height of the dashboard (plus the iPad's bottom safe area). */
export const DASH_H = 160;
const BAR_W = 168;
const BAR_H = 16;
const SHOW_FPS = import.meta.env.DEV || location.search.includes('fps');

export class Hud {
  private lastBanner?: Phaser.GameObjects.Text;
  /** Where the dashboard starts. The ship can't fly below this. */
  readonly dashTop: number;
  readonly sparkPos: { x: number; y: number };
  readonly tailPos: { x: number; y: number };

  private gauges: Phaser.GameObjects.Graphics;
  private top: Phaser.GameObjects.Graphics;
  private ring: Phaser.GameObjects.Graphics;
  private scrapText: Phaser.GameObjects.Text;
  private scrapIcon: Phaser.GameObjects.Image;
  private fpsText: Phaser.GameObjects.Text;
  private lowPower: Phaser.GameObjects.Text;
  private levelText: Phaser.GameObjects.Text;
  private tailText?: Phaser.GameObjects.Text;
  private tailButton?: Phaser.GameObjects.Container;
  private ammoText: (Phaser.GameObjects.Text | null)[] = [null, null];
  private sparkLabel: Phaser.GameObjects.Text;
  private sparkButton: Phaser.GameObjects.Container;
  private sparkPulse?: Phaser.Tweens.Tween;
  private boss?: { name: Phaser.GameObjects.Text; phases: number };
  private time = 0;
  private lastScrap = -1;
  private lastTailMode = -1;
  private readonly stripY: number;

  constructor(
    private scene: Phaser.Scene,
    private setup: HudSetup,
  ) {
    const inset = safeInsets(scene.game);
    this.dashTop = GAME_H - DASH_H - inset.bottom;
    this.stripY = 24 + inset.top;
    const d = this.dashTop;
    this.sparkPos = { x: GAME_W - 76 - inset.right, y: d + 82 };
    this.tailPos = { x: this.sparkPos.x - 116, y: d + 82 };

    this.drawDashboard(inset.bottom);

    // --- Left: gauge icons (the bars are redrawn every frame)
    ['hud-armor', 'hud-shield', 'hud-energy'].forEach((key, i) => {
      const icon = addArt(scene, 38, this.gaugeY(i) + BAR_H / 2, key).setDepth(102);
      icon.setScale(icon.scale * 0.8);
    });
    this.gauges = scene.add.graphics().setDepth(101);

    // --- Middle: the weapon screen
    addText(scene, GAME_W / 2, d + 30, setup.noseName, 20, '#8FF3FF').setDepth(102);
    if (setup.tail) {
      this.tailText = addText(scene, GAME_W / 2, d + 88, '', 18, '#8FF3FF').setDepth(102);
    } else {
      addText(scene, GAME_W / 2, d + 88, 'No tail gun', 18, '#4F7F86').setDepth(102);
    }
    // Rockets left, next to each Wingbot socket
    setup.wings.forEach((name, i) => {
      const x = GAME_W / 2 + (i === 0 ? -90 : 90);
      if (name) this.ammoText[i] = addText(scene, x, d + 122, '', 16, '#FFD277').setDepth(102);
    });

    // --- Right: Tail Gun switch and Spark Burst
    if (setup.tail) {
      this.tailButton = roundButton(scene, this.tailPos.x, this.tailPos.y, setup.tail.icons[0], setup.onTail).setScale(0.72);
      this.tailButton.on('pointerup', () => this.tailButton?.setScale(0.72));
      this.tailButton.on('pointerout', () => this.tailButton?.setScale(0.72));
      addText(scene, this.tailPos.x, d + 146, 'TAIL', 16, '#E8DCCB').setDepth(102);
    }
    this.ring = scene.add.graphics().setDepth(101);
    this.sparkButton = roundButton(scene, this.sparkPos.x, this.sparkPos.y, 'icon-btn-spark', setup.onSpark).setDepth(102);
    this.sparkLabel = addText(scene, this.sparkPos.x, d + 148, 'SPARK', 16, '#E8DCCB').setDepth(102);

    // --- Top strip: progress, level name, scrap, pause
    this.top = scene.add.graphics().setDepth(100);
    this.levelText = addText(scene, GAME_W / 2, this.stripY + 32, setup.levelName, 20, '#E8DCCB').setDepth(101);
    const pauseX = GAME_W - 54 - inset.right;
    const pauseY = this.stripY + 30;
    this.scrapText = addText(scene, pauseX - 56, pauseY, '0', 28).setOrigin(1, 0.5).setDepth(101);
    this.scrapIcon = addArt(scene, 0, pauseY, 'hud-scrap').setDepth(101);
    roundButton(scene, pauseX, pauseY, 'icon-btn-pause', setup.onPause).setScale(0.8);
    this.fpsText = addText(scene, 14 + inset.left, this.stripY, '', 14, '#E8DCCB').setOrigin(0, 0.5).setAlpha(0.6).setDepth(101);
    // Flashes just above the dashboard while the Power Core is stalled
    this.lowPower = addText(scene, GAME_W / 2, this.dashTop - 34, 'LOW POWER!', 30, '#FF6B5B').setDepth(101).setVisible(false);
  }

  private gaugeY(row: number): number {
    return this.dashTop + 44 + row * 34;
  }

  // --- The dashboard picture --------------------------------------------------------

  private drawDashboard(bottomInset: number): void {
    const { scene } = this;
    const d = this.dashTop;
    const g = scene.add.graphics().setDepth(100);

    if (hasRealArt('ui-cockpit')) {
      const art = addArt(scene, GAME_W / 2, d, 'ui-cockpit').setOrigin(0.5, 0).setDepth(100);
      art.setScale(artScale(scene, 'ui-cockpit'));
      if (bottomInset > 0) g.fillStyle(COLORS.metal, 1).fillRect(0, d + DASH_H, GAME_W, bottomInset);
      return;
    }

    // A soft shadow on the ground just above the dashboard
    g.fillStyle(0x000000, 0.25).fillRect(0, d + 8, GAME_W, 12);

    // The console body: flat sides, a raised screen housing in the middle
    const V = (x: number, y: number) => new Phaser.Math.Vector2(x, y);
    const body = [V(0, d + 18), V(244, d + 18), V(266, d - 6), V(502, d - 6), V(524, d + 18), V(GAME_W, d + 18), V(GAME_W, GAME_H), V(0, GAME_H)];
    g.fillStyle(COLORS.metal, 1).fillPoints(body, true);
    g.lineStyle(6, COLORS.metalLight, 1).strokePoints(body.slice(0, 6), false);
    g.lineStyle(3, COLORS.amber, 1).strokePoints(body.slice(0, 6), false);

    // Rivets along the top
    for (let x = 18; x < GAME_W; x += 38) {
      if (x > 250 && x < 518) continue;
      g.fillStyle(COLORS.metalLight, 1).fillCircle(x, d + 28, 3.5);
      g.fillStyle(COLORS.ink, 1).fillCircle(x + 1, d + 29, 1.5);
    }

    // Left recess for the gauges
    g.fillStyle(COLORS.recess, 1).fillRoundedRect(14, d + 34, 228, 112, 12);
    g.lineStyle(2, COLORS.metalLight, 1).strokeRoundedRect(14, d + 34, 228, 112, 12);

    // The weapon screen: dark glass with faint scan lines
    g.fillStyle(COLORS.screen, 1).fillRoundedRect(272, d + 6, 224, 146, 14);
    g.fillStyle(0xffffff, 0.04);
    for (let y = d + 10; y < d + 148; y += 4) g.fillRect(276, y, 216, 1);
    g.lineStyle(3, COLORS.screenEdge, 1).strokeRoundedRect(272, d + 6, 224, 146, 14);
    g.lineStyle(1, COLORS.screenEdge, 0.4).lineBetween(284, d + 70, 484, d + 70);

    // Wingbot sockets on the screen
    this.setup.wings.forEach((name, i) => {
      const x = GAME_W / 2 + (i === 0 ? -62 : 62);
      g.lineStyle(3, COLORS.amber, 1).strokeCircle(x, d + 122, 11);
      if (name) g.fillStyle(COLORS.amber, 1).fillCircle(x, d + 122, 7);
    });

    // Right side: round housings for the two buttons
    g.fillStyle(COLORS.recess, 1).fillCircle(this.sparkPos.x, this.sparkPos.y, 62);
    g.lineStyle(2, COLORS.metalLight, 1).strokeCircle(this.sparkPos.x, this.sparkPos.y, 62);
    if (this.setup.tail) {
      g.fillStyle(COLORS.recess, 1).fillCircle(this.tailPos.x, this.tailPos.y, 42);
      g.lineStyle(2, COLORS.metalLight, 1).strokeCircle(this.tailPos.x, this.tailPos.y, 42);
    } else {
      // No Tail Gun yet: a little air vent instead
      for (let i = 0; i < 5; i++) g.fillStyle(COLORS.recess, 1).fillRoundedRect(this.tailPos.x - 30, d + 54 + i * 12, 60, 6, 3);
    }
  }

  // --- Every frame -------------------------------------------------------------------

  update(s: HudState, dt: number): void {
    this.time += dt;
    const g = this.gauges.clear();

    // Armor flashes when it's low; energy turns red while the Power Core is stalled
    const lowArmor = s.armor <= Math.max(2, s.armorMax * 0.3) && Math.floor(this.time * 4) % 2 === 0;
    this.gauge(g, 0, s.armor / s.armorMax, lowArmor ? 0xffffff : COLORS.armor);
    this.gauge(g, 1, s.shieldMax ? s.shield / s.shieldMax : 0, COLORS.shield);
    this.gauge(g, 2, s.energy / s.energyMax, s.stalled ? COLORS.armor : COLORS.energy);
    this.lowPower.setVisible(s.stalled && Math.floor(this.time * 5) % 2 === 0);

    // Power pips on the weapon screen
    const pipsX = GAME_W / 2 - (this.setup.powerLevels * 18 - 4) / 2;
    for (let i = 0; i < this.setup.powerLevels; i++) {
      g.fillStyle(i < s.noseLevel ? COLORS.pip : 0x24484c, 1).fillRoundedRect(pipsX + i * 18, this.dashTop + 46, 14, 14, 3);
    }

    // Tail Gun mode
    if (this.setup.tail && s.tailMode !== this.lastTailMode) {
      this.lastTailMode = s.tailMode;
      this.tailText?.setText(`Tail: ${this.setup.tail.modes[s.tailMode]}`);
      const glyph = this.tailButton?.list[1] as Phaser.GameObjects.Image | undefined;
      const key = this.setup.tail.icons[s.tailMode];
      glyph?.setTexture(tex(this.scene, key)).setScale(artScale(this.scene, key));
    }
    s.ammo.forEach((n, i) => this.ammoText[i]?.setText(n === null ? '' : String(n)));

    const t = this.top.clear();
    if (s.boss && this.boss) this.drawBossBar(t, s.boss);
    else this.drawProgress(t, s.progress);

    if (s.scrap !== this.lastScrap) {
      this.lastScrap = s.scrap;
      this.scrapText.setText(s.scrap.toLocaleString('en-US'));
      this.scrapIcon.setX(this.scrapText.x - this.scrapText.width - 20);
    }

    this.drawSparkRing(s.spark);
    this.fpsText.setText(SHOW_FPS && s.fps ? `${s.fps} fps` : '');
  }

  private gauge(g: Phaser.GameObjects.Graphics, row: number, fill: number, color: number): void {
    const x = 62;
    const y = this.gaugeY(row);
    g.fillStyle(COLORS.ink, 1).fillRoundedRect(x - 3, y - 3, BAR_W + 6, BAR_H + 6, 8);
    g.fillStyle(COLORS.empty, 1).fillRoundedRect(x, y, BAR_W, BAR_H, 6);
    const w = Phaser.Math.Clamp(fill, 0, 1) * BAR_W;
    if (w >= 2) g.fillStyle(color, 1).fillRoundedRect(x, y, Math.max(w, 12), BAR_H, 6);
    // A shine along the top of the bar
    g.fillStyle(0xffffff, 0.18).fillRoundedRect(x + 3, y + 2, Math.max(0, w - 6), 4, 2);
  }

  private drawProgress(g: Phaser.GameObjects.Graphics, progress: number): void {
    const w = 260;
    const x = GAME_W / 2 - w / 2;
    const y = this.stripY;
    g.fillStyle(COLORS.ink, 0.9).fillRoundedRect(x - 3, y - 3, w + 6, 16, 8);
    g.fillStyle(COLORS.empty, 1).fillRoundedRect(x, y, w, 10, 5);
    if (progress > 0.02) g.fillStyle(COLORS.energy, 1).fillRoundedRect(x, y, w * progress, 10, 5);
    for (const cp of this.setup.checkpoints) g.fillStyle(0xffffff, 1).fillRect(x + w * cp - 1, y - 4, 3, 18);
    // Finish flag: a little checkered square
    const fx = x + w + 8;
    for (let i = 0; i < 4; i++) {
      g.fillStyle(i % 3 === 0 ? 0xffffff : COLORS.ink, 1).fillRect(fx + (i % 2) * 8, y - 3 + Math.floor(i / 2) * 8, 8, 8);
    }
    // You are here
    g.fillStyle(COLORS.amber, 1).fillCircle(x + w * progress, y + 5, 8);
    g.lineStyle(3, COLORS.ink, 1).strokeCircle(x + w * progress, y + 5, 8);
  }

  /** Swaps the progress bar for a boss health bar with one segment per phase. */
  showBoss(name: string, phases: number): void {
    this.levelText.setVisible(false);
    this.boss = { name: addText(this.scene, GAME_W / 2, this.stripY + 40, name, 22, '#FF9FBD').setDepth(101), phases };
  }

  private drawBossBar(g: Phaser.GameObjects.Graphics, b: { phase: number; fraction: number }): void {
    const phases = this.boss!.phases;
    const w = 400;
    const gap = 6;
    const seg = (w - gap * (phases - 1)) / phases;
    const x = GAME_W / 2 - w / 2;
    const y = this.stripY - 2;
    g.fillStyle(COLORS.ink, 0.9).fillRoundedRect(x - 4, y - 4, w + 8, 22, 9);
    for (let i = 0; i < phases; i++) {
      const sx = x + i * (seg + gap);
      g.fillStyle(COLORS.empty, 1).fillRoundedRect(sx, y, seg, 14, 5);
      // Phases already beaten are empty; the current one drains; later ones are full
      const fill = i < b.phase ? 0 : i === b.phase ? b.fraction : 1;
      if (fill > 0.01) g.fillStyle(COLORS.boss, 1).fillRoundedRect(sx, y, Math.max(10, seg * fill), 14, 5);
    }
  }

  private drawSparkRing(spark: number): void {
    const r = this.ring.clear();
    const full = spark >= 1;
    const { x, y } = this.sparkPos;
    r.lineStyle(10, COLORS.ink, 0.9).strokeCircle(x, y, 55);
    if (spark > 0) {
      const start = -Math.PI / 2;
      r.lineStyle(7, full ? 0xffffff : COLORS.energy, 1);
      r.beginPath().arc(x, y, 55, start, start + Math.PI * 2 * Math.min(1, spark)).strokePath();
    }
    // A full meter makes the button pulse and the label light up, so you know it's ready
    if (full && !this.sparkPulse) {
      this.sparkPulse = this.scene.tweens.add({ targets: this.sparkButton, scale: 1.14, duration: 360, yoyo: true, repeat: -1 });
    } else if (!full && this.sparkPulse) {
      this.sparkPulse.stop();
      this.sparkPulse = undefined;
      this.sparkButton.setScale(1);
    }
    this.sparkButton.setAlpha(full ? 1 : 0.7);
    const blink = full && Math.floor(this.time * 3) % 2 === 0;
    this.sparkLabel.setText(full ? 'TAP ME!' : 'SPARK').setColor(blink ? '#FFD277' : '#E8DCCB');
  }

  /** Big message in the middle of the screen, like "Checkpoint!" */
  banner(text: string, color = '#FFFFFF'): void {
    // A new banner replaces the old one, so two never pile up
    if (this.lastBanner?.active) {
      this.scene.tweens.killTweensOf(this.lastBanner);
      this.lastBanner.destroy();
    }
    const t = addText(this.scene, GAME_W / 2, 400, text, 60, color).setDepth(150).setScale(0.4).setAlpha(0);
    this.lastBanner = t;
    this.scene.tweens.chain({
      targets: t,
      tweens: [
        { scale: 1, alpha: 1, duration: 260, ease: 'Back.easeOut' },
        { alpha: 0, y: 360, delay: 900, duration: 400, onComplete: () => t.destroy() },
      ],
    });
  }

  /** Small text that floats up and fades, like "+1 POWER" over the ship. */
  floatText(x: number, y: number, text: string, color = '#FFFFFF'): void {
    // Keep it clear of the HUD at the top and the edges
    y = Phaser.Math.Clamp(y, 150, this.dashTop - 30);
    x = Phaser.Math.Clamp(x, 120, GAME_W - 120);
    const t = addText(this.scene, x, y, text, 26, color).setDepth(150);
    this.scene.tweens.add({ targets: t, y: y - 70, alpha: 0, duration: 900, ease: 'Quad.easeOut', onComplete: () => t.destroy() });
  }
}
