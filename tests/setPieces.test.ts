/**
 * SET PIECES (src/data/setPieces.ts): each helper makes the right robots, in
 * the right places, at the right times. Plus the two paths they brought along:
 * 'fork' (a conveyor belt that splits) and 'parked' (sits on the ground).
 */
import { describe, expect, it } from 'vitest';
import {
  BELOW_SCREEN,
  MINE_GAP,
  OFF_SIDE,
  RUN_LEFT,
  RUN_RIGHT,
  SNIPER_EDGE,
  WALL_LEFT,
  WALL_RIGHT,
  ambush,
  bombingRun,
  conveyor,
  crossfire,
  escort,
  minefield,
  rush,
  setPieceMaker,
  snipers,
  wall,
} from '../src/data/setPieces';
import { MID } from '../src/data/worlds/waves';
import { formationSlots } from '../src/systems/formations';
import { FORK_AT, GROUND_SPEED, pathOffset } from '../src/systems/paths';
import { SCROLL_SPEED } from '../src/config/tuning';
import type { Wave } from '../src/data/types';

/** How many robots some waves send in all (a mirrored wave sends two groups). */
const robots = (waves: Wave[]) => waves.reduce((sum, w) => sum + w.count * (w.mirror ? 2 : 1), 0);

/** Every robot's starting x in a wave (and its mirror copy). */
function startXs(w: Wave): number[] {
  const xs = formationSlots(w.formation, w.count, w.spacing ?? 90).map((s) => w.x + s.x);
  return w.mirror ? [...xs, ...xs.map((x) => 768 - x)] : xs;
}

