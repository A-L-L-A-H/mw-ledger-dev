# ROCK IT @ IT! — System Blueprint

## Vertical Slice Flow
1. **Identity & Tenant Boundary**: User claims initial platform admin (`POST /v1/auth/bootstrap`) or authenticates (`POST /v1/auth/login`), creates a workspace and project, and optionally issues scoped API keys (`X-API-Key`).
2. **Model Studio & Dynamic CRUD**: Builder defines a typed model (`POST .../models`), inspects migration snapshots, and performs schema-validated CRUD (`POST/GET/DELETE .../records/:modelSlug`).
3. **Evidence Vault**: Builder uploads an artifact (`POST .../evidence`), which is hashed via SHA-256, stored content-addressed in R2/vault with explicit opt-in retention, and downloaded only by authorized tenant members.
4. **Raqib–Atid Ledger**: Builder appends an immutable event (`POST .../ledger/events`) citing evidence IDs and declaring its epistemic classification. Corrections append new events citing `corrects_event_id`.
5. **Independent Verification & Archival**: Auditor runs `GET .../ledger/streams/:streamId/verify` and seals unarchived events (`POST .../ledger/streams/:streamId/seal`) into a signed Merkle checkpoint manifest verified on read-back.
