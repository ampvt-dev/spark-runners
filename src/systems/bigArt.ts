/**
 * BIG PICTURES: which full-screen pictures to keep in memory.
 *
 * Full-screen pictures (level grounds, the title, story pictures...) are huge.
 * Each one takes about 6 MB of memory once it's unpacked, and holding all of
 * them at once made iPhones run out of memory and close the game.
 *
 * So each screen asks for the big pictures it shows, and lets go of them when
 * it closes. A few let-go pictures are kept as "spares", because the next
 * screen often wants the same ground. When there are too many spares, the
 * oldest ones are thrown away.
 *
 * This file only does the bookkeeping, so it can be tested on its own.
 * src/game/art.ts does the real loading and throwing away.
 */

export class BigArtKeeper {
  /** Picture → the screens showing it right now. */
  private users = new Map<string, Set<string>>();
  /** Pictures no screen is showing, oldest first. */
  private spares: string[] = [];

  /** `spareLimit`: how many let-go pictures may stay in memory. */
  constructor(private readonly spareLimit: number) {}

  /** A screen starts showing a picture. */
  use(picture: string, screen: string): void {
    const screens = this.users.get(picture) ?? new Set<string>();
    screens.add(screen);
    this.users.set(picture, screens);
    this.spares = this.spares.filter((p) => p !== picture); // it's not a spare any more
  }

  /**
   * A screen closes and lets go of all its pictures.
   * Returns the pictures to throw away now (the oldest spares over the limit).
   */
  release(screen: string): string[] {
    for (const [picture, screens] of this.users) {
      if (!screens.delete(screen) || screens.size > 0) continue;
      this.users.delete(picture);
      this.spares.push(picture); // nobody shows it now: keep it as the newest spare
    }
    const throwAway: string[] = [];
    while (this.spares.length > this.spareLimit) throwAway.push(this.spares.shift()!);
    return throwAway;
  }

  /** True while some screen is showing the picture. */
  inUse(picture: string): boolean {
    return (this.users.get(picture)?.size ?? 0) > 0;
  }

  /** How many big pictures are being shown or kept as spares. */
  get kept(): number {
    return this.users.size + this.spares.length;
  }
}