describe('set pieces', () => {
  it('stamp their name on every wave they make', () => {
    const all = [
      ...crossfire(10, 'a', 3),
      ...wall(10, 'a', 400),
      ...snipers(10, 'a', 'b'),
      ...rush(10, 'a', 3),
      ...minefield(10, 'a'),
      ...escort(10, 'a', 'b'),
      ...ambush(10, 'a', 3),
      ...conveyor(10, 'a', 3),
      ...bombingRun(10, 'a'),
    ];
    for (const w of all) expect(w.setPiece, JSON.stringify(w)).toBeDefined();
  });

  it('crossfire: two mirrored streams that start just off the left and right edges, flying across', () => {
    const [stream] = crossfire(20, 'swooper', 4);
    expect(stream).toMatchObject({ at: 20, path: 'cross', formation: 'line', mirror: true, count: 4, setPiece: 'crossfire' });
    expect(Math.max(...startXs(stream).filter((x) => x < MID))).toBe(OFF_SIDE); // the front robot is just off the edge
    expect(robots(crossfire(20, 'swooper', 4))).toBe(8);
    // rows: 2 sends a second crossfire 2.5 s later, lower down
    const [first, second] = crossfire(20, 'swooper', 4, { rows: 2 });
    expect(second.at).toBe(22.5);
    expect(second.y).toBe((first.y ?? 0) + 160);
  });

  it('wall: a row right across the screen with exactly one gap, near where you asked', () => {
    const waves = wall(40, 'drone', 520);
    expect(robots(waves)).toBe(7); // 8 places, one of them the gap
    const xs = waves.flatMap(startXs).sort((a, b) => a - b);
    expect(xs[0]).toBeCloseTo(WALL_LEFT);
    expect(xs[xs.length - 1]).toBeCloseTo(WALL_RIGHT);
    // The biggest space between two robots is the gap, and it's around x = 520
    const spaces = xs.slice(1).map((x, i) => ({ size: x - xs[i], middle: (x + xs[i]) / 2 }));
    const gap = spaces.reduce((a, b) => (b.size > a.size ? b : a));
    const normal = (WALL_RIGHT - WALL_LEFT) / 7;
    expect(gap.size).toBeCloseTo(normal * 2);
    expect(Math.abs(gap.middle - 520)).toBeLessThan(normal / 2 + 1);
    for (const s of spaces) if (s !== gap) expect(s.size).toBeCloseTo(normal);
  });

  it('wall: a gap at the very edge just leaves that end open', () => {
    const waves = wall(40, 'drone', 0);
    expect(waves).toHaveLength(1);
    expect(robots(waves)).toBe(7);
    expect(Math.min(...waves.flatMap(startXs))).toBeGreaterThan(WALL_LEFT + 10);
  });

  it('snipers: a hovering robot at each edge, then swoopers down the middle 2 seconds later', () => {
    const [edge, swarm] = snipers(30, 'hauler', 'swooper', { swoopers: 6 });
    expect(edge).toMatchObject({ at: 30, enemy: 'hauler', path: 'hover', x: SNIPER_EDGE, mirror: true, count: 1 });
    expect(swarm).toMatchObject({ at: 32, enemy: 'swooper', mirror: true, count: 3 });
    expect(robots(snipers(30, 'hauler', 'swooper', { snipers: 2, swoopers: 4 }))).toBe(4 + 4);
  });

  it('rush: climbs up both sides, every robot starting below the screen', () => {
    const [w] = rush(50, 'swooper', 4);
    expect(w).toMatchObject({ path: 'rise', formation: 'column', mirror: true, count: 4 });
    const top = (w.y ?? 0) - (w.count - 1) * (w.spacing ?? 90); // a column stacks upward
    expect(top).toBe(BELOW_SCREEN);
    expect(top).toBeGreaterThan(1024);
  });

  it('minefield: rows of 3, then 2 in the gaps, then 3..., every 2 seconds', () => {
    const rows = minefield(60, 'mine', { rows: 4 });
    expect(rows.map((r) => r.at)).toEqual([60, 62, 64, 66]);
    expect(rows.map((r) => r.count)).toEqual([3, 2, 3, 2]);
    const wide = startXs(rows[0]);
    const narrow = startXs(rows[1]);
    expect(wide).toEqual([MID - MINE_GAP, MID, MID + MINE_GAP]);
    expect(narrow).toEqual([MID - MINE_GAP / 2, MID + MINE_GAP / 2]); // right in the gaps
  });

  it('escort: one big robot inside a ring of guards, all hovering at the same spot', () => {
    const [big, ring] = escort(70, 'hauler', 'drone', { guards: 6 });
    expect(big).toMatchObject({ at: 70, enemy: 'hauler', count: 1, formation: 'single', path: 'hover', x: MID });
    expect(ring).toMatchObject({ at: 70, enemy: 'drone', count: 6, formation: 'circle', path: 'hover', x: MID });
  });

  it('ambush: a column jumps out from each side edge at once, halfway down', () => {
    const [w] = ambush(80, 'drone', 3);
    expect(w).toMatchObject({ at: 80, path: 'cross', formation: 'column', x: OFF_SIDE, mirror: true, y: 420 });
    expect(robots([w])).toBe(6);
  });

  it('conveyor: pairs come down the middle, one after another, and split at the fork', () => {
    const pairs = conveyor(90, 'drone', 4, { every: 0.7 });
    expect(pairs.map((p) => p.at)).toEqual([90, 90.7, 91.4, 92.1]);
    for (const p of pairs) {
      expect(p).toMatchObject({ path: 'fork', count: 1, mirror: true });
      expect(Math.abs(p.x - MID)).toBeLessThan(40); // close to the middle, like boxes on a belt
    }
  });

  it('bombing run: divers march across the screen from one side to the other', () => {
    const run = bombingRun(100, 'zapper', 5);
    expect(run.map((r) => r.at)).toEqual([100, 100.8, 101.6, 102.4, 103.2]);
    expect(run.map((r) => r.x)).toEqual([RUN_LEFT, 252, MID, 516, RUN_RIGHT]);
    for (const r of run) expect(r.path).toBe('dive');
    expect(bombingRun(100, 'zapper', 5, { from: 'right' }).map((r) => r.x)).toEqual([RUN_RIGHT, 516, MID, 252, RUN_LEFT]);
  });

  it("a world's shortcut adds the world's name, and leaves whole names alone", () => {
    const sp = setPieceMaker('frostline');
    expect(sp.crossfire(10, 'skater', 2)[0].enemy).toBe('frostline-skater');
    const [big, ring] = sp.escort(10, 'icebreaker', 'rustfall-drone');
    expect(big.enemy).toBe('frostline-icebreaker');
    expect(ring.enemy).toBe('rustfall-drone');
  });
});

describe('the paths set pieces and ground targets use', () => {
  it("'fork' comes straight down, then turns off to its side at the same speed", () => {
    const p = { speed: 200, wobble: 0, side: 1 as const };
    const before = pathOffset('fork', (FORK_AT - 1) / 200, p);
    expect(before.x).toBe(0);
    const after = pathOffset('fork', (FORK_AT + 100) / 200, p);
    expect(after.x).toBeCloseTo(80);
    expect(after.y).toBeCloseTo(FORK_AT + 60);
    expect(Math.hypot(after.x, after.y - FORK_AT)).toBeCloseTo(100); // still the same speed
    expect(pathOffset('fork', 3, { ...p, side: -1 }).x).toBeCloseTo(-pathOffset('fork', 3, p).x); // mirrored
  });

  it("'parked' scrolls exactly as fast as the ground, and up in an upside-down level", () => {
    expect(GROUND_SPEED).toBe(SCROLL_SPEED);
    const p = { speed: 0, wobble: 0, side: 1 as const };
    expect(pathOffset('parked', 2, p)).toEqual({ x: 0, y: SCROLL_SPEED * 2 });
    expect(pathOffset('parked', 2, { ...p, scroll: -1 }).y).toBe(-SCROLL_SPEED * 2);
  });
});
