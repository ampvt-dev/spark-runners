/**
 * SET PIECES: little SITUATIONS a level throws at you, instead of just
 * "a group of robots flies in". Each one is a helper that hands back a few
 * waves, with a note saying what the player has to DO.
 *
 * Put one in a level's waves with three dots in front (that unpacks the list):
 *
 *   waves: [
 *     w(2, 'drone', 5, 'v', 'sway', MID),
 *     ...sp.crossfire(20, 'swooper', 4),   // two streams criss-cross the screen
 *     ...sp.wall(40, 'drone', 520),        // a wall of drones with a gap at x = 520
 *   ]
 *
 * `sp` is each world's shortcut (setPieceMaker, at the bottom of this file):
 * it adds the world's name to short robot names, like the w() shortcut does.
 * Every wave a set piece makes remembers the set piece's name (`setPiece`),
 * so the tests can check that each level has a few.
 *
 * Want to invent a new set piece? Copy one, give it a new name (add the name
 * to SetPieceName in src/data/types.ts too), and say what the player must do.
 *
 * The screen is 768 wide and 1024 tall; x = 384 is the middle.
 */
import type { PathName, SetPieceName, Wave } from './types';
import { MID, robotIn } from './worlds/waves';

/** Just off the left edge of the screen. A 'cross' robot starting here flies in from the side. */
export const OFF_SIDE = -50;
/** Just below the bottom of the screen: where a 'rise' robot starts, behind you. */
export const BELOW_SCREEN = 1110;
/** How far in from the edge a sniper parks. */
export const SNIPER_EDGE = 90;
/** A wall stretches from here to WALL_RIGHT. */
export const WALL_LEFT = 54;
export const WALL_RIGHT = 714;
/** The gap between mines in a minefield row. */
export const MINE_GAP = 240;
/** A bombing run marches from here to RUN_RIGHT (or back). */
export const RUN_LEFT = 120;
export const RUN_RIGHT = 648;

/** Stamps the set piece's name on a wave. */
function piece(name: SetPieceName, wave: Wave): Wave {
  return { ...wave, setPiece: name };
}

/** Rounds a time to a tenth of a second, so 20 + 3 × 0.8 is 22.4 and not 22.400000000000002. */
const tenth = (secs: number) => Math.round(secs * 10) / 10;

// ---------------------------------------------------------------------------

/**
 * CROSSFIRE: two streams of robots fly in from the top corners and
 * criss-cross the screen, shooting as they go.
 * WHAT TO DO: stay low in the middle, let them cross over you, and shoot
 * them as they pass. Don't get caught at an edge!
 *
 *   count: robots in each stream (so twice as many in all)
 *   y:     how far down the streams fly in (default 120)
 *   rows:  2 sends a second crossfire, lower down, 2.5 seconds later
 */
export function crossfire(at: number, robot: string, count: number, opts: { y?: number; spacing?: number; rows?: 1 | 2 } = {}): Wave[] {
  const spacing = opts.spacing ?? 80;
  const y = opts.y ?? 120;
  // A line flying right: its front robot starts just off the left edge, and
  // the rest queue up behind it. The mirror copy does the same from the right.
  const x = OFF_SIDE - ((count - 1) / 2) * spacing;
  const waves = [piece('crossfire', { at, enemy: robot, count, formation: 'line', path: 'cross', x, y, spacing, mirror: true })];
  if (opts.rows === 2) {
    waves.push(piece('crossfire', { at: tenth(at + 2.5), enemy: robot, count, formation: 'line', path: 'cross', x, y: y + 160, spacing, mirror: true }));
  }
  return waves;
}

/**
 * WALL WITH ONE GAP: a row of robots right across the screen, with one hole.
 * WHAT TO DO: find the gap and slip through it, or blast a gap of your own!
 *
 *   gapX:   where the hole is, across the screen
 *   places: how many places in the row (default 8), one of them the gap
 *   path:   how the wall moves (default 'straight', so the gap stays put)
 */
