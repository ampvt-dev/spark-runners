/**
 * ENDLESS SCENERY: the scrolling background, which changes world at every warp.
 *
 * A normal level keeps one background (src/game/SceneryLayers.ts) from start
 * to end. Endless needs a new one every few minutes, so this wraps the
 * normal layers and can swap them:
 *
 *   1. load()   loads the next world's big ground pictures while you fly,
 *   2. swapTo() builds the new layers see-through and fades them in on top
 *               of the old ones (a soft cross-fade, like a warp),
 *   3. then the old layers are thrown away, with their big pictures, so an
 *      iPad's memory doesn't fill up on a long run.
 *
 * How does it know which things on screen belong to which background? While
 * a background is being built or updated, it listens for every new object
 * added to the scene. Those objects are that background's.
 */
import Phaser from 'phaser';
import type { Scenery } from '../../data/types';
import { loadBigArt } from '../art';
import { SceneryLayers } from '../SceneryLayers';
import { setGroundTint } from '../objects/Robot';

/** How long the cross-fade between two worlds takes, in milliseconds. */
const FADE_MS = 1400;

/** The big pictures a background needs (its far ground, and its mid layer if it has one). */
export function bigArtOf(s: Scenery): string[] {
  return s.mid ? [s.ground, s.mid] : [s.ground];
}

/** One background, and everything it has put on the screen. */
interface Backdrop {
  layers: SceneryLayers;
  things: Phaser.GameObjects.GameObject[];
  art: string[];
}

export class EndlessScenery {
  private now: Backdrop;
  private old: Backdrop | null = null; // the one fading out during a swap
  private loading: string[] = []; // the big pictures being loaded for the next swap (never thrown away)
  private tidyClock = 0;

  constructor(
    private scene: Phaser.Scene,
    first: Scenery,
  ) {
    this.now = this.build(first);
  }

  /** Every frame: scroll the background (both of them during a swap). */
  update(dt: number): void {
    this.keep(this.now, () => this.now.layers.update(dt));
    const old = this.old;
    if (old) this.keep(old, () => old.layers.update(dt));
    // Now and then, forget props that scrolled away and were thrown out
    this.tidyClock += dt;
    if (this.tidyClock > 5) {
      this.tidyClock = 0;
      this.now.things = this.now.things.filter((t) => t.scene);
    }
  }

  /** Starts loading a background's big pictures. `ready` runs once they're in (straight away if they already are). */
  load(s: Scenery, ready: () => void): void {
    const loader = this.scene.load;
    this.loading = bigArtOf(s);
    loadBigArt(this.scene, this.loading);
    if (loader.list.size === 0 && !loader.isLoading()) {
      ready();
      return;
    }
    loader.once(Phaser.Loader.Events.COMPLETE, ready);
    if (!loader.isLoading()) loader.start();
  }

  /** Fades the new background in over the old one, then throws the old one away. */
  swapTo(s: Scenery): void {
    if (this.old) this.dropOld(); // (a swap still fading: finish it first)
    const fresh = this.build(s);
    for (const thing of fresh.things) this.fadeIn(thing);
    setGroundTint(s.tint ?? 0xffffff); // ground robots match the new ground
    this.old = this.now;
    this.now = fresh;
    this.scene.time.delayedCall(FADE_MS, () => this.dropOld());
  }

  // --- Inside ------------------------------------------------------------------------------

  /** Builds a background, noting every object it adds to the scene. */
  private build(s: Scenery): Backdrop {
    const things: Phaser.GameObjects.GameObject[] = [];
    const layers = this.watch(things, () => new SceneryLayers(this.scene, s));
    return { layers, things, art: bigArtOf(s) };
  }

  /** Runs `work` (an update), noting anything new it adds as this backdrop's. */
  private keep(b: Backdrop, work: () => void): void {
    this.watch(b.things, work);
  }

  /** Runs `work`, and puts every object added to the scene meanwhile into `into`. */
  private watch<T>(into: Phaser.GameObjects.GameObject[], work: () => T): T {
    const note = (thing: Phaser.GameObjects.GameObject) => into.push(thing);
    this.scene.events.on(Phaser.Scenes.Events.ADDED_TO_SCENE, note);
    try {
      return work();
    } finally {
      this.scene.events.off(Phaser.Scenes.Events.ADDED_TO_SCENE, note);
    }
  }

  /** Fades one new thing in from see-through to how see-through it's meant to be. */
  private fadeIn(thing: Phaser.GameObjects.GameObject): void {
    if (thing instanceof Phaser.GameObjects.Particles.ParticleEmitter) return; // weather just starts
    const t = thing as Phaser.GameObjects.GameObject & { alpha?: number };
    if (typeof t.alpha !== 'number' || !t.scene) return;
    const target = t.alpha;
    t.alpha = 0;
    this.scene.tweens.add({ targets: t, alpha: target, duration: FADE_MS, ease: 'Sine.easeInOut' });
  }

  /** Throws the old background away, and lets go of its big pictures (unless the new one uses them too). */
  private dropOld(): void {
    const old = this.old;
    if (!old) return;
    this.old = null;
    for (const thing of old.things) {
      if (!thing.scene) continue; // already gone
      this.scene.tweens.killTweensOf(thing);
      thing.destroy();
    }
    for (const key of old.art) {
      const needed = this.now.art.includes(key) || this.loading.includes(key);
      if (!needed && this.scene.textures.exists(key)) this.scene.textures.remove(key);
    }
  }
}
