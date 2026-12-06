# Cloudigan API Plan

**Last updated:** 2026-12-06  
**Current phase:** Phase 3 — Multi-Product Operations  
**Status:** LIVE is BLUE at v1.3.4 (`a0d59e1`). Cloudigan Mail is on STANDBY GREEN only. Checkout label matching is on `main` and not deployed.

---

## Current Phase

### Active Work
- [ ] **Deploy `main` to STANDBY (GREEN)** — mail path plus checkout labels. Confirm PM2 restarts.
- [ ] **Ship** so LIVE is no longer the pre-mail commit
- [ ] **Delete Datto orphan** in UI (`ZZZ-DELETE — Hosting miscreate (Renvis)`)

### Recently Completed
- ✅ **Checkout custom fields** read by key or visible label — `be61db1` on `main`, not deployed — 2026-11-30
- ✅ **Cloudigan Mail** for customer and ops mail (`edebd54`) — on STANDBY only — 2026-11-25
- ✅ **v1.3.4** catalog + hosting profile released — 2026-11-17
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
| undeployed work on branch main | LIVE ignores swapped Wix checkout labels | Deploy `main`, then ship |
| LIVE at `a0d59e1` | Production mail is not Cloudigan Mail | STANDBY GREEN has `edebd54`; deploy `main` before switch |
| `pm2 start` when already online | Deploy reports failure after git pull | Confirm the process is online and on the expected commit |
| Datto API cannot delete sites | Orphan remains until UI delete | Renamed ZZZ-DELETE |

---

## User Feedback

**2026-11-16:** Windows Server Hosting sent an RMM email — **fixed**, shipped v1.3.4  
**2026-07-04:** Complete Package payment failure → Chapter Hub email — **fixed** (v1.3.3 + Hub guard)

---

## Infrastructure

- **LIVE:** BLUE CT181 — `a0d59e1` (v1.3.4)
- **STANDBY:** GREEN CT182 — `edebd54` (v1.3.4 + Cloudigan Mail)
- **Public:** https://api.cloudigan.net (`cloudigan-api-blue`)
