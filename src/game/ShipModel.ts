/**
 * SHIP MODEL: how the player's ship looks, built from pieces.
 *
 *   shadow → glow → engine flame → hull → paint → stickers → guns bolted on top
 *
 * The better the parts, the cooler it looks:
 *  - the hull picture changes with the ship's look (1 junky ... 4 high-tech),
 *  - the Nose Cannon and Tail Gun you bought show on the ship,
 *  - the engine flame burns the color of your Power Core, and gets bigger,
 *  - looks 3 and 4 get a soft energy glow and a sparkly engine trail
 *    (the trail is skipped in Fast graphics, to help older iPads).
 *
 * And it wears the pilot's paint job and sticker from the Paint Shop:
 *  - paint is a see-through layer over the hull's enamel (src/game/paintLayer.ts),
 *  - the sticker goes on both wings, at the hull's decal spot.
 *
 * A Wrench Saw's blade spins in front of the nose. The blade is one still
 * picture: the code turns it round and round, and makes it a little bigger
 * at higher power levels. On a big preview ship (the Hangar, the Paint Shop,
 * the co-op lobby) the blade sits snug on the nose tip instead, so it
 * doesn't poke into the writing above the ship.
 *
 * Used in levels (src/game/objects/Player.ts) and in the Hangar preview.
 */
import Phaser from 'phaser';
import type { Decal, Hull, NoseCannon, Paint, PowerCore, SawStats, TailGun } from '../data/types';
import { wornDecal, wornPaint } from '../systems/cosmetics';
import { lookSprite, type ShipLook } from '../systems/shipLook';
import { FANCY_FX } from '../config/display';
import { addArt } from './art';
import { makeGlowTexture } from './fxTextures';
import { enamelColor, paintMask } from './paintLayer';
import { activeProfile } from './session';

export interface ShipModelParts {
  hull: Hull;
  look: ShipLook;
  nose: NoseCannon;
  noseLevel?: number; // 1–11 (only changes how big a Wrench Saw's blade is; 1 if left out)
  tail: TailGun | null;
  power: PowerCore;
  /**
   * The paint job and sticker. Levels leave these out (src/scenes/LevelScene.ts
   * builds the parts), and then the ship wears the playing pilot's own.
   */
  paint?: Paint;
  decal?: Decal | null;
}

/** How big the engine flame is for each look. */
const FLAME_SIZE = [1, 1.12, 1.3, 1.5];
/** Where the gun pictures sit, from the ship's center. */
const NOSE_MOUNT_BACK = 10; // this far behind the muzzle
const TAIL_MOUNT_Y = 22;
/** How far a shimmering paint fades toward white, at its brightest (0–1). */
const SHIMMER = 0.55;
/** A Wrench Saw's blade spins this many degrees a second. */
const BLADE_SPIN = 720;
/** The blade picture's teeth stick out past the biting circle: picture size ÷ (radius × 2). */
const BLADE_ART_PER_SIZE = 1.2;
/** On a big preview ship the blade sits on the nose tip, this big compared to in a level. */
const PREVIEW_BLADE = 0.85;

export class ShipModel {
  readonly hull: Phaser.GameObjects.Image;
  private shadow: Phaser.GameObjects.Image | null;
  private flame: Phaser.GameObjects.Image;
  private glow: Phaser.GameObjects.Image | null = null;
  private noseMount: Phaser.GameObjects.Image | null = null;
  private tailMount: Phaser.GameObjects.Image | null = null;
  private blade: Phaser.GameObjects.Image | null = null; // a Wrench Saw's spinning blade
  private saw: SawStats | null = null; // its size and reach at the current power level
  private size: number; // 1 in levels, 2 in the Hangar
  private preview: boolean; // a big ship to look at (Hangar, Paint Shop), not one that flies
  private paint: Phaser.GameObjects.Image | null = null;
  private decals: Phaser.GameObjects.Image[] = [];
  private shimmer: number | null = null; // the paint color, if it shimmers
  private trail: Phaser.GameObjects.Particles.ParticleEmitter | null = null;
  private flameScale: number;
  private time = 0;

