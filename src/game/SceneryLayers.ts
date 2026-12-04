/**
 * SCENERY LAYERS: the scrolling background, built from layers.
 *
 * Far things scroll slowly and near things scroll fast. That's parallax,
 * and it's what makes a flat screen feel deep. From far to near:
 *   ground → mid layer → edge props → cloud shadows → weather
 * The list of layers for each level is in src/data/scenery.ts.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H } from '../config/display';
import * as T from '../config/tuning';
import type { Scenery } from '../data/types';
import { addArt, displaySize, tex } from './art';

/** Depths: everything else in the level is drawn relative to these. */
export const DEPTH = { ground: 0, mid: 2, props: 3, clouds: 5, shade: 8, weather: 45 };

export class SceneryLayers {
  private ground: Phaser.GameObjects.TileSprite;
  private groundScale: number;
  private mid?: Phaser.GameObjects.TileSprite;
  private midScale = 1;
  private props: Phaser.GameObjects.Group;
  private clouds: Phaser.GameObjects.Image[] = [];
  private propIn = { left: 1.2, right: 2.2 };
  private propBag: string[] = [];

  constructor(
    private scene: Phaser.Scene,
    private s: Scenery,
  ) {
    // 1. Ground: the far layer
    const key = tex(scene, s.ground);
    this.groundScale = displaySize(s.ground)[0] / scene.textures.get(key).getSourceImage().width;
    this.ground = scene.add.tileSprite(GAME_W / 2, GAME_H / 2, GAME_W, GAME_H, key).setTileScale(this.groundScale).setDepth(DEPTH.ground);
    if (s.tint) this.ground.setTint(s.tint);

    // 2. Mid layer: see-through ridges or canyon walls
    if (s.mid) {
      const midKey = tex(scene, s.mid);
      this.midScale = displaySize(s.mid)[0] / scene.textures.get(midKey).getSourceImage().width;
      this.mid = scene.add.tileSprite(GAME_W / 2, GAME_H / 2, GAME_W, GAME_H, midKey).setTileScale(this.midScale).setDepth(DEPTH.mid);
      if (s.tint) this.mid.setTint(s.tint);
    }

    // 3. Props along the edges. Fill the screen straight away, so the first view isn't empty.
    this.props = scene.add.group();
    for (let y = 60; y < GAME_H; y += 280) {
      this.spawnProp('left', y);
      this.spawnProp('right', y + 140);
    }

    // 4. Cloud shadows
    if (s.clouds) {
      for (let i = 0; i < 3; i++) this.clouds.push(this.makeCloud(Phaser.Math.Between(-200, GAME_H)));
    }

    // 5. Shade: a see-through color over the ground, for the time of day
    if (s.shade) scene.add.rectangle(GAME_W / 2, GAME_H / 2, GAME_W, GAME_H, s.shade.color, s.shade.alpha).setDepth(DEPTH.shade);

    // 6. Weather, nearest of all
    if (s.weather) this.makeWeather(s.weather);
  }

  update(dt: number): void {
    this.ground.tilePositionY -= (T.SCROLL_SPEED * dt) / this.groundScale;
    if (this.mid) this.mid.tilePositionY -= (T.MID_SCROLL_SPEED * dt) / this.midScale;
    this.updateProps(dt);
    for (const c of this.clouds) {
      c.y += T.CLOUD_SCROLL_SPEED * dt;
      if (c.y > GAME_H + c.displayHeight / 2) this.resetCloud(c, -c.displayHeight / 2);
    }
  }

  // --- Props ---------------------------------------------------------------------

  /** Next prop from a shuffled "bag", so the same one doesn't repeat over and over. */
  private nextPropKey(): string {
    if (this.propBag.length === 0) this.propBag = Phaser.Utils.Array.Shuffle([...this.s.props]);
    return this.propBag.pop()!;
  }

  private spawnProp(side: 'left' | 'right', y: number): void {
    const x = side === 'left' ? Phaser.Math.Between(10, 60) : Phaser.Math.Between(GAME_W - 60, GAME_W - 10);
    const prop = addArt(this.scene, x, y, this.nextPropKey()).setDepth(DEPTH.props);
    prop.setScale(prop.scale * Phaser.Math.FloatBetween(0.85, 1.1)).setAngle(Phaser.Math.Between(-12, 12));
    if (this.s.propTint) prop.setTint(this.s.propTint);
    this.props.add(prop);
  }

