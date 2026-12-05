/**
 * A SCROLLING LAYER: a tall background picture that slides down the screen
 * forever, so it looks like the ship is flying up.
 *
 * It's made of copies of the same picture stacked one above the other. When the
 * bottom copy slides off the screen, it jumps back up to the top. Background
 * pictures are drawn so their top and bottom edges match, so you never see the
 * jump.
 *
 * (Phaser has a "TileSprite" that can do this too, but it makes its own big copy
 * of the picture: about 19 MB of memory per layer. That's too much for iPhones,
 * so we just move ordinary images instead. They all share the one picture.)
 */
import Phaser from 'phaser';
import { GAME_W, GAME_H } from '../config/display';

export class ScrollingLayer {
  private copies: Phaser.GameObjects.Image[] = [];
  /** How tall one copy of the picture is on screen, in game units. */
  private copyHeight: number;
  /** How far the layer has slid down, from 0 up to one copy's height. */
  private offset = 0;

  /**
   * `width`: how wide the picture is shown (the height follows, keeping its shape).
   * `top` and `bottom`: the part of the screen to cover, in game units. That's
   * 0 to 1024 on an iPad; a phone's taller screen reaches above and below.
   */
  constructor(
    scene: Phaser.Scene,
    key: string,
    width: number,
    private readonly top = 0,
    bottom = GAME_H,
  ) {
    const source = scene.textures.get(key).getSourceImage();
    const scale = width / source.width;
    this.copyHeight = source.height * scale;
    // Enough copies to always cover that part of the screen, even mid-slide
    const count = Math.ceil((bottom - top) / this.copyHeight) + 1;
    for (let i = 0; i < count; i++) {
      this.copies.push(scene.add.image(GAME_W / 2, 0, key).setOrigin(0.5, 0).setScale(scale));
    }
    this.placeCopies();
  }

  /** Slides the layer down the screen by `distance` game units. */
  scroll(distance: number): void {
    this.offset = (this.offset + distance) % this.copyHeight;
    if (this.offset < 0) this.offset += this.copyHeight;
    this.placeCopies();
  }

  setDepth(depth: number): this {
    for (const copy of this.copies) copy.setDepth(depth);
    return this;
  }

  setTint(color: number): this {
    for (const copy of this.copies) copy.setTint(color);
    return this;
  }

  /** The first copy starts just above the covered part; the others stack below it. */
  private placeCopies(): void {
    this.copies.forEach((copy, i) => copy.setY(this.top + this.offset - this.copyHeight + i * this.copyHeight));
  }
}
