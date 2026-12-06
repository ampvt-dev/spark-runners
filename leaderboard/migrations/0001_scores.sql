-- The leaderboard's only table: one row per callsign, with its best score.
-- adj and noun are places in the word lists (src/data/callsigns.ts, 24 words each),
-- score is the best Endless score, day is the UTC date it was set ("2026-12-06").
-- Nothing else is ever stored: no names, no internet addresses, no times.
-- (If the word lists ever grow, a new migration must widen the adj/noun checks.)
CREATE TABLE scores (
  adj INTEGER NOT NULL CHECK (adj >= 0 AND adj < 24),
  noun INTEGER NOT NULL CHECK (noun >= 0 AND noun < 24),
  score INTEGER NOT NULL CHECK (score >= 1 AND score <= 999999),
  day TEXT NOT NULL CHECK (length(day) = 10),
  PRIMARY KEY (adj, noun)
);

-- So "the top 20" is quick.
CREATE INDEX scores_by_score ON scores (score DESC);
