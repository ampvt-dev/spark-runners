/**
 * THE SPARK SHIELD: Static Prime's last trick. Its final phase starts behind
 * a crackly shield that bullets bounce off. Only a Spark Burst breaks it.
 *
 * Nobody may get stuck with an empty Spark meter, so while the shield is up:
 *  - Static Prime calls in Spark Plug robots, and each one drops a Spark
 *    shard when scrapped (see the Far Rift's bosses.ts);
 *  - and if your meter still isn't full, {mentor} beams a Spark shard down
 *    to you every few seconds, until it is.
 * The droid explains it when the shield goes up, and reminds you now and then.
 *
 * No Phaser here: the level scene asks this helper what to do each frame.
 */

/** Seconds before the mentor's first Spark shard, then between shards. */
export const FIRST_SHARD_AFTER = 3;
export const SHARD_EVERY = 4.5;

/** Seconds between the droid's reminders while the shield is up. */
export const REMIND_EVERY = 9;

/** What should happen this frame. */
export interface ShieldHelp {
  shard: boolean; // drop a Spark shard near the pilot
  remind: boolean; // the droid reminds: "Tap Spark!" (or "Catch the shards!")
}

export class SparkShieldHelper {
  private secs = 0;
  private nextShard = FIRST_SHARD_AFTER;
  private nextRemind = REMIND_EVERY;

  /** Call every frame while the shield is up. `sparkFull` = the pilot's Spark meter is full. */
  update(dt: number, sparkFull: boolean): ShieldHelp {
    this.secs += dt;
    const help: ShieldHelp = { shard: false, remind: false };
    if (sparkFull) {
      // Ready to go: no more shards, just wait for the tap (the shard clock starts over)
      this.nextShard = this.secs + SHARD_EVERY;
    } else if (this.secs >= this.nextShard) {
      help.shard = true;
      this.nextShard = this.secs + SHARD_EVERY;
    }
    if (this.secs >= this.nextRemind) {
      help.remind = true;
      this.nextRemind = this.secs + REMIND_EVERY;
    }
    return help;
  }

  /** Seconds the shield has been up. */
  get time(): number {
    return this.secs;
  }
}
