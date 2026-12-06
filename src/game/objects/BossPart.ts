/**
 * A BOSS PART, as you see it: an armor plate, an arm cannon or a shield
 * maker bolted onto a boss. It rides along with the boss.
 *
 *  - Shoot it and it flashes white.
 *  - At half armor it cracks; near the end it cracks a lot and wobbles.
 *  - At zero it pops off (src/game/BossFight.ts does the burst of bolts).
 *    A part marked `stub` leaves a broken, sparking stub behind (PartStub.ts),
 *    and shows it while it's out on a lunge too. The stub is the designer's
 *    '-stub' picture once it arrives, or a code-drawn socket until then.
 *  - A WEAK POINT wears a pulsing yellow target ring while the boss's core
 *    is guarded, so you know where to shoot.
 *
 * The rules (armor shares, weak points) are in src/systems/bossParts.ts.
 */
import Phaser from 'phaser';
import type { BossPart } from '../../data/types';
import { crackStage } from '../../systems/bossParts';
import { addArt, displaySize, hasRealArt } from '../art';
import { seeded } from '../drawKit';
import { PartStub, stubKey } from './PartStub';

/** The target ring around a weak point: caution yellow. */
const RING_COLOR = 0xffd23f;
/** The dark lines of a crack. */
const CRACK_COLOR = 0x211a2b;

export class BossPartSprite {
  readonly image: Phaser.GameObjects.Image;
  private ring: Phaser.GameObjects.Graphics | null = null;
  private stub: PartStub | null; // the broken socket it leaves when it's away (if the part says `stub`)
  private cracks: Phaser.GameObjects.Graphics;
  private crackShown: 0 | 1 | 2 = 0;
  private flash = 0;
  private t = 0;
  /** How far a lunge has pushed it out from where it's bolted on (see src/game/bossMoves/Lunge.ts). */
  reach = { x: 0, y: 0 };
  /** Armor left, and what it started with. */
  armor: number;
  readonly full: number;

  constructor(
    private scene: Phaser.Scene,
    readonly data: BossPart,
    readonly key: string, // its co-op name (see partKey)
    armor: number,
    depth: number,
    private glow?: number, // the boss's glow color this phase (Supernova gold), if any
  ) {
    this.armor = this.full = armor;
    this.image = addArt(scene, 0, 0, data.sprite).setDepth(depth).setFlipX(data.flip === true);
    this.cracks = scene.add.graphics().setDepth(depth + 0.01);
    if (data.weakPoint) this.ring = this.makeRing(depth + 0.02);
    const stubArt = hasRealArt(stubKey(data.sprite)) ? { key: stubKey(data.sprite), flip: data.flip === true } : null;
    this.stub = data.stub ? new PartStub(scene, data.hitRadius, depth - 0.005, key, stubArt) : null;
    this.restoreTint();
  }

  get alive(): boolean {
    return this.armor > 0;
  }
  /** Where it is on the field right now. */
  get x(): number {
    return this.image.x;
  }
  get y(): number {
    return this.image.y;
  }
  get radius(): number {
    return this.data.hitRadius;
  }
  /** How big it looks, for the burst when it pops. */
  get size(): number {
    return displaySize(this.data.sprite)[0];
  }

  /** Every frame: ride along with the boss. `showRing`: the core is guarded, so weak points glow. */
  place(bossX: number, bossY: number, dt: number, showRing: boolean): void {
    // Shot off, or out on a lunge: its stub shows where it's bolted on
    const away = !this.alive || this.reach.x !== 0 || this.reach.y !== 0;
    this.stub?.show(away, bossX + this.data.x, bossY + this.data.y, dt);
    if (!this.alive) return;
    this.t += dt;
    // A badly cracked part wobbles, like it's hanging on by one bolt
    const wobble = this.crackShown === 2 ? Math.sin(this.t * 30) * 2 : 0;
    const x = bossX + this.data.x + this.reach.x + wobble;
    const y = bossY + this.data.y + this.reach.y;
    this.image.setPosition(x, y);
    this.cracks.setPosition(x, y);
    if (this.ring) {
      this.ring.setPosition(x, y).setVisible(showRing);
      this.ring.setScale(1 + Math.sin(this.t * 6) * 0.08).setRotation(this.t * 0.8);
    }
    if (this.flash > 0) {
      this.flash -= dt;
      if (this.flash <= 0) this.restoreTint();
    }
  }

