/**
 * LEVEL: where the flying and shooting happens.
 *
 * The level's timeline (src/data/levels/) sends formation waves at set
 * times, with random flyers in between. Robots drop scrap and power-ups.
 * Pass a checkpoint and you'll restart there if your ship goes down.
 * In a boss level, the boss arrives when the waves are done, and beating
 * it ends the level.
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H, GRAPHICS, setupCamera } from '../config/display';
import * as T from '../config/tuning';
import { DIFFICULTY, type Difficulty } from '../data/difficulty';
import {
  getBoss,
  getEnemy,
  getHull,
  getLevel,
  getNoseCannon,
  getPowerCore,
  getScenery,
  getShieldCore,
  getTailGun,
  getWingbot,
} from '../data/registry';
import type { BossAttack, Level, PickupKind, Wave } from '../data/types';
import { displaySize, tex } from '../game/art';
import { playSound } from '../game/audio';
import { Effects } from '../game/fx';
import { music } from '../game/music';
import { SceneryLayers } from '../game/SceneryLayers';
import { activeProfile, commit, shipLookOf } from '../game/session';
import { BossRobot } from '../game/objects/Boss';
import { BulletPool } from '../game/objects/Bullet';
import { Pickup, PickupPool } from '../game/objects/Pickup';
import { Player } from '../game/objects/Player';
import { Robot, WaveGroup, setGroundTint } from '../game/objects/Robot';
import { SCRAP_BIG, SCRAP_SMALL, scrapAfterFail, scrapPickups } from '../systems/economy';
import { formationSlots, mirrorX } from '../systems/formations';
import { LagMeter, isLightest } from '../systems/graphics';
import { newlyFoundSecrets } from '../systems/secrets';
import { circlesOverlap, dragTarget, type Bounds, type Point } from '../systems/motion';
import { FIRST_LEVEL, type Profile } from '../systems/save';
import { LevelTimeline } from '../systems/timeline';
import { DroidTips, TIPS } from '../ui/DroidTips';
import { Hud } from '../ui/Hud';

/** What carries over when you retry from a checkpoint. */
export interface RunCarry {
  collected: number; // scrap picked up so far
  scrapped: number; // robots destroyed
  seen: number; // robots that showed up
  armorLost: boolean;
  wiped: number; // formations wiped out
  tagged: string[]; // tags of special robots scrapped (for secrets); checkpoint retries keep them
  found: string[]; // names of secret levels found on this go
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

const freshRun = (): RunCarry => ({ collected: 0, scrapped: 0, seen: 0, armorLost: false, wiped: 0, tagged: [], found: [] });

/** The lag tip is only shown once each time the game is opened. */
let lagTipShown = false;

export class LevelScene extends Phaser.Scene {
  levelId = FIRST_LEVEL;
  private level!: Level;
  private profile!: Profile;
  private diff!: Difficulty;
  private timeline!: LevelTimeline;
  private run!: RunCarry;
  private startedAt = 0;

  private scenery!: SceneryLayers;
  private player!: Player;
  private playerBullets!: BulletPool;
  private rockets!: BulletPool;
  private enemyBullets!: BulletPool;
  private robots!: Phaser.GameObjects.Group;
  private boss: BossRobot | null = null;
  private pickups!: PickupPool;
  private fx!: Effects;
  private hud!: Hud;
  private tips!: DroidTips;
  private lagMeter = new LagMeter(GRAPHICS.fps);
  private lagClock = 0;
  private bounds!: Bounds;
  private keys?: Record<'up' | 'down' | 'left' | 'right' | 'w' | 'a' | 's' | 'd', Phaser.Input.Keyboard.Key>;

  private dragPointerId: number | null = null;
  private lastPointer = { x: 0, y: 0 };
  private spark = 0;
  private ending = false; // the level is won; collecting the last pickups
  private endIn = 0;
  private downed = false; // the ship has burst; waiting for the "try again" screen
  private lastBonusAt = -9999; // when the last "Formation bonus!" popped up (ms)

