# Migration record: frontend

## What happened

- Source: `web/` in [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop) at
  commit `612e671`.
- History: imported with `git filter-repo --subdirectory-filter web` from a fresh
  clone, then merged into this repository on top of its initial commit. The
  original PayLoop repository was not modified.
- Removed from this copy (now in
  [PayLoop-Backend](https://github.com/Yormee-103/PayLoop-Backend)):
  `app/api/*`, `lib/faucet.ts`, `lib/health.ts`, `lib/rate-limiter.ts` and their tests.
- Kept as copies (also present in the backend): `lib/config.ts`, `lib/sentry-scrubber.ts`.
- Added: the `/api/*` rewrite to `BACKEND_URL`, a frontend-only `.env.example`,
  CI, Dependabot and pre-commit hooks.
- No files from the original `docs/` folder were brought over.

## Done

- [x] Import `web/` with history.
- [x] Remove backend-only files.
- [x] Add the `/api/*` rewrite to `BACKEND_URL`.
- [x] CI workflow, Dependabot (npm and GitHub Actions), pre-commit hooks.
- [x] Local verification of the `/api/*` rewrite against a locally running
      PayLoop-Backend: health (200), feedback (200), faucet (503 "not configured",
      as no issuer secret exists in either app), backend headers, unknown routes (404).
- [x] Build-config fix: `withSentryConfig` is imported from `@sentry/nextjs/config`
      (moved there in `@sentry/nextjs` v11; the old import broke `next build`).

## Known issues inherited from PayLoop@612e671

These exist unchanged in the original repository and were not introduced by the
migration. They block a production build and need fixing before deployment.

- `npm run build` fails:
  - `app/create/page.tsx` imports `dueDateError` and `todayDateInputValue` twice.
  - `lib/wallet.ts` has `import`/`export` statements after other code (line 84).
  - Tailwind CSS v4 is installed but `postcss.config.mjs` still uses the v3 plugin
    setup; Tailwind v4 needs `@tailwindcss/postcss` and its CSS-first configuration.
- `npm run lint` fails: `next lint` was removed in Next.js 16.
- `npm test` fails to start: Vitest needs the `vite` package, which is not installed.
- `node --test "lib/__tests__/*.test.mjs"`: 176 of 184 pass; the same 8 tests fail
  in the original repository (banks, format, shortAddress, security headers).
- `npm run format:check` reports files that are not Prettier-formatted (for example
  `lib/wallet/*`).

## Still to do (each needs an explicit decision)

- [ ] Create a Vercel project for this repository (root directory: repository root)
      and set the public variables plus `BACKEND_URL`.
- [ ] Preview verification on Vercel: create and pay an invoice, faucet, feedback,
      health, and that PayLoop-Backend sees the real client IP for rate limiting.
- [ ] Production cut-over: move the production domain to this project. The live app
      is still served from the original repository until then.
- [ ] Add a deployment workflow if CLI-based deploys are wanted.

## Not part of this repository

- Smart contracts, deployment manifest and project documentation:
  [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop)
- API endpoints and server secrets:
  [Yormee-103/PayLoop-Backend](https://github.com/Yormee-103/PayLoop-Backend)
