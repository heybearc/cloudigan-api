# Stripe-Datto Integration - Task State

**Last updated:** 2026-12-20

## Current Task
**Checkout confirmation download lookup** - BUILT, NOT COMMITTED, NOT DEPLOYED

### What I'm doing right now
Uncommitted work adds `GET /api/downloads/:sessionId`. After an RMM checkout the webhook saves the customer name and Datto Windows/Mac/Linux links on the Stripe subscription. Confirmation pages are meant to poll that lookup. LIVE is v1.3.5 on BLUE (`ac511ec`) and returns 404 for `/api/downloads/cs_test`. A paid checkout was not run. Do not treat confirmation-page installer buttons as live until this API is committed, deployed, and shipped.

### Recent completions
- ✅ **v1.3.5 LIVE** — support mail reaches the helpdesk. Both nodes `ac511ec` — Dec 17
- ✅ **Checkout field labels** — `be61db1`, included in v1.3.5 — Nov 30
- ✅ **Mail via Cloudigan Mail** — `edebd54`, included in v1.3.5 — Nov 25

### Integration Flow (LIVE at ac511ec)
```
checkout.session.completed → resolveProduct(catalog ID) → rmm | service | hosting | chapter-hub
invoice.payment_failed     → skip chapter-hub → Cloudigan payment-failed email
outbound mail              → Cloudigan Mail; support address help@cloudigan.com
```

## Next Steps

### Immediate
1. Commit and push the download lookup (`webhook-handler.js`, `lib/download-store.js`, related files). Leave the working tree as the only copy until then.
2. `deploy_to_standby` for `cloudigan-api` (GREEN `10.92.3.182`). Confirm GREEN is healthy and serves `/api/downloads/:sessionId`.
3. Ship only after that STANDBY check. A paid checkout is still untested.

## Deployment State
| Role | Server | IP | Commit | Version |
|------|--------|-----|--------|---------|
| **LIVE** | BLUE (CT181) | 10.92.3.181 | `ac511ec` | 1.3.5 |
| **STANDBY** | GREEN (CT182) | 10.92.3.182 | `ac511ec` | 1.3.5 |

Public health hostname is `cloudigan-api-blue`. Last switch 2026-12-17. Last STANDBY deploy succeeded.

## Known Issues
- **undeployed work on branch main** — download lookup is uncommitted and not on either node. LIVE `/api/downloads/cs_test` returns 404
- **Datto site delete** — API has no DELETE site; `ZZZ-DELETE — Hosting miscreate (Renvis)` (UID `84d6bf5d-3f0d-43f5-9ae7-583be31913cf`) still needs a UI delete unless it was removed outside this repo

## Exact Next Command
```
git add CHANGELOG.md lib/product-profiles.js webhook-handler.js wix-mcp-integration.js lib/download-store.js scripts/test-download-store.js
```
Commit and push, then `deploy_to_standby cloudigan-api`. Do not ship until STANDBY serves the download route.

## Success Criteria
- [x] Catalog routing released (v1.3.4)
- [x] Cloudigan Mail on LIVE
- [x] Checkout label matching on LIVE
- [x] v1.3.5 support mail on LIVE
- [ ] Download lookup committed, on STANDBY, then LIVE
- [ ] Paid checkout download buttons verified
