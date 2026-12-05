# Migration checklist: frontend

This repository was created on 2026-12-05 as the future home of the PayLoop web
application. The code is still in the `web/` folder of
[Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop) and will be migrated
after the current contributor cycle ends.

## Approach

- Import `web/` with its Git history (for example `git filter-repo --subdirectory-filter web`
  on a fresh clone of PayLoop). The original PayLoop repository is never rewritten.
- The placeholder commit in this repository is combined with the imported history
  at migration time.
- Remove the backend parts from this copy in a normal commit:
  `app/api/*`, `lib/faucet.ts`, `lib/health.ts`, `lib/rate-limiter.ts` and their tests.
- Keep copies of the modules shared with the backend: `lib/config.ts`, `lib/sentry-scrubber.ts`.

## Steps

- [ ] Import `web/` with history.
- [ ] Remove backend-only files.
- [ ] Add the `/api/:path*` rewrite to `BACKEND_URL` in `next.config.mjs`.
- [ ] Bring over root tooling: CI workflow (lint, test, build), Dependabot (npm), pre-commit hooks.
- [ ] Create a Vercel preview project with this repository as the root; set the public variables and `BACKEND_URL`.
- [ ] Verify on preview: create and pay an invoice, faucet, feedback, health, and that the backend sees the real client IP for rate limiting.
- [ ] Production cut-over (separate, explicitly approved step): move the production domain to this project and remove backend-only secrets from the frontend project.

## Not part of this repository

- Smart contracts, deployment manifest and project documentation: [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop)
- API endpoints and server secrets: [Yormee-103/PayLoop-Backend](https://github.com/Yormee-103/PayLoop-Backend)
