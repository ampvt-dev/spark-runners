/**
 * SCENERY LAYERS: the scrolling background, built from layers.
 *
 * Far things scroll slowly and near things scroll fast. That's parallax,
 * and it's what makes a flat screen feel deep. From far to near:
 *   ground → mid layer → edge props → cloud shadows → weather
 * Some levels also have moving light: sunbeams, lightning, a furnace glow or
 * the northern lights. The layers for each level are listed in each world's
 * scenery file, like src/data/worlds/frostline/scenery.ts.
 * Neon Bazaar added rain (it mixes with any weather) and neon signs that flicker.
 * The Null Citadel added clockwork cogs that turn, and papers fluttering down.
 * The Far Rift added 'static' weather: TV-snow specks and glitchy lines at the edges.
 *
 * In Fast graphics (Settings), the cloud shadows, weather and moving light
 * are left out, so older iPads have less to draw.
 */
import Phaser from 'phaser';
import { FANCY_FX, GAME_W, GAME_H } from '../config/display';
import * as T from '../config/tuning';
import type { Scenery } from '../data/types';
import { addArt, displaySize, tex } from './art';
import { ScrollingLayer } from './ScrollingLayer';
import { makeBeamTexture, makeEdgeGlowTexture, makeGlowTexture, makeSpeckTextures } from './fxTextures';
import { makeBubbleTexture } from './fxTextures';

/** Depths: everything else in the level is drawn relative to these. */
export const DEPTH = { ground: 0, mid: 2, props: 3, clouds: 5, shade: 8, light: 8.5, weather: 45 };

export class SceneryLayers {
  private ground: ScrollingLayer;
  private mid?: ScrollingLayer;
  private props: Phaser.GameObjects.Group;
  private clouds: Phaser.GameObjects.Image[] = [];
  private propIn = { left: 1.2, right: 2.2 };
  private propBag: string[] = [];
  private time = 0;
  private beams: Phaser.GameObjects.Image[] = [];
  private furnaceGlow: Phaser.GameObjects.Image[] = [];
  private aurora: Phaser.GameObjects.Image[] = [];
  private flash?: Phaser.GameObjects.Rectangle;
  private bolt?: Phaser.GameObjects.Graphics;
  private neonOn = new Map<Phaser.GameObjects.Image, boolean>(); // each neon sign's glow, and whether it's lit
  private glitchLines: Phaser.GameObjects.Rectangle[] = []; // the Far Rift's static: lines that blink at the edges

  constructor(
    private scene: Phaser.Scene,
    private s: Scenery,
  ) {
    // 1. Ground: the far layer
    this.ground = new ScrollingLayer(scene, tex(scene, s.ground), displaySize(s.ground)[0]).setDepth(DEPTH.ground);
    if (s.tint) this.ground.setTint(s.tint);

    // 2. Mid layer: see-through ridges or canyon walls
    if (s.mid) {
      this.mid = new ScrollingLayer(scene, tex(scene, s.mid), displaySize(s.mid)[0]).setDepth(DEPTH.mid);
      if (s.tint) this.mid.setTint(s.tint);
    }

    // 3. Props along the edges. Draw all their pictures now (not in the middle of
    //    the level, which could make the game stutter), then fill the screen.
    for (const prop of s.props) tex(scene, prop);
    this.props = scene.add.group();
    for (let y = 60; y < GAME_H; y += 280) {
      this.spawnProp('left', y);
      this.spawnProp('right', y + 140);
    }

    // 4. Cloud shadows
    if (s.clouds && FANCY_FX) {
      for (let i = 0; i < 3; i++) this.clouds.push(this.makeCloud(Phaser.Math.Between(-200, GAME_H)));
    }

    // 5. Shade: a see-through color over the ground, for the time of day
    if (s.shade) scene.add.rectangle(GAME_W / 2, GAME_H / 2, GAME_W, GAME_H, s.shade.color, s.shade.alpha).setDepth(DEPTH.shade);

    // 6. Weather, nearest of all
    if (s.weather && FANCY_FX) this.makeWeather(s.weather);

    // 7. Moving light
    if (s.light && FANCY_FX) this.makeLight(s.light);

    // 8. Drifting bits: falling leaves or rising spores (Verdance)
    if (s.drift && FANCY_FX) this.makeDrift(s.drift);
    // 9. Rain, as near as the weather (Neon Bazaar)
    if (s.rain && FANCY_FX) this.makeRain(s.rain);
  }

