/**
 * THE PLAYER'S SHIP
 *
 * Flies toward a target point (set by your finger) and fires automatically.
 * Guns and shield run on the Power Core's energy (src/systems/energy.ts):
 * the Nose Cannon gets first go, then the Tail Gun, then the shield.
 * Wingbots fly alongside on their own batteries.
 * Hits come off the shield first, then the armor.
 */
import Phaser from 'phaser';
import type { Hull, NoseCannon, PowerCore, ShieldCore, TailGun, WeaponStats, Wingbot } from '../../data/types';
import { addArt, artScale, hasRealArt, tex } from '../art';
import { stepToward, shotVelocity, type Point } from '../../systems/motion';
import { absorbHit, chargePool, newEnergyState, rechargeShield, trySpend, type EnergyState } from '../../systems/energy';
import type { BulletPool } from './Bullet';
import { playSound } from '../audio';
import { WingbotHelper } from './WingbotHelper';

export interface ShipParts {
  hull: Hull;
  nose: NoseCannon;
  noseLevel: number; // 1–11
  tail: TailGun | null;
  tailLevel: number;
  tailMode: number; // 0 or 1
  wings: [Wingbot | null, Wingbot | null]; // left, right
  shield: ShieldCore;
  power: PowerCore;
  shieldBonus: number; // Cadets get a bigger shield
}

/** The bullet pools the ship's guns fire into. */
export interface ShipGuns {
  shots: BulletPool; // cannons and drones
  rockets: BulletPool; // homing rockets
}

const TAIL_MUZZLE_Y = 26; // the Tail Gun sits near the back of the ship

const SAFE_AFTER_HIT = 0.8; // seconds of safety after each hit

export class Player {
  readonly sprite: Phaser.GameObjects.Image;
  private shadow: Phaser.GameObjects.Image;
  private flame: Phaser.GameObjects.Image;
  private bubble: Phaser.GameObjects.Arc;
  private fireCooldown = 0;
  private tailCooldown = 0.2;
  private hurtTimer = 0;
  readonly wings: WingbotHelper[] = [];
  tailMode: number;
  readonly hull: Hull;
  readonly energy: EnergyState;
  readonly shieldCapacity: number;
  armor: number;
  noseLevel: number;
  destroyed = false;
  target: Point;

  constructor(
    private scene: Phaser.Scene,
    x: number,
    y: number,
    readonly parts: ShipParts,
    private guns: ShipGuns,
  ) {
    this.hull = parts.hull;
    this.armor = parts.hull.armor;
    this.noseLevel = parts.noseLevel;
    this.tailMode = parts.tailMode;
    this.shieldCapacity = Math.round(parts.shield.capacity * parts.shieldBonus);
    this.energy = newEnergyState(parts.power, this.shieldCapacity);

    // Drop shadow: the same picture, dark and see-through, offset down-right
    const sprite = this.stageSprite();
    this.shadow = addArt(scene, x, y, sprite).setTintFill(0x000000).setAlpha(0.28).setDepth(28);
    this.flame = addArt(scene, x, y, 'fx-thruster').setDepth(29);
    this.sprite = addArt(scene, x, y, sprite).setDepth(30);
    this.bubble = scene.add.circle(x, y, 54).setStrokeStyle(4, 0x8fd8ff, 1).setDepth(31).setAlpha(0);
    this.target = { x, y };
    parts.wings.forEach((wing, i) => {
      if (wing) this.wings.push(new WingbotHelper(scene, wing, i === 0 ? -1 : 1, { x, y }));
    });
  }

  get x(): number {
    return this.sprite.x;
  }
  get y(): number {
    return this.sprite.y;
  }
  /** True for a moment after each hit, while the ship flashes and can't be hurt. */
  get isFlashing(): boolean {
    return this.hurtTimer > 0;
  }
  get weapon(): WeaponStats {
    return this.parts.nose.levels[this.noseLevel - 1];
  }
  /** The Tail Gun at its power level, in the mode it's in now (null if there isn't one). */
  get tailWeapon(): WeaponStats | null {
    const tail = this.parts.tail;
    return tail ? tail.modes[this.tailMode].levels[this.parts.tailLevel - 1] : null;
  }
  /** Energy the guns need for their next shots. The shield leaves this much alone. */
  get gunReserve(): number {
    return this.weapon.energyPerShot + (this.tailWeapon?.energyPerShot ?? 0);
  }

  /** Flips the Tail Gun between its two modes. */
  switchTailMode(): void {
    if (!this.parts.tail) return;
    this.tailMode = this.tailMode === 0 ? 1 : 0;
  }

