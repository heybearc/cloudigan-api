/**
 * Reuse an existing Datto site when an RMM customer adds devices.
 * Site records created by this API store the customer email in the description.
 */

const dattoAuth = require('../datto-auth');
const { generateDownloadLinks } = require('../download-links');

function siteMatchesEmail(site, email) {
  const needle = String(email || '').trim().toLowerCase();
  if (!needle) return false;
  const description = String(site?.description || '').toLowerCase();
  return description.includes(`customer: ${needle}`);
}

async function findDattoSiteByEmail(email) {
  const needle = String(email || '').trim();
  if (!needle) return null;

  const matches = [];
  let page = 0;
  while (page < 5) {
    const data = await dattoAuth.makeAuthenticatedRequest(`/api/v2/account/sites?max=250&page=${page}`);
    const sites = data.sites || [];
    for (const site of sites) {
      if (siteMatchesEmail(site, needle) && site.uid) matches.push(site);
    }
    const next = data.pageDetails?.nextPageUrl;
    if (!next || sites.length === 0) break;
    page += 1;
  }

  if (matches.length !== 1) return null;
  const site = matches[0];
  return {
    siteUid: site.uid,
    siteId: site.id ? String(site.id) : '',
    record: {
      customerName: site.name || '',
      ...generateDownloadLinks(site.id, site.uid),
      siteUid: site.uid,
      siteId: site.id ? String(site.id) : '',
    },
  };
}

function subscriptionQuantity(subscription) {
  const items = subscription?.items?.data || [];
  return items.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
}

function quantityIncreased(event) {
  const previousItems = event?.data?.previous_attributes?.items?.data;
  if (!previousItems) return false;
  const previous = previousItems.reduce((sum, item) => sum + (Number(item.quantity) || 0), 0);
  const current = subscriptionQuantity(event.data.object);
  return current > previous;
}

module.exports = {
  siteMatchesEmail,
  findDattoSiteByEmail,
  subscriptionQuantity,
  quantityIncreased,
};
