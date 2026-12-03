/**
 * THE HUD: everything drawn on top of the level.
 *
 *  Top left:     armor, shield and energy bars
 *  Top middle:   level progress, with checkpoint ticks and the finish flag
 *  Top right:    scrap and the pause button
 *  Bottom left:  weapon panel (Nose Cannon + power pips, Tail Gun, Wingbots)
 *  Bottom right: Spark Burst button, with its meter around it
 *
 * The layout is drawn in design/hud-layout.svg.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, safeInsets } from '../config/display';
import { PALETTE } from '../data/palette';
import { addArt, artScale } from '../game/art';
import { addText, roundButton } from './widgets';

export interface HudSetup {
  levelName: string;
  checkpoints: number[]; // as fractions of the level, 0–1
  noseName: string;
  noseIcon: string;
  powerLevels: number; // 11
  tailName: string | null;
  wings: [boolean, boolean];
  onPause: () => void;
  onSpark: () => void;
}

export interface HudState {
  armor: number;
  armorMax: number;
  shield: number;
  shieldMax: number;
  energy: number;
  energyMax: number;
  starved: boolean; // guns are waiting for energy
  scrap: number;
  progress: number; // 0–1
  spark: number; // 0–1
  noseLevel: number;
  fps?: number;
}

const COLORS = {
  ink: PALETTE.outline,
  empty: 0x3a2f4a,
  armor: PALETTE.heroPatch,
  shield: 0x8fd8ff,
  energy: PALETTE.supernovaGold,
  pip: PALETTE.playerShot,
  amber: PALETTE.heroEnamel,
  teal: PALETTE.canopy,
};

const BAR_W = 200;
const BAR_H = 16;
const PANEL_W = 340;
const PANEL_H = 104;

export class Hud {
  private bars: Phaser.GameObjects.Graphics;
  private pips: Phaser.GameObjects.Graphics;
  private ring: Phaser.GameObjects.Graphics;
  private scrapText: Phaser.GameObjects.Text;
  private scrapIcon: Phaser.GameObjects.Image;
  private fpsText: Phaser.GameObjects.Text;
  private sparkButton: Phaser.GameObjects.Container;
  private sparkPulse?: Phaser.Tweens.Tween;
  private time = 0;
  private lastScrap = -1;

  // Where things go, worked out once from the iPad's safe area
  private readonly left: number;
  private readonly top: number;
  private readonly panelX: number;
  private readonly panelY: number;
  private readonly sparkX: number;
  private readonly sparkY: number;

  constructor(
    private scene: Phaser.Scene,
    private setup: HudSetup,
  ) {
    const inset = safeInsets(scene.game);
    this.left = 20 + inset.left;
    this.top = 26 + inset.top;
    this.panelX = 20 + inset.left;
    this.panelY = GAME_H - 20 - inset.bottom - PANEL_H;
    this.sparkX = GAME_W - 72 - inset.right;
    this.sparkY = GAME_H - 72 - inset.bottom;
    const pauseX = GAME_W - 66 - inset.right;
    const pauseY = 66 + inset.top;

    // --- Top left: icons next to the three bars
    ['hud-armor', 'hud-shield', 'hud-energy'].forEach((key, i) => {
      const icon = addArt(scene, this.left + 16, this.barY(i) + BAR_H / 2, key).setDepth(101);
      icon.setScale(icon.scale * 0.8);
    });
    this.bars = scene.add.graphics().setDepth(100);
    this.fpsText = addText(scene, this.left, this.barY(3) + 14, '', 16, '#E8DCCB').setOrigin(0, 0.5).setAlpha(0.7).setDepth(101);

    // --- Top middle: the level's name under the progress bar
    addText(scene, GAME_W / 2, this.top + 34, setup.levelName, 20, '#E8DCCB').setDepth(101);

    // --- Top right: scrap counter and pause
    this.scrapText = addText(scene, pauseX - 62, pauseY, '0', 30).setOrigin(1, 0.5).setDepth(101);
    this.scrapIcon = addArt(scene, 0, pauseY, 'hud-scrap').setDepth(101);
    roundButton(scene, pauseX, pauseY, 'icon-btn-pause', setup.onPause);

    // --- Bottom left: the weapon panel
    this.drawPanel();
    this.pips = scene.add.graphics().setDepth(101);

    // --- Bottom right: Spark Burst
    this.ring = scene.add.graphics().setDepth(99);
    this.sparkButton = roundButton(scene, this.sparkX, this.sparkY, 'icon-btn-spark', setup.onSpark);
  }

  private barY(row: number): number {
    return this.top - 8 + row * 28;
  }

  private drawPanel(): void {
    const { scene, setup } = this;
    const x = this.panelX;
    const y = this.panelY;
    const g = scene.add.graphics().setDepth(100);
    g.fillStyle(COLORS.ink, 0.82).fillRoundedRect(x, y, PANEL_W, PANEL_H, 16);
    g.lineStyle(3, COLORS.amber, 1).strokeRoundedRect(x, y, PANEL_W, PANEL_H, 16);

    const icon = addArt(scene, x + 50, y + PANEL_H / 2, setup.noseIcon).setDepth(101);
    icon.setScale(artScale(scene, setup.noseIcon) * 0.75);
    addText(scene, x + 100, y + 24, setup.noseName, 24).setOrigin(0, 0.5).setDepth(101);

    // Tail Gun chip: shows the mode once you own a Tail Gun (Hangar, M3)
    g.fillStyle(setup.tailName ? COLORS.teal : COLORS.empty, 1).fillRoundedRect(x + 100, y + 66, 156, 28, 14);
    addText(scene, x + 178, y + 80, setup.tailName ? `Tail: ${setup.tailName}` : 'No tail gun', 18, setup.tailName ? '#FFFFFF' : '#9D90B0').setDepth(101);

    // Wingbot sockets, left and right
    setup.wings.forEach((has, i) => {
      const cx = x + 284 + i * 34;
      g.lineStyle(3, COLORS.amber, 1).strokeCircle(cx, y + 80, 12);
      if (has) g.fillStyle(COLORS.amber, 1).fillCircle(cx, y + 80, 8);
    });
  }

  update(s: HudState, dt: number): void {
    this.time += dt;
    const g = this.bars;
    g.clear();

    // Armor flashes when it's low; energy turns red while the guns are waiting for it
    const lowArmor = s.armor <= Math.max(2, s.armorMax * 0.3) && Math.floor(this.time * 4) % 2 === 0;
    this.bar(g, 0, s.armor / s.armorMax, lowArmor ? 0xffffff : COLORS.armor);
    this.bar(g, 1, s.shieldMax ? s.shield / s.shieldMax : 0, COLORS.shield);
    this.bar(g, 2, s.energy / s.energyMax, s.starved ? COLORS.armor : COLORS.energy);

    this.drawProgress(g, s.progress);

    if (s.scrap !== this.lastScrap) {
      this.lastScrap = s.scrap;
      this.scrapText.setText(s.scrap.toLocaleString('en-US'));
      this.scrapIcon.setX(this.scrapText.x - this.scrapText.width - 22);
    }

    // Power pips: one per Nose Cannon level
    const p = this.pips.clear();
    for (let i = 0; i < this.setup.powerLevels; i++) {
      p.fillStyle(i < s.noseLevel ? COLORS.pip : COLORS.empty, 1);
      p.fillRoundedRect(this.panelX + 100 + i * 20, this.panelY + 42, 16, 14, 3);
    }

    this.drawSparkRing(s.spark);
    this.fpsText.setText(s.fps ? `${s.fps} fps` : '');
  }

  private bar(g: Phaser.GameObjects.Graphics, row: number, fill: number, color: number): void {
    const x = this.left + 40;
    const y = this.barY(row);
    g.fillStyle(COLORS.ink, 1).fillRoundedRect(x - 3, y - 3, BAR_W + 6, BAR_H + 6, 8);
    g.fillStyle(COLORS.empty, 1).fillRoundedRect(x, y, BAR_W, BAR_H, 6);
    const w = Phaser.Math.Clamp(fill, 0, 1) * BAR_W;
    if (w >= 2) g.fillStyle(color, 1).fillRoundedRect(x, y, Math.max(w, 12), BAR_H, 6);
  }

  private drawProgress(g: Phaser.GameObjects.Graphics, progress: number): void {
    const w = 220;
    const x = GAME_W / 2 - w / 2;
    const y = this.top + 4;
    g.fillStyle(COLORS.ink, 1).fillRoundedRect(x - 3, y - 3, w + 6, 16, 8);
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

  private drawSparkRing(spark: number): void {
    const r = this.ring.clear();
    const full = spark >= 1;
    r.lineStyle(10, COLORS.ink, 0.85).strokeCircle(this.sparkX, this.sparkY, 58);
    if (spark > 0) {
      const start = -Math.PI / 2;
      r.lineStyle(7, full ? 0xffffff : COLORS.energy, 1);
      r.beginPath().arc(this.sparkX, this.sparkY, 58, start, start + Math.PI * 2 * Math.min(1, spark)).strokePath();
    }
    // A full meter makes the button pulse, so you know it's ready
    if (full && !this.sparkPulse) {
      this.sparkPulse = this.scene.tweens.add({ targets: this.sparkButton, scale: 1.12, duration: 380, yoyo: true, repeat: -1 });
    } else if (!full && this.sparkPulse) {
      this.sparkPulse.stop();
      this.sparkPulse = undefined;
      this.sparkButton.setScale(1);
    }
    this.sparkButton.setAlpha(full ? 1 : 0.75);
  }

  /** Big message in the middle of the screen, like "Checkpoint!" */
  banner(text: string, color = '#FFFFFF'): void {
    const t = addText(this.scene, GAME_W / 2, 400, text, 60, color).setDepth(150).setScale(0.4).setAlpha(0);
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
    y = Math.max(190, y);
    x = Phaser.Math.Clamp(x, 120, GAME_W - 120);
    const t = addText(this.scene, x, y, text, 26, color).setDepth(150);
    this.scene.tweens.add({ targets: t, y: y - 70, alpha: 0, duration: 900, ease: 'Quad.easeOut', onComplete: () => t.destroy() });
  }
}
