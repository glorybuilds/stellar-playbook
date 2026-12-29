# Roadmap — Constella / Stellar Commons


## Product sections (master scope 2026-12-29 11:45 UTC)

1. **Stellar Playbook (Learn)** - Section 1, shipped MVP today (3 real-testnet lessons). Future: community-dropped lessons + classes.
2. **Build on Stellar (Build)** - Phase 2: projects public/private, issues, guides, bounties (paid) or help/collaboration/contribution asks, apply to bounties, open classes/training, hiring, ranking.
3. **Marketplace (Show & Integrate)** - Phase 1 addition (P1.T14) + Phase 2: listings with what it is / how I built it / how to integrate / where to reach out; free, paid, or collaborate. Seed (free): TrustLayer, Guardrail, PayPerPage, Telegram Stellar Pay (OrbitPay), Proof of Impact, Proofgate.
4. **Verified Handles (Identity)** - demo shipped; Phase 2-3: real SEP-2 federation + stellar.toml, reverse records, one-time tags, changeable wallet ID, expiry/reserved names, paste-guard, records, QR.
5. **Opportunities (Grow)** - 8 live links shipped; Phase 2: type filters, deadlines, alerts.
6. Proposed (pending user sign-off): Classes & Events, People/Talent, Groups (Connect), Funding & Requests, Showcase/Campaigns.

Research references and feature ideas: `C:\Users\Devine\full-orbit\CONSTELLA_SCOPE.md`.

Weights toward FINAL: Phase 1 = 55%, Phase 2 = 25%, Phase 3 = 20%.

## Phase 1 — Full Orbit submission (deadline Dec 29 2026 20:00 UTC) — goal: working MVP judges can run
Exit criteria: all Phase-1 checklist items DONE with evidence; repo public; DoraHacks submitted.

Steps: scaffold → lesson engine + Lesson 1 → handle demo → showcase → opportunities → app shell/nav → build+smoke test → README → docs/FEATURE-GUIDE.md + docs/tour/onboarding.html → git commit → push → submit.

**Shipped scope (live build 672b2d8 + post-judge-#3 fixes verified 2026-12-29 12:00–12:09 UTC, commit pending at time of writing):**
- Learn: 3 real-testnet lessons (Lesson 1 first payment 4 steps; Lesson 2 issue your own asset 5 steps; Lesson 3 pay with a memo 4 steps with editable amount/memo), one generalized runner, re-run invalidation plus run-token guard (`runnerState.js`), Lesson 3 validators (`validate.js`), `localStorage` completion marks (`stellarplaybook.progress.v1`), "Show me the code" on every step (core code trimmed of UI plumbing).
- Showcase: 8 curl-verified entries with real copyable snippets (shared clipboard helper, honest Copy/Copied/Copy failed states); Opportunities: 8 curl-verified, deduped links. Verification log at the top of `src/pages/seed.js`.
- Verified Handles: client-side, SEP-2-shaped demo registry with four modes (register / resolve / reverse verify / one-time tag), full StrKey checksum validation, checksum-valid demo seed keys whose secrets were discarded; result box states plainly that mappings are self-declared in this browser and ownership is not proven until Phase 2 (no wallet signature checked).
- Honest copy + labels throughout; lazy-loaded Learn/Handles chunks (index ~185 kB / ~60 kB gzip; SDK chunk ~941 kB on demand); a11y: tab roles + arrow keys, aria-live copy announcements, h1 per page, focus-visible.
- Tests: 74/74 vitest in 5 files (handles 29, lessons 13, seed data 12, validators + runner state 10, network helpers 10). Smoke scripts with real testnet evidence: `scripts/evidence*.txt`.
- Docs: README with real screenshots (`docs/screenshots/`), `docs/FEATURE-GUIDE.md` re-synced to the shipped UI, `docs/tour/onboarding.html` rebuilt from this build (733,785 bytes, 7 slides, 24 callouts).

**Post-judge hardening track (H1–H11, from blind judge #2 = 73/100):** H1–H11 DONE. Blind judge #3 (fresh independent subagent) returned **81/100 SHIP** (working 28/30, innovation 18/25, market fit 19/25, code quality 16/20); its 9 defects are fixed in J1–J9 (see `CHECKLIST.md`) and this batch is the final Phase-1 docs/code sync.

**Known defects fixed during hardening:**
- Lesson runner passed display descriptor instead of `state` to dependent steps (found in browser test of Lesson 2 step 2) — fixed, all three lessons carry `state` explicitly.
- Lesson 3 step 4 read `inputs.memo` from a step with no inputs (found in browser test) — fixed by carrying `memo` in step 3's state.
- Showcase snippets squeezed into a narrow column beside the Copy button at 800 px viewport — fixed (button stacked on top, code full width).
- `record.ledger` is a method in Horizon JS SDK; ledger height is `record.ledger_attr` — fixed in `fetchTransactionMemo`.
- Judge #3 findings fixed 12:00 UTC: overclaim "every run is a real testnet call" (copy rewritten to local keygen vs live calls); stale in-flight step result could resurrect state after a re-run (run-token guard + tests); Handles "✓ Verified / belongs to" implied ownership proof (reworded to "Has a handle (demo)" + self-declared disclaimer); Showcase duplicate clipboard + unconditional "Copied" (shared helper, honest failure state); README/guide smoke-script + timestamp + "exact code" inaccuracies; missing page `h1`s, tab ARIA/keyboard, aria-live copy feedback, focus-visible; tests were static-only (20 new behaviour tests).
- Home Learn card said "Two interactive lessons" after Lesson 3 shipped — fixed to "Three".
- Favicon 404 on live site — fixed with an inline SVG data-URI icon.

## Phase 2 — Next event build-out — goal: real network features
- Backend (Supabase or Soroban contract) for handles: real SEP-2 federation server (FEDERATION_SERVER + stellar.toml), on-chain handle registry, real one-time tag expiry
- Accounts via wallet sign-in (Varial/Freighter, formerly Freighter), real DMs, payment requests (FIO-style)
- Editable in-browser code mode in lessons; Lesson 4 (Soroban hello world); wallet integrations; paste-guard browser extension; demo video + pitch deck
- Submit-your-build via GitHub PR

## Phase 3 — The full facility — goal: adoption engine
- One-time tags on-chain (ephemeral federation records / memo strategy), Telegram mini-app wallet embed, reverse records
- Component marketplace with Stellar-powered payments/escrow
- Build-on-platform full workspace (B11): public/private projects, issues, bounty application + Stellar bounty payments, builder ranking
- Campaigns: ambassador challenges, share-your-build, rewards; moderation, reputation, multi-language

(Steps for Phases 2–3 get expanded into CHECKLIST items when Phase 1 ships.)
