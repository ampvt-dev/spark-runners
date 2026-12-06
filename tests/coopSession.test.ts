/**
 * The co-op session with four pilots, each on a pretend iPad (src/net/fakeLink.ts).
 * Each pilot gets its own copy of the session (in the game there's one per iPad).
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { makeLinkGroup } from '../src/net/fakeLink';
import type { CoopLink, CoopMsg } from '../src/game/coop/protocol';

/** Whose iPad is running right now (the pretend activeProfile() answers with their name). */
const playing = vi.hoisted(() => ({ name: 'Pilot' }));

vi.mock('../src/game/session', () => ({
  activeProfile: () => ({ name: playing.name, avatar: 'hero-1', difficulty: 'ace', loadout: { nose: 'nose.rivet-blaster' } }),
  shipLookOf: () => 1,
}));

type Session = (typeof import('../src/game/coop/coopSession'))['coop'];

/** Runs fn as this pilot's iPad. */
function as<A extends unknown[]>(name: string, fn: (...args: A) => void) {
  return (...args: A) => {
    const before = playing.name;
    playing.name = name;
    try {
      fn(...args);
    } finally {
      playing.name = before;
    }
  };
}

/** The link as seen from this pilot's iPad: everything it hears runs as them. */
function linkFor(name: string, link: CoopLink): CoopLink {
  return {
    get role() {
      return link.role;
    },
    get seat() {
      return link.seat;
    },
    get peers() {
      return link.peers;
    },
    get code() {
      return link.code;
    },
    get status() {
      return link.status;
    },
    get rttMs() {
      return link.rttMs;
    },
    send: (msg) => link.send(msg),
    onMessage: (fn) => link.onMessage(as(name, fn)),
    onStatus: (fn) => link.onStatus(as(name, fn)),
    onPeer: (fn) => link.onPeer(as(name, fn)),
    close: () => link.close(),
  };
}

const NAMES = ['Ann', 'Bo', 'Cy', 'Dee'];

/** Four pilots, each with their own copy of the session (one per iPad), on connected pretend links. */
async function fourPilots() {
  const links = makeLinkGroup<CoopMsg>(4, { latencyMs: 5 });
  const pilots: Session[] = [];
  for (let i = 0; i < 4; i++) {
    vi.resetModules();
    pilots.push((await import('../src/game/coop/coopSession')).coop);
  }
  /** Pilot i starts using their link. */
  const begin = (i: number) => as(NAMES[i]!, () => pilots[i]!.begin(linkFor(NAMES[i]!, links[i]!)))();
  return { pilots, begin };
}

const cardNames = (s: Session) => s.others.map((p) => `${p.seat}:${p.card?.name ?? '?'}`);

beforeEach(() => vi.useFakeTimers({ now: 0 }));
afterEach(() => vi.useRealTimers());

describe('co-op session with four pilots', () => {
  it('everyone learns everyone else’s name and ship', async () => {
    const { pilots, begin } = await fourPilots();
    pilots.forEach((_, i) => begin(i));
    await vi.advanceTimersByTimeAsync(50);
    expect(cardNames(pilots[0]!)).toEqual(['1:Bo', '2:Cy', '3:Dee']);
    expect(cardNames(pilots[2]!)).toEqual(['0:Ann', '1:Bo', '3:Dee']);
    expect(pilots.map((s) => s.seat)).toEqual([0, 1, 2, 3]);
    expect(pilots[0]!.isHost).toBe(true);
    expect(pilots[3]!.card(1)?.name).toBe('Bo');
  });

  it('a pilot who arrives later still hears who is ready', async () => {
    const { pilots, begin } = await fourPilots();
    for (let i = 0; i < 3; i++) begin(i);
    await vi.advanceTimersByTimeAsync(50);
    pilots[1]!.send({ type: 'ready', ready: true }); // Bo, before Dee is listening
    await vi.advanceTimersByTimeAsync(50);
    begin(3); // Dee says hello; Bo answers with his name, and that he's ready
    await vi.advanceTimersByTimeAsync(50);
    expect(pilots[3]!.others.find((p) => p.seat === 1)).toMatchObject({ ready: true, card: { name: 'Bo' } });
    expect(pilots[3]!.others.find((p) => p.seat === 2)?.ready).toBe(false);
  });

  it('hearing that someone is ready never sets off more messages', async () => {
    const { pilots, begin } = await fourPilots();
    pilots.forEach((_, i) => begin(i));
    await vi.advanceTimersByTimeAsync(50);
    let heard = 0;
    pilots.forEach((s) => s.on(() => heard++));
    pilots[1]!.send({ type: 'ready', ready: true });
    await vi.advanceTimersByTimeAsync(500);
    expect(heard).toBe(3); // the other three heard it once, and that's all
  });

  it('launches the host with the ready guests', async () => {
    const { pilots, begin } = await fourPilots();
    pilots.forEach((_, i) => begin(i));
    await vi.advanceTimersByTimeAsync(50);
    expect(pilots[0]!.canLaunch).toBe(false); // nobody ready yet
    pilots[1]!.send({ type: 'ready', ready: true });
    pilots[3]!.send({ type: 'ready', ready: true });
    await vi.advanceTimersByTimeAsync(50);
    expect(pilots[0]!.launchCrew).toEqual([0, 1, 3]);
    expect(pilots[0]!.canLaunch).toBe(true);
    expect(pilots[1]!.canLaunch).toBe(false); // only the host launches
  });

  it("ignores a guest sending the host's messages", async () => {
    const { pilots, begin } = await fourPilots();
    pilots.forEach((_, i) => begin(i));
    await vi.advanceTimersByTimeAsync(50);
    const starts: number[] = [];
    pilots[3]!.on((msg, from) => msg.type === 'start' && starts.push(from));
    pilots[2]!.send({ type: 'picking', levelId: 'rustfall-2' });
    pilots[2]!.send({ type: 'start', levelId: 'rustfall-2', startAt: 0, world: 'ace', crew: [0, 1, 2, 3] });
    await vi.advanceTimersByTimeAsync(50);
    expect(pilots[3]!.hostPicking).toBeNull();
    expect(starts).toEqual([]);
    pilots[0]!.send({ type: 'picking', levelId: 'rustfall-1' });
    pilots[0]!.send({ type: 'start', levelId: 'rustfall-1', startAt: 0, world: 'ace', crew: [0, 1, 2, 3] });
    await vi.advanceTimersByTimeAsync(50);
    expect(pilots[3]!.hostPicking).toBe('rustfall-1');
    expect(starts).toEqual([0]);
  });

  it('tells everyone which seat left, and the game goes on for the rest', async () => {
    const { pilots, begin } = await fourPilots();
    pilots.forEach((_, i) => begin(i));
    await vi.advanceTimersByTimeAsync(50);
    const left: number[] = [];
    pilots[0]!.onLeft((seat) => left.push(seat));
    pilots[2]!.leave();
    await vi.advanceTimersByTimeAsync(50);
    expect(left).toEqual([2]);
    expect(cardNames(pilots[0]!)).toEqual(['1:Bo', '3:Dee']);
    expect(pilots[0]!.status).toBe('connected');
  });

  it("tells the guests when the host leaves (seat 0)", async () => {
    const { pilots, begin } = await fourPilots();
    pilots.forEach((_, i) => begin(i));
    await vi.advanceTimersByTimeAsync(50);
    const left: number[] = [];
    pilots[1]!.onLeft((seat) => left.push(seat));
    pilots[0]!.leave();
    await vi.advanceTimersByTimeAsync(50);
    expect(left).toEqual([0]);
  });
});
