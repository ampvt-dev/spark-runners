/**
 * MUSIC PLAYER: a tiny chiptune synthesizer, like an old game console.
 *
 *   music.play(scene, 'rustfall')   → starts a song (crossfades from the last one)
 *   music.duck(true)                → quieter, for the pause menu
 *   music.setVolume(0)              → off
 *
 * Songs are written as notes in src/data/music.ts. If the designer's real
 * music file exists (music-<id>.mp3), that plays instead of the synth.
 *
 * How the synth works: four "instruments" (lead, bass, sparkly arpeggio,
 * drums) are made from simple sound waves. A clock looks a little way into
 * the future and books every note at an exact time, so the beat never wobbles.
 */
import Phaser from 'phaser';
import { MUSIC_VOLUME } from '../config/tuning';
import { getSong } from '../data/registry';
import type { Song, SongPart } from '../data/music';
import { ARP_STYLES, BASS_STYLES, DRUM_STYLES, chordNotes, chordTone, midiFrequency, readMelody } from '../systems/notes';
import { getNoise } from './audio';

const LOOKAHEAD = 0.15; // seconds of notes booked ahead of time
const TICK_MS = 25; // how often the clock checks
const FADE = 0.5; // seconds to fade between songs

interface Voice {
  song: Song;
  out: GainNode; // this song's own volume knob, for fading
  step: number; // which sixteenth note is next
  nextTime: number; // when it plays
  melody: Map<SongPart, ReturnType<typeof readMelody>[]>;
}

class MusicPlayer {
  private ctx: AudioContext | null = null;
  private master: GainNode | null = null;
  private voice: Voice | null = null;
  private file: Phaser.Sound.BaseSound | null = null;
  private current: string | null = null;
  private pulse: PeriodicWave | null = null;
  private thin: PeriodicWave | null = null;
  private volume = 1;
  private ducked = false;

  /** Starts a song by id. Does nothing if it's already playing. */
  play(scene: Phaser.Scene, id: string): void {
    if (this.current === id) return;
    this.current = id;
    if (scene.sound.locked) {
      // iPads only allow sound after the first tap
      scene.sound.once(Phaser.Sound.Events.UNLOCKED, () => {
        if (this.current === id) this.start(scene, id);
      });
      return;
    }
    this.start(scene, id);
  }

  /** Fades the music out. */
  stop(): void {
    this.current = null;
    this.fadeOut();
  }

  /** 0 = off, 1 = full. */
  setVolume(v: number): void {
    this.volume = v;
    this.applyVolume();
  }

  /** Makes the music quieter while a menu is open. */
  duck(on: boolean): void {
    this.ducked = on;
    this.applyVolume();
  }

  private get level(): number {
    return MUSIC_VOLUME * this.volume * (this.ducked ? 0.35 : 1);
  }

  private applyVolume(): void {
    if (this.master && this.ctx) this.master.gain.setTargetAtTime(this.level, this.ctx.currentTime, 0.1);
    if (this.file && 'setVolume' in this.file) (this.file as Phaser.Sound.WebAudioSound).setVolume(this.level);
  }

  private start(scene: Phaser.Scene, id: string): void {
    this.fadeOut();
    // The designer's real music file, if it's there
    const fileKey = `music-${id}`;
    if (scene.cache.audio.exists(fileKey)) {
      this.file = scene.sound.add(fileKey, { loop: getSong(id).loop, volume: this.level });
      this.file.play();
      return;
    }
    const manager = scene.sound;
    if (!(manager instanceof Phaser.Sound.WebAudioSoundManager)) return;
    this.setup(manager);
    const ctx = this.ctx!;
    const out = ctx.createGain();
    out.gain.setValueAtTime(0, ctx.currentTime);
    out.gain.linearRampToValueAtTime(1, ctx.currentTime + 0.3);
    out.connect(this.master!);
    this.voice = { song: getSong(id), out, step: 0, nextTime: ctx.currentTime + 0.1, melody: new Map() };
  }

