/**
 * ROCK IT @ IT! — Cloudflare Workers API Entrypoint (Hono)
 * Wires Cloudflare D1, SQLite Durable Objects (LedgerStreamDO), R2 Evidence Vault,
 * Queues + DLQ, KV, Analytics Engine, and optional K2 adapter.
 */
import type { MessageBatch } from '@cloudflare/workers-types';
import { Hono } from 'hono';
import {
  CloudflareK2Adapter,
  LedgerStreamDO,
  R2EvidenceBlobAdapter,
  type CloudflareBindings,
} from '../../packages/adapters/cloudflare';
import { buildOpenApiSpec } from '../../packages/openapi';

export { LedgerStreamDO };

const app = new Hono<{ Bindings: CloudflareBindings }>();

app.get('/v1/health', async (c) => {
  const k2 = new CloudflareK2Adapter(c.env);
  let d1Ready = false;
  try {
    if (c.env.DB) {
      await c.env.DB.prepare('SELECT 1 AS ok').first();
      d1Ready = true;
    }
  } catch {
    d1Ready = false;
  }
  return c.json({
    product: 'ROCK IT @ IT!',
    tagline: 'Every Act Leaves a Trace.',
    runtime: 'cloudflare-workers',
    d1_connected: d1Ready,
    r2_configured: Boolean(c.env.EVIDENCE_VAULT),
    durable_object_configured: Boolean(c.env.LEDGER_STREAM),
    k2_adapter: { enabled: k2.enabled, note: k2.statusNote },
    checked_at: new Date().toISOString(),
  });
});

app.get('/v1/openapi.json', (c) => {
  const origin = new URL(c.req.url).origin;
  return c.json(buildOpenApiSpec(origin));
});

app.post('/v1/worker/streams/:tenantId/:projectId/:streamId/append', async (c) => {
  const { tenantId, projectId, streamId } = c.req.param();
  const id = c.env.LEDGER_STREAM.idFromName(`${tenantId}:${projectId}:${streamId}`);
  const stub = c.env.LEDGER_STREAM.get(id);
  const body = await c.req.text();
  const res = await stub.fetch('https://ledger-stream.internal/append', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body,
  });
  const data = (await res.json()) as Record<string, unknown>;
  return c.json(data, res.status as 200 | 201 | 400 | 405 | 500);
});

app.get('/v1/worker/streams/:tenantId/:projectId/:streamId/events', async (c) => {
  const { tenantId, projectId, streamId } = c.req.param();
  const id = c.env.LEDGER_STREAM.idFromName(`${tenantId}:${projectId}:${streamId}`);
  const stub = c.env.LEDGER_STREAM.get(id);
  const res = await stub.fetch('https://ledger-stream.internal/events');
  const data = (await res.json()) as Record<string, unknown>;
  return c.json(data, res.status as 200 | 400 | 405 | 500);
});

app.get('/v1/worker/evidence/:key{.+}', async (c) => {
  const key = c.req.param('key');
  const r2 = new R2EvidenceBlobAdapter(c.env.EVIDENCE_VAULT);
  const head = await r2.headObject(key);
  if (!head.exists) {
    return c.json({ error: 'Evidence object not found' }, 404);
  }
  return c.json({ key, exists: true, size_bytes: head.size_bytes ?? 0 });
});

export default {
  fetch: app.fetch,
  async queue(batch: MessageBatch<unknown>, _env: CloudflareBindings): Promise<void> {
    for (const msg of batch.messages) {
      // Idempotent consumer skeleton for Cloudflare Queues outbox fan-out
      msg.ack();
    }
  },
};
