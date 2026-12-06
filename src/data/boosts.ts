/**
 * RARE POWER-UPS (playtest note 8): three timed treats that only last a little while.
 *
 *   Full Blast     every gun at power 11, for 10 seconds
 *   Shimmer Shell  nothing can hurt your ship, for 5 seconds (it shimmers)
 *   Zoom Juice     your ship follows your finger twice as fast, for 20 seconds
 *
 * Where they come from: each level names one or two CARRIER robots (they glow
 * and wear a badge, and always drop one), and big tough robots have a small
 * chance to drop one too. The rules are in src/systems/boosts.ts, and what
 * the droid says the first time is in src/ui/DroidTips.ts (BOOST_TIPS).
 *
 * Each one only changes the ship of the pilot who grabs it, even in co-op.
 */
import type { BoostKind } from './types';

export interface Boost {
  kind: BoostKind;
  name: string; // what kids see: "Full Blast"
  secs: number; // how long it lasts
  color: number; // its glow, badge and HUD bar color
  sound: string; // played when you grab it
}

export const BOOSTS: Record<BoostKind, Boost> = {
  'full-blast': { kind: 'full-blast', name: 'Full Blast', secs: 10, color: 0xff9a3c, sound: 'sfx-boost-full-blast' },
  'shimmer-shell': { kind: 'shimmer-shell', name: 'Shimmer Shell', secs: 5, color: 0xff8fd8, sound: 'sfx-boost-shimmer-shell' },
  'zoom-juice': { kind: 'zoom-juice', name: 'Zoom Juice', secs: 20, color: 0x9fe04a, sound: 'sfx-boost-zoom-juice' },
};

/** All three, in the order the HUD lists them. */
export const BOOST_KINDS: BoostKind[] = ['full-blast', 'shimmer-shell', 'zoom-juice'];

/** The sound when a power-up runs out. */
export const BOOST_END_SOUND = 'sfx-boost-end';
