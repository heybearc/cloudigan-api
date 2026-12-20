/**
 * Store and read RMM download links for the checkout confirmation page.
 * Stripe Node 14 cannot update Checkout Session metadata, so the record lives
 * on the subscription created by that session. Wix CMS remains a fallback for
 * older sessions written before this store existed.
 */

const SESSION_ID_RE = /^cs_(live|test)_[A-Za-z0-9]+$/;
const DATTO_DOWNLOAD_RE =
  /^https:\/\/[a-z0-9-]+\.rmm\.datto\.com\/download-agent\/(windows|mac|linux)\/[A-Za-z0-9-]+$/i;

const META = {
  ready: 'download_ready',
  name: 'download_customer_name',
  windows: 'download_windows',
  mac: 'download_mac',
  linux: 'download_linux',
  siteUid: 'datto_site_uid',
  siteId: 'datto_site_id',
};

function isCheckoutSessionId(value) {
  return typeof value === 'string' && SESSION_ID_RE.test(value);
}

function isDattoDownloadUrl(value) {
  return typeof value === 'string' && DATTO_DOWNLOAD_RE.test(value);
}

function subscriptionIdFromSession(session) {
  if (!session) return '';
  if (typeof session.subscription === 'string') return session.subscription;
  return session.subscription?.id || '';
}

function recordFromMetadata(metadata = {}, customerName = '') {
  const windows = metadata[META.windows];
  const mac = metadata[META.mac];
  const linux = metadata[META.linux];
  if (metadata[META.ready] !== '1') return null;
  if (!isDattoDownloadUrl(windows) || !isDattoDownloadUrl(mac) || !isDattoDownloadUrl(linux)) {
    return null;
  }
  return {
    customerName: metadata[META.name] || customerName || '',
    windows,
    mac,
    linux,
    siteUid: metadata[META.siteUid] || '',
    siteId: metadata[META.siteId] || '',
  };
}

function recordFromWixItem(item) {
  const data = item?.data || item || {};
  if (!isDattoDownloadUrl(data.windowsDownloadLink)) return null;
  if (!isDattoDownloadUrl(data.macOsDownloadLink)) return null;
  if (!isDattoDownloadUrl(data.linuxDownloadLink)) return null;
  return {
    customerName: data.customerName || '',
    windows: data.windowsDownloadLink,
    mac: data.macOsDownloadLink,
    linux: data.linuxDownloadLink,
  };
}

async function saveDownloadRecord(stripe, session, record) {
  const subscriptionId = subscriptionIdFromSession(session);
  if (!subscriptionId) {
    throw new Error('Checkout session has no subscription');
  }
  if (!isDattoDownloadUrl(record.windows) || !isDattoDownloadUrl(record.mac) || !isDattoDownloadUrl(record.linux)) {
    throw new Error('Download links are not valid Datto agent URLs');
  }

  await stripe.subscriptions.update(subscriptionId, {
    metadata: {
      [META.ready]: '1',
      [META.name]: String(record.customerName || '').slice(0, 500),
      [META.windows]: record.windows,
      [META.mac]: record.mac,
      [META.linux]: record.linux,
      [META.siteUid]: String(record.siteUid || '').slice(0, 500),
      [META.siteId]: String(record.siteId || '').slice(0, 500),
    },
  });
}

function customerIdFrom(value) {
  if (!value) return '';
  return typeof value === 'string' ? value : value.id || '';
}

/**
 * Find an RMM site already saved on another subscription for this customer.
 * The checkout being processed is skipped because its site is not saved yet.
 */
async function findExistingRmmSite(stripe, customerId, exceptSubscriptionId = '') {
  const id = customerIdFrom(customerId);
  if (!id) return null;

  for (const status of ['active', 'trialing', 'past_due']) {
    const list = await stripe.subscriptions.list({ customer: id, status, limit: 20 });
    for (const subscription of list.data) {
      if (subscription.id === exceptSubscriptionId) continue;
      const record = recordFromMetadata(subscription.metadata || {});
      if (!record) continue;
      return {
        subscriptionId: subscription.id,
        siteUid: record.siteUid,
        siteId: record.siteId,
        record,
      };
    }
  }

  return null;
}

async function readDownloadRecord(stripe, sessionId) {
  const session = await stripe.checkout.sessions.retrieve(sessionId);
  if (session.status !== 'complete') return null;
  if (session.payment_status && session.payment_status !== 'paid' && session.payment_status !== 'no_payment_required') {
    return null;
  }

  const subscriptionId = subscriptionIdFromSession(session);
  if (subscriptionId) {
    const subscription = await stripe.subscriptions.retrieve(subscriptionId);
    const fromSubscription = recordFromMetadata(
      subscription.metadata || {},
      session.customer_details?.name || '',
    );
    if (fromSubscription) return fromSubscription;
  }

  if (process.env.WIX_API_KEY && process.env.WIX_SITE_ID) {
    try {
      const { findCustomerDownload } = require('../wix-mcp-integration');
      const item = await findCustomerDownload(sessionId);
      return recordFromWixItem(item);
    } catch {
      return null;
    }
  }

  return null;
}

module.exports = {
  META,
  isCheckoutSessionId,
  isDattoDownloadUrl,
  subscriptionIdFromSession,
  recordFromMetadata,
  recordFromWixItem,
  saveDownloadRecord,
  readDownloadRecord,
  findExistingRmmSite,
  customerIdFrom,
};
