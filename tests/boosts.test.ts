import { describe, expect, it } from 'vitest';
import { BOOSTS, BOOST_END_SOUND, BOOST_KINDS } from '../src/data/boosts';
import { getAsset } from '../src/data/assets';
import { NOSE_CANNONS } from '../src/data/noseCannons';
import { TAIL_GUNS } from '../src/data/tailGuns';
import { LEVELS } from '../src/data/worlds';
import type { Level, Wave } from '../src/data/types';
import {
  BoostTimers,
  MAX_POWER,
  RARE_CHANCE,
  TOUGH_ARMOR,
  ZOOM_SPEED,
  boostDrop,
  carrierBoost,
  carrierMeans,
  isCarrierSlot,
  isTough,
  powerLevelNow,
  topSpeed,
} from '../src/systems/boosts';
import { wavesFor } from '../src/systems/elites';

describe('the three rare power-ups', () => {
  it('last 10, 5 and 20 seconds', () => {
    expect(BOOSTS['full-blast'].secs).toBe(10);
    expect(BOOSTS['shimmer-shell'].secs).toBe(5);
    expect(BOOSTS['zoom-juice'].secs).toBe(20);
  });

  it('each has its own name, color, pickup picture and sound', () => {
    expect(new Set(BOOST_KINDS.map((k) => BOOSTS[k].name)).size).toBe(3);
    expect(new Set(BOOST_KINDS.map((k) => BOOSTS[k].color)).size).toBe(3);
    for (const kind of BOOST_KINDS) {
      const pickup = getAsset(`pickup-${kind}`);
      expect(pickup.kind).toBe('image');
      expect(pickup.kind === 'image' && pickup.maker, kind).toBe('code'); // code draws it; art optional
      expect(getAsset(BOOSTS[kind].sound).kind).toBe('sound');
    }
    expect(getAsset(BOOST_END_SOUND).kind).toBe('sound');
  });
});

describe('power-up timers', () => {
  it('start full and count down to nothing', () => {
    const t = new BoostTimers();
    expect(t.has('zoom-juice')).toBe(false);
    t.start('zoom-juice');
    expect(t.has('zoom-juice')).toBe(true);
    expect(t.share('zoom-juice')).toBe(1);
    t.tick(5);
    expect(t.secsLeft('zoom-juice')).toBe(15);
    expect(t.share('zoom-juice')).toBe(0.75);
    t.tick(16);
    expect(t.has('zoom-juice')).toBe(false);
    expect(t.secsLeft('zoom-juice')).toBe(0);
  });

  it('grabbing the same one again starts it over, but never adds up past full', () => {
    const t = new BoostTimers();
    t.start('shimmer-shell');
    t.tick(4);
    t.start('shimmer-shell');
    expect(t.secsLeft('shimmer-shell')).toBe(5);
    t.start('shimmer-shell');
    expect(t.secsLeft('shimmer-shell')).toBe(5);
  });

  it('two (or three) at once each keep their own time', () => {
    const t = new BoostTimers();
    t.start('full-blast');
    t.start('shimmer-shell');
    t.tick(6);
    expect(t.has('full-blast')).toBe(true);
    expect(t.has('shimmer-shell')).toBe(false);
    t.start('zoom-juice');
    expect(t.has('full-blast') && t.has('zoom-juice')).toBe(true);
    t.clear();
    expect(BOOST_KINDS.some((k) => t.has(k))).toBe(false);
  });
});

describe('what each power-up does', () => {
  it('Full Blast shoots at power 11, the top of every gun', () => {
    expect(powerLevelNow(3, true)).toBe(MAX_POWER);
    expect(powerLevelNow(3, false)).toBe(3);
    for (const nose of NOSE_CANNONS) expect(nose.levels.length, nose.id).toBe(MAX_POWER);
    for (const tail of TAIL_GUNS) for (const mode of tail.modes) expect(mode.levels.length, tail.id).toBe(MAX_POWER);
  });

  it('Zoom Juice makes the ship much faster', () => {
    expect(ZOOM_SPEED).toBeGreaterThanOrEqual(1.5);
    expect(topSpeed(900, true)).toBe(900 * ZOOM_SPEED);
    expect(topSpeed(900, false)).toBe(900);
  });
});

