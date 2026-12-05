import { defineConfig } from 'vitest/config';

// The relay's unit tests: only the plain-logic files (codes, origins, rate
// limit, seats). The full server is checked by scripts/smoke.mjs instead.
export default defineConfig({
  test: {
    include: ['test/**/*.test.ts'],
    environment: 'node',
  },
});
