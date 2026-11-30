# Stripe-Datto Integration - Task State

**Last updated:** 2026-11-30

## Current Task
**Checkout custom fields on main, not on STANDBY** - READY TO DEPLOY

### What I'm doing right now
Wix checkout stores Business Name under the key `companylocation` and Business Location under `name`. `customFieldValue` in `webhook-handler.js` matches those labels and the documented keys `businessname` / `businesslocation`. That fix is local until this end-day commit. It is not on either node.

### Recent completions
- ✅ **v1.3.4 LIVE** — catalog/hosting purchases skip RMM emails. LIVE GREEN `10.92.3.182`, commit was `a0d59e1`, then mail follow-up — Nov 17
- ✅ **Mail via Cloudigan Mail** — `edebd54` on LIVE (noreply@ / notifications@, no Graph login). Process up since ~Nov 26 — Nov 25
- ✅ **Checkout field labels** — handler matches Business Name / Business Location by label — Nov 30 (not deployed)
- ✅ **v1.3.3** payment-failed routing — Jul 4

### Integration Flow (LIVE)
```
checkout.session.completed → resolveProduct(catalog ID) → rmm | service | hosting | chapter-hub
invoice.payment_failed     → skip chapter-hub → Cloudigan payment-failed email
outbound mail              → Cloudigan Mail (LIVE at edebd54)
```

## Next Steps

### Immediate
1. Deploy `main` to STANDBY (BLUE `10.92.3.181`). Last MCP deploy failed with `pm2 start` because `cloudigan-api` was already running. Restart must succeed before any traffic switch.
2. Health-check STANDBY, then `/ship` when a real checkout should use the label matching.
3. **Datto UI** — delete site `ZZZ-DELETE — Hosting miscreate (Renvis)` (UID `84d6bf5d-3f0d-43f5-9ae7-583be31913cf`)

### Optional
- Confirm the next hosting purchase gets a hosting confirmation
- Confirm the next Wix checkout stores company and location from the swapped labels

## Deployment State
| Role | Server | IP | Commit | Version |
|------|--------|-----|--------|---------|
| **LIVE** | GREEN (CT182) | 10.92.3.182 | `edebd54` | 1.3.4 + Cloudigan Mail |
| **STANDBY** | BLUE (CT181) | 10.92.3.181 | `a0d59e1` | 1.3.4 (no Cloudigan Mail) |

HAProxy: GREEN is LIVE (`cloudigan_api_green`). Last switch 2026-11-25. Both health checks return `version: 1.3.4`.

`main` is ahead of both nodes by the Windsurf/submodule chore (`43e2257`) and the checkout-field commit from this end-day.

## Known Issues
- **STANDBY is behind LIVE** — BLUE is still `a0d59e1` and would send mail the old way if it became LIVE
- **MCP node-service restart** — 2026-11-25 deploy to GREEN failed: `pm2 start webhook-handler.js --name cloudigan-api` exited because the script was already launched. Do not switch traffic after a deploy that stops at that step
- **Datto site delete** — API has no DELETE site; finish purge in Datto UI

## Exact Next Command
```
deploy_to_standby cloudigan-api
```
Confirm STANDBY health and commit, then ship only if that restart succeeded.

## Success Criteria
- [x] Catalog routing LIVE (v1.3.4)
- [x] Cloudigan Mail path on LIVE
- [ ] Checkout label matching on STANDBY, then LIVE
- [ ] STANDBY caught up to LIVE mail path
- [ ] Datto ZZZ-DELETE site removed in UI