  constructor() {
    super('Level');
  }

  create(data: LevelStart = {}): void {
    setupCamera(this);
    this.levelId = data.levelId ?? FIRST_LEVEL;
    this.level = getLevel(this.levelId);
    this.profile = activeProfile();
    this.diff = DIFFICULTY[this.profile.difficulty];
    const carry = data.carry ?? freshRun();
    this.run = { ...carry, tagged: [...carry.tagged], found: [...carry.found] };
    const startAt = data.startAt ?? 0;
    this.startedAt = startAt;
    this.timeline = new LevelTimeline(this.level, startAt, this.diff.waveDensity);

    this.dragPointerId = null;
    this.spark = 0;
    this.ending = false;
    this.downed = false;
    this.boss = null;

    const scenery = getScenery(this.level.scenery);
    this.scenery = new SceneryLayers(this, scenery);
    setGroundTint(scenery.tint ?? 0xffffff);
    this.playerBullets = new BulletPool(this, 'shot-player-dash', 6, 260, 15);
    this.rockets = new BulletPool(this, 'shot-rocket', 9, 30, 15);
    this.enemyBullets = new BulletPool(this, 'shot-enemy-disc', 8, 420, 50);
    this.robots = this.add.group({ classType: Robot, maxSize: 80 });
    this.pickups = new PickupPool(this);
    this.fx = new Effects(this);
    this.createHud(); // first, because it decides how low the ship can fly
    this.createPlayer();
    this.createInput();
    this.tips = new DroidTips(this, this.hud.dashTop - 70);

    // The droid's opening line, and first-time tips
    if (startAt > 0) {
      this.hud.banner('Back at the checkpoint!');
    } else {
      this.tips.say(this.level.intro);
      this.tips.once(this.profile, 'fly');
    }
    if (this.player.parts.tail) this.tips.once(this.profile, 'tailGun', { pointAt: this.hud.tailPos });
    music.duck(false);
    music.play(this, this.level.music);

    // iPad rule: if the app goes to the background, pause the game.
    this.game.events.on(Phaser.Core.Events.HIDDEN, this.pauseGame, this);
    this.events.once(Phaser.Scenes.Events.SHUTDOWN, () => {
      this.game.events.off(Phaser.Core.Events.HIDDEN, this.pauseGame, this);
      this.boss?.destroy();
      this.boss = null;
    });
    this.events.on(Phaser.Scenes.Events.RESUME, () => (this.dragPointerId = null));
  }

  // --- Setup ------------------------------------------------------------------

  private createPlayer(): void {
    const { loadout } = this.profile;
    this.bounds = { ...T.SHIP_BOUNDS, maxY: this.hud.dashTop - T.SHIP_ABOVE_DASH };
    this.player = new Player(
      this,
      GAME_W / 2,
      this.hud.dashTop - T.SHIP_START_ABOVE_DASH,
      {
        hull: getHull(loadout.hull),
        look: shipLookOf(this.profile),
        nose: getNoseCannon(loadout.nose),
        noseLevel: loadout.noseLevel,
        tail: loadout.tail ? getTailGun(loadout.tail) : null,
        tailLevel: loadout.tailLevel,
        tailMode: loadout.tailMode,
        wings: [loadout.wingL ? getWingbot(loadout.wingL) : null, loadout.wingR ? getWingbot(loadout.wingR) : null],
        shield: getShieldCore(loadout.shield),
        power: getPowerCore(loadout.power),
        shieldBonus: this.diff.bonusShield,
      },
      { shots: this.playerBullets, rockets: this.rockets },
    );
  }

