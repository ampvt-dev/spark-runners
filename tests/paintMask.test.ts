import { describe, expect, it } from 'vitest';
import { GUIDE_MAGENTA, makePaintMask, toHsv } from '../src/systems/paintMask';

const AMBER = 0xf6a436;

/** Runs the mask on a row of dots ([r, g, b, alpha] each) and gives back the result. */
function mask(dots: number[][], enamel = AMBER): number[][] {
  const pixels = new Uint8ClampedArray(dots.flat());
  makePaintMask(pixels, enamel);
  const out: number[][] = [];
  for (let i = 0; i < pixels.length; i += 4) out.push([...pixels.slice(i, i + 4)]);
  return out;
}

describe('color wheel numbers', () => {
  it('finds hue, saturation and value', () => {
    expect(toHsv(255, 0, 0)).toEqual({ h: 0, s: 1, v: 1 });
    expect(toHsv(0, 0, 255).h).toBe(240);
    expect(toHsv(128, 128, 128).s).toBe(0);
    expect(toHsv(0xf4, 0xa4, 0x34).h).toBeCloseTo(35, 0);
  });
});

describe('paint masks', () => {
  // Colors measured from the designer's hull-scrapper-1.png
  const lit = [0xf4, 0xa4, 0x34, 255];
  const shadow = [0xc8, 0x74, 0x24, 255];
  const ink = [0x20, 0x18, 0x28, 255];
  const coralPatch = [0xe4, 0x68, 0x50, 255];
  const creamPanel = [0xf8, 0xd4, 0x94, 255];
  const canopy = [0x2c, 0x8c, 0x88, 255];
  const starGold = [0xff, 0xd2, 0x77, 255];

  it('turns lit enamel white and the shadow tone grey', () => {
    const [a, b] = mask([lit, shadow]);
    expect(a[3]).toBe(255);
    expect(a[0]).toBeGreaterThan(245);
    expect(b[3]).toBe(255);
    expect(b[0]).toBeGreaterThan(190); // about 81%: the shadow stays a shadow
    expect(b[0]).toBeLessThan(220);
  });

  it('leaves ink, patches, cream panels, the canopy and gold trim alone', () => {
    for (const dot of mask([ink, coralPatch, creamPanel, canopy, starGold])) expect(dot[3]).toBe(0);
  });

  it('keeps see-through dots see-through, and soft edges soft', () => {
    const [clear, halfway] = mask([[0xf4, 0xa4, 0x34, 0], [0xf4, 0xa4, 0x34, 128]]);
    expect(clear[3]).toBe(0);
    expect(halfway[3]).toBe(128);
  });

  it('paints an edge where enamel meets the ink line, so no amber peeks out', () => {
    // Half enamel, half ink: still clearly enamel-colored, just darker
    const [edge] = mask([[0x8a, 0x5e, 0x2e, 255]]);
    expect(edge[3]).toBeGreaterThan(200);
    expect(edge[0]).toBeLessThan(160); // a darker grey, so the paint darkens into the ink
  });

  it('reads the magenta in a designer paint guide', () => {
    const [a, b, c] = mask([[255, 0, 255, 255], [0xcc, 0, 0xcc, 255], lit], GUIDE_MAGENTA);
    expect(a).toEqual([255, 255, 255, 255]);
    expect(b[3]).toBe(255);
    expect(b[0]).toBe(204); // the guide's shadow tone is 80%
    expect(c[3]).toBe(0); // amber isn't paint in a guide: only magenta is
  });

  it('works for the code-drawn ships, whatever their color', () => {
    const green = 0x5fb08a; // the Tin Turtle placeholder
    const [g, teal] = mask([[0x5f, 0xb0, 0x8a, 255], canopy], green);
    expect(g[3]).toBe(255);
    expect(teal[3]).toBe(0);
  });
});
