/**
 * The new weapons (design/notes/new-weapons.md): their data, and the plain
 * rules behind them: saw bites, missile speed and blasts, V and column shots.
 */
import { describe, expect, it } from 'vitest';
import { NOSE_CANNONS } from '../src/data/noseCannons';
import { WINGBOTS } from '../src/data/wingbots';
import { ITEMS } from '../src/data/items';
import { WORLDS } from '../src/data/worlds';
import type { MissileStats, NoseCannon, WeaponStats } from '../src/data/types';
import { BiteTimer, bladeCenter, bladeTouches, underBlade } from '../src/systems/saw';
import { KICK_RAMP, blastHits, missileDistance, missileSpeed, robotAhead } from '../src/systems/missiles';
import { columns, vShots } from '../src/systems/shotPatterns';
import { CATALOG, makeSaveCode, readSaveCode } from '../src/systems/saveCode';
import { getItem } from '../src/data/registry';
import { DIFFICULTY } from '../src/data/difficulty';
import { buyItem, buyPowerLevel } from '../src/systems/hangar';
import { newProfile } from '../src/systems/save';

const NEW_NOSES = ['nose.wrench-saw', 'nose.boom-tube', 'nose.wishbone', 'nose.nail-gun'];
const NEW_WINGS = ['wing.saw-bot', 'wing.mini-boom', 'wing.wishbone-jr'];
const nose = (id: string): NoseCannon => NOSE_CANNONS.find((n) => n.id === id)!;
/** Energy a second a gun needs to fire nonstop. */
const drain = (w: WeaponStats) => w.fireRate * w.energyPerShot;

