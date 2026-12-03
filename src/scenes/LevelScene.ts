/**
 * LEVEL: where the flying and shooting happens.
 *
 * The level's timeline (src/data/levels.ts) sends formation waves at set
 * times, with random flyers in between. Robots drop scrap and power-ups.
 * Pass a checkpoint and you'll restart there if your ship goes down.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, setupCamera } from '../config/display';
import * as T from '../config/tuning';
import { DIFFICULTY, type Difficulty } from '../data/difficulty';
import { getEnemy, getHull, getLevel, getNoseCannon, getPowerCore, getShieldCore } from '../data/registry';
import type { Level, PickupKind, Wave } from '../data/types';
import { addArt, displaySize, tex } from '../game/art';
import { playSound } from '../game/audio';
import { Effects } from '../game/fx';
import { activeProfile, commit } from '../game/session';
import { BulletPool } from '../game/objects/Bullet';
import { Pickup, PickupPool } from '../game/objects/Pickup';
import { Player } from '../game/objects/Player';
import { Robot, WaveGroup } from '../game/objects/Robot';
import { SCRAP_BIG, SCRAP_SMALL, scrapAfterFail, scrapPickups } from '../systems/economy';
import { formationSlots, mirrorX } from '../systems/formations';
import { circlesOverlap, dragTarget } from '../systems/motion';
import { FIRST_LEVEL, type Profile } from '../systems/save';
import { LevelTimeline } from '../systems/timeline';
import { Hud } from '../ui/Hud';

const RUSTFALL_PROPS = ['tires', 'gear', 'wreck', 'tower', 'pipes', 'rock'].map((p) => `prop-rustfall-${p}`);

/** What carries over when you retry from a checkpoint. */
export interface RunCarry {
  collected: number; // scrap picked up so far
  scrapped: number; // robots destroyed
  seen: number; // robots that showed up
  armorLost: boolean;
  wiped: number; // formations wiped out
}

/** How to start a level: from the beginning, or from a checkpoint. */
export interface LevelStart {
  levelId?: string;
  startAt?: number;
  carry?: RunCarry;
}

/** Handed to the results screen. */
export interface RunReport extends RunCarry {
  levelId: string;
  secs: number;
}

const freshRun = (): RunCarry => ({ collected: 0, scrapped: 0, seen: 0, armorLost: false, wiped: 0 });

export class LevelScene extends Phaser.Scene {
  levelId = FIRST_LEVEL;
  private level!: Level;
  private profile!: Profile;
  private diff!: Difficulty;
  private timeline!: LevelTimeline;
  private run!: RunCarry;
  private startedAt = 0;

  private player!: Player;
  private playerBullets!: BulletPool;
  private enemyBullets!: BulletPool;
  private robots!: Phaser.GameObjects.Group;
  private pickups!: PickupPool;
  private props!: Phaser.GameObjects.Group;
  private fx!: Effects;
  private hud!: Hud;
  private ground!: Phaser.GameObjects.TileSprite;
  private groundScale = 1;
  private keys?: Record<'up' | 'down' | 'left' | 'right' | 'w' | 'a' | 's' | 'd', Phaser.Input.Keyboard.Key>;

  private dragPointerId: number | null = null;
  private lastPointer = { x: 0, y: 0 };
  private propIn = { left: 0, right: 0 };
  private propBag: string[] = [];
  private spark = 0;
  private ending = false; // the level is won; collecting the last pickups
  private endIn = 0;
  private downed = false; // the ship has burst; waiting for the "try again" screen

  constructor() {
    super('Level');
  }

