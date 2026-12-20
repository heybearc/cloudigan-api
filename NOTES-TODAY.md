---
date: 2026-12-20
purpose: Scratchpad for today's discoveries (promote on /checkpoint)
---

## Today

### Focus
- Checkpoint. Download lookup is built locally and not released.

### Discoveries / Notes
- LIVE and STANDBY are both `ac511ec`, v1.3.5. Public hostname is `cloudigan-api-blue`.
- LIVE `GET /api/downloads/cs_test` returns 404.
- Uncommitted files: `webhook-handler.js`, `lib/download-store.js`, `wix-mcp-integration.js`, `lib/product-profiles.js`, `CHANGELOG.md`, `scripts/test-download-store.js`.

### Decisions to Promote
- None.

### Blockers / Risks
- Confirmation-page installer buttons must not be treated as live until the lookup is on STANDBY and shipped.
- A paid checkout was not run.

### Links / Commands
- Next: commit and push the lookup, then `deploy_to_standby cloudigan-api`.
- Datto UID: 84d6bf5d-3f0d-43f5-9ae7-583be31913cf
