import { describe, expect, it } from 'vitest';
import { TokenBucket } from '../src/rateLimit';

/** How many of `count` messages sent at time `now` get through. */
function sendMany(bucket: TokenBucket, count: number, now: number): number {
  let sent = 0;
  for (let i = 0; i < count; i++) if (bucket.take(now)) sent++;
  return sent;
}

describe('rate limit', () => {
  it('lets a burst through, then drops the extras', () => {
    const bucket = new TokenBucket(60, 60, 0);
    expect(sendMany(bucket, 100, 0)).toBe(60);
    expect(bucket.take(0)).toBe(false);
  });

  it('refills over time, about 60 a second', () => {
    const bucket = new TokenBucket(60, 60, 0);
    sendMany(bucket, 60, 0);
    expect(sendMany(bucket, 100, 500)).toBe(30); // half a second = 30 more
    expect(sendMany(bucket, 100, 1500)).toBe(60); // a whole second refills the bucket
  });

  it('never holds more than a full bucket, however long it waits', () => {
    const bucket = new TokenBucket(60, 60, 0);
    expect(sendMany(bucket, 1000, 60_000)).toBe(60);
  });

  it('keeps up with a steady 30 messages a second forever', () => {
    const bucket = new TokenBucket(60, 60, 0);
    let dropped = 0;
    for (let t = 0; t < 10_000; t += 33) if (!bucket.take(t)) dropped++;
    expect(dropped).toBe(0);
  });

  it('ignores the clock going backwards', () => {
    const bucket = new TokenBucket(60, 60, 1000);
    sendMany(bucket, 60, 1000);
    expect(bucket.take(500)).toBe(false);
  });
});