  constructor(
    private scene: Phaser.Scene,
    x: number,
    y: number,
    private parts: ShipModelParts,
    opts: { depth: number; scale?: number; shadow?: boolean },
  ) {
    const d = opts.depth;
    const size = opts.scale ?? 1;
    this.size = size;
    this.preview = size > 1;
    const key = lookSprite(parts.hull.sprites, parts.look);
    makeGlowTexture(scene);

    this.shadow = opts.shadow === false ? null : addArt(scene, x, y, key).setTintFill(0x000000).setAlpha(0.28).setDepth(d - 2);

    // Looks 3 and 4: a soft glow of energy around the ship
    if (parts.look >= 3) {
      const color = parts.look === 4 ? 0xffe08a : 0x43edff;
      this.glow = scene.add.image(x, y, 'px-glow').setDepth(d - 1).setBlendMode(Phaser.BlendModes.ADD).setTint(color);
      this.glow.setScale((parts.look === 4 ? 1.6 : 1.3) * size).setAlpha(0.35);
    }

    // The engine flame hangs from the bottom of the engine, in the Power Core's color
    this.flame = addArt(scene, x, y, 'fx-thruster').setDepth(d - 1).setOrigin(0.5, 0.08).setTint(parts.power.flame);
    this.flameScale = this.flame.scale * FLAME_SIZE[parts.look - 1] * size;
    this.flame.setScale(this.flameScale);

    this.hull = addArt(scene, x, y, key).setDepth(d);
    if (size !== 1) {
      this.hull.setScale(this.hull.scale * size);
      this.shadow?.setScale(this.shadow.scale * size);
    }

    // The paint job and sticker: the ones passed in (the Hangar's preview), or else the playing pilot's own
    const paint = parts.paint ?? wornPaint(activeProfile().loadout);
    const decal = parts.paint ? (parts.decal ?? null) : wornDecal(activeProfile().loadout);

    // The paint is a layer in the paint's color over the hull's enamel.
    // If the hull is already drawn in that color (amber, the starter paint), it needs no layer.
    const mask = paint.color === enamelColor(key) ? null : paintMask(scene, key);
    if (mask) {
      this.paint = scene.add.image(x, y, mask).setDepth(d + 0.1).setTint(paint.color);
      this.paint.setDisplaySize(this.hull.displayWidth, this.hull.displayHeight);
      if (paint.shimmer) this.shimmer = paint.color;
    }

    // The sticker, on both wings
    if (decal) {
      for (let i = 0; i < 2; i++) {
        const sticker = addArt(scene, x, y, decal.art).setDepth(d + 0.2);
        this.decals.push(sticker.setScale(sticker.scale * size));
      }
    }

    // The guns you bought, bolted on top
    if (parts.nose.mount) this.noseMount = addArt(scene, x, y, parts.nose.mount).setDepth(d + 0.5);
    if (parts.tail?.mount) this.tailMount = addArt(scene, x, y, parts.tail.mount).setDepth(d + 0.5);
    for (const m of [this.noseMount, this.tailMount]) m?.setScale(m.scale * size);

    // A Wrench Saw: its blade spins in front of the nose (shotSprite is the blade picture)
    if (parts.nose.levels.some((level) => level.saw)) {
      this.blade = addArt(scene, x, y, parts.nose.shotSprite).setDepth(d + 0.6);
      this.setNoseLevel(parts.noseLevel ?? 1);
    }

    // Looks 3 and 4: sparkles streaming from the engine
    if (parts.look >= 3 && FANCY_FX) {
      this.trail = scene.add.particles(0, 0, 'px-glow', {
        speedY: { min: 120, max: 200 },
        speedX: { min: -20, max: 20 },
        scale: { start: 0.18 * size, end: 0 },
        alpha: { start: 0.8, end: 0 },
        lifespan: parts.look === 4 ? 500 : 350,
        frequency: parts.look === 4 ? 25 : 45,
        tint: [parts.power.flame, 0xffffff],
        blendMode: 'ADD',
      });
      this.trail.setDepth(d - 1.5);
    }
    this.setPosition(x, y);
  }

  get x(): number {
    return this.hull.x;
  }
  get y(): number {
    return this.hull.y;
  }

