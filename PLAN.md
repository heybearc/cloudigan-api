# Cloudigan API Plan

**Last updated:** 2026-11-30  
**Current phase:** Phase 3 — Multi-Product Operations  
**Status:** v1.3.4 and Cloudigan Mail are on LIVE (GREEN). STANDBY (BLUE) is still the v1.3.4 release commit. Checkout label matching is on `main` only.

---

## Current Phase

### Active Work
- [ ] **Deploy `main` to STANDBY** — checkout label matching plus the Cloudigan Mail commit. Confirm PM2 actually restarts.
- [ ] **Delete Datto orphan** in UI (`ZZZ-DELETE — Hosting miscreate (Renvis)`)
- [ ] **Validate** next Wix checkout company/location and the next hosting confirmation on LIVE

### Recently Completed
- ✅ **v1.3.4** catalog + hosting profile on LIVE — 2026-11-17
- ✅ **Cloudigan Mail** for customer and ops mail (`edebd54`) on LIVE — 2026-11-25
- ✅ **Checkout custom fields** read by key or visible label — 2026-11-30 (not deployed)
- ✅ **Stripe** `invoice.payment_failed` enabled — 2026-11-16
- ✅ **v1.3.3** payment-failed handler — 2026-07-04

---

## Prioritized Backlog

### High Priority
- [ ] Keep `lib/product-catalog.js` in sync when new Stripe products are added
- [ ] Make node-service deploy restart an existing PM2 process instead of `pm2 start`

### Medium Priority
- [ ] **Admin Dashboard** — Webhook events, health (effort: L)
- [ ] **Rate Limiting** — Webhook endpoint (effort: S)
- [ ] **Automated Testing** — Webhook + integration tests (effort: M)

### Low Priority
- [ ] Analytics, customer portal, API docs
- [ ] Long term: separate Stripe accounts/webhooks per product line

---

## Known Issues

| Issue | Impact | Workaround |
|-------|--------|------------|
| STANDBY at `a0d59e1` | Failover would skip Cloudigan Mail | Deploy `main` to BLUE before any switch |
| `pm2 start` when already online | Deploy reports failure after git pull | Confirm the process is online and on the expected commit |
| Datto API cannot delete sites | Orphan remains until UI delete | Renamed ZZZ-DELETE |

---

## User Feedback

**2026-11-16:** Windows Server Hosting sent an RMM email — **fixed**, shipped v1.3.4  
**2026-07-04:** Complete Package payment failure → Chapter Hub email — **fixed** (v1.3.3 + Hub guard)

---

## Infrastructure

- **LIVE:** GREEN CT182 — `edebd54` (v1.3.4 + Cloudigan Mail)
- **STANDBY:** BLUE CT181 — `a0d59e1` (v1.3.4)
- **Public:** https://api.cloudigan.net
