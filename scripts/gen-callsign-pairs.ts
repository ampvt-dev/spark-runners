/**
 * Writes design/callsign-pairs.md: every leaderboard callsign (adjective +
 * noun), for a grown-up to read once before the leaderboard goes online.
 *
 * Run it with:  npx tsx scripts/gen-callsign-pairs.ts
 *
 * Never edit design/callsign-pairs.md by hand: change the words in
 * src/data/callsigns.ts and run this again. (tests/callsigns.test.ts fails
 * if the file is out of date.)
 */
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { pairsReviewMarkdown } from '../src/systems/callsigns';

const ROOT = join(import.meta.dirname, '..');
const file = join(ROOT, 'design', 'callsign-pairs.md');
writeFileSync(file, pairsReviewMarkdown());
console.log(`Wrote ${file}`);
