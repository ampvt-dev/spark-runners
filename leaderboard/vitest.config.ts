import { defineConfig } from 'vitest/config';

// The leaderboard's unit tests: the rules, the allowed sites, the word lists
// (the same as the game's), and the handler with a pretend database and
// pretend rate limits. scripts/smoke.mjs checks a running server instead.
export default defineConfig({
  test: {
    include: ['test/**/*.test.ts'],
    environment: 'node',
  },
});
