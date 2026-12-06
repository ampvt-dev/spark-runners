/**
 * SECRET LEVEL: the Junk Vault. Old Kestrel's hidden stash of scrap.
 *
 * Opens when you scrap all three Glint Drones in Crawler Canyon.
 * It breaks the usual rules: it's short, the robots are mostly harmless,
 * and until you clear it, every robot drops double scrap (scrapBonus).
 * A treasure run! (Replays pay normal scrap, so it can't be farmed forever.)
 */
import type { Level } from '../../../types';
import { MID, g, sp, w } from './helpers';

export const RUSTFALL_VAULT: Level = {
  id: 'rustfall-vault',
  name: 'Junk Vault',
  world: 'rustfall',
  lengthSecs: 75,
  checkpoints: [],
  scenery: 'rustfall-vault',
  music: 'den',
  intro: "A secret vault, full of scrap! Grab everything!",
  clearLine: "We're rich! Well, scrap-rich. The best kind of rich.",
  story: { before: 'rustfall-vault-before', after: 'rustfall-vault-after' },
  scrapBonus: 2,
  flyers: { enemies: ['rustfall-glint', 'rustfall-swooper'], every: [2, 3.5], quietNear: 1 },
  // Things on the ground: heaps and heaps of scrap (it's a vault!), and one Scrap Fort
  ground: [
    g(4, 'junk-heap', 160),
    g(13, 'junk-heap', 610),
    g(22, 'junk-heap', 180),
    g(30, 'scrap-fort', 600),
    g(42, 'junk-heap', 170),
    g(50, 'junk-heap', 620),
    g(58, 'junk-heap', 150),
  ],
  carriers: [{ at: 29, enemy: 'swooper', boost: 'zoom-juice' }, { at: 47, enemy: 'hauler', boost: 'full-blast' }],
  waves: [
    w(2, 'swooper', 5, 'v', 'swoop', MID),
    w(6, 'glint', 3, 'line', 'zigzag', MID, { spacing: 200 }),
    ...sp.crossfire(11, 'swooper', 3), // SET PIECE: swoopers criss-cross the screen
    w(16, 'hauler', 1, 'single', 'hover', 200, { mirror: true }),
    w(23, 'glint', 4, 'box', 'zigzag', MID, { spacing: 140 }),
    w(29, 'swooper', 7, 'v', 'swoop', 210, { mirror: true, spacing: 80 }),
    w(35, 'drone', 6, 'arc', 'sway', MID, { spacing: 85 }),
    w(41, 'glint', 5, 'v', 'zigzag', MID, { spacing: 110 }),
    w(47, 'hauler', 1, 'single', 'hover', MID),
    ...sp.conveyor(52, 'swooper', 4), // SET PIECE: swoopers roll down the middle in pairs, then split
    w(58, 'glint', 6, 'pincer', 'zigzag', MID, { spacing: 90 }),
    w(64, 'swooper', 6, 'column', 'swoop', 120, { mirror: true, spacing: 80 }),
  ],
};