  private createHud(): void {
    const { loadout } = this.profile;
    const nose = getNoseCannon(loadout.nose);
    const tail = loadout.tail ? getTailGun(loadout.tail) : null;
    this.hud = new Hud(this, {
      levelName: this.level.name,
      checkpoints: this.level.checkpoints.map((cp) => cp / this.level.lengthSecs),
      noseName: nose.name,
      powerLevels: nose.levels.length,
      tail: tail
        ? { name: tail.name, modes: [tail.modes[0].label, tail.modes[1].label], icons: [tail.modes[0].icon, tail.modes[1].icon] }
        : null,
      wings: [loadout.wingL ? getWingbot(loadout.wingL).name : null, loadout.wingR ? getWingbot(loadout.wingR).name : null],
      onPause: () => this.pauseGame(),
      onSpark: () => this.sparkBurst(),
      onTail: () => this.switchTail(),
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
      this.player.target = dragTarget(this.player.target, now.x - this.lastPointer.x, now.y - this.lastPointer.y, T.DRAG_SENSITIVITY, this.bounds);
      this.lastPointer = now;
    });
    const release = (p: Phaser.Input.Pointer) => {
      if (p.id === this.dragPointerId) this.dragPointerId = null;
    };
    this.input.on('pointerup', release);
    this.input.on('pointerupoutside', release);

    // Keyboard, for testing on a computer: arrows or WASD, P / Esc to pause, B for Spark Burst, T for Tail Gun
    const kb = this.input.keyboard;
    if (kb) {
      this.keys = kb.addKeys('up,down,left,right,w,a,s,d') as typeof this.keys;
      kb.on('keydown-P', () => this.pauseGame());
      kb.on('keydown-ESC', () => this.pauseGame());
      kb.on('keydown-B', () => this.sparkBurst());
      kb.on('keydown-T', () => this.switchTail());
    }
  }

  // --- Every frame --------------------------------------------------------------

  /** Once a second, checks the frame rate. If the iPad keeps struggling, the droid suggests Fast graphics (once). */
  private watchForLag(deltaMs: number): void {
    this.lagClock += deltaMs;
    if (this.lagClock < 1000) return;
    this.lagClock = 0;
    if (lagTipShown || isLightest(GRAPHICS)) return;
    if (this.lagMeter.second(this.game.loop.actualFps)) {
      lagTipShown = true;
      this.tips.say(TIPS.laggy);
    }
  }

  update(_time: number, deltaMs: number): void {
    const dt = Math.min(deltaMs / 1000, 1 / 20); // a hiccup never teleports anything
    this.watchForLag(deltaMs);

    this.scenery.update(dt);
    this.updateKeyboard(dt);

    const targets = this.targets();
    this.pullTowardBoss(dt);
    this.player.update(dt, targets);

    if (!this.downed && !this.ending) this.runTimeline(dt);

    this.playerBullets.step(dt);
    this.rockets.steer(targets, dt);
    this.rockets.step(dt);
    this.enemyBullets.step(dt);
    for (const robot of this.liveRobots()) {
      if (!robot.step(dt, this.player, this.enemyBullets, this.diff.bulletSpeed)) {
        if (robot.group) robot.group.escaped++;
        robot.remove();
      }
    }
    this.boss?.step(dt, this.player, this.enemyBullets, this.diff.bulletSpeed);
    this.updatePickups(dt);
    if (!this.downed) this.checkHits();
    this.checkLevelEnd(dt);
    this.updateHud(dt);
  }