describe('carriers', () => {
  const wave = (extra: Partial<Wave>): Wave => ({ at: 10, enemy: 'rustfall-drone', count: 5, formation: 'v', path: 'sway', x: 384, ...extra });
  const level = { id: 'test', world: 'rustfall', waves: [], carriers: [{ at: 10, enemy: 'drone', boost: 'zoom-juice' }, { tag: 'shiny', boost: 'full-blast' }] } as unknown as Level;

  it('are named by wave time and robot (short names get the world in front)', () => {
    expect(carrierMeans({ at: 10, enemy: 'drone', boost: 'zoom-juice' }, 'rustfall', wave({}))).toBe(true);
    expect(carrierMeans({ at: 10, enemy: 'rustfall-drone', boost: 'zoom-juice' }, 'rustfall', wave({}))).toBe(true);
    expect(carrierMeans({ at: 11, enemy: 'drone', boost: 'zoom-juice' }, 'rustfall', wave({}))).toBe(false);
    expect(carrierMeans({ at: 10, enemy: 'swooper', boost: 'zoom-juice' }, 'rustfall', wave({}))).toBe(false);
    expect(carrierBoost(level, wave({}))).toBe('zoom-juice');
  });

  it('or by a wave tag', () => {
    expect(carrierBoost(level, wave({ at: 50, enemy: 'rustfall-hauler', tag: 'shiny' }))).toBe('full-blast');
    expect(carrierBoost(level, wave({ at: 50, enemy: 'rustfall-hauler' }))).toBe(null);
  });

  it("never in Supernova's extra waves or echoes", () => {
    expect(carrierBoost(level, wave({ supernovaOnly: true }))).toBe(null);
  });

  it('only the last robot of the formation carries it, and only on the wave side (not its mirror copy)', () => {
    expect(isCarrierSlot(0, 4, 5)).toBe(true);
    expect(isCarrierSlot(0, 0, 5)).toBe(false);
    expect(isCarrierSlot(1, 4, 5)).toBe(false);
    expect(isCarrierSlot(0, 0, 1)).toBe(true); // a lone robot carries it itself
  });
});

describe('drops', () => {
  it('a carrier always drops its own power-up', () => {
    expect(boostDrop('shimmer-shell', 3, 0.99, 0.99)).toBe('shimmer-shell');
  });

  it('a tough robot rarely drops one (1 in 20), picked at random', () => {
    expect(RARE_CHANCE).toBeLessThanOrEqual(0.1);
    expect(isTough(TOUGH_ARMOR)).toBe(true);
    expect(boostDrop(null, 24, RARE_CHANCE + 0.01, 0.5)).toBe(null);
    expect(boostDrop(null, 24, 0, 0)).toBe('full-blast');
    expect(boostDrop(null, 24, 0, 0.5)).toBe('shimmer-shell');
    expect(boostDrop(null, 24, 0, 0.99)).toBe('zoom-juice');
    expect(boostDrop(null, 24, 0, 1)).toBe('zoom-juice'); // never past the end of the list
  });

  it('small robots never drop one unless they carry it', () => {
    expect(isTough(TOUGH_ARMOR - 1)).toBe(false);
    expect(boostDrop(null, 3, 0, 0)).toBe(null);
  });
});

describe('every level', () => {
  for (const level of LEVELS) {
    it(`${level.id} has one or two carriers, each meaning exactly one real wave`, () => {
      const carriers = level.carriers ?? [];
      expect(carriers.length).toBeGreaterThanOrEqual(1);
      expect(carriers.length).toBeLessThanOrEqual(2);
      for (const c of carriers) {
        const campaign = wavesFor(level, false).filter((w) => carrierMeans(c, level.world, w));
        expect(campaign.length, JSON.stringify(c)).toBe(1);
        expect(campaign[0].at, JSON.stringify(c)).toBeGreaterThan(0); // (boss helpers come in waves 'at 0': they never carry)
        expect(campaign[0].tag, 'secret robots are prize enough').toBeUndefined();
      }
      // Supernova sends the same carriers (its echoes and extra waves never carry)
      const supernova = wavesFor(level, true).filter((w) => carrierBoost(level, w) !== null);
      expect(supernova.length).toBe(carriers.length);
    });
  }

  it('the carriers hand out all three power-ups across the galaxy', () => {
    const given = new Set(LEVELS.flatMap((l) => (l.carriers ?? []).map((c) => c.boost)));
    expect([...given].sort()).toEqual([...BOOST_KINDS].sort());
  });
});
