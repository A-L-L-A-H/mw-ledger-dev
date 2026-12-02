# Changelog

## 0.1.0 — 2026-12-01 (First Working Generation: P0 + P1 Core)
- Established official ROCK IT @ IT! modular monolith (`packages/*`, `server.ts`, `src/worker/index.ts`, `wrangler.jsonc`, `migrations/0001_initial.sql`).
- Implemented Identity & Access engine (scrypt password hashing, first-run admin bootstrap, server-verified Bearer sessions, SHA-256 hashed scoped API keys, RBAC, strict tenant isolation, auth audit trail).
- Implemented Model Studio & Data Engine with 7 typed fields, uniqueness/regex/range validation, migration history, JSON schema export/import, and safe querying.
- Implemented Raqib–Atid Cryptographic Ledger with per-stream lock sequencing, idempotency keys, SHA-256 hash chaining, versioned Ed25519 signatures, correction chains, Merkle checkpoints, and verified archive sealing.
- Implemented Evidence Vault (SHA-256 content addressing, authorized download, opt-in retention policies), Provenance Graph, and Automation Garage (SSRF-guarded webhooks, transactional outbox + DLQ replay, human-approval workflows).
- Built ROCKSOUL punk/brutalist landing website with bespoke editorial manga illustrations and compact 6-group Developer Console.
- Added OpenAPI 3.1.0 generator, TypeScript SDK, CLI verifier, Cloudflare CI/CD workflow, governance documentation, ADRs, and automated `node:test` acceptance suite.