  /** `targets` are robots on screen, for the Wingbots' rockets. */
  update(dt: number, targets: Point[] = []): void {
    if (this.destroyed) return;

    // Fly toward the target, no faster than the hull's top speed
    const next = stepToward(this.sprite, this.target, this.hull.speed, dt);
    this.sprite.setPosition(next.x, next.y);
    this.shadow.setPosition(next.x + 14, next.y + 20);
    this.bubble.setPosition(next.x, next.y);

    // Thruster flicker
    const s = this.flame.scaleX;
    const t = this.hull.thruster;
    this.flame.setPosition(next.x + t.x, next.y + t.y).setScale(s, s * (0.75 + Math.random() * 0.5));

    // Flashing after a hit
    if (this.hurtTimer > 0) {
      this.hurtTimer -= dt;
      this.sprite.setAlpha(Math.floor(this.hurtTimer * 20) % 2 ? 0.35 : 1);
      if (this.hurtTimer <= 0) this.sprite.setAlpha(1);
    }
    if (this.bubble.alpha > 0) this.bubble.setAlpha(Math.max(0, this.bubble.alpha - dt * 3));

    // Energy: the core charges, the gun fires if it can, the shield gets the rest
    const { power, shield } = this.parts;
    chargePool(this.energy, power, dt);
    this.fireCooldown -= dt;
    if (this.fireCooldown <= 0) {
      if (trySpend(this.energy, this.weapon.energyPerShot)) {
        this.fireCooldown += 1 / this.weapon.fireRate;
        this.fire(this.weapon, this.parts.nose.shotSprite, this.hull.muzzle.y, this.hull.muzzle.x);
        playSound(this.scene, 'sfx-shot');
      } else {
        this.fireCooldown = 0; // try again next frame, as soon as there's energy
      }
    }

    // The Tail Gun goes second
    const tail = this.tailWeapon;
    if (tail && this.parts.tail) {
      this.tailCooldown -= dt;
      if (this.tailCooldown <= 0) {
        if (trySpend(this.energy, tail.energyPerShot)) {
          this.tailCooldown += 1 / tail.fireRate;
          this.fire(tail, this.parts.tail.shotSprite, TAIL_MUZZLE_Y, 0);
        } else {
          this.tailCooldown = 0;
        }
      }
    }

    rechargeShield(this.energy, shield, this.shieldCapacity, this.gunReserve, dt);

    for (const wing of this.wings) wing.update(dt, this, this.guns.shots, this.guns.rockets, targets);
  }

  /** Fires one volley of `weapon` from (muzzleX, muzzleY) relative to the ship. */
  private fire(weapon: WeaponStats, texture: string, muzzleY: number, muzzleX: number): void {
    for (const shot of weapon.shots) {
      const v = shotVelocity(shot.angle, shot.speed);
      this.guns.shots.fire(this.x + muzzleX + shot.offsetX, this.y + muzzleY, v.x, v.y, {
        damage: weapon.damage,
        texture,
        pierce: weapon.pierce,
      });
    }
  }

  /**
   * Something hit us. Returns the armor actually lost (0 if the shield took it all,
   * or if we're still flashing from the last hit).
   */
  hurt(damage: number): number {
    if (this.hurtTimer > 0 || this.destroyed) return 0;
    this.hurtTimer = SAFE_AFTER_HIT;
    const lost = Math.min(this.armor, absorbHit(this.energy, this.parts.shield, damage));
    this.armor -= lost;
    if (lost > 0) {
      this.scene.cameras.main.shake(140, 0.006);
      playSound(this.scene, 'sfx-armor-hit');
    } else {
      this.bubble.setAlpha(1);
      playSound(this.scene, 'sfx-shield-hit');
    }
    if (this.armor <= 0) this.destroyed = true;
    return lost;
  }

  /** A power-up: one more Nose Cannon level for the rest of this level. Returns false if already maxed. */
  powerUp(): boolean {
    if (this.noseLevel >= this.parts.nose.levels.length) return false;
    this.noseLevel++;
    this.refreshSprite();
    return true;
  }

  repair(points: number): void {
    this.armor = Math.min(this.hull.armor, this.armor + points);
  }

  refillShield(): void {
    this.energy.shield = this.shieldCapacity;
    this.energy.shieldWait = 0;
    this.bubble.setAlpha(1);
  }

  /** Hides the ship (it's just burst into scrap). */
  hide(): void {
    for (const part of [this.sprite, this.shadow, this.flame, this.bubble]) part.setVisible(false);
    for (const wing of this.wings) wing.hide();
  }

  /** Stage 2 at power 5+, stage 3 at power 9+, once the designer's art exists. */
  private stageSprite(): string {
    const stage = this.noseLevel >= 9 ? 2 : this.noseLevel >= 5 ? 1 : 0;
    for (let i = stage; i > 0; i--) if (hasRealArt(this.hull.sprites[i])) return this.hull.sprites[i];
    return this.hull.sprites[0];
  }

  private refreshSprite(): void {
    const key = this.stageSprite();
    if (this.sprite.texture.key === key) return;
    const scale = artScale(this.scene, key);
    this.sprite.setTexture(tex(this.scene, key)).setScale(scale);
    this.shadow.setTexture(key).setScale(scale);
  }
}