  private fadeOut(): void {
    if (this.file) {
      const f = this.file;
      this.file = null;
      f.stop();
      f.destroy();
    }
    if (this.voice && this.ctx) {
      const old = this.voice.out;
      const now = this.ctx.currentTime;
      old.gain.cancelScheduledValues(now);
      old.gain.setValueAtTime(old.gain.value, now);
      old.gain.linearRampToValueAtTime(0, now + FADE);
      setTimeout(() => old.disconnect(), (FADE + LOOKAHEAD + 0.2) * 1000);
    }
    this.voice = null;
  }

  /** Makes the master volume knob, the wave shapes and the clock, once. */
  private setup(manager: Phaser.Sound.WebAudioSoundManager): void {
    if (this.ctx) return;
    const ctx = manager.context;
    this.ctx = ctx;
    this.master = ctx.createGain();
    this.master.gain.value = this.level;
    this.master.connect(manager.destination);
    this.pulse = pulseWave(ctx, 0.25);
    this.thin = pulseWave(ctx, 0.125);
    setInterval(() => this.tick(), TICK_MS);
  }

  /** The clock: books every note that starts in the next LOOKAHEAD seconds. */
  private tick(): void {
    const ctx = this.ctx;
    const v = this.voice;
    if (!ctx || !v || ctx.state !== 'running') return;
    // Back from a pause (the iPad switched apps)? Pick up from now instead of rushing to catch up.
    if (v.nextTime < ctx.currentTime - 0.2) v.nextTime = ctx.currentTime + 0.05;
    const stepSecs = 60 / v.song.bpm / 4;
    const totalSteps = v.song.order.length * 4 * 16;
    while (v.nextTime < ctx.currentTime + LOOKAHEAD) {
      if (v.step >= totalSteps) {
        if (!v.song.loop) {
          this.voice = null;
          this.current = null;
          return;
        }
        v.step = 0;
      }
      this.playStep(v, v.step, v.nextTime, stepSecs);
      v.step++;
      v.nextTime += stepSecs;
    }
  }

  /** Books everything that happens on one sixteenth note. */
  private playStep(v: Voice, step: number, t: number, stepSecs: number): void {
    const song = v.song;
    const barIndex = Math.floor(step / 16);
    const part = song.parts[song.order[Math.floor(barIndex / 4)]];
    const bar = barIndex % 4;
    const s = step % 16;
    const chord = part.chords[bar];

    // Melody (eighth notes, so only on even steps)
    if (s % 2 === 0) {
      if (!v.melody.has(part)) v.melody.set(part, part.melody.map(readMelody));
      const note = v.melody.get(part)![bar].find((n) => n.step === s / 2);
      if (note) this.lead(v.out, t, midiFrequency(note.midi), note.length * 2 * stepSecs);
    }

    // Bass
    const bassPattern: (number | null)[] = BASS_STYLES[song.bass];
    const b = bassPattern[s];
    if (b !== null && b !== undefined) {
      const notes = chordNotes(chord, 2);
      const midi = b >= 12 ? notes[0] + 12 : chordTone(notes, b);
      let len = 1;
      while (s + len < 16 && bassPattern[s + len] === null && len < 4) len++;
      this.bass(v.out, t, midiFrequency(midi), len * stepSecs);
    }

    // Arpeggio
    if (song.arp === 'chord') {
      if (s === 0 || s === 8) for (const n of chordNotes(chord, 4)) this.arp(v.out, t, midiFrequency(n), 6 * stepSecs, 0.018);
    } else if (song.arp !== 'none') {
      const pattern: number[] = ARP_STYLES[song.arp];
      this.arp(v.out, t, midiFrequency(chordTone(chordNotes(chord, 4), pattern[step % pattern.length])), stepSecs * 0.9, 0.022);
    }

    // Drums
    const drums = DRUM_STYLES[song.drums];
    if (drums.k[s] === 'x') this.kick(v.out, t);
    if (drums.s[s] === 'x') this.snare(v.out, t);
    if (drums.h[s] === 'x') this.hat(v.out, t);
  }

  // --- Instruments -----------------------------------------------------------------------

