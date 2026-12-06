// Only the published game may use the leaderboard (plus this computer, when testing).
import { describe, expect, it } from 'vitest';
import { corsHeaders, isAllowedOrigin } from '../src/origins';

describe('isAllowedOrigin', () => {
  it('lets in the published game', () => {
    expect(isAllowedOrigin('https://ampvt-dev.github.io', false)).toBe(true);
  });

  it('turns away every other site', () => {
    for (const origin of [
      'http://ampvt-dev.github.io',
      'https://ampvt-dev.github.io.evil.example',
      'https://evil.example',
      'https://someone.github.io',
      'https://ampvt-dev.github.io/',
      'null',
      '',
    ]) {
      expect(isAllowedOrigin(origin, false)).toBe(false);
      expect(isAllowedOrigin(origin, true)).toBe(false);
    }
    expect(isAllowedOrigin(null, true)).toBe(false);
  });

  it('only lets in this computer when ALLOW_LOCAL is on', () => {
    for (const origin of ['http://localhost:5173', 'http://127.0.0.1:5195', 'http://localhost']) {
      expect(isAllowedOrigin(origin, false)).toBe(false);
      expect(isAllowedOrigin(origin, true)).toBe(true);
    }
    expect(isAllowedOrigin('http://192.168.1.20:5173', true)).toBe(false);
    expect(isAllowedOrigin('http://localhost.evil.example', true)).toBe(false);
  });
});

describe('corsHeaders', () => {
  it('names the published game, and only it', () => {
    expect(corsHeaders('https://ampvt-dev.github.io', false)['Access-Control-Allow-Origin']).toBe('https://ampvt-dev.github.io');
    expect(corsHeaders('https://evil.example', false)).toEqual({});
    expect(corsHeaders(null, false)).toEqual({});
    expect(corsHeaders('http://localhost:5173', false)).toEqual({});
  });

  it('never says "any site" (*)', () => {
    const headers = corsHeaders('https://ampvt-dev.github.io', true);
    expect(Object.values(headers)).not.toContain('*');
  });
});
