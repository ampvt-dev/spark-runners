/**
 * STORE: where the scores are kept (a Cloudflare D1 database: a small SQL database).
 *
 * The whole table is four columns, and that's all we ever keep:
 *
 *     adj | noun | score | day
 *     ----+------+-------+-----------
 *      3  |  17  | 12345 | 2026-12-06
 *
 * One row per callsign: its best score and the day it was set. Sending a
 * lower score for a callsign changes nothing. So the table can never grow
 * past 24 × 24 = 576 rows, and one pilot can't fill the whole top 20.
 * (Lots of kids may pick the same callsign. That's fine: it's a made-up name.)
 *
 * The table is made by migrations/0001_scores.sql.
 */
import type { Submission } from './rules';

/** One stored row. */
export interface ScoreRow {
  adj: number;
  noun: number;
  score: number;
  day: string;
}

/** What the Worker needs from the store. (The tests use a pretend one.) */
export interface ScoreStore {
  /** Keeps a score if it's this callsign's best. Answers its place: 1 + how many callsigns have a higher best. */
  add(s: Submission, day: string): Promise<number>;
  /** The best `count` rows, highest first. */
  top(count: number): Promise<ScoreRow[]>;
}

/** The real store, in D1. */
export class D1Store implements ScoreStore {
  constructor(private readonly db: D1Database) {}

  async add(s: Submission, day: string): Promise<number> {
    // Insert it, or raise this callsign's best if the new score is higher
    const keep = this.db
      .prepare(
        `INSERT INTO scores (adj, noun, score, day) VALUES (?1, ?2, ?3, ?4)
         ON CONFLICT (adj, noun) DO UPDATE SET score = excluded.score, day = excluded.day
         WHERE excluded.score > scores.score`,
      )
      .bind(s.adj, s.noun, s.score, day);
    const above = this.db.prepare('SELECT COUNT(*) AS n FROM scores WHERE score > ?1').bind(s.score);
    // One batch = one trip to the database, done in order
    const [, counted] = await this.db.batch<{ n: number }>([keep, above]);
    return (counted?.results?.[0]?.n ?? 0) + 1;
  }

  async top(count: number): Promise<ScoreRow[]> {
    const { results } = await this.db
      .prepare('SELECT adj, noun, score, day FROM scores ORDER BY score DESC, day ASC, adj ASC, noun ASC LIMIT ?1')
      .bind(count)
      .all<ScoreRow>();
    return results ?? [];
  }
}
