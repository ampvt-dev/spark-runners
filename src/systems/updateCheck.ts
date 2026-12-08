/**
 * NEW-VERSION NEWS
 *
 * The game asks the website "is there a newer version?" when it starts. But an
 * iPhone or iPad mostly just hides a home-screen game and brings it back later,
 * so it also asks again whenever the game comes back on screen, and every few
 * minutes while it's open (never more than once a minute).
 *
 * When a newer version has downloaded, UpdateNews tells whoever is listening
 * (the title screen), so the "Update game" button can pop up right away instead
 * of waiting for the next visit to the title screen.
 *
 * src/pwa.ts does the asking; this file is the plain rules, so tests can check them.
 */

/** Ask again at most this often (coming back to the game, or the timer). */
export const MIN_CHECK_GAP_MS = 60 * 1000;

/** While the game stays open, ask this often. */
export const CHECK_EVERY_MS = 10 * 60 * 1000;

/** True when it's been long enough since the last question to ask again. */
export function timeToCheck(lastCheckMs: number, nowMs: number, gapMs = MIN_CHECK_GAP_MS): boolean {
  return nowMs - lastCheckMs >= gapMs;
}

type Listener = () => void;

/** Remembers whether a new version is ready, and tells listeners the moment it is. */
export class UpdateNews {
  private ready = false;
  private listeners = new Set<Listener>();

  /** True once a newer version has downloaded and is waiting. */
  get isReady(): boolean {
    return this.ready;
  }

  /** Called once a newer version has downloaded. Tells each listener once. */
  tell(): void {
    if (this.ready) return;
    this.ready = true;
    for (const fn of [...this.listeners]) fn();
    this.listeners.clear();
  }

  /**
   * Runs fn when a new version is ready: right now if it already is, otherwise
   * later. Returns a function that stops listening (for when a screen closes).
   */
  whenReady(fn: Listener): () => void {
    if (this.ready) {
      fn();
      return () => {};
    }
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }
}
