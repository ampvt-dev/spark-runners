/**
 * A PART STUB: what's left on a boss after you shoot one of its parts off.
 * A dark, broken socket with a couple of bent wires and little sparks
 * crackling around it, so you can see the part is really gone (even when
 * the boss's own picture has that part drawn on).
 *
 * Only for parts marked `stub: true` (see BossPart in src/data/types.ts).
 * It also shows while the part is out on a lunge (the part left its socket).
 * It goes away when the boss moves on to its next phase.
 *
 * If the designer drew this part's stub (the part's picture key + '-stub',
 * like 'bosspart-verdance-saw-arm-stub'), that picture is used instead of the
 * code-drawn socket. It's the same size as the part and sits in the same
 * spot, so it covers the part drawn on the boss. The sparks crackle on top.
 */
import Phaser from 'phaser';
import { PALETTE } from '../../data/palette';
import { addArt } from '../art';
import { INK, seeded } from '../drawKit';

/** The designer's picture of a stub: its key, and whether to mirror it (like its part). */
export interface StubArt {
  key: string;
  flip: boolean;
}

/** The stub picture's key for a part's picture key. */
export const stubKey = (partSprite: string): string => `${partSprite}-stub`;

const SOCKET = 0x3a3346; // scorched dark metal
const HOLE = 0x1b1527; // the dark hole where it was bolted on
const WIRE = 0x8a8f96; // bent steel wires
const SPARK = 0xffd23f; // caution-yellow sparks (never pink)

export class PartStub {
  private socket: Phaser.GameObjects.Graphics | Phaser.GameObjects.Image;
  private sparks: Phaser.GameObjects.Graphics;
  private t = 0;
  private nextSpark = 0;
  private rand: () => number;

  constructor(
    scene: Phaser.Scene,
    private radius: number,
    depth: number,
    key: string, // the part's name, so each stub is broken its own way
    art: StubArt | null = null, // the designer's stub picture, if there is one
  ) {
    this.rand = seeded(key);
    if (art) {
      this.socket = addArt(scene, 0, 0, art.key).setDepth(depth).setFlipX(art.flip);
    } else {
      const socket = scene.add.graphics().setDepth(depth);
      this.socket = socket;
      this.drawSocket(socket);
    }
    this.sparks = scene.add.graphics().setDepth(depth + 0.01);
    this.socket.setVisible(false);
    this.sparks.setVisible(false);
  }

  /** Every frame: shown or not, stuck to the boss, crackling now and then. */
  show(on: boolean, x: number, y: number, dt: number): void {
    this.socket.setVisible(on);
    this.sparks.setVisible(on);
    if (!on) return;
    this.t += dt;
    this.socket.setPosition(x, y);
    this.sparks.setPosition(x, y);
    if (this.t < this.nextSpark) return;
    this.nextSpark = this.t + 0.12 + Math.random() * 0.25;
    this.drawSparks();
  }

  destroy(): void {
    this.socket.destroy();
    this.sparks.destroy();
  }

  /** The broken socket: a jagged dark ring, a hole in the middle, and bent wires sticking out. */
  private drawSocket(g: Phaser.GameObjects.Graphics): void {
    const r = this.radius;
    const jagged: Phaser.Math.Vector2[] = [];
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      const far = i % 2 === 0 ? r : r * (0.78 + this.rand() * 0.1);
      jagged.push(new Phaser.Math.Vector2(Math.cos(a) * far, Math.sin(a) * far));
    }
    g.fillStyle(SOCKET).fillPoints(jagged, true);
    g.lineStyle(3, INK).strokePoints(jagged, true);
    g.fillStyle(PALETTE.nullGunmetal, 0.8).fillCircle(-r * 0.2, -r * 0.25, r * 0.35); // a dull light patch on top
    g.fillStyle(HOLE).fillCircle(0, 0, r * 0.5);
    g.lineStyle(3, INK).strokeCircle(0, 0, r * 0.5);
    // Two bent wires poking out of the hole
    for (let i = 0; i < 2; i++) {
      const a = this.rand() * Math.PI * 2;
      const bend = a + 0.7;
      const x1 = Math.cos(a) * r * 0.2;
      const y1 = Math.sin(a) * r * 0.2;
      const x2 = Math.cos(a) * r * 0.6;
      const y2 = Math.sin(a) * r * 0.6;
      const x3 = x2 + Math.cos(bend) * r * 0.25;
      const y3 = y2 + Math.sin(bend) * r * 0.25;
      const wire = [new Phaser.Math.Vector2(x1, y1), new Phaser.Math.Vector2(x2, y2), new Phaser.Math.Vector2(x3, y3)];
      g.lineStyle(5, INK).strokePoints(wire, false);
      g.lineStyle(2.5, WIRE).strokePoints(wire, false);
    }
  }

  /** A few short spark dashes around the hole (dashes, never round dots). */
  private drawSparks(): void {
    const g = this.sparks.clear();
    const count = 1 + Math.floor(Math.random() * 3);
    for (let i = 0; i < count; i++) {
      const a = Math.random() * Math.PI * 2;
      const near = this.radius * 0.45;
      const far = this.radius * (0.75 + Math.random() * 0.3);
      g.lineStyle(3, SPARK, 1).lineBetween(Math.cos(a) * near, Math.sin(a) * near, Math.cos(a) * far, Math.sin(a) * far);
    }
  }
}
