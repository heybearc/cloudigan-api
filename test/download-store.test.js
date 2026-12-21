const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const { isCheckoutSessionId, isDattoDownloadUrl } = require('../lib/download-store');

describe('isCheckoutSessionId', () => {
  it('accepts Stripe checkout session ids', () => {
    assert.equal(isCheckoutSessionId('cs_test_abc123'), true);
    assert.equal(isCheckoutSessionId('cs_live_XYZ789'), true);
  });

  it('rejects other values', () => {
    assert.equal(isCheckoutSessionId('not-a-session'), false);
    assert.equal(isCheckoutSessionId(''), false);
  });
});

describe('isDattoDownloadUrl', () => {
  it('accepts Datto agent download URLs', () => {
    assert.equal(
      isDattoDownloadUrl('https://vidal.rmm.datto.com/download-agent/windows/abc-123'),
      true,
    );
  });

  it('rejects unrelated URLs', () => {
    assert.equal(isDattoDownloadUrl('https://example.com/download'), false);
  });
});
