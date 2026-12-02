# ROCK IT @ IT! — Security & Privacy Architecture

## Verified Controls
- **Password Storage**: Server-side `crypto.scryptSync` with per-user 16-byte random salt and `crypto.timingSafeEqual` verification.
- **Sessions & API Keys**: Server-verified HMAC-SHA256 Bearer tokens held strictly in client JS memory (never `localStorage`/`sessionStorage`). API keys use `rkit_live_*` prefixes, are stored strictly as SHA-256 hashes, support rotation/revocation, and enforce workspace/project role scopes.
- **Tenant Isolation**: Every `/v1/workspaces/:workspaceId/*` route verifies caller membership and minimum RBAC role before reading or mutating any resource; cross-tenant access returns `403 TENANT_FORBIDDEN` and writes an audit record.
- **SSRF Protection**: Webhook registration validates URL scheme (`https:`/`http:`) and rejects loopback (`127.0.0.1`, `localhost`, `::1`), RFC1918 private networks (`10/8`, `172.16/12`, `192.168/16`), and cloud metadata endpoints (`169.254.169.254`).
- **Path Confinement**: Local vault storage hashes object keys and asserts `resolvedPath.startsWith(rootDir + path.sep)`.
- **No Raw User SQL**: Dynamic queries accept strictly allowlisted field names and typed operators (`eq`, `neq`, `contains`, `gt`, `lt`).
- **Secrets Hygiene**: Secrets are read strictly from environment / Workers Secrets (`ROCKIT_SESSION_SECRET`, `ROCKIT_ADMIN_PASSCODE`, `ROCKIT_SIGNING_PRIVATE_KEY_PEM`).