describe('new weapon data', () => {
  it('adds the new items at the END of their lists (save codes number them by place)', () => {
    expect(CATALOG.noses.slice(3, 7)).toEqual(NEW_NOSES);
    expect(CATALOG.wings.slice(2, 5)).toEqual(NEW_WINGS);
    // A save code keeps 5 bits per part: 32 numbers (wings and tails use 0 for "none")
    expect(CATALOG.noses.length).toBeLessThanOrEqual(32);
    expect(CATALOG.wings.length).toBeLessThanOrEqual(31);
  });

  it('every new cannon has 11 power levels, an icon, a gun on the ship and a short blurb', () => {
    for (const id of NEW_NOSES) {
      const n = nose(id);
      expect(n.levels, id).toHaveLength(11);
      expect(n.mount, id).toBeTruthy();
      expect(n.blurb.split(/\s+/).length, id).toBeLessThanOrEqual(12);
    }
    for (const item of ITEMS) expect(item.blurb.split(/\s+/).length, item.id).toBeLessThanOrEqual(12);
  });

  it('new parts unlock after real levels, spread across Rustfall and Frostline', () => {
    const levels = WORLDS.flatMap((w) => [...w.levels, ...(w.secretLevels ?? [])]);
    const fresh = ITEMS.filter((i) => [...NEW_NOSES, ...NEW_WINGS].includes(i.id));
    expect(fresh).toHaveLength(7);
    const unlockLevels = fresh.map((i) => (i.unlock.kind === 'level' ? i.unlock.level : 'start'));
    for (const level of unlockLevels) expect(levels).toContain(level);
    expect(unlockLevels.some((l) => l.startsWith('rustfall'))).toBe(true);
    expect(unlockLevels.filter((l) => l.startsWith('frostline')).length).toBeGreaterThanOrEqual(4);
  });

  it('new cannons need about a Bolt Driver of energy at power 1, more at power 11, and never none', () => {
    for (const id of NEW_NOSES) {
      const levels = nose(id).levels;
      expect(drain(levels[0]), id).toBeLessThanOrEqual(13.5);
      expect(drain(levels[0]), id).toBeGreaterThanOrEqual(12);
      expect(drain(levels[10]), id).toBeGreaterThan(drain(levels[0]) * 2.5);
      for (const level of levels) expect(level.energyPerShot, id).toBeGreaterThan(0);
    }
  });

  it('the Wrench Saw has no bullets, grows a little, and eats shots from power 5', () => {
    const levels = nose('nose.wrench-saw').levels;
    levels.forEach((level, i) => {
      expect(level.shots).toHaveLength(0);
      expect(level.saw).toBeDefined();
      expect(level.saw!.eatsShots ?? false, `power ${i + 1}`).toBe(i + 1 >= 5);
      if (i > 0) {
        expect(level.saw!.radius).toBeGreaterThanOrEqual(levels[i - 1].saw!.radius);
        expect(level.saw!.reach).toBeGreaterThanOrEqual(levels[i - 1].saw!.reach);
        expect(level.fireRate * level.damage).toBeGreaterThan(levels[i - 1].fireRate * levels[i - 1].damage);
      }
    });
    // "A little": the blade is never more than a third bigger at full power
    expect(levels[10].saw!.radius / levels[0].saw!.radius).toBeLessThanOrEqual(4 / 3 + 0.01);
  });

  it('Boom Tube missiles all fly straight ahead, kick in after 0.2–0.3 s, and get more tubes', () => {
    const levels = nose('nose.boom-tube').levels;
    levels.forEach((level, i) => {
      expect(level.missile).toBeDefined();
      expect(level.missile!.kickAfter).toBeGreaterThanOrEqual(0.2);
      expect(level.missile!.kickAfter).toBeLessThanOrEqual(0.3);
      for (const shot of level.shots) expect(shot.angle).toBe(0);
      if (i > 0) expect(level.shots.length).toBeGreaterThanOrEqual(levels[i - 1].shots.length);
    });
    expect(levels[0].fireRate).toBeLessThan(2); // slow and heavy
    expect(levels[10].shots.length).toBeGreaterThan(levels[0].shots.length);
  });

  it('the Wishbone fires a V: two-sided, nothing up the middle, arms get wider', () => {
    const levels = nose('nose.wishbone').levels;
    const widest = (w: WeaponStats) => Math.max(...w.shots.map((s) => Math.abs(s.angle)));
    levels.forEach((level, i) => {
      for (const shot of level.shots) {
        expect(Math.abs(shot.angle)).toBeGreaterThanOrEqual(8); // the middle stays empty
        expect(level.shots.some((o) => o.angle === -shot.angle && o.offsetX === -shot.offsetX)).toBe(true);
      }
      if (i > 0) expect(widest(level)).toBeGreaterThanOrEqual(widest(levels[i - 1]));
    });
    expect(widest(levels[10])).toBeGreaterThan(widest(levels[0]));
    // Different from the Scatter Pipe, which always has a shot (or two) near the middle
    const scatter = nose('nose.scatter-pipe').levels;
    for (const level of scatter) expect(Math.min(...level.shots.map((s) => Math.abs(s.angle)))).toBeLessThan(8);
  });

  it('the Nail Gun only ever shoots straight ahead, very fast, in more columns as it powers up', () => {
    const levels = nose('nose.nail-gun').levels;
    levels.forEach((level, i) => {
      for (const shot of level.shots) expect(shot.angle).toBe(0);
      expect(level.fireRate).toBeGreaterThanOrEqual(14);
      if (i > 0) expect(level.shots.length).toBeGreaterThanOrEqual(levels[i - 1].shots.length);
    });
    expect(levels[0].shots).toHaveLength(1);
    expect(levels[10].shots.length).toBeGreaterThan(2);
    // The Rivet Blaster angles out at high power; the Nail Gun never does
    expect(nose('nose.rivet-blaster').levels[10].shots.some((s) => s.angle !== 0)).toBe(true);
  });

  it('the new Wingbots have the right kinds and do real damage on their own batteries', () => {
    const kinds = NEW_WINGS.map((id) => WINGBOTS.find((w) => w.id === id)!.behavior.kind);
    expect(kinds).toEqual(['saw', 'boom', 'vee']);
    for (const id of NEW_WINGS) {
      const b = WINGBOTS.find((w) => w.id === id)!.behavior;
      // Roughly a third of a same-price cannon at power 1 (about 14 a second): 4 or more
      const perSec = b.kind === 'saw' ? b.biteRate * b.damage : b.kind === 'boom' ? b.damage / b.fireEvery : b.kind === 'vee' ? b.fireRate * b.damage : 0;
      expect(perSec, id).toBeGreaterThanOrEqual(4);
      expect(b, id).not.toHaveProperty('energyPerShot');
    }
    // The Saw Bot is much weaker than the Wrench Saw
    const sawBot = WINGBOTS.find((w) => w.id === 'wing.saw-bot')!.behavior;
    const wrench = nose('nose.wrench-saw').levels[0];
    if (sawBot.kind === 'saw') expect(sawBot.biteRate * sawBot.damage).toBeLessThan(wrench.fireRate * wrench.damage * 0.5);
  });
});

