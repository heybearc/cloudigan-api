# Cloudigan API Plan

**Last updated:** 2026-12-20  
**Current phase:** Phase 3 — Multi-Product Operations  
**Status:** LIVE and STANDBY are v1.3.5 (`ac511ec`). The checkout download lookup is uncommitted and not deployed.

---

## Current Phase

### Active Work
- [ ] **Commit and deploy the download lookup** — `GET /api/downloads/:sessionId` is local only. LIVE returns 404.
- [ ] **Verify** a paid RMM checkout can load installer links from that lookup
- [ ] **Delete Datto orphan** in UI (`ZZZ-DELETE — Hosting miscreate (Renvis)`), if it is still present

### Recently Completed
- ✅ **v1.3.5** support mail reaches the helpdesk — LIVE and STANDBY `ac511ec` — 2026-12-17
- ✅ **Checkout custom fields** read by key or visible label — included in the later release — 2026-11-30
- ✅ **Cloudigan Mail** for customer and ops mail — included in the later release — 2026-11-25
- ✅ **v1.3.4** catalog + hosting profile released — 2026-11-17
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
| undeployed work on branch main | Confirmation pages cannot load installer links from the API | Commit, deploy STANDBY, then ship |
| Datto API cannot delete sites | Orphan remains until UI delete | Renamed ZZZ-DELETE |

---

## User Feedback

**2026-11-16:** Windows Server Hosting sent an RMM email — **fixed**, shipped v1.3.4  
**2026-07-04:** Complete Package payment failure → Chapter Hub email — **fixed** (v1.3.3 + Hub guard)

---

## Infrastructure

- **LIVE:** BLUE CT181 — `ac511ec` (v1.3.5)
- **STANDBY:** GREEN CT182 — `ac511ec` (v1.3.5)
- **Public:** https://api.cloudigan.net (`cloudigan-api-blue`)
