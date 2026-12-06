/**
 * SPARK RUNNERS: where the game starts.
 *
 * This sets up Phaser (the game engine) and lists every scene.
 * A scene is one screen of the game: the title, a level, the pause menu...
 */
import Phaser from 'phaser';
import { GRAPHICS, canvasSize } from './config/display';
import { BootScene } from './scenes/BootScene';
import { PreloadScene } from './scenes/PreloadScene';
import { TitleScene } from './scenes/TitleScene';
import { LevelScene } from './scenes/LevelScene';
import { PauseScene } from './scenes/PauseScene';
import { DownedScene } from './scenes/DownedScene';
import { ResultsScene } from './scenes/ResultsScene';
import { PilotsScene } from './scenes/PilotsScene';
import { PilotEditScene } from './scenes/PilotEditScene';
import { HangarScene } from './scenes/HangarScene';
import { MissionsScene } from './scenes/MissionsScene';
import { StoryScene } from './scenes/StoryScene';
import { SettingsScene } from './scenes/SettingsScene';
import { ParentsScene } from './scenes/ParentsScene';
import { PlayTimeScene } from './scenes/PlayTimeScene';
import { SaveCodeScene } from './scenes/SaveCodeScene';
import { CoopScene } from './scenes/CoopScene';
import { MemoryChipsScene } from './scenes/MemoryChipsScene';
import { GalaxyScene } from './scenes/GalaxyScene';
import { CreditsScene } from './scenes/CreditsScene';
import { SupernovaScene } from './scenes/SupernovaScene';
import { EndlessScene } from './scenes/EndlessScene';
import { EndlessResultsScene } from './scenes/EndlessResultsScene';
import { LeaderboardScene } from './scenes/LeaderboardScene';
import { getSave, initSession } from './game/session';
import { startPlayClock } from './game/playClock';
import { music } from './game/music';
import { initPwa } from './pwa';
import { watchScreen } from './ui/screenWatch';

// Load the save before anything else, so every screen can use it.
initSession();
music.setVolume(getSave().settings.music);

const game = new Phaser.Game({
  type: Phaser.AUTO,
  parent: 'game',
  backgroundColor: '#211A2B',
  // Drawn at 2× for sharp Retina art (1× in Fast graphics); every scene's camera zooms to the
  // 768-unit-wide game. A phone's canvas is taller, to fill the screen (see src/config/display.ts).
  ...canvasSize(),
  // Steady (in Settings) draws 30 frames a second instead of 60: half the work for older iPads
  fps: { target: GRAPHICS.fps, limit: GRAPHICS.fps === 30 ? 30 : 0 },
  scale: { mode: Phaser.Scale.FIT, autoCenter: Phaser.Scale.CENTER_BOTH },
  render: { antialias: true, powerPreference: 'high-performance' },
  input: { activePointers: 3 }, // drag with one finger while tapping buttons with another
  banner: false,
  scene: [
    BootScene,
    PreloadScene,
    TitleScene,
    PilotsScene,
    PilotEditScene,
    HangarScene,
    MissionsScene,
    StoryScene,
    SettingsScene,
    ParentsScene,
    PlayTimeScene,
    SaveCodeScene,
    CoopScene,
    MemoryChipsScene,
    GalaxyScene,
    LevelScene,
    PauseScene,
    DownedScene,
    ResultsScene,
    CreditsScene,
    SupernovaScene,
    EndlessScene, // Endless mode and the world leaderboard
    EndlessResultsScene,
    LeaderboardScene,
  ],
});

initPwa();
watchScreen(game); // phones turned sideways, iPad split screens, resized windows
startPlayClock(game); // counts real play time, for break reminders and daily limits

// Handy for poking at the game from the browser console while developing.
if (import.meta.env.DEV) (window as unknown as { game: Phaser.Game }).game = game;
