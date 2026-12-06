/**
 * POWER-UP TIMERS: while a rare power-up is on (src/data/boosts.ts), a little
 * panel for it shows at the top left of the screen: its picture, its name,
 * a bar that shrinks as its time runs out, and the seconds left. In the last
 * two seconds the panel blinks. Two or three at once stack up in a column.
 *
 * Everything is made once at the start of the level and reused, so it never
 * slows the game down.
 */
import Phaser from 'phaser';
import { BOOSTS, BOOST_KINDS } from '../data/boosts';
import { PALETTE } from '../data/palette';
import type { BoostKind } from '../data/types';
import { addArt } from '../game/art';
import type { BoostTimers } from '../systems/boosts';
import type { LevelLayout } from '../systems/hudLayout';
import { addText } from './widgets';

const PANEL_H = 44; // the smallest a panel gets (phones show bigger words, so their panels grow to fit)
const GAP = 6;
const BAR_W = 120; // the shortest the bar gets
const BAR_H = 8;
/** The panel blinks when this many seconds (or fewer) are left. */
const BLINK_FROM = 2;

/** One power-up's panel pieces. */
interface Row {
  icon: Phaser.GameObjects.Image;
  name: Phaser.GameObjects.Text;
  secs: Phaser.GameObjects.Text;
  shown: number; // the seconds number on screen now (so the text only changes when it has to)
}

export class BoostBars {
  private g: Phaser.GameObjects.Graphics;
  private rows = {} as Record<BoostKind, Row>;
  private x: number;
  private top: number;
  private w: number; // panel size, measured from the words so they always fit
  private h: number;
  private barW: number;
  private nameY: number; // how far down the panel the name sits
  private time = 0;

  constructor(scene: Phaser.Scene, layout: LevelLayout) {
    this.x = 12 + layout.insetLeft;
    this.top = Math.max(layout.stripY + 60, 14); // under the top strip (on a phone: just inside the field)
    this.g = scene.add.graphics().setDepth(101);
    for (const kind of BOOST_KINDS) {
      const icon = addArt(scene, 0, 0, `pickup-${kind}`).setDepth(102).setVisible(false);
      icon.setScale(icon.scale * 0.72);
      const name = addText(scene, 0, 0, BOOSTS[kind].name, 18, '#FFFFFF').setOrigin(0, 0.5).setDepth(102).setVisible(false);
      const secs = addText(scene, 0, 0, '', 20, '#FFD277').setOrigin(1, 0.5).setDepth(102).setVisible(false);
      this.rows[kind] = { icon, name, secs, shown: -1 };
    }
    // Measure the longest name and a two-digit number, then make every panel big enough for them
    let nameW = 0;
    let nameH = 0;
    for (const kind of BOOST_KINDS) {
      nameW = Math.max(nameW, this.rows[kind].name.width);
      nameH = Math.max(nameH, this.rows[kind].name.height);
    }
    const sample = this.rows['zoom-juice'].secs.setText('20');
    const secsW = sample.width;
    sample.setText('');
    this.barW = Math.max(BAR_W, Math.ceil(nameW));
    this.w = 48 + this.barW + 10 + Math.ceil(secsW) + 8;
    this.h = Math.max(PANEL_H, Math.round(nameH * 0.8) + BAR_H + 12);
    this.nameY = 4 + Math.round(nameH * 0.4);
  }

  /** Every frame: one panel for each power-up that's on, in order. */
  update(boosts: BoostTimers, dt: number): void {
    this.time += dt;
    const g = this.g.clear();
    let slot = 0;
    for (const kind of BOOST_KINDS) {
      const row = this.rows[kind];
      const on = boosts.has(kind);
      row.icon.setVisible(on);
      row.name.setVisible(on);
      row.secs.setVisible(on);
      if (!on) continue;
      const y = this.top + slot * (this.h + GAP);
      slot++;
      this.drawPanel(g, kind, y, boosts);
      row.icon.setPosition(this.x + 24, y + this.h / 2);
      row.name.setPosition(this.x + 48, y + this.nameY);
      row.secs.setPosition(this.x + this.w - 8, y + this.h / 2);
      const whole = Math.ceil(boosts.secsLeft(kind));
      if (whole !== row.shown) {
        row.shown = whole;
        row.secs.setText(String(whole));
      }
    }
  }

  /** The panel's dark box and its shrinking bar (it blinks near the end). */
  private drawPanel(g: Phaser.GameObjects.Graphics, kind: BoostKind, y: number, boosts: BoostTimers): void {
    const color = BOOSTS[kind].color;
    const nearlyGone = boosts.secsLeft(kind) <= BLINK_FROM && Math.floor(this.time * 6) % 2 === 0;
    g.fillStyle(PALETTE.outline, 0.85).fillRoundedRect(this.x, y, this.w, this.h, 12);
    g.lineStyle(3, nearlyGone ? 0xffffff : color, 1).strokeRoundedRect(this.x, y, this.w, this.h, 12);
    const barX = this.x + 48;
    const barY = y + this.h - BAR_H - 7;
    g.fillStyle(0x3a2f4a, 1).fillRoundedRect(barX, barY, this.barW, BAR_H, 4);
    const w = Phaser.Math.Clamp(boosts.share(kind), 0, 1) * this.barW;
    if (w >= 2) g.fillStyle(nearlyGone ? 0xffffff : color, 1).fillRoundedRect(barX, barY, Math.max(w, BAR_H), BAR_H, 4);
  }
}
