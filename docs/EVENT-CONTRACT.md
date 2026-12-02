# ROCK IT @ IT! — Event Contract (v1)

## Event Envelope
Every recorded ledger event contains:
`event_id`, `tenant_id`, `project_id`, `stream_id`, `sequence_number`, `event_type`, `actor_id`, `source`, `occurred_at`, `recorded_at`, `classification`, `schema_version`, `idempotency_key`, `payload`, `evidence_references`, `previous_hash`, `event_hash`, `signature`, `key_id`, `attestation_type`, and optional `corrects_event_id`.

## Cryptographic Rules
1. **Canonical Serialization**: Keys sorted recursively with `undefined` omitted before SHA-256 hashing (`packages/integrity/index.ts`).
2. **Hash Chaining**: `sequence_number === 1` uses 64 zeroes (`GENESIS_PREVIOUS_HASH`); subsequent events link `previous_hash = prior.event_hash`.
3. **Signatures**: Ed25519 signatures signed over `event_hash` with versioned `key_id`. Rotating keys never invalidates prior event verification.
4. **Attestation Types**: Clearly distinguishes `actor_signature`, `application_signature`, `platform_receipt_attestation`, and `segment_integrity_proof`.
5. **Append-Only**: `PATCH`/`DELETE` on ledger events always return `405 LEDGER_APPEND_ONLY`. Corrections append new events referencing `corrects_event_id`.
