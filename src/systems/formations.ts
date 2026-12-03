/**
 * FORMATIONS: where each robot in a group starts, relative to the group's center.
 *
 * Robots fly DOWN the screen, so "in front" means lower (bigger y) and
 * "behind" means higher up (smaller y). Every shape is symmetric.
 */
import type { Formation } from '../data/types';
import type { Point } from './motion';

/** Offsets from the group center for `count` robots, `spacing` apart. */
export function formationSlots(formation: Formation, count: number, spacing: number): Point[] {
  // "+ 0" turns any -0 into a plain 0, so slots compare cleanly
  return slotsFor(formation, count, spacing).map((s) => ({ x: s.x + 0, y: s.y + 0 }));
}

function slotsFor(formation: Formation, count: number, spacing: number): Point[] {
  const n = Math.max(1, Math.floor(count));
  const slots: Point[] = [];
  const mid = (n - 1) / 2;

  switch (formation) {
    case 'single':
      return [{ x: 0, y: 0 }];

    case 'line': // side by side
      for (let i = 0; i < n; i++) slots.push({ x: (i - mid) * spacing, y: 0 });
      return slots;

    case 'v': {
      // A leader in front with wings trailing behind, like an arrowhead.
      // With an even number there's no leader: the front pair leads together.
      const odd = n % 2 === 1;
      if (odd) slots.push({ x: 0, y: 0 });
      const pairs = Math.floor(n / 2);
      for (let r = 1; r <= pairs; r++) {
        const across = odd ? r : r - 0.5;
        const back = odd ? r : r - 1;
        for (const side of [-1, 1]) slots.push({ x: side * across * spacing * 0.8, y: -back * spacing * 0.6 });
      }
      return slots;
    }

    case 'arc': // a curved line that bulges toward the player
      for (let i = 0; i < n; i++) {
        const k = mid === 0 ? 0 : (i - mid) / mid; // -1 … 1
        slots.push({ x: (i - mid) * spacing, y: -k * k * spacing * 0.8 });
      }
      return slots;

    case 'column': // single file
      for (let i = 0; i < n; i++) slots.push({ x: 0, y: -i * spacing });
      return slots;

    case 'box': { // two neat rows
      const perRow = Math.ceil(n / 2);
      for (let i = 0; i < n; i++) {
        const row = Math.floor(i / perRow);
        const inRow = row === 0 ? perRow : n - perRow;
        const col = i % perRow;
        slots.push({ x: (col - (inRow - 1) / 2) * spacing, y: -row * spacing });
      }
      return slots;
    }

    case 'pincer': {
      // Two columns far apart, closing in from both sides.
      // An odd one out flies down the middle, in front.
      if (n % 2 === 1) slots.push({ x: 0, y: 0 });
      const perSide = Math.floor(n / 2);
      for (let rank = 0; rank < perSide; rank++) {
        for (const side of [-1, 1]) slots.push({ x: side * spacing * 2.5, y: -rank * spacing });
      }
      return slots;
    }

    case 'circle': // a ring, starting at the top
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2 - Math.PI / 2;
        slots.push({ x: Math.cos(a) * spacing * 1.2, y: Math.sin(a) * spacing * 1.2 });
      }
      return slots;
  }
}

/** Flips an x position left↔right across the middle of the screen. */
export const mirrorX = (x: number, screenWidth: number) => screenWidth - x;
