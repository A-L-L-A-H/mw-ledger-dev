# ROCK IT @ IT! — Cloudflare Deployment Runbook

## Prerequisites
1. Authenticated Cloudflare account with `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` configured.
2. Provision Cloudflare resources per environment (`dev`, `staging`, `production`):
   - `npx wrangler d1 create rockit-db-prod`
   - `npx wrangler r2 bucket create rockit-evidence-prod`
   - `npx wrangler queues create rockit-ledger-outbox-prod`
   - `npx wrangler queues create rockit-ledger-dlq-prod`
   - `npx wrangler kv namespace create CONFIG_KV`
3. Replace placeholder IDs in `wrangler.jsonc`.
4. Set Workers Secrets (never commit values):
   - `npx wrangler secret put ROCKIT_SESSION_SECRET --env production`
   - `npx wrangler secret put ROCKIT_ADMIN_PASSCODE --env production`
   - `npx wrangler secret put ROCKIT_SIGNING_PRIVATE_KEY_PEM --env production`

## Deploy & Verify
```bash
npm run typecheck
npm run test
npm run build
npx wrangler d1 migrations apply rockit-db-prod --remote --env production
npx wrangler deploy --env production
```

Verify post-deploy with `GET https://<worker-url>/v1/health` and `GET https://<worker-url>/v1/openapi.json`.
GitHub Actions CI/CD is configured in `.github/workflows/deploy-cloudflare.yml`.
