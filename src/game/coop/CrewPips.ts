/**
 * CREW PIPS: how your co-pilots are doing, at a glance.
 *
 * One small row per co-pilot in the top-left corner: a dot in their seat
 * color (the same color as the name tag under their ship), their name, and
 * a little armor bar. While their ship is rebooting the bar is empty and the
 * row goes dim.
 *
 * On a tall phone the rows sit in the band above the field, next to the
 * progress bar; on an iPad they float over the field's top-left corner, below
 * the progress bar (or the boss's health bar).
 */
import Phaser from 'phaser';
import type { LevelLayout } from '../../systems/hudLayout';
import { addText } from '../../ui/widgets';
import type { RemoteShip } from './RemoteShip';

const NAME_SIZE = 18;
const NAME_CHARS = 7; // longer names are cut short, so the bars line up
const BAR_W = 56;
const BAR_H = 8;
const DEPTH = 102;

export class CrewPips {
  private g: Phaser.GameObjects.Graphics;
  private names = new Map<number, Phaser.GameObjects.Text>();
  private readonly left: number;
  private readonly top: number;

  constructor(
    private scene: Phaser.Scene,
    layout: LevelLayout,
  ) {
    this.left = 18 + layout.insetLeft;
    this.top = layout.stripY + 30;
    this.g = scene.add.graphics().setDepth(DEPTH);
  }

  /** Draws a row for each co-pilot (call every frame). */
  draw(ships: RemoteShip[]): void {
    const g = this.g.clear();
    // Forget names of pilots who left
    for (const [seat, text] of this.names) {
      if (!ships.some((s) => s.seat === seat)) {
        text.destroy();
        this.names.delete(seat);
      }
    }
    const names = ships.map((ship) => this.nameFor(ship));
    // The bars start after the longest name, so they line up
    const barX = this.left + 18 + Math.max(60, ...names.map((n) => n.width)) + 8;
    ships.forEach((ship, i) => {
      const name = names[i]!;
      const rowH = Math.max(24, name.height + 2);
      const y = this.top + i * rowH;
      const color = Phaser.Display.Color.HexStringToColor(ship.color).color;
      const alpha = ship.alive ? 1 : 0.45;
      name.setPosition(this.left + 18, y).setAlpha(alpha);
      g.fillStyle(0x10131c, 0.85).fillCircle(this.left + 7, y, 9);
      g.fillStyle(color, alpha).fillCircle(this.left + 7, y, 6);
      const share = ship.alive ? Phaser.Math.Clamp(ship.armor / ship.armorMax, 0, 1) : 0;
      g.fillStyle(0x10131c, 0.85).fillRoundedRect(barX - 2, y - BAR_H / 2 - 2, BAR_W + 4, BAR_H + 4, 4);
      if (share > 0) g.fillStyle(share > 0.35 ? 0x9be27a : 0xff6b5a, 1).fillRoundedRect(barX, y - BAR_H / 2, Math.max(4, BAR_W * share), BAR_H, 3);
    });
  }

  destroy(): void {
    this.g.destroy();
    for (const text of this.names.values()) text.destroy();
    this.names.clear();
  }

  private nameFor(ship: RemoteShip): Phaser.GameObjects.Text {
    let text = this.names.get(ship.seat);
    if (!text) {
      const short = ship.pilot.name.length > NAME_CHARS ? `${ship.pilot.name.slice(0, NAME_CHARS - 1)}.` : ship.pilot.name;
      text = addText(this.scene, 0, 0, short, NAME_SIZE, ship.color).setOrigin(0, 0.5).setDepth(DEPTH);
      this.names.set(ship.seat, text);
    }
    return text;
  }
}