  create(data: LevelStart = {}): void {
    setupCamera(this);
    this.levelId = data.levelId ?? FIRST_LEVEL;
    this.level = getLevel(this.levelId);
    this.profile = activeProfile();
    this.diff = DIFFICULTY[this.profile.difficulty];
    this.run = { ...(data.carry ?? freshRun()) };
    const startAt = data.startAt ?? 0;
    this.startedAt = startAt;
    this.timeline = new LevelTimeline(this.level, startAt, this.diff.waveDensity);

    this.dragPointerId = null;
    this.propIn = { left: 1.2, right: 2.2 };
    this.propBag = [];
    this.spark = 0;
    this.ending = false;
    this.downed = false;

    this.createBackground();
    this.playerBullets = new BulletPool(this, 'shot-player-dash', 6, 220, 15);
    this.enemyBullets = new BulletPool(this, 'shot-enemy-disc', 8, 320, 50);
    this.robots = this.add.group({ classType: Robot, maxSize: 70 });
    this.pickups = new PickupPool(this);
    this.fx = new Effects(this);
    this.createPlayer();
    this.createHud();
    this.createInput();

    if (startAt > 0) this.hud.banner('Back at the checkpoint!');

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

  private createPlayer(): void {
    const { loadout } = this.profile;
    this.player = new Player(
      this,
      T.SHIP_START.x,
      T.SHIP_START.y,
      {
        hull: getHull(loadout.hull),
        nose: getNoseCannon(loadout.nose),
        noseLevel: loadout.noseLevel,
        shield: getShieldCore(loadout.shield),
        power: getPowerCore(loadout.power),
        shieldBonus: this.diff.bonusShield,
      },
      this.playerBullets,
    );
  }

  private createHud(): void {
    const { loadout } = this.profile;
    const nose = getNoseCannon(loadout.nose);
    this.hud = new Hud(this, {
      levelName: this.level.name,
      checkpoints: this.level.checkpoints.map((cp) => cp / this.level.lengthSecs),
      noseName: nose.name,
      noseIcon: nose.icon,
      powerLevels: nose.levels.length,
      tailName: null, // Tail Guns arrive with the Hangar (M3)
      wings: [loadout.wingL !== null, loadout.wingR !== null],
      onPause: () => this.pauseGame(),
      onSpark: () => this.sparkBurst(),
    });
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
      this.player.target = dragTarget(this.player.target, now.x - this.lastPointer.x, now.y - this.lastPointer.y, T.DRAG_SENSITIVITY, T.SHIP_BOUNDS);
      this.lastPointer = now;
    });
    const release = (p: Phaser.Input.Pointer) => {
      if (p.id === this.dragPointerId) this.dragPointerId = null;
    };
    this.input.on('pointerup', release);
    this.input.on('pointerupoutside', release);

