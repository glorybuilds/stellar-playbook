# Stellar Playbook — Roadmap

> Learn Stellar by building. Show what you built.

**Working title:** Stellar Playbook (rename anytime)
**Current target:** Stellar Hacks: Full Orbit (DoraHacks) — deadline **Dec 29, 2026, 20:00 UTC**. Work done today counts (it is inside the event window).
**After that:** next major Stellar event (HackMeridian has passed — Oct 25–26, 2026; watch for the next one) + Stellar Community Fund.

---

## Product vision

A facility for Stellar adoption with four pillars:

1. **Learn** — an interactive class: a guided build where every step explains the code, then *actually runs it on Stellar's testnet* with one click (hybrid: click-to-run for non-coders, "Show me the code" panel + editable mode for developers). You finish with a real working app.
2. **Showcase** — every finished build becomes a shareable page. Developers post products/components; anyone can grab one and plug it into their own app.
3. **Connect** — profiles + DMs to negotiate collaborations and reuse.
4. **Grow** — the campaign layer: opportunities board (grants, bounties, jobs) and share-your-build challenges that market Stellar.

**Differentiator (research-verified 2026-12-29):** SDF's Stellar Quest teaches *basics* via quests and is largely frozen since 2024; official docs are reading material; Stellar Lab is a sandbox with no story. Nobody offers "learn by building a real app end-to-end + showcase + community" for Stellar. The winning models on Ethereum (CryptoZombies, SpeedRunEthereum) prove the demand — this brings that model to Stellar and adds the builder network on top.

## Acceptance criteria (judges must be able to)

1. Clone the repo, run two commands, and the site runs — **no API keys, no database required**.
2. Complete Lesson 1 ("Your first Stellar payment") end-to-end in the browser: create a funded testnet account via Friendbot, send a real payment, verify it on Stellar's explorer.
3. Every lesson step has a "Run this step" button (real testnet action) AND a "Show me the code" panel.
4. Open the Showcase, see real entries, and copy a "use this in your app" snippet.
5. Open the Opportunities page with real, working Stellar ecosystem links.
6. README explains what it is, how to run it, what's done and what's not — no overclaiming.

## Phase 1 — Full Orbit submission (TODAY, deadline 20:00 UTC)

| # | Step | Verified by | Status |
|---|------|-------------|--------|
| 1 | Scaffold Vite + React app, no keys needed | `npm run dev` serves the site | DONE |
| 2 | Lesson engine: step list, Run buttons, Show-code panel | Click through Lesson 1 | NOT DONE |
| 3 | Lesson 1 content: create account (Friendbot) → send payment → view on explorer | Real testnet tx hashes shown in UI | NOT DONE |
| 4 | Showcase page with seeded entries + "use in your app" snippet | Entries render, snippet copies | NOT DONE |
| 5 | Opportunities page with real Stellar links | All links open | NOT DONE |
| 6 | Public GitHub repo pushed | Repo URL loads | NOT DONE |
| 7 | Deployed URL (so judges can click without cloning) | URL loads in browser | NOT DONE |
| 8 | README with verified run instructions | Fresh clone + install + run passes | NOT DONE |
| 9 | Feature guide (docs/FEATURE-GUIDE.md) + guided tour (docs/tour/onboarding.html) | Files exist, tour opens by double-click | NOT DONE |
| 10 | DoraHacks submission before 20:00 UTC | Submission page shows submitted | NOT DONE |

## Phase 2 — Next event build-out

- Accounts + profiles (wallet sign-in), **real DMs** for negotiating
- Editable code mode in lessons (type + run in-browser)
- Lesson 2: smart contract (Soroban) hello world; Lesson 3: token issuance
- Showcase: submit your build (GitHub-PR based, open-source native)
- Demo video + pitch deck (HackMeridian-style judging needs both)

## Phase 3 — The full facility

- Component marketplace with Stellar-powered payments/escrow
- Campaigns: ambassador challenges, share-your-build, rewards
- Moderation, reputation, multi-language lessons

## Decisions log

- 2026-12-29: Hybrid lesson style (click-to-run default + code panel). Solo builder + AI does all code. Frontend-only MVP (no backend) so judges run it easily; backend features deferred to Phase 2.
