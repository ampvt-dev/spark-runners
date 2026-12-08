import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { CHECK_EVERY_MS, MIN_CHECK_GAP_MS, UpdateNews, timeToCheck } from '../src/systems/updateCheck';

describe('asking for a new version', () => {
  it('asks again at most once a minute', () => {
    expect(timeToCheck(0, 1_000_000)).toBe(true); // never asked yet
    expect(timeToCheck(1_000_000, 1_000_000 + 30_000)).toBe(false);
    expect(timeToCheck(1_000_000, 1_000_000 + MIN_CHECK_GAP_MS)).toBe(true);
  });

  it('the timer asks less often than coming back to the game can', () => {
    expect(CHECK_EVERY_MS).toBeGreaterThan(MIN_CHECK_GAP_MS);
  });
});

describe('telling the title screen', () => {
  it('a screen that is already listening hears the news the moment it arrives', () => {
    const news = new UpdateNews();
    let heard = 0;
    news.whenReady(() => heard++);
    expect(heard).toBe(0);
    news.tell();
    expect(heard).toBe(1);
    expect(news.isReady).toBe(true);
  });

  it('a screen that opens after the news hears it right away', () => {
    const news = new UpdateNews();
    news.tell();
    let heard = 0;
    news.whenReady(() => heard++);
    expect(heard).toBe(1);
  });

  it('news is only told once, even if the update is found twice', () => {
    const news = new UpdateNews();
    let heard = 0;
    news.whenReady(() => heard++);
    news.tell();
    news.tell();
    expect(heard).toBe(1);
  });

  it('a closed screen stops listening, so it never draws a button', () => {
    const news = new UpdateNews();
    let heard = 0;
    const stop = news.whenReady(() => heard++);
    stop();
    news.tell();
    expect(heard).toBe(0);
  });
});

describe('wiring (read from the files, since Phaser and the service worker cannot load in tests)', () => {
  const pwa = readFileSync(new URL('../src/pwa.ts', import.meta.url), 'utf8');
  const title = readFileSync(new URL('../src/scenes/TitleScene.ts', import.meta.url), 'utf8');

  it('the game asks again when it comes back on screen and on a timer', () => {
    expect(pwa).toMatch(/visibilitychange/);
    expect(pwa).toMatch(/setInterval\(.*checkForUpdate/);
  });

  it('the title screen listens for news and stops when it closes', () => {
    expect(title).toMatch(/whenUpdateReady\(/);
    expect(title).toMatch(/SHUTDOWN, stopListening/);
  });
});
