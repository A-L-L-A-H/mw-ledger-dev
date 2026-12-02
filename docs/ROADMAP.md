# ROCK IT @ IT! — Delivery Roadmap

## P0 — Working Foundation (Implemented)
- Modular monolith codebase, official brand landing website, and 6-group Developer Console.
- Identity, scrypt auth, RBAC, tenant isolation, scoped API keys, and Ed25519 key rotation.
- Model Studio, typed dynamic CRUD API, migration history, and JSON schema export/import.
- Private SHA-256 Evidence Vault with opt-in retention policies.
- Raqib–Atid Cryptographic Ledger with per-stream sequencing, idempotency, hash chains, signatures, and independent verification.
- Versioned `/v1` REST API, OpenAPI 3.1.0 spec, TypeScript SDK, CLI, and Cloudflare deployment config (`wrangler.jsonc`, `migrations/0001_initial.sql`, Hono worker).

## P1 — Reliable Platform (Core Implemented, Cloud Scale Hardening Next)
- Merkle checkpoints, signed segment manifests, and read-back verified archive rotation.
- Transactional outbox, retry policies, Dead-Letter Queue (DLQ) replay, SSRF-guarded webhooks, and human-approval workflows.
- Provenance graph with correction lineage and derived-content labeling.
- Automated load testing and automated Cloudflare Durable Object alarm sweeps for outbox draining.

## P2 — Intelligence & External Anchoring (Planned, Not Faked)
- Optional K2 public beta live mirror activation (interface ready, disabled by default).
- Optional Cloudflare Vectorize semantic discovery and Workers AI strictly labeled as derived content.
- External timestamp anchoring and multi-witness checkpoint publication.
