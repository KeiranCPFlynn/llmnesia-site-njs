import assert from 'node:assert/strict';
import { test } from 'node:test';
import { readFile } from 'node:fs/promises';
import { vaultTrialEnd } from '../lib/vault-billing-client.js';

const answering = answer => ({ rpc: async () => answer });

test('only a running trial counts, and any failure leaves the page as it was', async () => {
  const end = await vaultTrialEnd(answering({ data: { onTrial: true, endsAt: '2027-01-15T10:00:00Z' } }));
  assert.equal(end.toISOString(), '2027-01-15T10:00:00.000Z');
  for (const answer of [{ data: { onTrial: false, endsAt: '2027-01-15T10:00:00Z' } }, { data: null }, { error: {} }, { data: { onTrial: true, endsAt: 'soon' } }]) {
    assert.equal(await vaultTrialEnd(answering(answer)), null);
  }
  assert.equal(await vaultTrialEnd({ rpc: async () => { throw new Error('offline'); } }), null);
});

test('both purchase buttons treat a trial as not yet paid', async () => {
  for (const file of ['vault-purchase', 'vault-plan-cta']) {
    assert.match(await readFile(new URL(`../app/components/${file}.js`, import.meta.url), 'utf8'), /vaultTrialEnd\(supabase\)/);
  }
});