export function wall(at: number, robot: string, gapX: number, opts: { places?: number; path?: PathName; y?: number } = {}): Wave[] {
  const places = opts.places ?? 8;
  const spacing = (WALL_RIGHT - WALL_LEFT) / (places - 1);
  const gap = Math.min(places - 1, Math.max(0, Math.round((gapX - WALL_LEFT) / spacing)));
  const path = opts.path ?? 'straight';
  const waves: Wave[] = [];
  // The robots left of the gap, then the robots right of it
  const parts: [number, number][] = [
    [0, gap - 1],
    [gap + 1, places - 1],
  ];
  for (const [first, last] of parts) {
    const count = last - first + 1;
    if (count <= 0) continue; // the gap is right at the edge
    const middle = WALL_LEFT + ((first + last) / 2) * spacing;
    const part: Wave = { at, enemy: robot, count, formation: 'line', path, x: middle, spacing };
    if (opts.y !== undefined) part.y = opts.y; // only when asked: otherwise it starts just above the screen, like any wave
    waves.push(piece('wall', part));
  }
  return waves;
}

/**
 * SNIPERS ON THE EDGES: tough robots park at the left and right edges and
 * keep shooting, while a swarm swoops down the middle.
 * WHAT TO DO: scrap the snipers first, or their shots never stop. Dodge the
 * swoopers while you do it.
 *
 *   sniper:   the robot that parks at each edge
 *   swooper:  the robots that swoop in two seconds later
 *   snipers:  snipers on EACH side (default 1)
 *   swoopers: how many swoop in (default 6, half from each side)
 */
export function snipers(
  at: number,
  sniper: string,
  swooper: string,
  opts: { snipers?: number; swoopers?: number; swoopPath?: PathName } = {},
): Wave[] {
  const half = Math.ceil((opts.swoopers ?? 6) / 2);
  return [
    piece('snipers', { at, enemy: sniper, count: opts.snipers ?? 1, formation: 'column', path: 'hover', x: SNIPER_EDGE, spacing: 120, mirror: true }),
    piece('snipers', { at: at + 2, enemy: swooper, count: half, formation: 'v', path: opts.swoopPath ?? 'swoop', x: MID - 110, mirror: true }),
  ];
}

/**
 * RUSH FROM BEHIND: robots sneak UP from below the screen, behind you!
 * WHAT TO DO: watch the bottom edge and slide out of their lane. A Tail Gun
 * pointing backwards scraps them as they come.
 *
 *   count: robots in each column (one column climbs each side)
 *   x:     how far in from the left edge they climb (default 150; the mirror copy climbs the right side)
 */
export function rush(at: number, robot: string, count: number, opts: { x?: number; spacing?: number } = {}): Wave[] {
  const spacing = opts.spacing ?? 90;
  // A column stacks its robots upward, so start it low enough that even its top robot is below the screen
  const y = BELOW_SCREEN + (count - 1) * spacing;
  return [piece('rush', { at, enemy: robot, count, formation: 'column', path: 'rise', x: opts.x ?? 150, y, spacing, mirror: true })];
}

/**
 * MINEFIELD: slow floating robots drift down in a checkerboard that fills
 * the screen. WHAT TO DO: weave through the gaps! If you get boxed in, shoot
 * a path open.
 *
 *   mine:  a slow robot (a Frost Mine, a Puffer Bot...)
 *   rows:  how many rows drift down (default 4): 3 robots, then 2 in the gaps, then 3...
 *   every: seconds between rows (default 2)
 *   path:  how they drift (default 'pulse': little floaty spurts)
 */
export function minefield(at: number, mine: string, opts: { rows?: number; every?: number; path?: PathName } = {}): Wave[] {
  const rows = opts.rows ?? 4;
  const every = opts.every ?? 2;
  const waves: Wave[] = [];
  for (let r = 0; r < rows; r++) {
    const wide = r % 2 === 0; // 3 across, then 2 in between them, then 3 again...
    waves.push(
      piece('minefield', { at: tenth(at + r * every), enemy: mine, count: wide ? 3 : 2, formation: 'line', path: opts.path ?? 'pulse', x: MID, spacing: MINE_GAP }),
    );
  }
  return waves;
}

/**
 * ESCORT: a big robot flies in inside a ring of guards, like bodyguards.
 * They all stop near the top and hover there, shooting.
 * WHAT TO DO: pick off the guards on one side to open a hole, then pour
 * your shots into the big one.
 *
 *   big:    the big robot in the middle
 *   guard:  the robots in the ring around it
 *   guards: how many guards (default 6)
 *   x:      where across the screen (default the middle)
 */