  private updateProps(dt: number): void {
    for (const side of ['left', 'right'] as const) {
      this.propIn[side] -= dt;
      if (this.propIn[side] <= 0) {
        this.propIn[side] = Phaser.Math.FloatBetween(...T.PROP_EVERY);
        this.spawnProp(side, -120);
      }
    }
    for (const prop of this.props.getChildren() as Phaser.GameObjects.Image[]) {
      prop.y += T.PROP_SCROLL_SPEED * dt;
      if (prop.y > GAME_H + 140) prop.destroy();
    }
  }

  // --- Clouds ----------------------------------------------------------------------

  private makeCloud(y: number): Phaser.GameObjects.Image {
    const c = addArt(this.scene, 0, y, 'fx-cloud').setDepth(DEPTH.clouds).setTintFill(0x000000);
    this.resetCloud(c, y);
    return c;
  }

  private resetCloud(c: Phaser.GameObjects.Image, y: number): void {
    const base = displaySize('fx-cloud')[0] / c.width;
    c.setPosition(Phaser.Math.Between(60, GAME_W - 60), y - Phaser.Math.Between(0, 500));
    c.setScale(base * Phaser.Math.FloatBetween(0.8, 1.5), base * Phaser.Math.FloatBetween(0.6, 1.1));
    c.setAlpha((this.s.clouds ?? 0) * Phaser.Math.FloatBetween(0.7, 1.2));
  }

  // --- Weather ---------------------------------------------------------------------

  private makeWeather(kind: NonNullable<Scenery['weather']>): void {
    const scene = this.scene;
    makeSpeckTextures(scene);
    const area = { x: { min: -40, max: GAME_W + 40 }, y: -20 };
    if (kind === 'dust') {
      scene.add
        .particles(0, 0, 'px-dust', {
          ...area,
          speedY: { min: 160, max: 260 },
          speedX: { min: -30, max: 10 },
          scale: { min: 0.4, max: 1 },
          alpha: { min: 0.15, max: 0.4 },
          lifespan: 6000,
          frequency: 140,
          tint: 0xffe6c8,
        })
        .setDepth(DEPTH.weather);
    } else if (kind === 'storm') {
      scene.add
        .particles(0, 0, 'px-streak', {
          x: { min: -100, max: GAME_W + 300 },
          y: -30,
          speedY: { min: 700, max: 950 },
          speedX: { min: -380, max: -260 },
          rotate: -20,
          scale: { min: 0.6, max: 1.3 },
          alpha: { min: 0.2, max: 0.45 },
          lifespan: 2000,
          frequency: 28,
          tint: 0xffc890,
        })
        .setDepth(DEPTH.weather);
      // Big soft gusts of sand drifting by
      scene.add
        .particles(0, 0, 'px-dust', {
          x: { min: 0, max: GAME_W + 200 },
          y: -60,
          speedY: { min: 300, max: 420 },
          speedX: { min: -200, max: -120 },
          scale: { min: 8, max: 16 },
          alpha: { start: 0.08, end: 0 },
          lifespan: 4000,
          frequency: 400,
          tint: 0xd8884a,
        })
        .setDepth(DEPTH.shade);
    } else {
      // Embers: glowing sparks floating up from Scrapjaw's furnaces
      scene.add
        .particles(0, 0, 'px-ember', {
          x: { min: 0, max: GAME_W },
          y: GAME_H + 10,
          speedY: { min: -120, max: -40 },
          speedX: { min: -30, max: 30 },
          scale: { start: 1, end: 0.3 },
          alpha: { start: 0.9, end: 0 },
          lifespan: { min: 3000, max: 6000 },
          frequency: 120,
          tint: [0xffb347, 0xff7a3a, 0xffd277],
          blendMode: 'ADD',
        })
        .setDepth(DEPTH.weather);
    }
  }
}

/** Tiny dots and streaks for weather, drawn once by code. */
function makeSpeckTextures(scene: Phaser.Scene): void {
  if (scene.textures.exists('px-dust')) return;
  const g = scene.make.graphics({}, false);
  g.fillStyle(0xffffff, 1).fillCircle(4, 4, 4);
  g.generateTexture('px-dust', 8, 8);
  g.clear().fillStyle(0xffffff, 1).fillRoundedRect(0, 0, 3, 26, 1.5);
  g.generateTexture('px-streak', 3, 26);
  g.clear().fillStyle(0xffffff, 0.35).fillCircle(6, 6, 6).fillStyle(0xffffff, 1).fillCircle(6, 6, 3);
  g.generateTexture('px-ember', 12, 12);
  g.destroy();
}
