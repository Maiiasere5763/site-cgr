const config = {
  packageManager: "npm",
  testRunner: "vitest",
  coverageAnalysis: "perTest",
  ignoreStatic: true,
  mutate: [
    "src/lib/**/*.ts",
    "!src/lib/**/*.test.ts",
    "!src/lib/observability.ts",
  ],
  thresholds: {
    high: 80,
    low: 60,
    break: 50,
  },
};
export default config;
