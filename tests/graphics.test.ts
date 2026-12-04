import { describe, expect, it } from 'vitest';
import { DEFAULT_GRAPHICS, LagMeter, isLightest, parseGraphics, renderScale } from '../src/systems/graphics';

describe('graphics settings', () => {
  it('uses Pretty and 60 frames a second when nothing is saved', () => {
    expect(parseGraphics(null)).toEqual(DEFAULT_GRAPHICS);
  });

  it('reads saved settings', () => {
    expect(parseGraphics('{"quality":"fast","fps":30}')).toEqual({ quality: 'fast', fps: 30 });
  });

  it('repairs broken or odd settings', () => {
    expect(parseGraphics('not json')).toEqual(DEFAULT_GRAPHICS);
    expect(parseGraphics('null')).toEqual(DEFAULT_GRAPHICS);
    expect(parseGraphics('{"quality":"ultra","fps":144}')).toEqual(DEFAULT_GRAPHICS);
  });

  it('draws at half the detail in Fast', () => {
    expect(renderScale({ quality: 'pretty', fps: 60 })).toBe(2);
    expect(renderScale({ quality: 'fast', fps: 60 })).toBe(1);
  });

  it('knows when settings are as light as they go', () => {
    expect(isLightest({ quality: 'fast', fps: 30 })).toBe(true);
    expect(isLightest({ quality: 'fast', fps: 60 })).toBe(false);
  });
});

describe('lag meter', () => {
  it('speaks up after several slow seconds in a row', () => {
    const meter = new LagMeter(60, 3);
    expect(meter.second(30)).toBe(false);
    expect(meter.second(30)).toBe(false);
    expect(meter.second(30)).toBe(true);
  });

  it('starts counting again after a smooth second', () => {
    const meter = new LagMeter(60, 3);
    meter.second(30);
    meter.second(30);
    expect(meter.second(58)).toBe(false);
    expect(meter.second(30)).toBe(false);
  });

  it('judges against the frame rate asked for', () => {
    const meter = new LagMeter(30, 1);
    expect(meter.second(28)).toBe(false); // fine for Steady
    expect(meter.second(15)).toBe(true);
  });
});
