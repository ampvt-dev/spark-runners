/**
 * GRAPHICS SETTINGS: how hard the game makes the iPad work.
 *
 *   Pretty:  the full show, drawn sharp for Retina screens.
 *   Fast:    the screen is drawn with half the detail (a quarter of the dots),
 *            and the extras are skipped: weather, moving light, cloud shadows,
 *            engine sparkles.
 *
 *   Smooth:  60 pictures (frames) a second.
 *   Steady:  30 frames a second. Half the work, and still fine to play.
 *
 * Older iPads that freeze or stutter should use Fast + Steady.
 *
 * These are saved on the iPad itself, not with a pilot, because they're about
 * the iPad and not the player. The screen size can't change while the game is
 * running, so changing them restarts the game.
 */

export type Quality = 'pretty' | 'fast';
export type FrameRate = 60 | 30;

export interface GraphicsSettings {
  quality: Quality;
  fps: FrameRate;
}

/** Where the settings live in the browser's storage. */
export const GRAPHICS_KEY = 'spark-runners-graphics';

export const DEFAULT_GRAPHICS: GraphicsSettings = { quality: 'pretty', fps: 60 };

/** Reads saved settings. Anything missing or broken falls back to the defaults. */
export function parseGraphics(raw: string | null): GraphicsSettings {
  let data: Partial<GraphicsSettings> = {};
  try {
    data = JSON.parse(raw ?? '{}') ?? {};
  } catch {
    // Broken text: use the defaults
  }
  return {
    quality: data.quality === 'fast' ? 'fast' : 'pretty',
    fps: data.fps === 30 ? 30 : 60,
  };
}

/** How many real dots per game unit: 2 in Pretty (sharp on Retina), 1 in Fast. */
export function renderScale(g: GraphicsSettings): number {
  return g.quality === 'fast' ? 1 : 2;
}

/** True when the settings are already as light as they go. */
export function isLightest(g: GraphicsSettings): boolean {
  return g.quality === 'fast' && g.fps === 30;
}

/**
 * Notices when the iPad is struggling. Give it the frame rate once a second;
 * it says "yes" when the game has been too slow for `seconds` seconds in a row.
 * "Too slow" means under 70% of the frame rate we asked for.
 */
export class LagMeter {
  private slowSeconds = 0;

  constructor(
    private target: FrameRate,
    private seconds = 6,
  ) {}

  second(fps: number): boolean {
    this.slowSeconds = fps < this.target * 0.7 ? this.slowSeconds + 1 : 0;
    return this.slowSeconds >= this.seconds;
  }
}