export function escort(at: number, big: string, guard: string, opts: { guards?: number; x?: number } = {}): Wave[] {
  const x = opts.x ?? MID;
  // Both waves hover: they come down the same distance and stop, so the ring ends up around the big one
  return [
    piece('escort', { at, enemy: big, count: 1, formation: 'single', path: 'hover', x }),
    piece('escort', { at, enemy: guard, count: opts.guards ?? 6, formation: 'circle', path: 'hover', x, spacing: 85 }),
  ];
}

/**
 * AMBUSH: robots jump out from BOTH side edges at the same moment, halfway
 * down the screen, and sweep across.
 * WHAT TO DO: don't hug the edges! Get to the middle, low down, and pick
 * them off as they come.
 *
 *   count: robots in each column (one column from each side)
 *   y:     how far down the front robot comes in (default 420)
 */
export function ambush(at: number, robot: string, count: number, opts: { y?: number; spacing?: number } = {}): Wave[] {
  return [piece('ambush', { at, enemy: robot, count, formation: 'column', path: 'cross', x: OFF_SIDE, y: opts.y ?? 420, spacing: opts.spacing ?? 85, mirror: true })];
}

/**
 * CONVEYOR SPLIT: pairs of robots roll straight down the middle like boxes
 * on a conveyor belt, then the belt splits: one of each pair turns off left,
 * the other right (the 'fork' path).
 * WHAT TO DO: get under the belt and blast them before the fork, or slide
 * aside as they peel away.
 *
 *   pairs: how many pairs come down the belt
 *   every: seconds between pairs (default 0.7)
 */
export function conveyor(at: number, robot: string, pairs: number, opts: { every?: number } = {}): Wave[] {
  const every = opts.every ?? 0.7;
  const waves: Wave[] = [];
  for (let i = 0; i < pairs; i++) {
    // One robot just right of the middle (it turns right), and its mirror copy just left of it (it turns left)
    waves.push(piece('conveyor', { at: tenth(at + i * every), enemy: robot, count: 1, formation: 'single', path: 'fork', x: MID + 28, mirror: true }));
  }
  return waves;
}

/**
 * BOMBING RUN: divers drop in one after another, marching across the
 * screen. Each one stops to shoot, then rushes straight down.
 * WHAT TO DO: keep moving! Stay one step ahead of the next one.
 *
 *   count: how many divers (default 5)
 *   from:  'left' (default) or 'right': which side the run starts
 *   every: seconds between divers (default 0.8)
 */
export function bombingRun(at: number, robot: string, count = 5, opts: { from?: 'left' | 'right'; every?: number } = {}): Wave[] {
  const every = opts.every ?? 0.8;
  const waves: Wave[] = [];
  for (let i = 0; i < count; i++) {
    const across = count === 1 ? 0.5 : i / (count - 1); // 0 at the start of the run, 1 at the end
    const k = opts.from === 'right' ? 1 - across : across;
    const x = Math.round(RUN_LEFT + (RUN_RIGHT - RUN_LEFT) * k);
    waves.push(piece('bombing-run', { at: tenth(at + i * every), enemy: robot, count: 1, formation: 'single', path: 'dive', x }));
  }
  return waves;
}

// ---------------------------------------------------------------------------

/**
 * Each world's shortcut for set pieces, made in its levels/helpers.ts:
 *   export const sp = setPieceMaker('rustfall');
 * Then short robot names work: sp.crossfire(30, 'drone', 4) sends Rustfall drones.
 * (`inWorld` takes a set piece, and gives back the same set piece, but with
 * every robot name turned into the world's whole name.)
 */
export function setPieceMaker(world: string) {
  const inWorld =
    <A extends unknown[]>(make: (...args: A) => Wave[]) =>
    (...args: A): Wave[] =>
      make(...args).map((wave) => ({ ...wave, enemy: robotIn(world, wave.enemy) }));
  return {
    crossfire: inWorld(crossfire),
    wall: inWorld(wall),
    snipers: inWorld(snipers),
    rush: inWorld(rush),
    minefield: inWorld(minefield),
    escort: inWorld(escort),
    ambush: inWorld(ambush),
    conveyor: inWorld(conveyor),
    bombingRun: inWorld(bombingRun),
  };
}
