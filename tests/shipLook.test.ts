import { describe, expect, it } from 'vitest';
import { SHIP_LOOK_STEPS } from '../src/config/tuning';
import { lookSprite, nextLookAt, shipLook, shipValue } from '../src/systems/shipLook';

describe('ship looks', () => {
  it('adds up everything paid, counted at Ace prices', () => {
    expect(shipValue({}, 1)).toBe(0);
    expect(shipValue({ nose: 375, 'nose+2': 75 }, 0.75)).toBe(600);
    expect(shipValue({ nose: 500, tail: 300 }, 1)).toBe(800);
  });

  it('starts junky and gets cooler as the value goes up', () => {
    expect(shipLook(0)).toBe(1);
    expect(shipLook(SHIP_LOOK_STEPS[1] - 1)).toBe(1);
    expect(shipLook(SHIP_LOOK_STEPS[1])).toBe(2);
    expect(shipLook(SHIP_LOOK_STEPS[2])).toBe(3);
    expect(shipLook(SHIP_LOOK_STEPS[3])).toBe(4);
    expect(shipLook(999999)).toBe(4);
  });

  it('says how much value the next look needs', () => {
    expect(nextLookAt(0)).toBe(SHIP_LOOK_STEPS[1]);
    expect(nextLookAt(SHIP_LOOK_STEPS[2])).toBe(SHIP_LOOK_STEPS[3]);
    expect(nextLookAt(SHIP_LOOK_STEPS[3])).toBeNull();
  });

  it("always shows the look's own picture", () => {
    const sprites = ['s1', 's2', 's3', 's4'];
    expect(lookSprite(sprites, 1)).toBe('s1');
    expect(lookSprite(sprites, 4)).toBe('s4');
  });
});
