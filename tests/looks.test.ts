/**
 * Every world's code-drawn looks (src/data/worlds/<world>/looks.ts) can be
 * drawn without crashing, and never draw at a spot that isn't a number.
 *
 * The tests run without Phaser, so this swaps in a tiny fake Phaser and a fake
 * drawing pen that just checks every number it's given. (To see what the
 * pictures actually look like, run the game.)
 */
import { describe, expect, it, vi } from 'vitest';

vi.mock('phaser', () => {
  class Vector2 {
    constructor(
      public x = 0,
      public y = 0,
    ) {}
  }
  const color = (c: number) => ({ clone: () => color(c), lighten: () => color(c), darken: () => color(c), color: c });
  const Clamp = (n: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, n));
  return { default: { Math: { Vector2, Clamp }, Display: { Color: { IntegerToColor: color } } } };
});

/** All the numbers in a drawing call's arguments (including points and lists of points). */
function numbersIn(args: unknown[]): number[] {
  return args.flat(2).flatMap((arg) => {
    if (typeof arg === 'number') return [arg];
    if (arg && typeof arg === 'object' && 'x' in arg && 'y' in arg) return [(arg as { x: number }).x, (arg as { y: number }).y];
    return [];
  });
}

describe('world looks', async () => {
  const { WORLD_LOOKS } = await import('../src/data/worlds/looks');
  const { ASSETS } = await import('../src/data/assets');

  it.each(Object.keys(WORLD_LOOKS))('%s is in the asset list and draws cleanly', (key) => {
    const a = ASSETS.find((x) => x.key === key);
    expect(a?.kind, key).toBe('image');
    if (!a || a.kind !== 'image' || !Array.isArray(a.display)) return;
    // Same sizes the game uses (src/game/placeholders.ts): sprites at 2×, background layers at 1×
    const scale = a.transparent && !a.file.includes('/backgrounds/') ? 2 : 1;
    const [w, h] = [a.display[0] * scale, a.display[1] * scale];
    const ink = Math.max(2, Math.round(Math.min(w, h) / 40));

    let calls = 0;
    const bad: string[] = [];
    const pen: object = new Proxy(
      {},
      {
        get:
          (_target, name) =>
          (...args: unknown[]) => {
            calls++;
            if (numbersIn(args).some((n) => !Number.isFinite(n))) bad.push(String(name));
            return pen;
          },
      },
    );
    WORLD_LOOKS[key](pen as never, w, h, ink, a.placeholder.color, key);
    expect(bad, `${key} drew at a spot that isn't a number`).toEqual([]);
    expect(calls).toBeGreaterThan(3);
  });
});
