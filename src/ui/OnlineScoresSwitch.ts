/**
 * ONLINE SCORES SWITCH: in the Grown-ups area, turns the world leaderboard
 * on or off for this iPad (both pilots).
 *
 * Off means: no callsign picker, no leaderboard button, no "Send to the
 * leaderboard?" and nothing is ever sent. Best scores are still kept on the
 * iPad. It's on by default, but it only appears at all once the callsign
 * word pairs have been approved (src/config/leaderboard.ts).
 */
import type Phaser from 'phaser';
import { GAME_W } from '../config/display';
import { leaderboardReady } from '../config/leaderboard';
import { commit, getSave } from '../game/session';
import { addText, Button } from './widgets';

/** Draws the switch with its middle at height `y`. `redraw` is called after a flip, to show the new state. */
export function drawOnlineScoresSwitch(scene: Phaser.Scene, y: number, redraw: () => void): void {
  if (!leaderboardReady()) return; // no approved words or no server yet, so there's nothing to switch
  const settings = getSave().settings;
  const on = settings.onlineScores;
  const cx = GAME_W / 2;
  new Button(
    scene,
    cx,
    y,
    on ? 'Online scores: ON' : 'Online scores: OFF',
    () => {
      settings.onlineScores = !on;
      commit();
      redraw();
    },
    { width: 340, height: 60, size: 24, style: on ? 'go' : 'quiet' },
  );
  const note = on ? 'Only made-up callsigns and Endless scores go online.' : 'Nothing goes online. Best scores stay on this iPad.';
  addText(scene, cx, y + 50, note, 18, '#B9AECB').setWordWrapWidth(660);
}
