/**
 * LEVEL LAYOUT: where the cockpit dashboard and the top strip go in a level.
 *
 * The playfield (where robots fly) is 768 × 1024 game units on every device,
 * and the ship's flying box is the same everywhere, so co-op games agree.
 * Only the picture around it changes:
 *
 *   3:4 iPad (and iPads a bit taller than that): exactly like before. The
 *   top strip floats over the field, and the dashboard covers the bottom of
 *   the field. Any extra height just makes the dashboard taller.
 *
 *   Tall phone: the top strip moves up into its own band above the field
 *   (below the notch). The dashboard still starts where it does on the iPad,
 *   but runs all the way down the screen: an empty "drag pad" first (drag
 *   here to fly without your finger hiding the ship; droid tips show here
 *   too), then the gauges and the Spark button down by your thumbs.
 *
 *   ┌──────────┐ ← notch
 *   │ strip    │   top band (phones only)
 *   ├──────────┤ ← field y 0
 *   │  field   │
 *   ├──────────┤ ← dashTop (864): the ship can't fly below this
 *   │ drag pad │   (phones only)
 *   │ gauges   │ ← blockTop: gauges, weapon screen, Spark (160 tall)
 *   └──────────┘ ← home bar
 *
 * Plain math, no Phaser, so the tests can check it (tests/hudLayout.test.ts).
 */
import { GAME_H, type View } from './screenLayout';

/** Height of the dashboard's gauges, weapon screen and buttons. */
export const DASH_H = 160;
/** Height of the top strip (progress bar, scrap, pause) below the notch. */
export const TOP_BAND = 110;
/** A phone only gets a drag pad if it can be at least this tall. */
export const MIN_PAD = 120;
/** The progress bar sits this far below the notch. */
const STRIP_GAP = 24;

export interface LevelLayout {
  tall: boolean; // the phone layout: strip and dashboard outside the field
  viewTop: number; // game y of the screen's top edge (0, or less than 0 on a phone)
  viewBottom: number; // game y of the screen's bottom edge
  stripY: number; // the progress bar's line
  dashTop: number; // the dashboard starts here, and the ship can't fly below it
  blockTop: number; // where the gauges, weapon screen and buttons start (DASH_H tall)
  pad: { top: number; bottom: number } | null; // the drag pad (phones only)
  tipsY: number; // where the droid's speech bubble goes
  insetLeft: number; // keep buttons this far from the left edge (rounded corners)
  insetRight: number;
}

export function levelLayout(view: View): LevelLayout {
  const extra = view.height - GAME_H;
  const band = view.insets.top + TOP_BAND;
  // Room left for a drag pad if the strip gets its own band
  const padRoom = extra - band - view.insets.bottom;
  const tall = padRoom >= MIN_PAD;

  const viewTop = tall ? -band : 0;
  const viewBottom = viewTop + view.height;
  const safeTop = viewTop + view.insets.top;
  const safeBottom = viewBottom - view.insets.bottom;

  // Never lower than on a 3:4 iPad, so the ship's flying box is the same everywhere
  const dashTop = Math.min(GAME_H - DASH_H, safeBottom - DASH_H);
  const blockTop = tall ? safeBottom - DASH_H : dashTop;
  const pad = tall ? { top: dashTop, bottom: blockTop } : null;
  const tipsY = pad ? (pad.top + pad.bottom) / 2 : dashTop - 70;

  return {
    tall,
    viewTop,
    viewBottom,
    stripY: safeTop + STRIP_GAP,
    dashTop,
    blockTop,
    pad,
    tipsY,
    insetLeft: view.insets.left,
    insetRight: view.insets.right,
  };
}
