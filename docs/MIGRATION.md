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

## Inherited issues fixed after the migration

These existed unchanged in PayLoop@612e671 and were fixed in this repository:

- Build: duplicate imports in `app/create/page.tsx`; a missing `InvoiceCard` import
  in the dashboard; `lib/wallet.ts` and `WalletProvider` left broken by merges of the
  multi-wallet work (#34), restored from its last complete version with the later
  error mapping (#12); Tailwind CSS v4 PostCSS and stylesheet migration.
- Transaction hash: with stellar-sdk v17 `hash()` returns a `Uint8Array`, so the
  hex string for explorer links is now built explicitly.
- Lint: `next lint` (removed in Next.js 16) replaced by the ESLint CLI with a flat
  config; TypeScript pinned to 6.0.3 because typescript-eslint does not support 7.0.
- Tests: `vite` installed so Vitest runs; `npm test` runs both suites. Of the 8
  failing tests, two exposed real bugs (negative amounts in `fromBaseUnits`, bank
  list order), four had wrong expectations and were corrected, one test could never
  pass ("case-sensitive" digit codes) and now checks exact matching, and the
  security-headers file failed only because of the Sentry import.
- Formatting: the codebase is Prettier-formatted.

## Known remaining items

- Lint warnings (no errors): React Compiler rules from eslint-plugin-react-hooks v6+
  are reported as warnings because they flag long-standing patterns (for example
  `setState` inside effects); plus a few unused variables.
- `app/error.tsx` and `app/global-error.tsx` link to `/contact`, which does not
  exist, and `error.tsx` uses an undefined `btn-secondary` class.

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
