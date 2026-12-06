// ESLint flat config for Next.js 16 (`next lint` was removed; run `eslint .`).
// Equivalent to the previous .eslintrc.json: Next's Core Web Vitals rules, the
// TypeScript rules, and `no-explicit-any` as a warning.
import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "warn",
      // React Compiler diagnostics added to eslint-plugin-react-hooks v6+ and
      // enabled by eslint-config-next 16. The previous Next 15 config did not
      // include them; they flag long-standing patterns (e.g. setState inside an
      // effect), not regressions. The app does not use the React Compiler, so
      // they are reported as warnings until that code is revisited.
      // rules-of-hooks stays an error.
      "react-hooks/set-state-in-effect": "warn",
      "react-hooks/set-state-in-render": "warn",
      "react-hooks/refs": "warn",
      "react-hooks/purity": "warn",
      "react-hooks/use-memo": "warn",
      "react-hooks/immutability": "warn",
      "react-hooks/static-components": "warn",
      "react-hooks/preserve-manual-memoization": "warn",
      "react-hooks/globals": "warn",
      "react-hooks/error-boundaries": "warn",
      "react-hooks/config": "warn",
      "react-hooks/gating": "warn",
    },
  },
  globalIgnores([
    ".next/**",
    "out/**",
    "build/**",
    "coverage/**",
    "next-env.d.ts",
  ]),
]);
