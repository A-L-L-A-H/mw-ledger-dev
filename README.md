# ROCK IT @ IT!
**Every Act Leaves a Trace.**

*Parent Universe:* **MOONWITNESS — THE WITNESS UNIVERSE**  
*Category:* Verifiable Ledger & Backend Platform  
*Philosophical Inspiration:* Inspired by Raqib — Atid  
*Core Capabilities:* `RECORD · PRESERVE · VERIFY · CONNECT`  
*Slug:* `rockit-at-it`

---

## Overview

ROCK IT @ IT! is a Cloudflare-native modular monolith backend and cryptographic event ledger platform built for independent applications in the MoonWitness ecosystem (`MoonWitness`, `ROCKSOUL`, `MYLUFT`, `A-L-L-A-H.COM`, `ARSY`, `SIDRA`, `HUMAN-PEN`) and external developers.

### Core Modules
- **Application Platform (`packages/core`)**: Workspaces, projects, environments, authoritative analytics.
- **Model Studio & Data Engine (`packages/models`)**: Typed collections, validation rules, migrations, JSON schema export/import, safe querying (no arbitrary user SQL).
- **Identity & Access (`packages/identity`)**: Scrypt password hashing, HMAC-SHA256 sessions, SHA-256 hashed scoped API keys with rotation, RBAC, strict tenant isolation, auth audit trail.
- **Raqib–Atid Cryptographic Ledger (`packages/ledger`, `packages/integrity`)**: Append-only per-stream sequencing, canonical JSON serialization, SHA-256 hash chaining, versioned Ed25519 signing, correction chains, Merkle checkpoints, verified archive rotation.
- **Evidence Vault (`packages/evidence`)**: Private SHA-256 content-addressed file storage with opt-in retention policies.
- **Provenance Graph (`packages/provenance`)**: Sources, actors, entities, relations, correction lineage, derived-content labeling.
- **Automation Garage (`packages/automation`)**: SSRF-guarded webhooks, transactional outbox, Dead-Letter Queue (DLQ) recovery, and human-approval workflows.
- **Developer Tooling (`packages/sdk`, `packages/cli`, `packages/openapi`)**: Versioned `/v1` REST API, OpenAPI 3.1.0 spec, TypeScript SDK, and CLI verifier.

## Quickstart

```bash
npm install
npm run typecheck
npm run test
npm run dev
```

Visit `http://localhost:3000` for the public website and `http://localhost:3000/console` for the Developer Console.

## Cloudflare Deployment

Configure `wrangler.jsonc` database/bucket/KV IDs and set `CLOUDFLARE_ACCOUNT_ID` + `CLOUDFLARE_API_TOKEN`, then run:

```bash
npm run build
npx wrangler d1 migrations apply rockit-db-dev --local
npx wrangler deploy
```

See `docs/DEPLOYMENT.md` for staging/production secrets, D1 migrations, Durable Object SQLite migrations, and CI/CD.
