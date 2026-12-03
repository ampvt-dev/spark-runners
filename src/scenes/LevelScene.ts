/**
 * LEVEL: where the flying and shooting happens.
 *
 * M1 version: endless Null Drones over scrolling Rustfall. In M2 this reads
 * a level timeline (waves at set times) instead of spawning at random.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, setupCamera, safeInsets } from '../config/display';
import * as T from '../config/tuning';
import { getEnemy, getHull, getNoseCannon } from '../data/registry';
import type { Enemy } from '../data/types';
import { addArt, displaySize, tex } from '../game/art';
import { playSound } from '../game/audio';
import { Effects } from '../game/fx';
import { BulletPool } from '../game/objects/Bullet';
import { Player } from '../game/objects/Player';
import { Robot } from '../game/objects/Robot';
import { circlesOverlap, dragTarget } from '../systems/motion';
import { addText, roundButton } from '../ui/widgets';

const RUSTFALL_PROPS = ['tires', 'gear', 'wreck', 'tower', 'pipes', 'rock'].map((p) => `prop-rustfall-${p}`);

export class LevelScene extends Phaser.Scene {
  private player!: Player;
  private playerBullets!: BulletPool;
  private enemyBullets!: BulletPool;
  private robots!: Phaser.GameObjects.Group;
  private props!: Phaser.GameObjects.Group;
  private fx!: Effects;
  private ground!: Phaser.GameObjects.TileSprite;
  private groundScale = 1;
  private scrappedText!: Phaser.GameObjects.Text;
  private fpsText!: Phaser.GameObjects.Text;
  private keys?: Record<'up' | 'down' | 'left' | 'right' | 'w' | 'a' | 's' | 'd', Phaser.Input.Keyboard.Key>;

  private dragPointerId: number | null = null;
  private lastPointer = { x: 0, y: 0 };
  private elapsed = 0;
  private spawnIn = 1.2;
  private propIn = { left: 0, right: 0 };
  private propBag: string[] = [];
  private scrapped = 0;
  private fpsTimer = 0;

  constructor() {
    super('Level');
  }

  create(): void {
    setupCamera(this);
    this.dragPointerId = null;
    this.elapsed = 0;
    this.spawnIn = 1.2;
    this.propIn = { left: 1.2, right: 2.2 };
    this.propBag = [];
    this.scrapped = 0;

    this.createBackground();

    this.playerBullets = new BulletPool(this, 'shot-player-dash', 6, 140, 15);
    this.enemyBullets = new BulletPool(this, 'shot-enemy-disc', 8, 240, 50);
    this.robots = this.add.group({ classType: Robot, maxSize: 40 });
    this.fx = new Effects(this);

    const weapon = getNoseCannon('nose.rivet-blaster').levels[0];
    this.player = new Player(this, T.SHIP_START.x, T.SHIP_START.y, getHull('hull.scrapper'), weapon, this.playerBullets);

    this.createHud();
    this.createInput();

    // iPad rule: if the app goes to the background, pause the game.
    this.game.events.on(Phaser.Core.Events.HIDDEN, this.pauseGame, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.game.events.off(Phaser.Core.Events.HIDDEN, this.pauseGame, this);
    });
    this.events.on(Phaser.Scenes.Events.RESUME, () => (this.dragPointerId = null));
  }

  // --- Setup ------------------------------------------------------------------

  private createBackground(): void {
    const key = tex(this, 'bg-rustfall-far');
    const [w] = displaySize('bg-rustfall-far');
    this.groundScale = w / this.textures.get(key).getSourceImage().width;
    this.ground = this.add.tileSprite(GAME_W / 2, GAME_H / 2, GAME_W, GAME_H, key).setTileScale(this.groundScale).setDepth(0);
    this.props = this.add.group();
    // Fill the edges with scenery straight away, so the first screen isn't empty
    for (let y = 60; y < GAME_H; y += 280) {
      this.spawnProp('left', y);
      this.spawnProp('right', y + 140);
    }
  }

  private createHud(): void {
    const inset = safeInsets(this.game);
    roundButton(this, GAME_W - 66 - inset.right, 66 + inset.top, 'icon-btn-pause', () => this.pauseGame());
    this.scrappedText = addText(this, 24 + inset.left, 40 + inset.top, 'Scrapped: 0', 28).setOrigin(0, 0.5).setDepth(100);
    this.fpsText = addText(this, 24 + inset.left, 76 + inset.top, '', 20, '#E8DCCB').setOrigin(0, 0.5).setDepth(100);
  }

  private createInput(): void {
    // Drag anywhere (except on a button) to fly. The ship follows the
    // finger's MOVEMENT, not its position, so the finger never covers it.
    this.input.on('pointerdown', (p: Phaser.Input.Pointer, over: Phaser.GameObjects.GameObject[]) => {
      if (over.length > 0 || this.dragPointerId !== null) return;
      this.dragPointerId = p.id;
      this.lastPointer = this.cameras.main.getWorldPoint(p.x, p.y);
    });
    this.input.on('pointermove', (p: Phaser.Input.Pointer) => {
      if (p.id !== this.dragPointerId) return;
      const now = this.cameras.main.getWorldPoint(p.x, p.y);
      const dx = now.x - this.lastPointer.x;
      const dy = now.y - this.lastPointer.y;
      this.player.target = dragTarget(this.player.target, dx, dy, T.DRAG_SENSITIVITY, T.SHIP_BOUNDS);
      this.lastPointer = now;
    });
    const release = (p: Phaser.Input.Pointer) => {
      if (p.id === this.dragPointerId) this.dragPointerId = null;
    };
    this.input.on('pointerup', release);
    this.input.on('pointerupoutside', release);

    // Keyboard, for testing on a computer: arrows or WASD, P / Esc to pause
    const kb = this.input.keyboard;
    if (kb) {
      this.keys = kb.addKeys('up,down,left,right,w,a,s,d') as typeof this.keys;
      kb.on('keydown-P', () => this.pauseGame());
      kb.on('keydown-ESC', () => this.pauseGame());
    }
  }

  // --- Every frame --------------------------------------------------------------

  update(_time: number, deltaMs: number): void {
    const dt = Math.min(deltaMs / 1000, 1 / 20); // a hiccup never teleports anything
    this.elapsed += dt;

    this.ground.tilePositionY -= (T.SCROLL_SPEED * dt) / this.groundScale;
    this.updateProps(dt);
    this.updateKeyboard(dt);
    this.player.update(dt);
    this.updateSpawner(dt);

    this.playerBullets.step(dt);
    this.enemyBullets.step(dt);
    for (const robot of this.liveRobots()) {
      if (!robot.step(dt, this.player, this.enemyBullets)) robot.remove();
    }

    this.checkHits();
    this.updateFps(dt);
  }

  private updateKeyboard(dt: number): void {
    if (!this.keys) return;
    const k = this.keys;
    const dx = (k.right.isDown || k.d.isDown ? 1 : 0) - (k.left.isDown || k.a.isDown ? 1 : 0);
    const dy = (k.down.isDown || k.s.isDown ? 1 : 0) - (k.up.isDown || k.w.isDown ? 1 : 0);
    if (dx || dy) {
      const step = T.KEYBOARD_SPEED * dt;
      this.player.target = dragTarget(this.player.target, dx * step, dy * step, 1, T.SHIP_BOUNDS);
    }
  }

  private updateSpawner(dt: number): void {
    this.spawnIn -= dt;
    if (this.spawnIn > 0) return;
    // Waves come a little faster the longer you survive
    this.spawnIn = Math.max(0.7, T.SPAWN_EVERY - this.elapsed * 0.01);
    const drone = getEnemy('rustfall-drone');
    if (Math.random() < T.SPAWN_LINE_CHANCE) {
      const x = Phaser.Math.Between(200, GAME_W - 200);
      for (let i = -1; i <= 1; i++) this.spawnRobot(drone, x + i * 110, -60 - Math.abs(i) * 50);
    } else {
      this.spawnRobot(drone, Phaser.Math.Between(110, GAME_W - 110), -60);
    }
  }

  private spawnRobot(kind: Enemy, x: number, y: number): void {
    const robot = this.robots.get(x, y, tex(this, kind.sprite)) as Robot | null;
    robot?.setDepth(10).spawn(kind, x, y);
  }

  private liveRobots(): Robot[] {
    return this.robots.getMatching('active', true) as Robot[];
  }

  private checkHits(): void {
    const robots = this.liveRobots();
    const p = this.player;

    // Our bullets vs robots
    for (const b of this.playerBullets.live()) {
      for (const r of robots) {
        if (!r.active || !circlesOverlap(b.x, b.y, b.radius, r.x, r.y, r.kind.hitRadius)) continue;
        b.kill();
        this.fx.hitSpark(b.x, b.y - 6);
        if (r.hit(b.damage)) this.scrapRobot(r);
        else playSound(this, 'sfx-hit');
        break;
      }
    }

    // Robot bullets vs us
    for (const b of this.enemyBullets.live()) {
      if (circlesOverlap(b.x, b.y, b.radius, p.x, p.y, p.hull.hitRadius)) {
        b.kill();
        p.hurt();
      }
    }

    // Robots crashing into us
    for (const r of robots) {
      if (r.active && circlesOverlap(r.x, r.y, r.kind.hitRadius, p.x, p.y, p.hull.hitRadius)) {
        this.scrapRobot(r);
        p.hurt();
      }
    }
  }

  /** A robot is destroyed: pop, bolts everywhere, +1 on the counter. */
  private scrapRobot(r: Robot): void {
    this.fx.burst(r.x, r.y, displaySize(r.kind.sprite)[0]);
    playSound(this, 'sfx-explode');
    r.remove();
    this.scrapped++;
    this.scrappedText.setText(`Scrapped: ${this.scrapped}`);
  }

  // --- Scenery --------------------------------------------------------------------

  /** Next prop from a shuffled "bag", so the same one doesn't repeat over and over. */
  private nextPropKey(): string {
    if (this.propBag.length === 0) this.propBag = Phaser.Utils.Array.Shuffle([...RUSTFALL_PROPS]);
    return this.propBag.pop()!;
  }

  private spawnProp(side: 'left' | 'right', y: number): void {
    const x = side === 'left' ? Phaser.Math.Between(10, 60) : Phaser.Math.Between(GAME_W - 60, GAME_W - 10);
    const prop = addArt(this, x, y, this.nextPropKey()).setDepth(1);
    prop.setScale(prop.scale * Phaser.Math.FloatBetween(0.85, 1.1));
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

  private updateFps(dt: number): void {
    this.fpsTimer -= dt;
    if (this.fpsTimer > 0) return;
    this.fpsTimer = 0.5;
    this.fpsText.setText(`${Math.round(this.game.loop.actualFps)} fps`);
  }

  // --- Pause ----------------------------------------------------------------------

  pauseGame(): void {
    if (!this.scene.isActive()) return;
    this.scene.pause();
    this.scene.launch('Pause');
  }
}