  /** Which way things scroll: 1 = down the screen (flying forward), -1 = up (an upside-down level). */
  private get dir(): 1 | -1 {
    return this.s.reverse ? -1 : 1;
  }

  update(dt: number): void {
    this.ground.scroll(T.SCROLL_SPEED * dt * this.dir);
    this.mid?.scroll(T.MID_SCROLL_SPEED * dt * this.dir);
    this.updateProps(dt);
    for (const c of this.clouds) {
      c.y += T.CLOUD_SCROLL_SPEED * dt * this.dir;
      if (this.dir > 0 && c.y > GAME_H + c.displayHeight / 2) this.resetCloud(c, -c.displayHeight / 2);
      if (this.dir < 0 && c.y < -c.displayHeight / 2) this.resetCloud(c, GAME_H + c.displayHeight / 2 + 500);
    }
    this.updateLight(dt);
    this.updateNeon(dt);
    this.updateStatic();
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
    // Warning beacons get a red light that blinks (see updateLight)
    if (prop.texture.key.includes('warning')) {
      makeGlowTexture(this.scene);
      const light = this.scene.add.image(x, y, 'px-glow').setDepth(DEPTH.props + 0.1).setTint(0xff3a3a).setBlendMode(Phaser.BlendModes.ADD);
      this.props.add(light.setScale(0.9).setData('blink', true));
    }
    this.addNeonGlow(prop, x, y);
    this.addCogSpin(prop);
  }

