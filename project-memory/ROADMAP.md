# Roadmap — Stellar Playbook

Weights toward FINAL: Phase 1 = 55%, Phase 2 = 25%, Phase 3 = 20%.

## Phase 1 — Full Orbit submission (deadline Dec 29 2026 20:00 UTC) — goal: working MVP judges can run
Exit criteria: all Phase-1 checklist items DONE with evidence; repo public; DoraHacks submitted.

Steps: scaffold → lesson engine + Lesson 1 → handle demo → showcase → opportunities → app shell/nav → build+smoke test → README → docs/FEATURE-GUIDE.md + docs/tour/onboarding.html → git commit → push → submit.

**Shipped scope (verified 2026-12-29 11:45 UTC, uncommitted hardening batch):**
- Learn: 3 real-testnet lessons (Lesson 1 first payment 4 steps; Lesson 2 issue your own asset 5 steps; Lesson 3 pay with a memo 4 steps with editable amount/memo), one generalized runner, re-run invalidation, `localStorage` completion marks (`stellarplaybook.progress.v1`), "Show me the code" on every step.
- Showcase: 8 curl-verified entries with real copyable snippets; Opportunities: 8 curl-verified, deduped links. Verification log at the top of `src/pages/seed.js`.
- Verified Handles: client-side, SEP-2-shaped demo registry with four modes (register / resolve / reverse verify / one-time tag), full StrKey checksum validation, checksum-valid demo seed keys.
- Honest copy + labels throughout; shared clipboard helper with fallback; lazy-loaded Learn/Handles chunks (index ~184 kB / ~60 kB gzip; SDK chunk ~942 kB on demand).
- Tests: 54/54 vitest (handles 29, lessons 13, seed data 12). Smoke scripts with real testnet evidence: `scripts/evidence*.txt`.

**Post-judge hardening track (H1–H11, from blind judge #2 = 73/100):** see `CHECKLIST.md`. H1–H6 DONE; H7 (Showcase/Opportunities expansion) and H8 (guide + real-screenshot tour) DONE in the working tree; H9 (final browser click-through incl. deployed build), H10 (fresh blind judge #3), H11 (final commit/push/Pages verify) in progress.

**Known defects fixed during hardening:**
- Lesson runner passed display descriptor instead of `state` to dependent steps (found in browser test of Lesson 2 step 2) — fixed, all three lessons carry `state` explicitly.
- Lesson 3 step 4 read `inputs.memo` from a step with no inputs (found in browser test) — fixed by carrying `memo` in step 3's state.
- Showcase snippets squeezed into a narrow column beside the Copy button at 800 px viewport — fixed (button stacked on top, code full width).
- `record.ledger` is a method in Horizon JS SDK; ledger height is `record.ledger_attr` — fixed in `fetchTransactionMemo`.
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
