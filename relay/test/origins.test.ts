import { describe, expect, it } from 'vitest';
import { corsHeaders, isAllowedOrigin } from '../src/origins';

describe('allowed origins', () => {
  it('let in the published game', () => {
    expect(isAllowedOrigin('https://ampvt-dev.github.io')).toBe(true);
  });

  it('let in local and home Wi-Fi testing on any port', () => {
    expect(isAllowedOrigin('http://localhost')).toBe(true);
    expect(isAllowedOrigin('http://localhost:5173')).toBe(true);
    expect(isAllowedOrigin('http://127.0.0.1:4173')).toBe(true);
    expect(isAllowedOrigin('http://192.168.1.20:5173')).toBe(true);
    expect(isAllowedOrigin('http://192.168.0.5')).toBe(true);
  });

  it('keep out other sites, including look-alikes', () => {
    expect(isAllowedOrigin('https://example.com')).toBe(false);
    expect(isAllowedOrigin('http://ampvt-dev.github.io')).toBe(false); // not https
    expect(isAllowedOrigin('https://ampvt-dev.github.io.evil.com')).toBe(false);
    expect(isAllowedOrigin('https://someone-else.github.io')).toBe(false);
    expect(isAllowedOrigin('http://localhost.evil.com')).toBe(false);
    expect(isAllowedOrigin('http://localhost:5173.evil.com')).toBe(false);
    expect(isAllowedOrigin('http://192.168.1.20.evil.com')).toBe(false);
    expect(isAllowedOrigin('http://10.0.0.5:5173')).toBe(false);
    expect(isAllowedOrigin('null')).toBe(false);
  });

  it('get CORS headers only when allowed', () => {
    expect(corsHeaders('http://localhost:5173')['Access-Control-Allow-Origin']).toBe('http://localhost:5173');
    expect(corsHeaders('https://example.com')).toEqual({});
    expect(corsHeaders(null)).toEqual({});
  });
});
