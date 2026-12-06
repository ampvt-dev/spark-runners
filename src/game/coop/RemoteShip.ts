/**
 * A CO-PILOT'S SHIP, as your iPad draws it.
 *
 * It flies to wherever the co-pilot's iPad says it is, and its guns fire for
 * show (those bullets make sparks but don't hurt robots here: the co-pilot's
 * iPad sends the real hits). Its name tag (in the pilot's seat color, the
 * same color as their pip at the top of the screen) and armor bar float
 * under it.
 */
import Phaser from 'phaser';
import { DIFFICULTY } from '../../data/difficulty';
import { REBOOT_SAFE_SECS } from '../../systems/coop';
import type { Point } from '../../systems/motion';
import { Player, type ShipGuns } from '../objects/Player';
import { shipPartsFor } from '../shipParts';
import { addText } from '../../ui/widgets';
import type { CoopMsg, PilotCard } from './protocol';

type Tick = Extract<CoopMsg, { type: 'tick' }>;

const LABEL_BELOW = 62; // how far under the ship the name sits

export class RemoteShip {
  readonly ship: Player;
  alive = true;
  /** The co-pilot's armor right now (from their last tick). */
  armor: number;
  /** Their level clock in their last tick (to tell if we're still in step). */
  lastTime = 0;
  private label: Phaser.GameObjects.Text;
  private bar: Phaser.GameObjects.Graphics;

  constructor(
    scene: Phaser.Scene,
    readonly seat: number,
    readonly pilot: PilotCard,
    guns: ShipGuns,
    start: Point,
    readonly color: string,
  ) {
    const parts = shipPartsFor(pilot.loadout, pilot.look, DIFFICULTY[pilot.difficulty].bonusShield);
    this.ship = new Player(scene, start.x, start.y, parts, guns, { quiet: true, depth: 26 });
    this.armor = this.ship.hull.armor;
    this.label = addText(scene, start.x, start.y + LABEL_BELOW, pilot.name, 20, color).setDepth(32);
    this.bar = scene.add.graphics().setDepth(32);
  }

  get x(): number {
    return this.ship.x;
  }
  get y(): number {
    return this.ship.y;
  }
  /** Their armor when full. */
  get armorMax(): number {
    return this.ship.hull.armor;
  }

  /** News from the co-pilot's iPad: where the ship is, its armor, its guns. */
  apply(tick: Tick): void {
    this.ship.target = { x: tick.x, y: tick.y };
    this.ship.noseLevel = Math.min(this.ship.parts.nose.levels.length, Math.max(1, tick.nose));
    this.ship.model.setNoseLevel(this.ship.noseLevel); // a Wrench Saw's blade grows with power-ups
    this.ship.tailMode = tick.tail === 1 ? 1 : 0;
    if (tick.armor < this.armor && this.alive) this.ship.showHit();
    this.armor = tick.armor;
    this.lastTime = tick.time;
  }

  update(dt: number, targets: Point[]): void {
    if (this.alive) this.ship.update(dt, targets);
    const { x, y } = this.ship;
    this.label.setPosition(x, y + LABEL_BELOW).setVisible(this.alive);
    this.bar.clear();
    if (!this.alive) return;
    const w = 64;
    const share = Math.max(0, this.armor / this.ship.hull.armor);
    this.bar.fillStyle(0x10131c, 0.8).fillRect(x - w / 2 - 2, y + LABEL_BELOW + 14, w + 4, 9);
    this.bar.fillStyle(share > 0.35 ? 0x9be27a : 0xff6b5a, 1).fillRect(x - w / 2, y + LABEL_BELOW + 16, w * share, 5);
  }

  /** The co-pilot's ship burst (their iPad said so). */
  down(): void {
    this.alive = false;
    this.ship.hide();
  }

  /** The co-pilot's ship rebooted. */
  up(at: Point): void {
    this.alive = true;
    this.armor = this.ship.hull.armor;
    this.ship.revive(at.x, at.y, REBOOT_SAFE_SECS);
  }

  destroy(): void {
    this.ship.destroy();
    this.label.destroy();
    this.bar.destroy();
  }
}
