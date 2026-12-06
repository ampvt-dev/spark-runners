/**
 * ENDLESS TIMELINE: flies whole Endless runs (no Phaser) and checks that
 * robots keep coming, get thicker as heat rises, the guard arrives at the
 * end of each world, nothing comes during the boss, and the warp moves on to
 * the next world.
 */
import { describe, expect, it } from 'vitest';
import { getEnemy } from '../src/data/registry';
import { STRETCH_SECS, WARP_SECS } from '../src/systems/endlessPlan';
import { EndlessGround, EndlessTimeline } from '../src/systems/endlessTimeline';

const DT = 1 / 30;

/** Robots in a wave (a mirrored wave sends two copies). */
const robotsIn = (w: { count: number; mirror?: boolean }) => w.count * (w.mirror ? 2 : 1);

/**
 * Flies `secs` seconds. The boss is "beaten" `bossSecs` after it arrives.
 * Returns what came, second by second.
 */
function fly(t: EndlessTimeline, secs: number, bossSecs = 20) {
  const robotsBySecond: number[] = [];
  const indexes: number[] = [];
  const groundIds: string[] = [];
  const bosses: number[] = [];
  const warps: string[] = [];
  let flyers = 0;
  let wavesDuringBoss = 0;
  let bossAt = -1;
  const ground = new EndlessGround(t);
  for (let step = 0; step < secs / DT; step++) {
    const ev = t.update(DT);
    const second = Math.floor(t.time);
    for (const sent of ev.waves) {
      robotsBySecond[second] = (robotsBySecond[second] ?? 0) + robotsIn(sent.wave);
      indexes.push(sent.index);
      if (t.phase === 'boss' && bossAt >= 0) wavesDuringBoss++;
    }
    if (ev.flyer) flyers++;
    for (const g of ground.due()) groundIds.push(g.id);
    if (ev.boss) {
      bosses.push(t.time);
      bossAt = t.time;
    }
    if (t.phase === 'boss' && bossAt >= 0 && t.time - bossAt >= bossSecs) {
      t.bossBeaten();
      bossAt = -1;
    }
    const warp = t.takeWarp();
    if (warp) warps.push(warp.world.id);
  }
  return { robotsBySecond, indexes, groundIds, bosses, warps, flyers, wavesDuringBoss };
}

describe('an Endless run', () => {
  it('sends robots that exist, with unique names', () => {
    const t = new EndlessTimeline(5, 'cadet', 0.85);
    const ids = new Set<string>();
    for (let i = 0; i < 60 / DT; i++) {
      for (const sent of t.update(DT).waves) {
        expect(() => getEnemy(sent.wave.enemy)).not.toThrow();
        ids.add(String(sent.index));
      }
    }
    expect(ids.size).toBeGreaterThan(5);
    const run = fly(new EndlessTimeline(5, 'ace', 1.2), 400);
    expect(new Set(run.indexes).size).toBe(run.indexes.length);
    expect(new Set(run.groundIds).size).toBe(run.groundIds.length);
  });

  it('brings the guard at the end of each world, then warps to the next world', () => {
    const run = fly(new EndlessTimeline(11, 'cadet', 0.85), 3 * (STRETCH_SECS + 20 + WARP_SECS) + 10);
    expect(run.bosses.length).toBe(3);
    expect(run.bosses[0]).toBeGreaterThanOrEqual(STRETCH_SECS);
    expect(run.bosses[0]).toBeLessThan(STRETCH_SECS + 8);
    expect(run.warps).toEqual(['frostline', 'verdance', 'coral-deep']);
  });

  it('sends nothing new while the guard is fighting', () => {
    const run = fly(new EndlessTimeline(11, 'ace', 1.2), 2 * (STRETCH_SECS + 30), 30);
    expect(run.wavesDuringBoss).toBe(0);
  });

  it('keeps sending until the boss is beaten (a run never runs out)', () => {
    const t = new EndlessTimeline(2, 'cadet', 0.85);
    fly(t, 25 * 60, 15);
    expect(t.allWavesSent).toBe(false);
    expect(t.stretch.index).toBeGreaterThan(10);
  });

  it('waits for the boss as long as it takes', () => {
    const t = new EndlessTimeline(2, 'cadet', 0.85);
    fly(t, STRETCH_SECS + 10, 9999);
    expect(t.phase).toBe('boss');
    expect(t.progress).toBe(1);
    let waves = 0;
    for (let i = 0; i < 120 / DT; i++) waves += t.update(DT).waves.length;
    expect(waves).toBe(0);
  });

  it('gets busier as heat rises (more robots a minute near the peak)', () => {
    // Robots in the first world's waves, against the busiest stretch after the peak (480 s for Aces)
    const run = fly(new EndlessTimeline(8, 'ace', 1.2), 12 * 60, 10);
    const sum = (from: number, to: number) => run.robotsBySecond.slice(from, to).reduce((a, b) => a + (b ?? 0), 0);
    const early = sum(0, STRETCH_SECS);
    let late = 0;
    for (let start = 500; start + STRETCH_SECS < 12 * 60; start += 5) late = Math.max(late, sum(start, start + STRETCH_SECS));
    expect(late).toBeGreaterThan(early * 1.5);
  });

  it('also sends ground targets and loose flyers', () => {
    const run = fly(new EndlessTimeline(3, 'cadet', 0.85), STRETCH_SECS);
    expect(run.groundIds.length).toBeGreaterThanOrEqual(3);
    expect(run.flyers).toBeGreaterThan(3);
  });

  it('is the same run for the same seed', () => {
    const a = new EndlessTimeline(77, 'ace', 1.2);
    const b = new EndlessTimeline(77, 'ace', 1.2);
    for (let i = 0; i < 90 / DT; i++) expect(a.update(DT)).toEqual(b.update(DT));
  });

  it('fills the progress bar through each world', () => {
    const t = new EndlessTimeline(4, 'cadet', 0.85);
    expect(t.progress).toBe(0);
    fly(t, STRETCH_SECS / 2);
    expect(t.progress).toBeCloseTo(0.5, 1);
    expect(t.checkpointBefore()).toBe(0); // no checkpoints in Endless
  });
});