  setPosition(x: number, y: number): void {
    const s = this.hullSize(); // pieces sit further apart when the ship is drawn bigger
    const { muzzle, thruster } = this.parts.hull;
    this.hull.setPosition(x, y);
    this.shadow?.setPosition(x + 14 * s, y + 20 * s);
    this.glow?.setPosition(x, y);
    this.flame.setPosition(x + thruster.x * s, y + thruster.y * s);
    this.noseMount?.setPosition(x + muzzle.x * s, y + (muzzle.y + NOSE_MOUNT_BACK) * s);
    if (this.blade && this.saw) {
      const reach = this.preview ? 0 : this.saw.reach; // a preview's blade sits on the nose tip
      this.blade.setPosition(x + muzzle.x * s, y + (muzzle.y - reach) * s);
    }
    this.tailMount?.setPosition(x, y + TAIL_MOUNT_Y * s);
    this.paint?.setPosition(x, y);
    const spot = this.parts.hull.decalSpot;
    this.decals.forEach((sticker, i) => sticker.setPosition(x + (i === 0 ? -spot.x : spot.x) * s, y + spot.y * s));
    this.trail?.setPosition(x + thruster.x * s, y + (thruster.y + 14) * s);
  }

  /**
   * The Nose Cannon's power level changed (a power-up). A Wrench Saw's blade
   * grows to the new size and reach. Other cannons look the same at every level.
   */
  setNoseLevel(level: number): void {
    if (!this.blade) return;
    const saw = this.parts.nose.levels[level - 1]?.saw ?? null;
    if (saw === this.saw) return;
    this.saw = saw;
    this.blade.setVisible(saw !== null);
    if (!saw) return;
    const across = saw.radius * 2 * BLADE_ART_PER_SIZE * (this.preview ? PREVIEW_BLADE : this.size);
    this.blade.setScale(across / this.blade.width);
    this.setPosition(this.x, this.y);
  }

  /** Flame flicker and glow pulse (and the saw spinning). Call every frame. */
  update(dt: number): void {
    this.time += dt;
    this.blade?.setAngle(this.blade.angle + BLADE_SPIN * dt);
    this.flame.setScale(this.flameScale, this.flameScale * (0.75 + Math.random() * 0.5));
    if (this.glow) this.glow.setAlpha(0.28 + Math.sin(this.time * 4) * 0.1);
    const base = this.shimmer;
    if (this.paint && base !== null) {
      // Shimmering paint fades toward white and back, slowly: each of red, green
      // and blue moves part of the way to 255 (full brightness)
      const k = ((Math.sin(this.time * 2.5) + 1) / 2) * SHIMMER;
      const toWhite = (shift: number) => {
        const c = (base >> shift) & 255;
        return Math.round(c + (255 - c) * k) << shift;
      };
      this.paint.setTint(toWhite(16) | toWhite(8) | toWhite(0));
    }
  }

  /** See-through while flashing after a hit. */
  setAlpha(a: number): void {
    for (const part of [this.hull, this.paint, ...this.decals, this.noseMount, this.tailMount, this.blade]) part?.setAlpha(a);
  }

  /** A quick bright flash, for power-ups. */
  flash(): void {
    if (!this.glow) {
      makeGlowTexture(this.scene);
      this.glow = this.scene.add.image(this.x, this.y, 'px-glow').setDepth(this.hull.depth - 1).setBlendMode(Phaser.BlendModes.ADD);
      this.glow.setAlpha(0);
    }
    this.scene.tweens.add({ targets: this.glow, alpha: { from: 0.9, to: 0.3 }, duration: 500 });
  }

  setVisible(on: boolean): void {
    for (const part of [this.hull, this.paint, ...this.decals, this.shadow, this.flame, this.glow, this.noseMount, this.tailMount]) part?.setVisible(on);
    this.blade?.setVisible(on && this.saw !== null);
    if (this.trail) this.trail.emitting = on;
  }

  destroy(): void {
    for (const part of [this.hull, this.paint, ...this.decals, this.shadow, this.flame, this.glow, this.noseMount, this.tailMount, this.blade, this.trail]) part?.destroy();
  }

  /** How much bigger than normal this model is drawn (the Hangar shows it big). */
  private hullSize(): number {
    return this.hull.displayWidth / 96;
  }
}
