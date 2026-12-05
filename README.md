# PayLoop Frontend

The web application for **PayLoop**, an invoicing and instant-settlement dApp on
[Stellar](https://stellar.org)/Soroban. Freelancers create an invoice, share a
payment link, and receive USDC the moment a client pays it.

> **Status: repository prepared, application code not migrated yet.**
> The frontend currently lives in the `web/` folder of
> [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop). It will move here,
> with its Git history preserved, after the current contributor cycle ends.
> Until then, please keep contributing to the existing code in
> [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop).

## The PayLoop repositories

| Repository | Contents |
| --- | --- |
| [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop) | Soroban smart contracts, deployment manifest, project documentation |
| **Yormee-103/PayLoop-Frontend** (this repo) | Next.js web application (pages, components, wallet integration) |
| [Yormee-103/PayLoop-Backend](https://github.com/Yormee-103/PayLoop-Backend) | API endpoints: test-USDC faucet, feedback intake, health check |

Each repository has its own issue tracker and backlog. Frontend bugs and feature
requests belong here once the code has moved.

## How it fits together

```
Browser ──signs transactions──> Stellar wallet (Freighter and others)
Browser ──reads / submits──────> Stellar RPC and Horizon ──> PayLoop invoice contract
Browser ──/api/* (same origin)─> PayLoop-Frontend ──rewrite──> PayLoop-Backend
```

- The browser talks to the Stellar network and the invoice contract directly.
- Requests to `/api/*` are forwarded to PayLoop-Backend by a Next.js rewrite,
  so the browser never needs a cross-origin call and no CORS setup is required.
- Contract and token addresses come from the deployment manifest published in
  [Yormee-103/PayLoop](https://github.com/Yormee-103/PayLoop) (`contracts/deployment.testnet.json`).

## Planned layout (after migration)

```
app/          Next.js App Router pages (create, pay, dashboard, history, activity, ...)
components/   UI components and wallet provider
lib/          Contract client, formatting, configuration and helpers
public/       Static assets and icons
```

## Configuration (after migration)

| Variable | Scope | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_NETWORK`, `NEXT_PUBLIC_NETWORK_PASSPHRASE` | public | Stellar network |
| `NEXT_PUBLIC_RPC_URL`, `NEXT_PUBLIC_HORIZON_URL` | public | Network endpoints |
| `NEXT_PUBLIC_CONTRACT_ID`, `NEXT_PUBLIC_READ_SOURCE` | public | Invoice contract and read-simulation source |
| `NEXT_PUBLIC_TOKEN_ID`, `NEXT_PUBLIC_TOKEN_DECIMALS`, `NEXT_PUBLIC_TOKEN_SYMBOL`, `NEXT_PUBLIC_TOKENS` | public | Payment token(s) |
| `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_SENTRY_DSN` | public | Site URL and error monitoring |
| `BACKEND_URL` | server only | Base URL of PayLoop-Backend, used by the `/api/*` rewrite |

No server secrets belong in this repository. The faucet issuer key lives only in
PayLoop-Backend.

## Development (after migration)

Requires Node.js 22 (see `.nvmrc`).

```bash
npm install
BACKEND_URL=http://localhost:3001 npm run dev
```

See [docs/MIGRATION.md](docs/MIGRATION.md) for the migration checklist.

## License

[MIT](LICENSE)
