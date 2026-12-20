# NOTES Archive

Promoted entries from `NOTES-TODAY.md` on /end-day.

---

## 2026-07-04

### Focus
- Wendy Ellis payment-failed email sent wrong Chapter Hub template for Complete Package subscription

### Discoveries
- Chapter Hub webhook sent billing emails for any Stripe sub on shared account (Stripe customer email fallback)
- Complete Package checkout via Wix (`b-checkout-confirmation`), no Hub DB row or metadata
- Payment failed because no default payment method on customer/subscription (Amex on file but not default)

### Shipped
- cloudigan-api v1.3.3 — `invoice.payment_failed` + Cloudigan-branded template
- chapter-hub v0.29.2 — `isChapterHubManagedSubscription` guard
- Both LIVE + synced Jul 4; MCP switch failed for cloudigan-api (underscore backend names)

### Manual follow-ups (operator)
- Stripe: enable `invoice.payment_failed` on api.cloudigan.net webhook
- Wendy: fix PM on `cus_UE7HQ2lMMVcd2k`, retry invoice or cancel sub

### Links
- cloudigan-api release: https://github.com/heybearc/cloudigan-api/releases/tag/v1.3.3
- chapter-hub release: https://github.com/heybearc/chapter-hub/releases/tag/v0.29.2

## 2026-11-30

_Rolled from NOTES-TODAY.md_

---
date: 2026-11-30
purpose: Scratchpad for today's discoveries (promote on /end-day)
---

## Today

### Focus
- Close the day after v1.3.4 and the Cloudigan Mail follow-up

### Discoveries / Notes
- LIVE is GREEN `edebd54` (Cloudigan Mail). Health 1.3.4, process up for about four days.
- STANDBY is BLUE `a0d59e1` and does not have the mail change.
- Last MCP deploy (2026-11-25, then-standby GREEN) failed: `pm2 start` refused because cloudigan-api was already launched.
- Wix checkout labels Business Name as `companylocation` and Business Location as `name`. Handler matches label or key. Not deployed.

### Decisions to Promote
- None. Catalog-by-product-id and Cloudigan Mail are already on LIVE.

### Blockers / Risks
- Do not switch traffic until STANDBY has restarted on `main`

### Links / Commands
- Next: `deploy_to_standby cloudigan-api`, then confirm commit and health
- Datto UID: 84d6bf5d-3f0d-43f5-9ae7-583be31913cf

## 2026-12-20

_Rolled from NOTES-TODAY.md_

---
date: 2026-12-06
purpose: Scratchpad for today's discoveries (promote on /checkpoint)
---

## Today

### Focus
- Checkpoint. No new product change.

### Discoveries / Notes
- Public health is `cloudigan-api-blue`. LIVE BLUE `10.92.3.181` is `a0d59e1`.
- STANDBY GREEN `10.92.3.182` is `edebd54` (Cloudigan Mail).
- `main` is `fd44278`. Checkout labels are `be61db1`, pushed, on neither node.
- MCP `lastSwitch` is still 2026-11-25. Hostname was green on Nov 30 and blue today.

### Decisions to Promote
- None.

### Blockers / Risks
- `pm2 start` fails when `cloudigan-api` is already running. Do not switch after a deploy that stops there.
- LIVE is the older commit. A switch without a new deploy would make GREEN (`edebd54`) live, still without checkout labels.

### Links / Commands
- Next: `deploy_to_standby cloudigan-api`, confirm the new commit, then ship.
- Datto UID: 84d6bf5d-3f0d-43f5-9ae7-583be31913cf