describe('save codes with the new parts', () => {
  it('bring back a ship with a new cannon, power levels and new Wingbots', () => {
    const p = newProfile(1, 'Rivet', 'hero-2', 'ace');
    p.scrap = 50000;
    const mult = DIFFICULTY.ace.priceMult;
    buyItem(p, 'nose', getItem('nose.nail-gun'), mult);
    for (let i = 0; i < 5; i++) buyPowerLevel(p, 'nose', nose('nose.nail-gun'), mult);
    buyItem(p, 'wingL', getItem('wing.saw-bot'), mult);
    buyItem(p, 'wingR', getItem('wing.wishbone-jr'), mult);
    const back = readSaveCode(makeSaveCode(p), 1);
    expect(back.ok).toBe(true);
    if (!back.ok) return;
    expect(back.profile.loadout).toEqual(p.loadout);
    expect(back.profile.loadout.noseLevel).toBe(6);
    expect([...back.profile.partsOwned].sort()).toEqual([...p.partsOwned].sort()); // the garage comes back too
  });
});

describe('saw rules', () => {
  it('the blade spins straight ahead of the nose, `reach` units up the screen', () => {
    expect(bladeCenter({ x: 300, y: 600 }, 40)).toEqual({ x: 300, y: 560 });
  });

  it('bites a robot only when the circles touch', () => {
    const blade = { x: 0, y: 0, radius: 30 };
    expect(bladeTouches(blade, { x: 0, y: -55.5, radius: 26 })).toBe(true); // 30 + 26 = 56 apart: touching
    expect(bladeTouches(blade, { x: 0, y: -56.5, radius: 26 })).toBe(false);
    expect(bladeTouches(blade, { x: 40, y: 30, radius: 1 })).toBe(false); // 50 away, out of reach
    const robots = [
      { x: 0, y: -40, radius: 20 },
      { x: 200, y: 0, radius: 20 },
    ];
    expect(underBlade(blade, robots)).toEqual([robots[0]]);
  });

  it('bites `perSec` times a second while something is touching', () => {
    const timer = new BiteTimer(6);
    const dt = 1 / 60;
    let bites = 0;
    for (let f = 0; f < 600; f++) {
      timer.tick(dt);
      if (timer.ready) {
        timer.bite();
        bites++;
      }
    }
    expect(Math.abs(bites - 60)).toBeLessThanOrEqual(1); // 10 seconds × 6
  });

  it('bites straight away when a robot arrives, and cannot save up bites while idle', () => {
    const timer = new BiteTimer(8);
    const dt = 1 / 60;
    for (let f = 0; f < 300; f++) timer.tick(dt); // 5 seconds with nothing to chew
    expect(timer.ready).toBe(true);
    let bites = 0;
    for (let f = 0; f < 30; f++) {
      timer.tick(dt);
      if (timer.ready) {
        timer.bite();
        bites++;
      }
    }
    expect(bites).toBeGreaterThanOrEqual(4); // half a second at 8 a second
    expect(bites).toBeLessThanOrEqual(5); // not a burst of saved-up bites
  });

  it('works at 30 frames a second too (Steady mode)', () => {
    const timer = new BiteTimer(12);
    let bites = 0;
    for (let f = 0; f < 300; f++) {
      timer.tick(1 / 30);
      if (timer.ready) {
        timer.bite();
        bites++;
      }
    }
    expect(Math.abs(bites - 120)).toBeLessThanOrEqual(1);
  });
});