  /** A gain node that rises fast and fades: the shape of one note. */
  private envelope(out: AudioNode, t: number, peak: number, length: number, release = 0.05): GainNode {
    const g = this.ctx!.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + 0.008);
    g.gain.exponentialRampToValueAtTime(peak * 0.6, t + Math.min(0.1, length));
    g.gain.setValueAtTime(peak * 0.6, t + Math.max(0.01, length - 0.02));
    g.gain.exponentialRampToValueAtTime(0.0001, t + length + release);
    g.connect(out);
    return g;
  }

  private osc(wave: PeriodicWave | OscillatorType, freq: number, t: number, stop: number): OscillatorNode {
    const o = this.ctx!.createOscillator();
    if (wave instanceof PeriodicWave) o.setPeriodicWave(wave);
    else o.type = wave;
    o.frequency.setValueAtTime(freq, t);
    o.start(t);
    o.stop(stop);
    return o;
  }

  private lead(out: AudioNode, t: number, freq: number, length: number): void {
    const g = this.envelope(out, t, 0.075, length, 0.08);
    const o = this.osc(this.pulse!, freq, t, t + length + 0.1);
    // A little vibrato on long notes, like a real singer
    if (length > 0.3) {
      const lfo = this.osc('sine', 5.5, t, t + length + 0.1);
      const depth = this.ctx!.createGain();
      depth.gain.setValueAtTime(0, t);
      depth.gain.linearRampToValueAtTime(freq * 0.008, t + 0.25);
      lfo.connect(depth).connect(o.frequency);
    }
    o.connect(g);
  }

  private bass(out: AudioNode, t: number, freq: number, length: number): void {
    const g = this.envelope(out, t, 0.16, length * 0.9, 0.03);
    this.osc('triangle', freq, t, t + length + 0.05).connect(g);
  }

  private arp(out: AudioNode, t: number, freq: number, length: number, vol: number): void {
    const g = this.envelope(out, t, vol, length * 0.7, 0.04);
    this.osc(this.thin!, freq, t, t + length + 0.05).connect(g);
  }

  private kick(out: AudioNode, t: number): void {
    const g = this.ctx!.createGain();
    g.gain.setValueAtTime(0.32, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
    g.connect(out);
    const o = this.osc('sine', 150, t, t + 0.17);
    o.frequency.exponentialRampToValueAtTime(42, t + 0.12);
    o.connect(g);
  }

  private noise(out: AudioNode, t: number, type: BiquadFilterType, freq: number, vol: number, length: number): void {
    const ctx = this.ctx!;
    const src = ctx.createBufferSource();
    src.buffer = getNoise(ctx);
    const filter = ctx.createBiquadFilter();
    filter.type = type;
    filter.frequency.value = freq;
    const g = ctx.createGain();
    g.gain.setValueAtTime(vol, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + length);
    src.connect(filter).connect(g).connect(out);
    src.start(t, Math.random() * 0.5);
    src.stop(t + length + 0.01);
  }

  private snare(out: AudioNode, t: number): void {
    this.noise(out, t, 'bandpass', 1800, 0.13, 0.13);
    const g = this.ctx!.createGain();
    g.gain.setValueAtTime(0.06, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.06);
    g.connect(out);
    this.osc('triangle', 210, t, t + 0.07).connect(g);
  }

  private hat(out: AudioNode, t: number): void {
    this.noise(out, t, 'highpass', 7000, 0.035, 0.035);
  }
}

/** A "pulse" wave: the classic old-console sound. `duty` is how much of each wiggle is "on". */
function pulseWave(ctx: BaseAudioContext, duty: number): PeriodicWave {
  const n = 32;
  const real = new Float32Array(n);
  const imag = new Float32Array(n);
  for (let k = 1; k < n; k++) {
    real[k] = Math.sin(2 * Math.PI * k * duty) / (k * Math.PI);
    imag[k] = (1 - Math.cos(2 * Math.PI * k * duty)) / (k * Math.PI);
  }
  return ctx.createPeriodicWave(real, imag);
}

/** The one music player for the whole game. */
export const music = new MusicPlayer();
