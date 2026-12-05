/**
 * SPLITTING ROBOTS: some robots pop into smaller robots when you scrap them.
 * (Verdance's Cube Bot is a hedge cube that bursts into 4 little Cubelets.)
 *
 * A robot says how it splits in its data: split: { enemy: 'verdance-cubelet', count: 4 }.
 * This file works out where the pieces start and which way they fly:
 * half go left and half go right, so they tumble apart like a broken box.
 *
 * No Phaser in here, so the tests can check it.
 */

/** One piece of a split robot. */
export interface SplitPiece {
  n: number; // which piece (0, 1, 2...), for its co-op name
  x: number; // where it starts, sideways from the old robot's middle
  y: number; // where it starts, up or down from the old robot's middle
  side: 1 | -1; // which way it flies: 1 = right, -1 = left
}

/** How far apart the pieces start, in game units. */
export const SPLIT_GAP = 22;

/**
 * Where `count` pieces start. Even pieces go left, odd pieces go right,
 * stacked in rows so they don't sit on top of each other.
 *   count 4 →  [left, top]  [right, top]
 *              [left, low]  [right, low]
 */
export function splitPieces(count: number, gap = SPLIT_GAP): SplitPiece[] {
  const rows = Math.ceil(count / 2);
  const pieces: SplitPiece[] = [];
  for (let n = 0; n < count; n++) {
    const side = n % 2 === 0 ? -1 : 1;
    const row = Math.floor(n / 2);
    const y = (row - (rows - 1) / 2) * gap * 2;
    pieces.push({ n, x: side * gap, y, side });
  }
  return pieces;
}

/**
 * A piece's name, the same on both iPads in co-op (see src/systems/coop.ts):
 * the old robot's name, then which piece. 'w3.0.2' splits into 'w3.0.2>0', 'w3.0.2>1'...
 */
export const splitRobotId = (parentId: string, n: number) => `${parentId}>${n}`;

/**
 * Where the pieces pop out from. Usually right where the old robot was, but
 * your shots can scrap a robot just ABOVE the top of the screen, before you
 * see it. Then the pieces would fly off sideways without ever showing up.
 * So the middle is moved onto the screen, far enough in that every piece is
 * on the screen (inside the left, right and top edges).
 */
export function splitCenter(x: number, y: number, count: number, screenW: number, gap = SPLIT_GAP): { x: number; y: number } {
  const rows = Math.ceil(count / 2);
  const lowestY = rows * gap; // the top row sits (rows - 1) × gap above the middle, plus one gap of room
  const leftmostX = gap * 2; // pieces sit one gap to each side, plus one gap of room
  return {
    x: Math.min(screenW - leftmostX, Math.max(leftmostX, x)),
    y: Math.max(lowestY, y),
  };
}