describe('missile rules', () => {
  const m: MissileStats = { launchSpeed: 140, kickAfter: 0.25, blastRadius: 60, blastDamage: 5 };

  it('creeps out of the tube, then speeds up to full speed', () => {
    expect(missileSpeed(0, 1000, m)).toBe(140);
    expect(missileSpeed(0.249, 1000, m)).toBe(140);
    expect(missileSpeed(0.25 + KICK_RAMP / 2, 1000, m)).toBeCloseTo(570);
    expect(missileSpeed(0.25 + KICK_RAMP, 1000, m)).toBe(1000);
    expect(missileSpeed(3, 1000, m)).toBe(1000);
  });

  it('never slows down', () => {
    let last = 0;
    for (let t = 0; t < 1; t += 0.01) {
      const speed = missileSpeed(t, 1000, m);
      expect(speed).toBeGreaterThanOrEqual(last);
      last = speed;
    }
  });

  it('lags behind a normal shot, so you have to aim ahead', () => {
    expect(missileDistance(0.25, 1000, m)).toBeCloseTo(35, 0); // 140 × 0.25
    const missile = missileDistance(0.5, 1000, m);
    const bullet = 1000 * 0.5;
    expect(missile).toBeLessThan(bullet * 0.5);
    expect(missile).toBeGreaterThan(150); // but it does get going
  });

  it('the blast hits robots whose circles touch it, and nothing further away', () => {
    const near = { x: 50, y: 0, radius: 20 }; // 50 away: inside 60
    const edge = { x: 79, y: 0, radius: 20 }; // 79 away: 60 + 20 = 80, just touching
    const far = { x: 81, y: 0, radius: 20 }; // just out of reach
    const diagonal = { x: 60, y: 60, radius: 24 }; // about 85 away: out of reach
    expect(blastHits({ x: 0, y: 0 }, 60, [near, edge, far, diagonal])).toEqual([near, edge]);
    expect(blastHits({ x: 0, y: 0 }, 60, [])).toEqual([]);
  });

  it('a Mini Boom only fires when a robot is up ahead, roughly in line', () => {
    const bot = { x: 300, y: 800 };
    expect(robotAhead(bot, [{ x: 350, y: 200 }], 110)).toBe(true); // ahead, a little to the side
    expect(robotAhead(bot, [{ x: 450, y: 200 }], 110)).toBe(false); // too far to the side
    expect(robotAhead(bot, [{ x: 300, y: 900 }], 110)).toBe(false); // behind
    expect(robotAhead(bot, [{ x: 300, y: -40 }], 110)).toBe(false); // not on screen yet
    expect(robotAhead(bot, [], 110)).toBe(false);
  });
});

describe('shot patterns', () => {
  it('vShots fires each arm out to both sides, with nothing up the middle', () => {
    const shots = vShots(1150, [10, 1]);
    expect(shots.map((s) => s.angle)).toEqual([-10, 10]);
    expect(shots.map((s) => s.offsetX)).toEqual([-6, 6]);
    for (const s of shots) expect(s.speed).toBe(1150);
  });

  it('a thick arm is side-by-side shots at the same angle, further out', () => {
    const shots = vShots(1000, [12, 2], [24, 1]);
    expect(shots).toHaveLength(6);
    const right = shots.filter((s) => s.angle === 12);
    expect(right.map((s) => s.offsetX)).toEqual([6, 15]);
    expect(shots.filter((s) => s.angle === -24)).toHaveLength(1);
    expect(shots.some((s) => s.angle === 0)).toBe(false);
  });

  it('columns are always straight, evenly spaced and centered', () => {
    expect(columns(1500, 1, 10)).toEqual([{ angle: 0, speed: 1500, offsetX: 0 }]);
    expect(columns(1500, 3, 10).map((s) => s.offsetX)).toEqual([-10, 0, 10]);
    expect(columns(1500, 4, 10).map((s) => s.offsetX)).toEqual([-15, -5, 5, 15]);
    for (const s of columns(1500, 4, 10)) expect(s.angle).toBe(0);
  });
});
