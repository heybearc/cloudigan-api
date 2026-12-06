# Stripe-Datto Integration - Task State

**Last updated:** 2026-12-06

## Current Task
**Checkout labels and Cloudigan Mail are not on LIVE** - READY TO DEPLOY

### What I'm doing right now
`main` (`6797409`, checkout fix `be61db1`) is pushed and not deployed. LIVE is BLUE at `a0d59e1` (v1.3.4, old mail path). STANDBY is GREEN at `edebd54` (Cloudigan Mail, no checkout-label fix).

### Recent completions
- ✅ **Checkout field labels** — `be61db1` on `main`, not deployed — Nov 30
- ✅ **Mail via Cloudigan Mail** — `edebd54` on STANDBY GREEN only — Nov 25
- ✅ **v1.3.4 LIVE** — catalog/hosting purchases skip RMM emails — Nov 17
- ✅ **v1.3.3** payment-failed routing — Jul 4

### Integration Flow (LIVE at a0d59e1)
```
checkout.session.completed → resolveProduct(catalog ID) → rmm | service | hosting | chapter-hub
invoice.payment_failed     → skip chapter-hub → Cloudigan payment-failed email
outbound mail              → pre-Cloudigan-Mail path (Graph mailer still on this commit)
```

## Next Steps

### Immediate
1. `deploy_to_standby` for `cloudigan-api` (GREEN `10.92.3.182`). The 2026-11-25 deploy failed because `pm2 start` refused an already-running `cloudigan-api`. Confirm the restart and commit `6797409` before any switch.
2. `/ship` so LIVE gets Cloudigan Mail and checkout label matching.
3. **Datto UI** — delete site `ZZZ-DELETE — Hosting miscreate (Renvis)` (UID `84d6bf5d-3f0d-43f5-9ae7-583be31913cf`)

## Deployment State
| Role | Server | IP | Commit | Version |
|------|--------|-----|--------|---------|
| **LIVE** | BLUE (CT181) | 10.92.3.181 | `a0d59e1` | 1.3.4 |
| **STANDBY** | GREEN (CT182) | 10.92.3.182 | `edebd54` | 1.3.4 + Cloudigan Mail |

Public health hostname is `cloudigan-api-blue`. HAProxy backend is blue. MCP `lastSwitch` is still 2026-11-25; the public hostname changed from green (Nov 30) to blue (Dec 6).

## Known Issues
- **undeployed work on branch main** — checkout label matching `be61db1` (HEAD `6797409` includes a submodule sync only)
- **LIVE is behind STANDBY** — BLUE `a0d59e1` does not send through Cloudigan Mail; GREEN `edebd54` does
- **MCP node-service restart** — `pm2 start webhook-handler.js --name cloudigan-api` fails when the process is already online. Do not switch traffic after a deploy that stops there
- **Datto site delete** — API has no DELETE site; finish purge in Datto UI

## Exact Next Command
```
deploy_to_standby cloudigan-api
```
Confirm STANDBY is `6797409` and healthy, then ship.

## Success Criteria
- [x] Catalog routing released (v1.3.4)
- [ ] Cloudigan Mail on LIVE
- [ ] Checkout label matching on STANDBY, then LIVE
- [ ] Datto ZZZ-DELETE site removed in UI
