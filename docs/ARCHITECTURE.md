# ROCK IT @ IT! — Architecture

## Modular Monolith Boundaries
1. **Application Platform (`packages/core`)**: Workspace/project/environment lifecycle and authoritative analytics.
2. **Domain Engines (`packages/models`, `identity`, `ledger`, `integrity`, `evidence`, `provenance`, `automation`)**: Pure TypeScript business rules that depend exclusively on interfaces in `packages/contracts`.
3. **Infrastructure Adapters (`packages/adapters/cloudflare`, `packages/adapters/local`)**:
   - **Cloudflare Workers + Hono (`src/worker/index.ts`)**: Versioned `/v1/*` gateway.
   - **Durable Objects with SQLite (`LedgerStreamDO`)**: Single-writer per-stream serialization and transactional outbox.
   - **D1 (`migrations/0001_initial.sql`)**: Operational relational database for workspaces, models, records, and ledger read-model indexes.
   - **R2 (`EVIDENCE_VAULT`)**: Private content-addressed evidence files and sealed Merkle ledger segments.
   - **Queues + DLQ (`LEDGER_OUTBOX`, `rockit-ledger-dlq-*`)**: Idempotent async delivery and failure isolation.
   - **Optional K2 Adapter**: Non-authoritative public beta mirror, disabled by default.
   - **Local Runtime Adapters (`server.ts`)**: File-persisted atomic store, path-confined vault, and async per-stream mutex for local preview and fast hermetic testing.
