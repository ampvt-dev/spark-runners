/**
 * A small "Music: On / Off" button. The choice is saved, so it stays
 * the same next time the game opens.
 */
import Phaser from 'phaser';
import { music } from '../game/music';
import { commit, getSave } from '../game/session';
import { Button } from './widgets';

const MUSIC_ON = 0.7;

export function musicToggle(scene: Phaser.Scene, x: number, y: number, depth = 200): Button {
  const label = () => (getSave().settings.music > 0 ? 'Music: On' : 'Music: Off');
  const button: Button = new Button(
    scene,
    x,
    y,
    label(),
    () => {
      const settings = getSave().settings;
      settings.music = settings.music > 0 ? 0 : MUSIC_ON;
      music.setVolume(settings.music);
      commit();
      button.setLabel(label());
    },
    { width: 190, height: 56, size: 22, style: 'quiet', depth },
  );
  return button;
}
