# Stellar Playbook

**Learn Stellar by building. Show what you built. Prove who you pay.**

Stellar Playbook is an interactive Stellar class where every step explains the code and then runs it for real on Stellar's testnet — one click funds an account via Friendbot and sends a real XLM payment, with explorer links for every transaction. Around it sit a Showcase of real Stellar projects with copyable snippets, an Opportunities board of live grants and hackathons, and Verified Handles: payment handles built on Stellar's SEP-2 federation standard that stop address-spoofing.

## Quick start

```bash
npm install
npm run dev
```

Then open the URL Vite prints (default: `http://localhost:5173`).

Production check:

```bash
npm run build
npm run preview
```

Requirements: **Node 18+**, no API keys, no database. The app runs entirely in your browser and talks to Stellar's public testnet directly (Friendbot for funding, Horizon testnet for queries). Nothing to sign up for, nothing to configure.

## What's real vs. demo

We'd rather tell you exactly what works than let you guess.

### Real

- **Lesson 1** runs actual transactions on Stellar testnet: Friendbot funding of a fresh account, then a real XLM payment you submit yourself — each with a transaction hash and an explorer link you can open and verify. Every step has **Run** and **Show me the code**.
- **Showcase and Opportunities links** were checked with `curl` on 2026-12-29 (log in `src/pages/seed.js`). Statuses at check time:

| Status | URL | Note |
|--------|-----|------|
| 200 | https://developers.stellar.org/docs/build/apps/example-application-tutorial | included |
| 301 | https://www.freighter.app/ | redirects to varialwallet.com — the Freighter wallet was renamed Varial (same SDF wallet); browsers follow automatically |
| 200 | https://lab.stellar.org/ | included |
| 200 | https://quest.stellar.org/ | included |
| 200 | https://communityfund.stellar.org/ | included |
| 200 | https://stellar.org/grants-and-funding | included |
| 200 | https://developers.stellar.org/docs | included |
| 200 | https://www.risein.com/stellar | included |
| 405 | https://dorahacks.io/hackathon/stellar-hacks-full-orbit/detail | 405 only for curl's default user-agent — DoraHacks blocks bots; a browser User-Agent returns 200 and the page loads normally |
| 404 | https://stellar.org/fund | **EXCLUDED** — dead, deliberately not linked |
| 308 | https://www.stellar.org/fund | **EXCLUDED** — redirects into the 404 above |

  The two npm packages referenced by showcase snippets (`@stellar/stellar-sdk`, `@stellar/freighter-api`) were also checked on the npm registry (200) the same day.

### Demo (labelled as demo in the UI)

- **Verified Handles registry** is client-side: handles live in your browser's `localStorage` over a small seeded set, and the lookup functions return SEP-2-shaped responses (`account_id`, `memo`, `memo_type`) — but nothing is on-chain or server-backed yet. Phase 2 replaces the lookup with real HTTP calls to a live federation server (see `project-memory/BACKLOG.md` B3/B4). The seeded demo accounts are syntactically valid but random — not real accounts, holding no XLM.

### Not built yet

Accounts/sign-in, direct messages, any backend, and the editable in-browser code mode for lessons. All are Phase 2 — see the roadmap below. We are a frontend-only MVP, and the README won't pretend otherwise.

## Evidence — a real testnet payment from this build

A real payment transaction was executed during this build by the repo's own smoke test (`scripts/testnet-smoke.mjs`, 2026-12-29 04:57 UTC): two testnet accounts were funded via Friendbot (both HTTP 200), then **10 XLM was paid from one to the other**.

- Payment tx hash: `315bf2ce98fc573c528bb8fdd935035242ebef6c593bbda0ce36aad27bdf8312`
- Explorer: <https://testnet.steexp.com/tx/315bf2ce98fc573c528bb8fdd935035242ebef6c593bbda0ce36aad27bdf8312> (HTTP 200 when checked)
- Horizon reported `successful: true`, ledger 6499327, poll status SUCCESS. Full log — including both Friendbot funding transactions and the explorer check — is in [`scripts/evidence.txt`](scripts/evidence.txt).

## How Verified Handles work

A handle looks like `stella*demo.stellarplaybook.dev`. Under [SEP-2 federation](https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0002.md), a wallet splits at the `*`, fetches the domain's `/.well-known/stellar.toml`, reads its `FEDERATION_SERVER`, and asks that server to resolve the name into a Stellar account ID (plus optional memo for single-use destinations). This MVP simulates that lookup in the browser with the same response fields, so swapping in a live federation server later is a small change. The anti-spoofing half is **reverse verification**: paste any `G…` address and see who it belongs to — because a 56-character address defeats visual checking entirely, and clipboard hijackers silently swap addresses, "the address looks right" proves nothing, while a readable handle plus a reverse lookup does.

## Roadmap

Details and step-by-step status live in [`project-memory/ROADMAP.md`](project-memory/ROADMAP.md).

- **Phase 1 — this submission:** the working MVP in this repo (Lesson 1 with real testnet transactions, Showcase, Opportunities, Verified Handles demo).
- **Phase 2:** accounts via wallet sign-in, real DMs, a real SEP-2 federation server with on-chain handle registry, editable in-browser code mode, demo video.
- **Phase 3:** component marketplace with Stellar-powered payments and escrow, share-your-build campaigns, wallet integrations, builder ranking.

## Repo map

- `src/lesson/` — lesson engine: click-to-run steps with a "Show me the code" panel; Lesson 1 funds via Friendbot and sends a real XLM payment.
- `src/handles/` — Verified Handles demo: client-side registry plus resolve, reverse-verify and one-time-tag UI.
- `src/pages/` — Showcase and Opportunities pages; the seeded data and the full link-verification log live in `src/pages/seed.js`.
- `docs/` — feature guide and onboarding tour (landing before submission).
- `project-memory/` — vision, decisions, checklist, roadmap, backlog: the project's single source of truth.
- `scripts/` — `testnet-smoke.mjs` (funds accounts, sends a real payment) and `evidence.txt` (its logged output).
- No `tests/` folder yet; vitest is configured in `package.json`.

## License

MIT — see [`LICENSE`](LICENSE).