    // Keyboard, for testing on a computer: arrows or WASD, P / Esc to pause, B for Spark Burst
    const kb = this.input.keyboard;
    if (kb) {
      this.keys = kb.addKeys('up,down,left,right,w,a,s,d') as typeof this.keys;
      kb.on('keydown-P', () => this.pauseGame());
      kb.on('keydown-ESC', () => this.pauseGame());
      kb.on('keydown-B', () => this.sparkBurst());
    }
  }

  // --- Every frame --------------------------------------------------------------

  update(_time: number, deltaMs: number): void {
    const dt = Math.min(deltaMs / 1000, 1 / 20); // a hiccup never teleports anything

    this.ground.tilePositionY -= (T.SCROLL_SPEED * dt) / this.groundScale;
    this.updateProps(dt);
    this.updateKeyboard(dt);
    this.player.update(dt);

    if (!this.downed && !this.ending) this.runTimeline(dt);

    this.playerBullets.step(dt);
    this.enemyBullets.step(dt);
    for (const robot of this.liveRobots()) {
      if (!robot.step(dt, this.player, this.enemyBullets, this.diff.bulletSpeed)) {
        if (robot.group) robot.group.escaped++;
        robot.remove();
      }
    }
    this.updatePickups(dt);
    if (!this.downed) this.checkHits();
    this.checkLevelEnd(dt);

    const e = this.player.energy;
    this.hud.update(
      {
        armor: this.player.armor,
        armorMax: this.player.hull.armor,
        shield: e.shield,
        shieldMax: this.player.shieldCapacity,
        energy: e.pool,
        energyMax: this.player.parts.power.capacity,
        starved: e.pool < this.player.weapon.energyPerShot,
        scrap: this.run.collected,
        progress: this.timeline.progress,
        spark: this.spark,
        noseLevel: this.player.noseLevel,
        fps: Math.round(this.game.loop.actualFps),
      },
      dt,
    );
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

  // --- Waves --------------------------------------------------------------------

  private runTimeline(dt: number): void {
    const events = this.timeline.update(dt);
    for (const wave of events.waves) this.spawnWave(wave);
    if (events.flyer) this.spawnFlyer();
    if (events.checkpoint !== null) this.reachCheckpoint(events.checkpoint);
  }

  /** Sends one wave: a formation, plus its mirror copy if it has one. */
  private spawnWave(wave: Wave): void {
    const kind = getEnemy(wave.enemy);
    const slots = formationSlots(wave.formation, wave.count, wave.spacing ?? T.WAVE_SPACING);
    const copies: { x: number; side: 1 | -1 }[] = [{ x: wave.x, side: 1 }];
    if (wave.mirror) copies.push({ x: mirrorX(wave.x, GAME_W), side: -1 });

    for (const copy of copies) {
      const group = new WaveGroup(slots.length);
      for (const slot of slots) {
        this.spawnRobot(kind.id, copy.x + slot.x * copy.side, (wave.y ?? T.WAVE_START_Y) + slot.y, wave.path, copy.side, group);
      }
    }
  }

  /** A loose robot that crosses the screen from one side. */
  private spawnFlyer(): void {
    const { enemies } = this.level.flyers;
    const side = Math.random() < 0.5 ? 1 : -1;
    const x = side === 1 ? -50 : GAME_W + 50;
    this.spawnRobot(Phaser.Utils.Array.GetRandom(enemies), x, Phaser.Math.Between(80, 360), 'cross', side, null);
  }

  private spawnRobot(enemyId: string, x: number, y: number, path: Wave['path'], side: 1 | -1, group: WaveGroup | null): void {
    const kind = getEnemy(enemyId);
    const robot = this.robots.get(x, y, tex(this, kind.sprite)) as Robot | null;
    if (!robot) {
      if (group) group.escaped++; // the pool was full: this one never came
      return;
    }
    robot.spawn({ kind, x, y, path, side, armorMult: this.diff.enemyArmor, group });
    this.run.seen++;
  }

  private liveRobots(): Robot[] {
    return this.robots.getMatching('active', true) as Robot[];
  }

  // --- Hits -----------------------------------------------------------------------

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
        this.damageShip(T.BULLET_DAMAGE);
      }
    }

    // Flying robots crashing into us (ground robots drive underneath)
    if (p.isFlashing) return;
    for (const r of robots) {
      if (!r.active || r.kind.ground) continue;
      if (circlesOverlap(r.x, r.y, r.kind.hitRadius * 0.8, p.x, p.y, p.hull.hitRadius)) {
        if (r.hit(T.CRASH_HURTS_ROBOT)) this.scrapRobot(r);
        this.damageShip(T.CRASH_DAMAGE);
        break;
      }
    }
  }

  private damageShip(damage: number): void {
    if (this.player.hurt(damage) > 0) this.run.armorLost = true;
    if (this.player.destroyed && !this.downed) this.shipDown();
  }

  /** A robot is destroyed: pop, bolts everywhere, and it drops its scrap. */
  private scrapRobot(r: Robot): void {
    const { kind } = r;
    this.fx.burst(r.x, r.y, displaySize(kind.sprite)[0]);
    playSound(this, 'sfx-explode');

    const { big, small } = scrapPickups(kind.scrap * this.diff.scrapMult);
    for (let i = 0; i < big; i++) this.pickups.spawn('scrap-big', r.x, r.y, SCRAP_BIG);
    for (let i = 0; i < small; i++) this.pickups.spawn('scrap', r.x, r.y, SCRAP_SMALL);
    for (const drop of kind.drops ?? []) if (Math.random() < drop.chance) this.pickups.spawn(drop.kind, r.x, r.y);

    this.run.scrapped++;
    this.spark = Math.min(1, this.spark + T.SPARK_PER_ROBOT);

    // Wiped out a whole formation? Bonus!
    const group = r.group;
    if (group) {
      group.destroyed++;
      if (group.wipedOut && group.size >= T.BONUS_MIN_GROUP) {
        this.run.wiped++;
        const bonus: PickupKind = this.run.wiped % T.POWER_EVERY_FORMATIONS === 0 ? 'power' : 'scrap-big';
        this.pickups.spawn(bonus, r.x, r.y, bonus === 'scrap-big' ? SCRAP_BIG : 0);
        this.hud.floatText(r.x, r.y - 30, 'Formation bonus!', '#FFD277');
      }
    }
    r.remove();
  }

  // --- Pickups ----------------------------------------------------------------------

  private updatePickups(dt: number): void {
    const p = this.player;
    for (const item of this.pickups.live()) {
      if (!item.step(dt, p, this.downed ? 0 : this.diff.magnet, this.ending)) {
        item.setActive(false).setVisible(false);
        continue;
      }
      if (!this.downed && circlesOverlap(item.x, item.y, T.COLLECT_RADIUS, p.x, p.y, 0)) this.collect(item);
    }
  }

  private collect(item: Pickup): void {
    item.setActive(false).setVisible(false);
    const p = this.player;
    switch (item.kind) {
      case 'scrap':
        this.run.collected += item.value;
        playSound(this, 'sfx-pickup-scrap');
        break;
      case 'scrap-big':
        this.run.collected += item.value;
        this.hud.floatText(p.x, p.y - 60, `+${item.value}`, '#FFD277');
        playSound(this, 'sfx-pickup-scrap');
        break;
      case 'power':
        if (p.powerUp()) this.hud.floatText(p.x, p.y - 60, 'Power up!', '#43EDFF');
        else {
          this.run.collected += SCRAP_BIG; // already at full power: have some scrap instead
          this.hud.floatText(p.x, p.y - 60, `Max power! +${SCRAP_BIG}`, '#43EDFF');
        }
        playSound(this, 'sfx-pickup-power');
        break;
      case 'shield':
        p.refillShield();
        this.hud.floatText(p.x, p.y - 60, 'Shield full!', '#8FD8FF');
        playSound(this, 'sfx-pickup-power');
        break;
      case 'repair':
        p.repair(T.REPAIR_POINTS);
        this.hud.floatText(p.x, p.y - 60, `+${T.REPAIR_POINTS} armor`, '#E46A53');
        playSound(this, 'sfx-pickup-power');
        break;
      case 'spark-shard':
        this.spark = Math.min(1, this.spark + T.SPARK_PER_SHARD);
        this.hud.floatText(p.x, p.y - 60, 'Spark!', '#FFD277');
        playSound(this, 'sfx-pickup-power');
        break;
    }
  }

  // --- Spark Burst ------------------------------------------------------------------

  /** Full Spark meter: clear every robot bullet and blast every robot on screen. */
  private sparkBurst(): void {
    if (this.downed || !this.scene.isActive()) return;
    if (this.spark < 1) {
      playSound(this, 'sfx-ui-error');
      return;
    }
    this.spark = 0;
    playSound(this, 'sfx-spark-burst');
    this.cameras.main.flash(350, 255, 240, 190);
    this.cameras.main.shake(250, 0.008);
    for (const b of this.enemyBullets.live()) {
      this.fx.hitSpark(b.x, b.y);
      b.kill();
    }
    for (const r of this.liveRobots()) {
      const onScreen = r.x > 0 && r.x < GAME_W && r.y > 0 && r.y < GAME_H;
      if (onScreen && r.hit(T.SPARK_BURST_DAMAGE)) this.scrapRobot(r);
    }
    this.hud.banner('Spark Burst!', '#FFD277');
  }

  // --- Checkpoints, winning and losing ------------------------------------------------

  private reachCheckpoint(time: number): void {
    this.hud.banner('Checkpoint!');
    playSound(this, 'sfx-pickup-power');
    this.profile.campaign.checkpoint = { level: this.levelId, time, armor: this.player.armor };
    commit();
  }

  private checkLevelEnd(dt: number): void {
    if (this.downed) return;
    if (!this.ending) {
      const wavesDone = this.timeline.allWavesSent && this.liveRobots().length === 0;
      if (wavesDone || this.timeline.time >= this.level.lengthSecs) {
        this.ending = true;
        this.endIn = T.LEVEL_END_DELAY;
        this.enemyBullets.clear();
        this.hud.banner('Level clear!', '#FFD277');
        playSound(this, 'sfx-level-clear');
      }
      return;
    }
    this.endIn -= dt;
    if (this.endIn <= 0 && this.pickups.live().length === 0) {
      const report: RunReport = { ...this.run, levelId: this.levelId, secs: this.timeline.time - this.startedAt };
      this.scene.start('Results', report);
    }
  }

  /** Out of armor. Burst into scrap, then offer to try again from the checkpoint. */
  private shipDown(): void {
    this.downed = true;
    const p = this.player;
    for (let i = 0; i < 3; i++) {
      this.time.delayedCall(i * 140, () => this.fx.burst(p.x + Phaser.Math.Between(-30, 30), p.y + Phaser.Math.Between(-30, 30), 120));
    }
    p.hide();
    playSound(this, 'sfx-explode');
    this.cameras.main.shake(400, 0.012);
    this.enemyBullets.clear();

    const kept = scrapAfterFail(this.run.collected, this.diff.keepOnFail);
    const lost = this.run.collected - kept;
    const carry: RunCarry = { ...this.run, collected: kept };
    const checkpoint = this.timeline.checkpointBefore(this.timeline.time);
    this.time.delayedCall(1400, () => {
      this.scene.pause();
      this.scene.launch('Downed', { levelId: this.levelId, checkpoint, carry, lost });
    });
  }

  /** Leaving from the pause menu: keep this run's scrap (by the same rule as going down). */
  bankAndQuit(): void {
    if (this.downed) return; // the Downed screen handles it
    this.profile.scrap += scrapAfterFail(this.run.collected, this.diff.keepOnFail);
    this.profile.stats.robotsScrapped += this.run.scrapped;
    commit();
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

  // --- Pause ----------------------------------------------------------------------

  pauseGame(): void {
    if (!this.scene.isActive() || this.downed) return;
    this.scene.pause();
    this.scene.launch('Pause');
  }
}
