import { defineConfig } from 'vitest/config'

export default defineConfig({
  test: {
    include: ['packages/*/src/**/*.test.ts'],
    unstubGlobals: true,
    coverage: {
      include: ['packages/*/src/**/*.ts'],
      exclude: ['**/__fixtures__/**', '**/*.test.ts'],
      reporter: ['text', 'lcov'],
    },
  },
})
