// Where the Endless gate goes on the galaxy map: the first empty patch of sky.
import { describe, expect, it } from 'vitest';
import { boxInside, boxTouchesDisc, boxesOverlap, freeGateSpot, type Box, type Spot } from '../src/systems/endlessGate';
import { galaxySpots } from '../src/systems/galaxy';

const AREA: Box = { x: 4, y: 150, w: 760, h: 785 };
const boxAt = (s: Spot): Box => ({ x: s.x - 130, y: s.y - 48, w: 260, h: 96 });

describe('box checks', () => {
  it('overlap only when they really share space', () => {
    const a = { x: 0, y: 0, w: 10, h: 10 };
    expect(boxesOverlap(a, { x: 5, y: 5, w: 10, h: 10 })).toBe(true);
    expect(boxesOverlap(a, { x: 10, y: 0, w: 10, h: 10 })).toBe(false); // just touching
    expect(boxesOverlap(a, { x: 20, y: 20, w: 5, h: 5 })).toBe(false);
  });

  it('a box touches a circle if any part of it is inside', () => {
    const b = { x: 0, y: 0, w: 10, h: 10 };
    expect(boxTouchesDisc(b, { x: 5, y: 5, r: 1 })).toBe(true); // circle inside the box
    expect(boxTouchesDisc(b, { x: 15, y: 5, r: 6 })).toBe(true); // reaches the right edge
    expect(boxTouchesDisc(b, { x: 15, y: 15, r: 6 })).toBe(false); // the corner is ~7 away
  });

  it('inside means completely inside', () => {
    expect(boxInside({ x: 5, y: 5, w: 5, h: 5 }, { x: 0, y: 0, w: 10, h: 10 })).toBe(true);
    expect(boxInside({ x: 5, y: 5, w: 6, h: 5 }, { x: 0, y: 0, w: 10, h: 10 })).toBe(false);
  });
});

describe('freeGateSpot', () => {
  const tries: Spot[] = [
    { x: 604, y: 215 },
    { x: 369, y: 215 },
  ];

  it('takes the first spot that is free', () => {
    expect(freeGateSpot(tries, boxAt, AREA, [], [])).toEqual(tries[0]);
  });

  it('skips a spot with a planet on it', () => {
    expect(freeGateSpot(tries, boxAt, AREA, [], [{ x: 614, y: 235, r: 72 }])).toEqual(tries[1]);
  });

  it('skips a spot with writing on it', () => {
    expect(freeGateSpot(tries, boxAt, AREA, [{ x: 560, y: 200, w: 40, h: 20 }], [])).toEqual(tries[1]);
  });

  it('skips a spot that would go off the map', () => {
    expect(freeGateSpot([{ x: 740, y: 215 }, ...tries], boxAt, AREA, [], [])).toEqual(tries[0]);
  });

  it('uses the first spot if nothing is free', () => {
    const everywhere = [{ x: 0, y: 0, w: 2000, h: 2000 }];
    expect(freeGateSpot(tries, boxAt, AREA, everywhere, [])).toEqual(tries[0]);
  });

  it('finds room on the real map: the top right with 7 planets, the top middle with 8', () => {
    const discsFor = (n: number) => galaxySpots(n, 768, 235, 815).map((s) => ({ ...s, r: 72 }));
    expect(freeGateSpot(tries, boxAt, AREA, [], discsFor(7))).toEqual(tries[0]);
    expect(freeGateSpot(tries, boxAt, AREA, [], discsFor(8))).toEqual(tries[1]);
  });
});
