/**
 * BOSSES IN CO-OP: both iPads must agree on which parts are shot off and
 * when (and where) a signature move happens. The host decides; the guest
 * follows. These check the pure rules: the boss state and the move plan
 * survive the trip between iPads (as JSON), and armor only ever goes DOWN.
 */
import { describe, expect, it } from 'vitest';
import type { CoopMsg } from '../src/game/coop/protocol';
import type { SignatureMove } from '../src/data/types';
import { type Field, moveFrom, moveTiming, planMove } from '../src/systems/bossMoves';
import { partKey } from '../src/systems/bossParts';
import { type BossHealth, HitBatch, reconcileBoss, reconcileParts } from '../src/systems/coop';

/** Sends something to the other iPad and back out, the way the link does. */
const overTheLink = <T>(thing: T): T => JSON.parse(JSON.stringify(thing)) as T;

describe('boss parts in co-op', () => {
  it("lowers each part's armor to the host's, never raises it", () => {
    expect(reconcileParts([18, 18], [0, 14])).toEqual([0, 14]);
    expect(reconcileParts([5, 18], [9, 18])).toBeNull(); // mine is lower already: keep it
    expect(reconcileParts([5, 18], [9, 10])).toEqual([5, 10]);
    expect(reconcileParts([18, 18], [18, 18])).toBeNull(); // nothing to fix
  });

  it('ignores a parts list that does not match (a different phase, or no parts)', () => {
    expect(reconcileParts([18, 18], [0])).toBeNull();
    expect(reconcileParts(undefined, [0, 0])).toBeNull();
    expect(reconcileParts([18, 18], undefined)).toBeNull();
  });

  it('round-trips the boss state from the host to the guest', () => {
    const host: BossHealth = { phase: 0, armor: 84, parts: [0, 14] };
    const guest: BossHealth = { phase: 0, armor: 84, parts: [18, 18] };
    expect(reconcileBoss(guest, overTheLink(host))).toEqual({ phase: 0, armor: 84, parts: [0, 14] });
  });

  it('fixes the core and the parts together', () => {
    const fix = reconcileBoss({ phase: 0, armor: 90, parts: [10, 18] }, { phase: 0, armor: 70, parts: [12, 0] });
    expect(fix).toEqual({ phase: 0, armor: 70, parts: [10, 0] }); // part 1 stays at my lower 10
  });

  it("takes the host's new phase whole, parts and all", () => {
    expect(reconcileBoss({ phase: 0, armor: 5, parts: [0, 0] }, { phase: 1, armor: 120 })).toEqual({ phase: 1, armor: 120 });
    expect(reconcileBoss({ phase: 3, armor: 60 }, { phase: 4, armor: 200, parts: [41] })).toEqual({ phase: 4, armor: 200, parts: [41] });
  });

  it("never lets an old message from the host's last phase change my parts", () => {
    expect(reconcileBoss({ phase: 1, armor: 100, parts: [30] }, { phase: 0, armor: 2, parts: [0, 0] })).toBeNull();
  });

  it('adds up hits on parts by name, and sends them with the tick', () => {
    const batch = new HitBatch();
    batch.addPart(partKey(0, 'plate-left'), 3);
    batch.addPart(partKey(0, 'plate-left'), 2);
    batch.addPart(partKey(0, 'plate-right'), 1);
    expect(batch.empty).toBe(false);
    const out = batch.take();
    expect(out.parts).toEqual([
      ['0:plate-left', 5],
      ['0:plate-right', 1],
    ]);
    expect(out.hits).toEqual([]);
    expect(batch.empty).toBe(true);
    expect(batch.take().parts).toEqual([]);
  });
});

describe('signature moves in co-op', () => {
  const FIELD: Field = { w: 768, floor: 816 };
  const moves: SignatureMove[] = [
    { kind: 'lunge', every: [5, 7], reach: 560, sprite: 'jaw', from: { x: 0, y: 120 } },
    { kind: 'sweep', every: [7, 9], gap: 210, color: 0x9b8cff },
    { kind: 'charge', every: [7, 9] },
    { kind: 'drop', every: [7, 9], sprite: 'junk', count: 3, shots: 6 },
  ];

  it("plays the host's move the same way on the guest's iPad", () => {
    const boss = { x: 420, y: 190, radius: 150 };
    for (const [slot, move] of moves.entries()) {
      // The host plans it (with its own dice) and sends it...
      const from = moveFrom(move, boss, null);
      const plan = planMove(move, { from, target: [300, 734], radius: 150, field: FIELD, pace: 1.15, rand: Math.random });
      const msg: CoopMsg = { type: 'bossMove', phase: 2, slot, at: plan.at, pace: plan.pace };
      const got = overTheLink(msg);
      if (got.type !== 'bossMove') throw new Error('wrong message');
      // ...and the guest's boss, in the same spot, times it exactly the same
      expect(got.slot).toBe(slot);
      expect(got.phase).toBe(2);
      expect(moveTiming(move, { at: got.at, pace: got.pace }, from, FIELD)).toEqual(moveTiming(move, plan, from, FIELD));
      expect(got.at).toEqual(plan.at);
    }
  });

  it('uses the host pace, so a Supernova host and a campaign guest still agree', () => {
    const move = moves[2];
    const from = moveFrom(move, { x: 384, y: 190, radius: 150 }, null);
    const plan = planMove(move, { from, target: [384, 734], radius: 150, field: FIELD, pace: 1.15 * 1.25, rand: Math.random });
    const guestTiming = moveTiming(move, overTheLink(plan), from, FIELD);
    expect(guestTiming).toEqual(moveTiming(move, plan, from, FIELD));
  });
});
