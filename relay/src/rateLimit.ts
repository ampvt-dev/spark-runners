/**
 * RATE LIMIT: stops one player flooding the other with messages.
 *
 * It's a "token bucket". Picture a bucket that holds up to `burst` tokens and
 * refills at `perSecond` tokens a second. Every message costs one token. If
 * the bucket is empty, the message is dropped. So a player can send a quick
 * burst, but over time never more than `perSecond` messages a second.
 *
 * The time is passed in (instead of reading the clock) so tests can pretend
 * time has passed.
 */
export class TokenBucket {
  private tokens: number;
  private lastRefill: number;

  constructor(
    private readonly perSecond: number,
    private readonly burst: number,
    now: number,
  ) {
    this.tokens = burst;
    this.lastRefill = now;
  }

  /** Spends one token if there is one. True = send the message, false = drop it. */
  take(now: number): boolean {
    const seconds = Math.max(0, now - this.lastRefill) / 1000;
    this.tokens = Math.min(this.burst, this.tokens + seconds * this.perSecond);
    this.lastRefill = now;
    if (this.tokens < 1) return false;
    this.tokens -= 1;
    return true;
  }
}
