#!/usr/bin/env node
const assert = require('assert');
const {
  isCheckoutSessionId,
  isDattoDownloadUrl,
  recordFromMetadata,
  recordFromWixItem,
} = require('../lib/download-store');

assert.equal(isCheckoutSessionId('cs_live_abc123'), true);
assert.equal(isCheckoutSessionId('cs_test_abc123'), true);
assert.equal(isCheckoutSessionId('cus_abc123'), false);
assert.equal(isCheckoutSessionId('cs_live_abc/../x'), false);

assert.equal(
  isDattoDownloadUrl('https://vidal.rmm.datto.com/download-agent/windows/64845c3c-127a-4f44-96fe-be654eff5ff8'),
  true,
);
assert.equal(isDattoDownloadUrl('https://example.com/download-agent/windows/abc'), false);

assert.deepEqual(
  recordFromMetadata({
    download_ready: '1',
    download_customer_name: 'Ada',
    download_windows: 'https://vidal.rmm.datto.com/download-agent/windows/site-1',
    download_mac: 'https://vidal.rmm.datto.com/download-agent/mac/site-1',
    download_linux: 'https://vidal.rmm.datto.com/download-agent/linux/site-1',
  }),
  {
    customerName: 'Ada',
    windows: 'https://vidal.rmm.datto.com/download-agent/windows/site-1',
    mac: 'https://vidal.rmm.datto.com/download-agent/mac/site-1',
    linux: 'https://vidal.rmm.datto.com/download-agent/linux/site-1',
    siteUid: '',
    siteId: '',
  },
);

assert.equal(
  recordFromMetadata({
    download_ready: '1',
    download_windows: 'https://vidal.rmm.datto.com/download-agent/windows/site-1',
    download_mac: 'https://vidal.rmm.datto.com/download-agent/mac/site-1',
    download_linux: 'https://vidal.rmm.datto.com/download-agent/linux/site-1',
    datto_site_uid: 'site-1',
  }).siteUid,
  'site-1',
);

assert.equal(recordFromMetadata({ download_ready: '0' }), null);
assert.equal(
  recordFromWixItem({
    data: {
      customerName: 'Home User',
      windowsDownloadLink: 'https://vidal.rmm.datto.com/download-agent/windows/site-2',
      macOsDownloadLink: 'https://vidal.rmm.datto.com/download-agent/mac/site-2',
      linuxDownloadLink: 'https://vidal.rmm.datto.com/download-agent/linux/site-2',
    },
  }).customerName,
  'Home User',
);

console.log('download-store checks passed');