  /** Takes a hit. Returns true if that popped it off. */
  hit(damage: number): boolean {
    if (!this.alive) return false;
    this.flash = 0.05;
    this.image.setTintFill(0xffffff);
    return this.setArmor(this.armor - damage);
  }

  /** Sets its armor (co-op: the host says so). Returns true if that popped it off. */
  setArmor(armor: number): boolean {
    if (!this.alive) return false;
    this.armor = Math.max(0, armor);
    this.showCracks();
    if (this.alive) return false;
    this.hide();
    return true;
  }

  /** The warning flash before its own signature move (Scrapjaw's jaw about to shoot out). */
  warnFlash(on: boolean): void {
    if (!this.alive || this.flash > 0) return;
    if (on) this.image.setTintFill(0xffe9a8);
    else this.restoreTint();
  }

  /** Off it comes (the phase ended, or the boss is beaten). */
  hide(): void {
    this.armor = 0;
    this.image.setVisible(false);
    this.cracks.setVisible(false);
    this.ring?.setVisible(false);
  }

  destroy(): void {
    this.image.destroy();
    this.cracks.destroy();
    this.ring?.destroy();
    this.stub?.destroy();
  }

  private restoreTint(): void {
    if (this.glow !== undefined) this.image.setTint(this.glow);
    else this.image.clearTint();
    if (this.crackShown === 2) this.image.setTint(0xb8b0c0); // badly cracked: a bit grey and dusty
  }

  /** Draws its cracks when it gets to the next crack stage. */
  private showCracks(): void {
    const stage = crackStage(this.armor, this.full);
    if (stage === this.crackShown) return;
    this.crackShown = stage;
    const [w, h] = displaySize(this.data.sprite);
    const rand = seeded(this.key);
    const g = this.cracks.clear();
    g.lineStyle(3, CRACK_COLOR, 0.85);
    // Each crack is a zig-zag from near the middle out toward an edge
    const count = stage === 1 ? 2 : 5;
    for (let i = 0; i < count; i++) {
      const angle = rand() * Math.PI * 2;
      let x = (rand() - 0.5) * w * 0.2;
      let y = (rand() - 0.5) * h * 0.2;
      const points = [new Phaser.Math.Vector2(x, y)];
      for (let step = 0; step < 3; step++) {
        const a = angle + (rand() - 0.5) * 1.2;
        x += Math.cos(a) * w * 0.13;
        y += Math.sin(a) * h * 0.13;
        points.push(new Phaser.Math.Vector2(x, y));
      }
      g.strokePoints(points, false);
    }
    this.restoreTint();
  }

  /** A dashed yellow circle with four little ticks, like a target. */
  private makeRing(depth: number): Phaser.GameObjects.Graphics {
    const g = this.scene.add.graphics().setDepth(depth);
    const r = this.data.hitRadius + 10;
    g.lineStyle(5, 0x211a2b, 0.6);
    g.strokeCircle(0, 0, r);
    g.lineStyle(3, RING_COLOR, 1);
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      g.beginPath().arc(0, 0, r, a, a + Math.PI / 10).strokePath();
    }
    for (let i = 0; i < 4; i++) {
      const a = (i / 4) * Math.PI * 2;
      g.lineBetween(Math.cos(a) * (r - 8), Math.sin(a) * (r - 8), Math.cos(a) * (r + 8), Math.sin(a) * (r + 8));
    }
    return g;
  }
}
