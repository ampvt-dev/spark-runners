/**
 * AUDIO
 *
 * Call `playSound(scene, 'sfx-shot')` from anywhere.
 *  - If the real sound file is in public/assets/audio, it plays that.
 *  - Otherwise it makes a little synth "bleep" so the game is never silent.
 *
 * iPad rule: browsers only allow sound after the first tap. Phaser handles
 * that unlock for us; until then, sounds are silently skipped.
 */
import Phaser from 'phaser';

type Wave = OscillatorType | 'noise';

interface Synth {
  wave: Wave;
  from: number; // starting pitch (Hz), or filter cutoff for noise
  to: number; // ending pitch
  secs: number; // length
  vol: number; // loudness, 0–1
  minGap?: number; // seconds before the same sound can play again
}

/** Placeholder bleeps, one per sound key. Tweak these freely! */
const SYNTHS: Record<string, Synth> = {
  'sfx-shot': { wave: 'square', from: 900, to: 500, secs: 0.05, vol: 0.025, minGap: 0.07 },
  'sfx-hit': { wave: 'triangle', from: 320, to: 180, secs: 0.05, vol: 0.08, minGap: 0.03 },
  'sfx-explode': { wave: 'noise', from: 2400, to: 120, secs: 0.35, vol: 0.35 },
  'sfx-pickup-scrap': { wave: 'square', from: 1200, to: 1900, secs: 0.08, vol: 0.05, minGap: 0.04 },
  'sfx-pickup-power': { wave: 'triangle', from: 400, to: 1400, secs: 0.3, vol: 0.12 },
  'sfx-shield-hit': { wave: 'sine', from: 700, to: 250, secs: 0.18, vol: 0.18 },
  'sfx-armor-hit': { wave: 'sawtooth', from: 180, to: 60, secs: 0.22, vol: 0.16 },
  'sfx-ui-tap': { wave: 'sine', from: 660, to: 990, secs: 0.06, vol: 0.15 },
  'sfx-ui-buy': { wave: 'square', from: 900, to: 1500, secs: 0.12, vol: 0.06, minGap: 0.05 },
  'sfx-ui-error': { wave: 'square', from: 220, to: 160, secs: 0.2, vol: 0.08 },
  'sfx-spark-burst': { wave: 'noise', from: 300, to: 6000, secs: 0.8, vol: 0.4 },
  'sfx-level-clear': { wave: 'triangle', from: 520, to: 1560, secs: 0.9, vol: 0.18 },
  'sfx-warp-detected': { wave: 'square', from: 600, to: 1200, secs: 0.5, vol: 0.08 },
  'sfx-ui-sell': { wave: 'square', from: 1300, to: 700, secs: 0.12, vol: 0.06 },
  'sfx-droid-blip-1': { wave: 'square', from: 880, to: 1320, secs: 0.09, vol: 0.05 },
  'sfx-power-stall': { wave: 'sawtooth', from: 260, to: 70, secs: 0.45, vol: 0.12, minGap: 0.5 },
  'sfx-boss-warning': { wave: 'sawtooth', from: 330, to: 660, secs: 0.7, vol: 0.09 },
  'sfx-saw-bite': { wave: 'sawtooth', from: 260, to: 150, secs: 0.06, vol: 0.06, minGap: 0.06 },
  'sfx-missile-launch': { wave: 'noise', from: 500, to: 2600, secs: 0.22, vol: 0.12, minGap: 0.08 },
  'sfx-boom': { wave: 'noise', from: 1800, to: 90, secs: 0.3, vol: 0.28, minGap: 0.05 },
  'sfx-boss-clink': { wave: 'square', from: 2400, to: 2100, secs: 0.05, vol: 0.04, minGap: 0.08 }, // a shot bounces off a guarded boss
  'sfx-boss-move': { wave: 'triangle', from: 520, to: 880, secs: 0.35, vol: 0.12, minGap: 0.3 }, // a boss winds up a signature move
  // Rare power-ups (src/data/boosts.ts): one sound each when you grab it, and one when any runs out
  'sfx-boost-full-blast': { wave: 'sawtooth', from: 300, to: 1800, secs: 0.45, vol: 0.1 },
  'sfx-boost-shimmer-shell': { wave: 'sine', from: 1400, to: 2600, secs: 0.5, vol: 0.16 },
  'sfx-boost-zoom-juice': { wave: 'square', from: 500, to: 2200, secs: 0.3, vol: 0.07 },
  'sfx-close-call': { wave: 'sine', from: 1500, to: 2300, secs: 0.05, vol: 0.05, minGap: 0.08 },
  'sfx-unlock': { wave: 'triangle', from: 520, to: 1560, secs: 0.5, vol: 0.14 },
  'sfx-boost-end': { wave: 'triangle', from: 700, to: 260, secs: 0.3, vol: 0.12, minGap: 0.2 },
};

const lastPlayed = new Map<string, number>();
let noiseBuffer: AudioBuffer | null = null;

function webAudio(scene: Phaser.Scene): Phaser.Sound.WebAudioSoundManager | null {
  const manager = scene.sound;
  return manager instanceof Phaser.Sound.WebAudioSoundManager ? manager : null;
}

export function playSound(scene: Phaser.Scene, key: string): void {
  if (scene.sound.locked) return; // no first tap yet
  if (scene.cache.audio.exists(key)) {
    scene.sound.play(key);
    return;
  }
  const synth = SYNTHS[key];
  const manager = webAudio(scene);
  if (!synth || !manager) return;

  const ctx = manager.context;
  const now = ctx.currentTime;
  if (synth.minGap && now - (lastPlayed.get(key) ?? -1) < synth.minGap) return;
  lastPlayed.set(key, now);

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(synth.vol, now);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + synth.secs);
  gain.connect(manager.destination);

  if (synth.wave === 'noise') {
    const source = ctx.createBufferSource();
    source.buffer = getNoise(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.setValueAtTime(synth.from, now);
    filter.frequency.exponentialRampToValueAtTime(synth.to, now + synth.secs);
    source.connect(filter).connect(gain);
    source.start(now);
    source.stop(now + synth.secs);
  } else {
    const osc = ctx.createOscillator();
    osc.type = synth.wave;
    osc.frequency.setValueAtTime(synth.from, now);
    osc.frequency.exponentialRampToValueAtTime(synth.to, now + synth.secs);
    osc.connect(gain);
    osc.start(now);
    osc.stop(now + synth.secs);
  }
}

/** One second of random static, made once and reused for explosions. */
export function getNoise(ctx: BaseAudioContext): AudioBuffer {
  if (!noiseBuffer) {
    noiseBuffer = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
    const data = noiseBuffer.getChannelData(0);
    for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
  }
  return noiseBuffer;
}
