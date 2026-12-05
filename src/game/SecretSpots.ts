/**
 * SECRET SPOTS: spark keys and cracked walls hidden in a level.
 *
 * Most secrets are robots to scrap (a wave with a `tag`). Two kinds aren't:
 *   - SPARK KEYS (sparkKeys): little gold keys drift down the screen at set
 *     times, with a soft glow behind them. Fly over a key to grab it.
 *   - CRACKED WALLS (flyThrough): a wall drifts past near the edge, glowing
 *     a little. Fly right into it and it crumbles: there was a way through!
 *
 * Each key or wall is a "spot" (SecretSpot in src/data/types.ts) with a tag.
 * Touching it hands the level that tag as a clue, just like scrapping a
 * tagged robot. src/systems/secrets.ts decides when the clues add up.
 */
import Phaser from 'phaser';
import { GAME_H } from '../config/display';
import * as T from '../config/tuning';
import type { Level, SecretSpot } from '../data/types';
import { circlesOverlap, type Point } from '../systems/motion';
import { addArt } from './art';
import type { Effects } from './fx';
import { DEPTH } from './SceneryLayers';

/** How fast a spark key drifts down the screen (game units a second). */
const KEY_SPEED = 80;
/** How close the ship must get to a key to grab it: a little more than a normal pickup. */
const KEY_REACH = T.COLLECT_RADIUS + 16;
/** How close (sideways, up-down) the ship's middle must get to a wall's middle to fly through it. */
const WALL_REACH = { x: 70, y: 80 };
/** Where keys and walls start: just above the top of the screen. */
const START_Y = -110;

type SpotKind = 'key' | 'wall';

/** A key or wall that's on the screen right now. */
interface Shown {
  spot: SecretSpot;
  kind: SpotKind;
  art: Phaser.GameObjects.Image;
  glow: Phaser.GameObjects.Image;
}

export class SecretSpots {
  private waiting: { spot: SecretSpot; kind: SpotKind }[] = []; // not on the screen yet
  private shown: Shown[] = [];
  private clock = 0; // for the glow's slow pulse

  /**
   * `startAt`: where this go starts (a checkpoint skips the spots before it).
   * `have`: clues you already got on this go (those spots don't come back).
   * `onAppear(tag)`: a spot just came on screen (Cadets get a hint).
   * `onTouch(tag, x, y)`: the ship grabbed a key or flew through a wall.
   */
  constructor(
    private scene: Phaser.Scene,
    level: Level,
    startAt: number,
    have: string[],
    private fx: Effects,
    private onAppear: (tag: string) => void,
    private onTouch: (tag: string, x: number, y: number) => void,
  ) {
    for (const secret of level.secrets ?? []) {
      let kind: SpotKind | null = null;
      if (secret.kind === 'sparkKeys') kind = 'key';
      if (secret.kind === 'flyThrough') kind = 'wall';
      if (!kind) continue;
      for (const spot of secret.spots ?? []) {
        if (spot.at >= startAt && !have.includes(spot.tag)) this.waiting.push({ spot, kind });
      }
    }
  }

  /** Every frame: bring in spots whose time has come, move them, and check the ship. `ship` is null while it's down. */
  update(dt: number, levelTime: number, ship: Point | null): void {
    this.clock += dt;
    const due = this.waiting.filter((w) => levelTime >= w.spot.at);
    this.waiting = this.waiting.filter((w) => levelTime < w.spot.at);
    for (const w of due) this.show(w.spot, w.kind);

    for (const s of [...this.shown]) {
      const speed = s.kind === 'key' ? KEY_SPEED : T.PROP_SCROLL_SPEED;
      s.art.y += speed * dt;
      s.glow.y = s.art.y;
      s.glow.setAlpha(0.55 + 0.3 * Math.sin(this.clock * 4));
      if (s.kind === 'key') s.art.setAngle(Math.sin(this.clock * 3) * 12); // a little wobble, so it catches the eye

      if (ship && this.touching(s, ship)) this.grab(s);
      else if (s.art.y > GAME_H + 160) this.remove(s); // missed it: gone for this go
    }
  }

  private show(spot: SecretSpot, kind: SpotKind): void {
    if (kind === 'key') {
      // A big soft glow that adds light (so it shines even in a dark storm), and the key a bit bigger than a pickup
      const glow = addArt(this.scene, spot.x, START_Y, 'fx-spark-glow').setDepth(19).setBlendMode(Phaser.BlendModes.ADD);
      glow.setScale(glow.scale * 1.8);
      const art = addArt(this.scene, spot.x, START_Y, spot.art ?? 'pickup-spark-key').setDepth(20);
      art.setScale(art.scale * 1.3);
      this.shown.push({ spot, kind, art, glow });
    } else {
      // The wall sits with the scenery (under the robots), with a faint sparkle on its crack
      const art = addArt(this.scene, spot.x, START_Y, spot.art ?? 'prop-rustfall-cracked-wall').setDepth(DEPTH.props + 0.5);
      const glow = addArt(this.scene, spot.x, START_Y, 'fx-spark-glow').setDepth(DEPTH.props + 0.6);
      glow.setScale(glow.scale * 1.6);
      this.shown.push({ spot, kind, art, glow });
    }
    this.onAppear(spot.tag);
  }

  private touching(s: Shown, ship: Point): boolean {
    if (s.kind === 'key') return circlesOverlap(s.art.x, s.art.y, KEY_REACH, ship.x, ship.y, 0);
    return Math.abs(ship.x - s.art.x) < WALL_REACH.x && Math.abs(ship.y - s.art.y) < WALL_REACH.y;
  }

  /** Got it! A key sparkles away; a wall crumbles into bits. */
  private grab(s: Shown): void {
    const { x, y } = s.art;
    this.shown = this.shown.filter((other) => other !== s);
    s.glow.destroy();
    if (s.kind === 'key') {
      this.fx.hitSpark(x, y);
      this.scene.tweens.add({ targets: s.art, scale: s.art.scale * 1.8, alpha: 0, duration: 300, onComplete: () => s.art.destroy() });
    } else {
      this.fx.burst(x, y, 160);
      this.scene.tweens.add({ targets: s.art, scale: s.art.scale * 1.25, alpha: 0, duration: 350, onComplete: () => s.art.destroy() });
    }
    this.onTouch(s.spot.tag, x, y);
  }

  private remove(s: Shown): void {
    this.shown = this.shown.filter((other) => other !== s);
    s.art.destroy();
    s.glow.destroy();
  }
}
