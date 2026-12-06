# PayLoop Frontend

The web application for **PayLoop**: invoicing on
[Stellar](https://stellar.org)/Soroban with client-funded USDC payments and
instant release. Freelancers create an invoice and share a payment link; when
the client funds it, the USDC is released to the freelancer straight away.

> **Migration status:** the frontend code was migrated from the `web/` folder of
> [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop) with its Git
> history preserved. This repository is now where frontend development happens.
> It has not been deployed yet: the live app is still served from the original
> repository until the production cut-over is approved. The build, lint, tests
> and formatting issues inherited from the original code have been fixed; see
> [docs/MIGRATION.md](docs/MIGRATION.md).

## The PayLoop repositories

| Repository                                                                  | Contents                                                            |
| --------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop)                 | Soroban smart contracts, deployment manifest, project documentation |
| **Yormee-103/PayLoop-Frontend** (this repo)                                 | Next.js web application (pages, components, wallet integration)     |
| [Yormee-103/PayLoop-Backend](https://github.com/Yormee-103/PayLoop-Backend) | API endpoints: test-USDC faucet, feedback intake, health check      |

Each repository has its own issue tracker and backlog. Open frontend issues and
pull requests here.

## How it fits together

```
Browser ──signs transactions──> Stellar wallet (Freighter and others)
Browser ──reads / submits──────> Stellar RPC and Horizon ──> PayLoop invoice contract
Browser ──/api/* (same origin)─> PayLoop-Frontend ──rewrite──> PayLoop-Backend
```

- The browser talks to the Stellar network and the invoice contract directly.
- Requests to `/api/*` (`/api/faucet`, `/api/feedback`, `/api/health`) are
  forwarded to PayLoop-Backend by a Next.js rewrite configured with
  `BACKEND_URL` in `next.config.mjs`. The browser never makes a cross-origin
  call, so no CORS setup is needed.
- Contract and token addresses come from the deployment manifest in
  [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop)
  (`contracts/deployment.testnet.json`).

## Project layout

```
app/          Next.js App Router pages (create, pay, dashboard, history, activity, statement, ...)
components/   UI components and the wallet provider
lib/          Contract client, formatting, configuration and helpers (tests in lib/__tests__)
public/       Static assets and icons
```

## Configuration

Copy `.env.example` to `.env.local`. The public testnet defaults are built in,
so only `BACKEND_URL` is needed for local development.

| Variable                                                                                               | Scope       | Purpose                                                                                                                           |
| ------------------------------------------------------------------------------------------------------ | ----------- | --------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_NETWORK`, `NEXT_PUBLIC_NETWORK_PASSPHRASE`                                                | public      | Stellar network                                                                                                                   |
| `NEXT_PUBLIC_RPC_URL`, `NEXT_PUBLIC_HORIZON_URL`                                                       | public      | Network endpoints                                                                                                                 |
| `NEXT_PUBLIC_CONTRACT_ID`, `NEXT_PUBLIC_READ_SOURCE`                                                   | public      | Invoice contract and read-simulation source                                                                                       |
| `NEXT_PUBLIC_TOKEN_ID`, `NEXT_PUBLIC_TOKEN_DECIMALS`, `NEXT_PUBLIC_TOKEN_SYMBOL`, `NEXT_PUBLIC_TOKENS` | public      | Payment token(s)                                                                                                                  |
| `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SENTRY_DSN`                                                       | public      | Site URL and error monitoring                                                                                                     |
| `BACKEND_URL`                                                                                          | server only | Base URL of PayLoop-Backend, used by the `/api/*` rewrite. Must be set at build time (rewrites are resolved during `next build`). |

No server secrets belong in this repository or its deployment. The faucet
issuer key, feedback webhook and rate-limit store are configured only in
PayLoop-Backend.

## Development

Requires Node.js 22 (see `.nvmrc`). Run PayLoop-Backend on port 3001 first.

```bash
npm ci
BACKEND_URL=http://localhost:3001 npm run dev
```

| Command                                | What it does                                                                       |
| -------------------------------------- | ---------------------------------------------------------------------------------- |
| `npm test`                             | All tests: `test:unit` (Vitest, `lib/**/*.test.ts`) and `test:node` (`*.test.mjs`) |
| `npm run lint`, `npm run format:check` | ESLint (flat config) and Prettier checks                                           |
| `npm run build`                        | Production build (set `BACKEND_URL` first)                                         |

See [docs/MIGRATION.md](docs/MIGRATION.md) for what moved and what remains.

## License

[MIT](LICENSE)
