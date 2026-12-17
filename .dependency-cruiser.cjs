/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: "no-circular",
      severity: "error",
      comment: "Arch-Contract: circular dependencies are forbidden.",
      from: {},
      to: { circular: true }
    },
    {
      name: "lib-must-not-depend-on-ui",
      severity: "error",
      comment: "Arch-Contract: src/lib (domain & telemetry) must not import from components or app.",
      from: { path: "^src/lib" },
      to: { path: "^src/(components|app)" }
    },
    {
      name: "components-must-not-depend-on-app",
      severity: "error",
      comment: "Arch-Contract: src/components must not import from src/app.",
      from: { path: "^src/components" },
      to: { path: "^src/app" }
    }
  ],
  options: {
    doNotFollow: {
      path: "node_modules"
    },
    tsConfig: {
      fileName: "tsconfig.json"
    }
  }
};
