import { defineConfig } from 'vitest/config';

// Unit tests live in /tests. They only test plain logic (no Phaser, no browser).
export default defineConfig({
  test: {
    include: ['tests/**/*.test.ts'],
    environment: 'node',
  },
});