  private updateHud(dt: number): void {
    const p = this.player;
    const e = p.energy;
    const ammo = p.parts.wings.map((w) => {
      if (!w || w.behavior.kind !== 'launcher') return null;
      return p.wings.find((h) => h.data === w)?.ammo ?? null;
    }) as [number | null, number | null];
    this.hud.update(
      {
        armor: p.armor,
        armorMax: p.hull.armor,
        shield: e.shield,
        shieldMax: p.shieldCapacity,
        energy: e.pool,
        energyMax: p.parts.power.capacity,
        starved: e.pool < p.weapon.energyPerShot,
        scrap: this.run.collected,
        progress: this.timeline.progress,
        spark: this.spark,
        noseLevel: p.noseLevel,
        tailMode: p.tailMode,
        ammo,
        boss: this.boss ? this.boss.health : undefined,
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
      this.player.target = dragTarget(this.player.target, dx * step, dy * step, 1, this.bounds);
    }
  }

  /** Robots (and the boss) on screen, for homing rockets to chase. */
  private targets(): Point[] {
    const list: Point[] = this.liveRobots().filter((r) => r.y > 0 && r.y < GAME_H && !r.kind.ground);
    if (this.boss?.vulnerable) list.push(this.boss);
    return list;
  }

  private switchTail(): void {
    if (this.downed || !this.player.parts.tail) return;
    this.player.switchTailMode();
    this.profile.loadout.tailMode = this.player.tailMode; // remembered for next time
    playSound(this, 'sfx-ui-tap');
  }

  // --- Waves --------------------------------------------------------------------

  private runTimeline(dt: number): void {
    const events = this.timeline.update(dt);
    for (const wave of events.waves) this.spawnWave(wave);
    if (events.flyer) this.spawnFlyer();
    if (events.checkpoint !== null) this.reachCheckpoint(events.checkpoint);
    if (events.boss) this.spawnBoss();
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
        this.spawnRobot(kind.id, copy.x + slot.x * copy.side, (wave.y ?? T.WAVE_START_Y) + slot.y, wave.path, copy.side, group, wave.tag);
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

  private spawnRobot(enemyId: string, x: number, y: number, path: Wave['path'], side: 1 | -1, group: WaveGroup | null, tag?: string): void {
    const kind = getEnemy(enemyId);
    const robot = this.robots.get(x, y, tex(this, kind.sprite)) as Robot | null;
    if (!robot) {
      if (group) group.escaped++; // the pool was full: this one never came
      return;
    }
    robot.spawn({ kind, x, y, path, side, armorMult: this.diff.enemyArmor, group, tag: tag ?? null });
    this.run.seen++;
    // A special robot: Cadets get a hint from the droid (Aces have to notice on their own)
    const hint = tag && this.level.tagHints?.[tag];
    if (hint && this.profile.difficulty === 'cadet' && !this.run.tagged.includes(tag)) this.tips.say(hint);
  }

  private liveRobots(): Robot[] {
    return this.robots.getMatching('active', true) as Robot[];
  }

  // --- The boss -------------------------------------------------------------------

  private spawnBoss(): void {
    if (!this.level.boss || this.boss) return;
    const data = getBoss(this.level.boss);
    this.hud.banner('WARNING!', '#FF428D');
    playSound(this, 'sfx-boss-warning');
    this.tips.say(data.intro, { mood: 'panic' });
    this.hud.showBoss(data.name, data.phases.length);
    music.play(this, 'boss');
    this.boss = new BossRobot(this, data, this.diff.enemyArmor, {
      summon: (attack, x) => this.bossSummon(attack, x),
      phaseStart: (phase, index) => {
        if (index > 0) {
          this.enemyBullets.clear();
          this.cameras.main.shake(300, 0.01);
          playSound(this, 'sfx-explode');
        }
        this.tips.say(phase.line, { mood: index === 0 ? 'worried' : 'happy' });
      },
      defeated: (x, y) => this.bossDefeated(x, y),
    });
  }

  private bossSummon(attack: Extract<BossAttack, { kind: 'summon' }>, x: number): void {
    const centerX = Phaser.Math.Clamp(GAME_W - x, 200, GAME_W - 200); // helpers come in on the other side
    this.spawnWave({ at: 0, enemy: attack.enemy, count: attack.count, formation: attack.formation, path: attack.path, x: centerX });
  }

  /** The boss is beaten: a shower of scrap, and every robot left bursts too. */
  private bossDefeated(x: number, y: number): void {
    const boss = this.boss!;
    this.cameras.main.flash(500, 255, 240, 190);
    this.cameras.main.shake(600, 0.015);
    playSound(this, 'sfx-explode');
    for (let i = 0; i < 6; i++) {
      this.time.delayedCall(i * 90, () => this.fx.burst(x + Phaser.Math.Between(-120, 120), y + Phaser.Math.Between(-100, 100), 160));
    }
    const { big, small } = scrapPickups(boss.data.scrap * this.diff.scrapMult);
    for (let i = 0; i < big; i++) this.pickups.spawn('scrap-big', x + Phaser.Math.Between(-80, 80), y, SCRAP_BIG);
    for (let i = 0; i < small; i++) this.pickups.spawn('scrap', x, y, SCRAP_SMALL);
    this.pickups.spawn('spark-shard', x, y);
    this.run.scrapped++;
    this.enemyBullets.clear();
    for (const r of this.liveRobots()) this.scrapRobot(r);
  }

  /** The Magnet Crane drags your ship sideways toward it. */
  private pullTowardBoss(dt: number): void {
    const pull = this.boss?.pull ?? 0;
    if (!pull || this.downed) return;
    const dir = Math.sign(this.boss!.x - this.player.target.x);
    this.player.target = dragTarget(this.player.target, dir * pull * dt, 0, 1, this.bounds);
  }

  // --- Hits -----------------------------------------------------------------------

  private checkHits(): void {
    const robots = this.liveRobots();
    const p = this.player;

    // Our bullets and rockets vs robots and the boss
    for (const pool of [this.playerBullets, this.rockets]) {
      for (const b of pool.live()) {
        for (const r of robots) {
          if (!r.active || b.hits.includes(r) || !circlesOverlap(b.x, b.y, b.radius, r.x, r.y, r.kind.hitRadius)) continue;
          this.fx.hitSpark(b.x, b.y - 6);
          if (r.hit(b.damage)) this.scrapRobot(r);
          else playSound(this, 'sfx-hit');
          b.hits.push(r);
          if (--b.pierce <= 0) {
            b.kill();
            break;
          }
        }
        const boss = this.boss;
        if (b.active && boss?.solid && circlesOverlap(b.x, b.y, b.radius, boss.x, boss.y, boss.data.hitRadius)) {
          b.kill();
          this.fx.hitSpark(b.x, b.y - 6);
          if (boss.vulnerable) {
            boss.hit(b.damage);
            playSound(this, 'sfx-hit');
          }
        }
      }
    }

    // Robot bullets vs us
    for (const b of this.enemyBullets.live()) {
      if (circlesOverlap(b.x, b.y, b.radius, p.x, p.y, p.hull.hitRadius)) {
        b.kill();
        this.damageShip(T.BULLET_DAMAGE);
      }
    }

    // Flying robots (and the boss) crashing into us. Ground robots drive underneath.
    if (p.isFlashing) return;
    if (this.boss?.solid && circlesOverlap(this.boss.x, this.boss.y, this.boss.data.hitRadius * 0.85, p.x, p.y, p.hull.hitRadius)) {
      this.damageShip(T.CRASH_DAMAGE);
      return;
    }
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

    // Treasure levels pay extra scrap, until you've cleared them once
    const bonus = this.profile.campaign.levelsDone.includes(this.levelId) ? 1 : (this.level.scrapBonus ?? 1);
    const { big, small } = scrapPickups(kind.scrap * this.diff.scrapMult * bonus);
    for (let i = 0; i < big; i++) this.pickups.spawn('scrap-big', r.x, r.y, SCRAP_BIG);
    for (let i = 0; i < small; i++) this.pickups.spawn('scrap', r.x, r.y, SCRAP_SMALL);
    for (const drop of kind.drops ?? []) if (Math.random() < drop.chance) this.pickups.spawn(drop.kind, r.x, r.y);

    this.run.scrapped++;
    this.addSpark(T.SPARK_PER_ROBOT);
    if (r.tag && !this.run.tagged.includes(r.tag)) {
      this.run.tagged.push(r.tag);
      this.checkSecrets();
    }

    // Wiped out a whole formation? Bonus!
    const group = r.group;
    if (group) {
      group.destroyed++;
      if (group.wipedOut && group.size >= T.BONUS_MIN_GROUP) {
        this.run.wiped++;
        const bonus: PickupKind = this.run.wiped % T.POWER_EVERY_FORMATIONS === 0 ? 'power' : 'scrap-big';
        this.pickups.spawn(bonus, r.x, r.y, bonus === 'scrap-big' ? SCRAP_BIG : 0);
        // Two formations finished at once? Lift the second message so they don't overlap
        const lift = this.time.now - this.lastBonusAt < 700 ? 46 : 0;
        this.lastBonusAt = this.time.now;
        this.hud.floatText(r.x, r.y - 30 - lift, 'Formation bonus!', '#FFD277');
      }
    }
    r.remove();
  }

  /** Did that complete a secret? Then its secret level opens on the map, saved straight away. */
  private checkSecrets(): void {
    const campaign = this.profile.campaign;
    for (const secret of newlyFoundSecrets(this.level.secrets, this.run.tagged, campaign.secretsFound)) {
      campaign.secretsFound.push(secret.id);
      if (!campaign.levelsOpen.includes(secret.destination)) campaign.levelsOpen.push(secret.destination);
      this.run.found.push(getLevel(secret.destination).name);
      commit();
      this.hud.banner('Secret found!', '#FFD277');
      playSound(this, 'sfx-level-clear');
      this.tips.say('Secret found! A hidden level opened on the map!');
    }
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
        if (p.powerUp()) {
          this.hud.floatText(p.x, p.y - 60, 'Power up!', '#43EDFF');
          this.tips.once(this.profile, 'powerUp');
        } else {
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
        this.addSpark(T.SPARK_PER_SHARD);
        this.hud.floatText(p.x, p.y - 60, 'Spark!', '#FFD277');
        playSound(this, 'sfx-pickup-power');
        break;
    }
  }

  // --- Spark Burst ------------------------------------------------------------------

  private addSpark(amount: number): void {
    const wasFull = this.spark >= 1;
    this.spark = Math.min(1, this.spark + amount);
    // The first time the meter fills, the droid points at the button
    if (!wasFull && this.spark >= 1) this.tips.once(this.profile, 'spark', { pointAt: this.hud.sparkPos, secs: 5 });
  }

  /** Full Spark meter: clear every robot bullet and blast every robot on screen (and the boss). */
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
    this.boss?.hit(T.SPARK_BURST_BOSS_DAMAGE);
    this.hud.banner('Spark Burst!', '#FFD277');
  }

  // --- Checkpoints, winning and losing ------------------------------------------------

  private reachCheckpoint(time: number): void {
    this.hud.banner('Checkpoint!');
    playSound(this, 'sfx-pickup-power');
    this.tips.once(this.profile, 'checkpoint');
    this.profile.campaign.checkpoint = { level: this.levelId, time, armor: this.player.armor };
    commit();
  }

  private checkLevelEnd(dt: number): void {
    if (this.downed) return;
    if (!this.ending) {
      const won = this.level.boss
        ? this.boss?.gone === true
        : (this.timeline.allWavesSent && this.liveRobots().length === 0) || this.timeline.time >= this.level.lengthSecs;
      if (won) {
        this.ending = true;
        this.endIn = T.LEVEL_END_DELAY;
        this.enemyBullets.clear();
        this.hud.banner('Level clear!', '#FFD277');
        playSound(this, 'sfx-level-clear');
        music.play(this, 'victory');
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
      music.duck(true);
      this.scene.launch('Downed', { levelId: this.levelId, checkpoint, carry, lost });
    });
  }

  /**
   * Leaving from the pause menu: keep this run's scrap (by the same rule as going down).
   * The last checkpoint stays saved, so Missions can offer "Continue!".
   */
  bankAndQuit(): void {
    if (this.downed) return; // the Downed screen handles it
    this.profile.scrap += scrapAfterFail(this.run.collected, this.diff.keepOnFail);
    this.profile.stats.robotsScrapped += this.run.scrapped;
    commit();
  }

  // --- Pause ----------------------------------------------------------------------

  pauseGame(): void {
    if (!this.scene.isActive() || this.downed) return;
    this.scene.pause();
    music.duck(true);
    this.scene.launch('Pause');
  }
}
