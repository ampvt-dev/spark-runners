/**
 * THE CREW: every co-pilot's ship in this level, by seat (up to three of
 * them), and their armor pips at the top of the screen (CrewPips.ts).
 *
 *   crew.add(seat, card)    → a co-pilot's ship appears at their start spot
 *   crew.get(seat)          → their ship (to move it, hide it when it bursts...)
 *   crew.remove(seat)       → they left: their ship goes
 *   crew.living()           → the ships still flying (robots aim at these too)
 *
 * All the co-pilots' shots go in the same two bullet pools (just for show:
 * each co-pilot's own iPad sends the real hits).
 */
import type Phaser from 'phaser';
import type { LevelLayout } from '../../systems/hudLayout';
import type { Point } from '../../systems/motion';
import { seatColor } from '../../systems/coop';
import type { ShipGuns } from '../objects/Player';
import { CrewPips } from './CrewPips';
import type { PilotCard } from './protocol';
import { RemoteShip } from './RemoteShip';

export class Crew {
  private ships = new Map<number, RemoteShip>();
  private pips: CrewPips;

  constructor(
    private scene: Phaser.Scene,
    private guns: ShipGuns,
    /** Where a seat's ship starts and reboots. */
    private spotFor: (seat: number) => Point,
    layout: LevelLayout,
  ) {
    this.pips = new CrewPips(scene, layout);
  }

  /** A co-pilot's ship appears at their start spot. */
  add(seat: number, pilot: PilotCard): RemoteShip {
    this.ships.get(seat)?.destroy();
    const ship = new RemoteShip(this.scene, seat, pilot, this.guns, this.spotFor(seat), seatColor(seat));
    this.ships.set(seat, ship);
    return ship;
  }

  get(seat: number): RemoteShip | undefined {
    return this.ships.get(seat);
  }

  has(seat: number): boolean {
    return this.ships.has(seat);
  }

  /** A co-pilot left: their ship goes. Returns it (already gone from the screen), if there was one. */
  remove(seat: number): RemoteShip | undefined {
    const ship = this.ships.get(seat);
    ship?.destroy();
    this.ships.delete(seat);
    return ship;
  }

  get size(): number {
    return this.ships.size;
  }

  /** Every co-pilot's ship, smallest seat first. */
  all(): RemoteShip[] {
    return [...this.ships.values()].sort((a, b) => a.seat - b.seat);
  }

  /** The co-pilots' ships still flying (not rebooting). */
  living(): RemoteShip[] {
    return this.all().filter((ship) => ship.alive);
  }

  /** The co-pilots' seats, smallest first. */
  seats(): number[] {
    return this.all().map((ship) => ship.seat);
  }

  names(): string[] {
    return this.all().map((ship) => ship.pilot.name);
  }

  update(dt: number, targets: Point[]): void {
    for (const ship of this.ships.values()) ship.update(dt, targets);
    this.pips.draw(this.all());
  }

  destroy(): void {
    for (const ship of this.ships.values()) ship.destroy();
    this.ships.clear();
    this.pips.destroy();
  }
}