  private updateProps(dt: number): void {
    for (const side of ['left', 'right'] as const) {
      this.propIn[side] -= dt;
      if (this.propIn[side] <= 0) {
        this.propIn[side] = Phaser.Math.FloatBetween(...T.PROP_EVERY);
        this.spawnProp(side, this.dir > 0 ? -120 : GAME_H + 120); // upside-down: new props come in at the bottom
      }
    }
    for (const prop of this.props.getChildren() as Phaser.GameObjects.Image[]) {
      prop.y += T.PROP_SCROLL_SPEED * dt * this.dir;
      const spin = prop.getData('spin') as number | undefined; // a clockwork cog (Null Citadel)
      if (spin) prop.angle += spin * dt;
      if (prop.y > GAME_H + 140 || prop.y < -140) prop.destroy();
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
    if (kind === 'bubbles') return this.makeBubbles();
    if (kind === 'static') return this.makeStatic();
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
          tint: 0xc8d4e0, // cold grey rain and grit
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
          tint: 0x8a8f96,
        })
        .setDepth(DEPTH.shade);
    } else if (kind === 'snow') {
      // Snow: soft flakes drifting down, a little slower than the ground scrolls
      scene.add
        .particles(0, 0, 'px-dust', {
          ...area,
          speedY: { min: 110, max: 210 },
          speedX: { min: -35, max: 35 },
          scale: { min: 0.3, max: 0.9 },
          alpha: { min: 0.35, max: 0.8 },
          lifespan: 10000,
          frequency: 110,
          tint: 0xf4f8ff,
        })
        .setDepth(DEPTH.weather);
    } else if (kind === 'blizzard') {
      // Blizzard: lots of snow blowing sideways, fast
      scene.add
        .particles(0, 0, 'px-dust', {
          x: { min: 0, max: GAME_W + 500 },
          y: -20,
          speedY: { min: 480, max: 700 },
          speedX: { min: -420, max: -260 },
          scale: { min: 0.35, max: 1 },
          alpha: { min: 0.3, max: 0.7 },
          lifespan: 2600,
          frequency: 24,
          tint: 0xf4f8ff,
        })
        .setDepth(DEPTH.weather);
      // Big soft white gusts rolling past, under the robots so they stay easy to see
      scene.add
        .particles(0, 0, 'px-dust', {
          x: { min: 0, max: GAME_W + 300 },
          y: -80,
          speedY: { min: 280, max: 400 },
          speedX: { min: -260, max: -160 },
          scale: { min: 10, max: 18 },
          alpha: { start: 0.1, end: 0 },
          lifespan: 4000,
          frequency: 320,
          tint: 0xe8f0ff,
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

  // --- Moving light ----------------------------------------------------------------

  private makeLight(kind: NonNullable<Scenery['light']>): void {
    const scene = this.scene;
    if (kind === 'sunbeams') {
      // Crawler Canyon: warm beams of sunlight slanting down between the cliffs
      makeBeamTexture(scene);
      for (let i = 0; i < 4; i++) {
        const beam = scene.add.image((i + 0.5) * (GAME_W / 4), GAME_H / 2, 'px-beam').setDepth(DEPTH.light);
        beam.setBlendMode(Phaser.BlendModes.ADD).setTint(this.s.lightColor ?? 0xffd9a0).setAngle(-24);
        beam.setScale(Phaser.Math.FloatBetween(1.6, 3.2), (GAME_H * 1.4) / 8);
        beam.setData({ speed: Phaser.Math.FloatBetween(6, 14), phase: Math.random() * Math.PI * 2 });
        this.beams.push(beam);
      }
    } else if (kind === 'lightning') {
      // Scrap Storm: now and then the sky flashes and a bolt cracks down at the edge
      this.flash = scene.add.rectangle(GAME_W / 2, GAME_H / 2, GAME_W, GAME_H, 0xdfe8ff, 0).setDepth(DEPTH.weather - 1);
      this.bolt = scene.add.graphics().setDepth(DEPTH.light).setBlendMode(Phaser.BlendModes.ADD);
      this.nextLightning();
    } else if (kind === 'aurora') {
      // The northern lights: soft green and purple ribbons waving across the sky,
      // up near the top, where they don't hide the robots
      makeBeamTexture(scene);
      const colors = this.s.lightColor ? [this.s.lightColor, 0x9a7cff, this.s.lightColor] : [0x5cffb0, 0x9a7cff, 0x6cf0ff];
      colors.forEach((color, i) => {
        const band = scene.add.image(GAME_W / 2, 90 + i * 85, 'px-beam').setDepth(DEPTH.light);
        band.setBlendMode(Phaser.BlendModes.ADD).setTint(color).setAngle(90);
        band.setScale(1.6 + i * 0.4, (GAME_W * 1.6) / 8);
        band.setData({ y: band.y, phase: i * 2.1 });
        this.aurora.push(band);
      });
    } else {
      // Scrapjaw's Den: the molten metal along the sides glows and throbs
      makeEdgeGlowTexture(scene);
      for (const side of [0, 1]) {
        const glow = scene.add.image(side === 0 ? 0 : GAME_W, GAME_H / 2, 'px-edge-glow').setOrigin(0, 0.5).setDepth(DEPTH.light);
        glow.setBlendMode(Phaser.BlendModes.ADD).setTint(this.s.lightColor ?? 0xff6a20).setScale(1.8, GAME_H / 8);
        if (side === 1) glow.setFlipX(true).setOrigin(1, 0.5);
        this.furnaceGlow.push(glow);
      }
    }
  }

  private updateLight(dt: number): void {
    this.time += dt;
    const t = this.time;
    for (const beam of this.beams) {
      beam.x += beam.getData('speed') * dt;
      if (beam.x > GAME_W + 250) beam.x = -250;
      beam.setAlpha(0.11 + 0.06 * Math.sin(t * 0.6 + beam.getData('phase')));
    }
    for (const glow of this.furnaceGlow) glow.setAlpha(0.2 + 0.08 * Math.sin(t * 2.1) + 0.04 * Math.sin(t * 5.3));
    // The aurora ribbons sway, tilt and slowly brighten and fade
    for (const band of this.aurora) {
      const p = band.getData('phase');
      band.setAngle(90 + 5 * Math.sin(t * 0.35 + p));
      band.y = band.getData('y') + 18 * Math.sin(t * 0.25 + p);
      band.setAlpha(0.1 + 0.07 * Math.sin(t * 0.5 + p));
    }
    // Warning beacons blink on and off
    const on = Math.sin(t * 6) > 0;
    for (const prop of this.props.getChildren() as Phaser.GameObjects.Image[]) {
      if (prop.getData('blink')) prop.setAlpha(on ? 0.9 : 0.1);
    }
  }

  /** Waits 4 to 9 seconds, then strikes. Uses the scene's clock, so it waits while the game is paused. */
  private nextLightning(): void {
    this.scene.time.delayedCall(Phaser.Math.Between(4000, 9000), () => {
      this.strike();
      this.nextLightning();
    });
  }

  private strike(): void {
    const bolt = this.bolt!;
    // The bolt comes down near one edge, so it never hides the robots in the middle
    const left = Math.random() < 0.5;
    let x = left ? Phaser.Math.Between(40, 190) : Phaser.Math.Between(GAME_W - 190, GAME_W - 40);
    const bottom = Phaser.Math.Between(350, 650);
    const pts: Phaser.Math.Vector2[] = [];
    for (let y = -20; y < bottom; y += Phaser.Math.Between(30, 60)) {
      pts.push(new Phaser.Math.Vector2(x, y));
      x += Phaser.Math.Between(-40, 40);
    }
    // One little branch splitting off
    const from = pts[Math.floor(pts.length / 2)];
    const branch = [from, new Phaser.Math.Vector2(from.x + (left ? 50 : -50), from.y + 50), new Phaser.Math.Vector2(from.x + (left ? 70 : -70), from.y + 110)];

    bolt.clear().setAlpha(1);
    for (const line of [pts, branch]) {
      bolt.lineStyle(14, 0x8fd8ff, 0.35).strokePoints(line, false);
      bolt.lineStyle(4, 0xffffff, 1).strokePoints(line, false);
    }
    this.scene.tweens.add({ targets: bolt, alpha: 0, delay: 80, duration: 350 });
    // One gentle flash of the whole sky (not a strobe: kinder on the eyes)
    this.scene.tweens.add({ targets: this.flash, fillAlpha: { from: 0.18, to: 0 }, duration: 450 });
  }

  // --- Drifting bits (Verdance) ------------------------------------------------------

  /**
   * Leaves: green leaves twirling down through the jungle air.
   * Spores: little glowing dots floating UP from the glowing mushrooms.
   * Both are slow and see-through, so they never look like robot bullets.
   */
  private makeDrift(kind: NonNullable<Scenery['drift']>): void {
    const scene = this.scene;
    makeSpeckTextures(scene);
    if (kind === 'papers') {
      this.makePapers();
      return;
    }
    if (kind === 'leaves') {
      // A tiny leaf picture, made once: a pointy oval with a light middle vein
      if (!scene.textures.exists('px-leaf')) {
        const g = scene.make.graphics({}, false);
        g.fillStyle(0xffffff).fillEllipse(10, 5, 20, 9);
        g.fillStyle(0xdddddd).fillRect(2, 4, 16, 1);
        g.generateTexture('px-leaf', 20, 10);
        g.destroy();
      }
      scene.add
        .particles(0, 0, 'px-leaf', {
          x: { min: -40, max: GAME_W + 120 },
          y: -20,
          speedY: { min: 90, max: 170 },
          speedX: { min: -70, max: 10 },
          rotate: { start: 0, end: 360 },
          scale: { min: 0.6, max: 1.2 },
          alpha: { min: 0.45, max: 0.8 },
          lifespan: 11000,
          frequency: 260,
          tint: [0x7ccf5a, 0x9be06a, 0x5aa848, 0xc8e070],
        })
        .setDepth(DEPTH.weather);
    } else {
      scene.add
        .particles(0, 0, 'px-ember', {
          x: { min: 0, max: GAME_W },
          y: GAME_H + 10,
          speedY: { min: -70, max: -25 },
          speedX: { min: -20, max: 20 },
          scale: { start: 0.9, end: 0.2 },
          alpha: { start: 0.7, end: 0 },
          lifespan: { min: 5000, max: 9000 },
          frequency: 180,
          tint: [0x9affc0, 0x6ce8ff, 0xd8ff8a],
          blendMode: 'ADD',
        })
        .setDepth(DEPTH.weather);
    }
  }

  /**
   * Papers: sheets of paper fluttering down from Emperor Null's filing cabinets
   * (Null Citadel). Pale and see-through, and square, so they never look like bullets.
   */
  private makePapers(): void {
    const scene = this.scene;
    // A tiny sheet of paper, made once: a white rectangle with three grey lines of writing
    if (!scene.textures.exists('px-paper')) {
      const g = scene.make.graphics({}, false);
      g.fillStyle(0xffffff).fillRect(0, 0, 14, 18);
      g.fillStyle(0xbbbbcc);
      for (const y of [4, 8, 12]) g.fillRect(2, y, 10, 1);
      g.generateTexture('px-paper', 14, 18);
      g.destroy();
    }
    scene.add
      .particles(0, 0, 'px-paper', {
        x: { min: -40, max: GAME_W + 40 },
        y: -24,
        speedY: { min: 60, max: 120 },
        speedX: { min: -40, max: 40 },
        rotate: { start: 0, end: 540 },
        scale: { min: 0.7, max: 1.2 },
        alpha: { min: 0.35, max: 0.6 },
        lifespan: 14000,
        frequency: 520,
        tint: [0xffffff, 0xeee8ff, 0xf6f0e0],
      })
      .setDepth(DEPTH.weather);
  }

  // --- Clockwork cogs (Null Citadel) ----------------------------------------------------

  /** A prop with 'cog' in its name slowly turns, when the level's scenery has `cogs` (degrees a second). */
  private addCogSpin(prop: Phaser.GameObjects.Image): void {
    if (!this.s.cogs || !prop.texture.key.includes('cog')) return;
    const direction = Math.random() < 0.5 ? -1 : 1; // neighbouring cogs turn different ways
    prop.setData('spin', this.s.cogs * direction);
  }

  // --- Underwater bubbles (Coral Deep) ------------------------------------------------

  /**
   * Bubbles wobbling up from the sea floor. They float UNDER the robots and
   * bullets, so they never get in the way, and they're white rings (never pink,
   * because pink means a robot's bullet).
   */
  private makeBubbles(): void {
    const scene = this.scene;
    makeBubbleTexture(scene);
    // Lots of tiny bubbles
    scene.add
      .particles(0, 0, 'px-bubble', {
        x: { min: 0, max: GAME_W },
        y: GAME_H + 20,
        speedY: { min: -150, max: -60 },
        speedX: { min: -18, max: 18 },
        scale: { min: 0.4, max: 1.1 },
        alpha: { start: 0.55, end: 0.1 },
        lifespan: { min: 6000, max: 11000 },
        frequency: 90,
      })
      .setDepth(DEPTH.light);
    // Now and then a big wobbly bubble, near the edges
    for (const [min, max] of [[10, 170], [GAME_W - 170, GAME_W - 10]]) {
      scene.add
        .particles(0, 0, 'px-bubble', {
          x: { min, max },
          y: GAME_H + 30,
          speedY: { min: -110, max: -70 },
          speedX: { min: -10, max: 10 },
          scale: { min: 1.6, max: 2.6 },
          alpha: { start: 0.45, end: 0.05 },
          lifespan: 12000,
          frequency: 900,
        })
        .setDepth(DEPTH.light);
    }
  }

  // --- Static (the Far Rift) ---------------------------------------------------------

  /**
   * TV-snow: tiny white specks blinking on and off, thick at the edges and
   * faint in the middle lane, plus a few glitchy lines that flash at the
   * edges. All UNDER the robots and bullets, and never pink.
   */
  private makeStatic(): void {
    const scene = this.scene;
    makeSpeckTextures(scene);
    const speck = { speedY: 0, scale: { min: 0.25, max: 0.6 }, lifespan: { min: 80, max: 260 }, tint: [0xffffff, 0xd8ccff] };
    // Thick at both edges...
    for (const [min, max] of [[0, 190], [GAME_W - 190, GAME_W]]) {
      scene.add
        .particles(0, 0, 'px-dust', { ...speck, x: { min, max }, y: { min: 0, max: GAME_H }, alpha: { min: 0.25, max: 0.6 }, frequency: 12, quantity: 2 })
        .setDepth(DEPTH.light);
    }
    // ...and faint over the middle, so it stays calm and easy to read
    scene.add
      .particles(0, 0, 'px-dust', { ...speck, x: { min: 0, max: GAME_W }, y: { min: 0, max: GAME_H }, alpha: { min: 0.08, max: 0.18 }, frequency: 40 })
      .setDepth(DEPTH.light);
    // Glitchy lines: thin bars that flash at the edges now and then (see updateStatic)
    for (let i = 0; i < 4; i++) {
      const left = i % 2 === 0;
      const bar = scene.add.rectangle(left ? 90 : GAME_W - 90, 0, 180, 3, 0xe8e0ff, 0).setDepth(DEPTH.light);
      this.glitchLines.push(bar);
    }
  }

  /** Each glitchy line blinks on for a moment at a random height, now and then. */
  private updateStatic(): void {
    for (const bar of this.glitchLines) {
      if (bar.fillAlpha > 0) {
        bar.setFillStyle(0xe8e0ff, Math.max(0, bar.fillAlpha - 0.05)); // fading out
      } else if (Math.random() < 0.01) {
        bar.setPosition(bar.x, Phaser.Math.Between(0, GAME_H)).setSize(Phaser.Math.Between(80, 180), Phaser.Math.Between(2, 5));
        bar.setFillStyle(0xe8e0ff, 0.45);
      }
    }
  }

  // --- Rain and neon (Neon Bazaar) ---------------------------------------------------

  /** A neon sign prop (one with 'sign' in its name) gets a soft glow in one of the level's neon colors. */
  private addNeonGlow(prop: Phaser.GameObjects.Image, x: number, y: number): void {
    if (!this.s.neon || !FANCY_FX || !prop.texture.key.includes('sign')) return;
    makeGlowTexture(this.scene);
    const color = Phaser.Utils.Array.GetRandom(this.s.neon) as number;
    const glow = this.scene.add.image(x, y, 'px-glow').setDepth(DEPTH.props - 0.1).setTint(color).setBlendMode(Phaser.BlendModes.ADD);
    glow.setScale(2.2).setData({ sign: prop, wait: Phaser.Math.FloatBetween(1, 6) });
    this.props.add(glow);
    this.neonOn.set(glow, true); // updateNeon makes it hum and flicker
  }

  /** Rain: thin streaks falling fast and a little slanted. More `amount`, more streaks. */
  private makeRain(amount: number): void {
    makeSpeckTextures(this.scene);
    this.scene.add
      .particles(0, 0, 'px-streak', {
        x: { min: -60, max: GAME_W + 140 },
        y: -30,
        speedY: { min: 900, max: 1150 },
        speedX: { min: -140, max: -90 },
        rotate: 7,
        scale: { min: 0.5, max: 1 },
        alpha: { min: 0.14, max: 0.32 },
        lifespan: 1300,
        frequency: Math.round(45 / Math.max(0.2, amount)),
        tint: 0xbcd0ff, // cool blue-white, so it never looks like a robot's pink shot
      })
      .setDepth(DEPTH.weather);
  }

  /**
   * Neon signs hum softly, and every few seconds one flickers off and on,
   * like an old sign with a loose wire. Its tubes go dark while its glow is off.
   */
  private updateNeon(dt: number): void {
    for (const [glow, wasOn] of this.neonOn) {
      if (!glow.active) {
        this.neonOn.delete(glow); // scrolled off the screen
        continue;
      }
      let wait = glow.getData('wait') - dt;
      if (wait < -0.4) wait = Phaser.Math.FloatBetween(2, 7); // the flicker is over: wait for the next one
      glow.setData('wait', wait);
      const on = wait >= 0 || Math.sin(this.time * 47 + glow.y) < 0;
      glow.setAlpha(on ? 0.5 + 0.08 * Math.sin(this.time * 9 + glow.x) : 0.06);
      if (on === wasOn) continue;
      this.neonOn.set(glow, on);
      const sign = glow.getData('sign') as Phaser.GameObjects.Image;
      if (!sign.active) continue;
      if (!on) sign.setTint(0x6a6a88);
      else if (this.s.propTint) sign.setTint(this.s.propTint);
      else sign.clearTint();
    }
  }
}
