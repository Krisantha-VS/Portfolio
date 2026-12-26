import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  {
    // eslint-plugin-react-hooks v6 flags every "load/read on mount, then setState"
    // effect (theme-provider reading localStorage, task-manager loading data).
    // Those are intentional, correct client-side patterns in this static-export
    // app; rewriting them (useSyncExternalStore / a data library) is out of scope
    // for the cleanup PR, so the rule is off rather than disabled per line.
    rules: { "react-hooks/set-state-in-effect": "off" },
  },
  {
    // Playwright fixtures take a callback named `use`, which the React hooks
    // rule mistakes for React's `use()` hook.
    files: ["tests/e2e/**/*.ts"],
    rules: { "react-hooks/rules-of-hooks": "off" },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "node_modules/**",
    "next-env.d.ts",
    "playwright-report/**",
    "test-results/**",
    // Non-JS legacy/unrelated projects living in the repo.
    "apps/**",
    "backend/**",
    "public/**",
  ]),
]);
