const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { request } = require('./helpers');

describe('Cloudigan API STANDBY contract', () => {
  it('returns health for the running service', async () => {
    const { response, json } = await request('/health');
    assert.equal(response.status, 200);
    assert.equal(json.status, 'ok');
    assert.equal(typeof json.version, 'string');
    assert.equal(typeof json.hostname, 'string');
  });

  it('lists the public endpoints', async () => {
    const { response, json } = await request('/');
    assert.equal(response.status, 200);
    assert.equal(json.status, 'running');
    assert.equal(json.endpoints.webhook, '/webhook/stripe');
    assert.equal(json.endpoints.health, '/health');
    assert.equal(json.endpoints.downloads, '/api/downloads/:sessionId');
  });

  it('rejects a Stripe webhook with no signature', async () => {
    const { response, json } = await request('/webhook/stripe', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ type: 'checkout.session.completed' }),
    });
    assert.equal(response.status, 400);
    assert.equal(json.error.code, 'WEBHOOK_VALIDATION_ERROR');
  });

  it('rejects a Stripe webhook with a bad signature', async () => {
    const { response, json } = await request('/webhook/stripe', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'stripe-signature': 't=1,v1=deadbeef',
      },
      body: JSON.stringify({ type: 'checkout.session.completed' }),
    });
    assert.equal(response.status, 400);
    assert.equal(json.error.code, 'WEBHOOK_VALIDATION_ERROR');
  });

  it('rejects an invalid download session id', async () => {
    const { response, json } = await request('/api/downloads/not-a-session');
    assert.equal(response.status, 400);
    assert.equal(json.error, 'Invalid checkout session');
  });
});
