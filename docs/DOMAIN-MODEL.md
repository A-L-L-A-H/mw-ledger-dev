# ROCK IT @ IT! — Domain Model

Authoritative SQL schema lives in `migrations/0001_initial.sql`, and TypeScript domain contracts live in `packages/contracts/index.ts`.

## Core Entities
- `users`, `workspaces`, `workspace_memberships`, `projects`, `environments`, `api_keys`
- `models`, `model_migrations`, `dynamic_records`
- `ledger_events_index` (read-model index in D1), `stream_events` & `transactional_outbox` (ordered SQLite tables inside `LedgerStreamDO`), `ledger_sealed_segments`
- `evidence_objects`
- `provenance_entities`, `provenance_relations`
- `webhooks`, `outbox_jobs`, `workflows`, `audit_logs`

Every operational table carries `workspace_id` / `tenant_id` and `project_id` to guarantee strict multi-tenant scoping on every query and mutation.
