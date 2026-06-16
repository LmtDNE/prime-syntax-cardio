import { defineConfig } from 'vitest/config';

const singleTestFile = (
  globalThis as { process?: { env?: Record<string, string | undefined> } }
).process?.env?.VITEST_INCLUDE;

export default defineConfig({
  test: {
    globals: false,
    include: singleTestFile ? [singleTestFile] : ['**/*.test.ts'],
    printConsoleTrace: true,
  },
});
