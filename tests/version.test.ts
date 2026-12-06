/**
 * THE VERSION LINE: the title screen says which release this is.
 */
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { versionLine, versionName } from '../src/systems/version';

describe('the version line', () => {
  it('reads cleanly', () => {
    expect(versionName('1.0.0')).toBe('Version 1.0');
    expect(versionName('1.1.0')).toBe('Version 1.1');
    expect(versionName('1.0.2')).toBe('Version 1.0.2');
  });

  it('shows the game, the version, the build time and any extras', () => {
    expect(versionLine('1.0.0', 'Dec 6, 3:12 PM', ['installed'])).toBe('Spark Runners · Version 1.0 · built Dec 6, 3:12 PM · installed');
    expect(versionLine('1.0.0', 'Dec 6, 3:12 PM')).toBe('Spark Runners · Version 1.0 · built Dec 6, 3:12 PM');
  });

  it('is the shipped 1.0 (or later), not a test build', () => {
    const pkg = JSON.parse(readFileSync('package.json', 'utf8')) as { version: string };
    expect(Number(pkg.version.split('.')[0])).toBeGreaterThanOrEqual(1);
    expect(readFileSync('src/scenes/TitleScene.ts', 'utf8')).not.toContain('test build');
  });
});
