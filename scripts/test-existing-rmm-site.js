#!/usr/bin/env node
const assert = require('assert');
const { siteMatchesEmail, subscriptionQuantity, quantityIncreased } = require('../lib/existing-rmm-site');

assert.equal(siteMatchesEmail({ description: 'Customer: ada@example.com' }, 'ada@example.com'), true);
assert.equal(siteMatchesEmail({ description: 'Customer: other@example.com' }, 'ada@example.com'), false);
assert.equal(siteMatchesEmail({ description: 'Customer: ada@example.com | Business: Ada' }, 'ADA@example.com'), true);

assert.equal(subscriptionQuantity({ items: { data: [{ quantity: 2 }, { quantity: 1 }] } }), 3);

assert.equal(
  quantityIncreased({
    data: {
      object: { items: { data: [{ quantity: 3 }] } },
      previous_attributes: { items: { data: [{ quantity: 1 }] } },
    },
  }),
  true,
);
assert.equal(
  quantityIncreased({
    data: {
      object: { items: { data: [{ quantity: 1 }] } },
      previous_attributes: { status: 'active' },
    },
  }),
  false,
);

console.log('existing-rmm-site checks passed');
