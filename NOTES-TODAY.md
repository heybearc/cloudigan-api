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
