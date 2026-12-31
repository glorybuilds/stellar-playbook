# Roadmap — Constella / Stellar Commons

> Snapshot: 2026-12-31 17:12 UTC · HEAD `08ff559` (= `origin/main`, 13 commits before a doc-only refresh; code bundle still `4a377bd`) · live <https://glorybuilds.github.io/stellar-playbook/> (Pages run 52960407775, success, commit `08ff559`; hosted video URL HTTP 200; live index 200 re-checked 17:01 UTC) · tests **114/114 in 8 files** (CI Tests run 52960407658 success on `08ff559`) · **Phase 1: 15/15 DONE** (P1.T12 DoraHacks submission DONE: Build 57727 <https://dorahacks.io/build/57727>, application id 63488, hackathon 2507, submitted 2026-12-31 10:34:47 UTC per public `submit_time` 1798713287; anonymously re-verified 17:02 UTC; proof `docs/submission/dorahacks-submission.json`) · deadline extended to **2027-01-01 17:00 UTC** (DoraHacks API timeline_end 1798822800).

## Product sections (master scope 2026-12-29 11:45 UTC)

1. **Stellar Playbook (Learn)** - Section 1, shipped Phase 1 MVP (3 real-testnet lessons). Future (Phase 2): community-dropped lessons + classes.
2. **Build on Stellar (Build)** - Phase 2: projects public/private, issues, guides, bounties (paid) or help/collaboration/contribution asks, apply to bounties, open classes/training, hiring, ranking. **NOT SHIPPED.**
3. **Marketplace (Show & Integrate)** - Phase 1 shipped a **free, static** Marketplace with six sibling listings (P1.T14, commit `b67b5a9`): TrustLayer, Guardrail, PayPerPage, Telegram Stellar Pay (OrbitPay), Proof of Impact, Proofgate. Phase 2/3: paid or collaborate listings, payments/escrow, submissions flow, accounts.
4. **Verified Handles (Identity)** - Phase 1 demo shipped (client-side, SEP-2-shaped, StrKey checksum validation); Phase 2-3: real SEP-2 federation server + `stellar.toml` + wallet ownership proof, reverse records, one-time tags with server-side expiry, reserved names, records, QR, paste-guard.
5. **Opportunities (Grow)** - 8 live links shipped; Phase 2: type filters, deadlines, alerts.
6. Proposed (pending user sign-off, all Phase 2/3): Classes & Events, People/Talent, Groups (Connect), Funding & Requests, Showcase/Campaigns.

Research references and feature ideas: `C:\Users\Devine\full-orbit\CONSTELLA_SCOPE.md`.

Weights toward FINAL: Phase 1 = 55%, Phase 2 = 25%, Phase 3 = 20%.

## Phase 1 — Full Orbit submission (deadline extended to 2027-01-01 17:00 UTC; original Dec 29 2026 20:00 UTC) — goal: working MVP judges can run
Exit criteria: all Phase-1 checklist items DONE with evidence; repo public; DoraHacks submitted.

Steps: scaffold → lesson engine + Lesson 1 → handle demo → showcase → opportunities → app shell/nav → build+smoke test → README → docs/FEATURE-GUIDE.md + docs/tour/onboarding.html → git commit → push → submit.

**Shipped scope (live build `4a377bd`, Pages run 52587357548 success; bundle `index-BFZkLT1z.js` 199.36 kB / 65.05 kB gzip + `index-C_7dRMV1.css` 4.97 kB, lazy LessonPage 28.31 kB, HandleDemo 14.18 kB, stellar-sdk.min 941.39 kB):**
- **Home + app shell:** 5 tabs (Learn, Showcase, Marketplace, Verified Handles, Opportunities), brand button returns Home; ARIA tabs + arrow keys, `aria-current`, `h1` per page, `aria-live` copy feedback, `:focus-visible`, inline SVG favicon.
- **Learn — Stellar Playbook:** 3 real-testnet lessons (Lesson 1 first payment 4 steps; Lesson 2 issue your own asset 5 steps; Lesson 3 pay with a memo 4 steps with editable amount/memo), one generalized runner, re-run invalidation plus run-token guard (`runnerState.js`), Lesson 3 validators (`validate.js`), `localStorage` completion marks (`stellarplaybook.progress.v1`), "Show me the code" on every step (core code, read-only). Honest step labels: local keygen vs live testnet transaction vs network read.
- **Showcase:** 8 curl-verified entries with real copyable snippets (shared `CopyButton` + honest Copy/Copied/Copy failed states); **Opportunities:** 8 curl-verified, deduped links. Verification log at the top of `src/pages/seed.js`.
- **Marketplace (P1.T14, committed `b67b5a9`, live-verified):** 6 free sibling builds (TrustLayer, Guardrail, PayPerPage, Telegram Stellar Pay (OrbitPay), Proof of Impact, Proofgate), each with category/Free/by pills, What it is, How it was built, How to integrate, Where to reach out, **Honest status** block, copyable quick-start command, repo/issues links (+ Proofgate live dashboard). Facts checked 2026-12-29 against each project's own repo/docs; not an audit; no payments/accounts/submission form.
- **Verified Handles:** client-side, SEP-2-shaped demo registry with four modes (register / resolve / reverse verify / one-time tag), full StrKey checksum validation, checksum-valid demo seed keys whose secrets were discarded; result box states plainly that mappings are self-declared in this browser and ownership is not proven until Phase 2 (no wallet signature checked).
- **Rename (P1.T15, committed `b67b5a9`, live-verified):** product is **Constella / Stellar Commons** across UI, README, docs, tour, metadata (`package.json` name `constella-stellar-commons`, title "Constella / Stellar Commons - Learn Stellar by building", LICENSE "Constella / Stellar Commons contributors"); "Stellar Playbook" is only the Learn section; folder/repo slug stays `stellar-playbook` so the live URL keeps working.
- **Tests:** **114/114 vitest in 8 files** (`npx vitest run`, 16:47:39 UTC; confirmation 17:12:59 UTC): constella 15, constella-flows 16, handles-registry 29, marketplace 9, unit-state 10, lessons 13, seed-data 12, stellar-helpers 10. Test files renamed `tests/*.test.mjs` → `tests/*.test.js` and 2 new files added in `fd63c7f`; no `src/` or `tests/` change since. CI: `.github/workflows/test.yml`; Tests run **52587357607** completed/success on `4a377bd` (earlier 52568021587 on `fd63c7f`).
- **Docs:** README with real screenshots (`docs/screenshots/`, batch 2 recaptured ~12:23 UTC + live-verify screenshots) and evidence table (7 runs, 12 distinct full hashes); `docs/FEATURE-GUIDE.md` written from the shipped build; `docs/tour/onboarding.html` rebuilt from the Marketplace build (1,287,162 bytes, 9 slides, 32 callouts, 9 embedded data-URI screenshots, 0 external refs, no side effects); `DONE.md`, `SUBMISSION.md`, `project-memory/STATE.json`, `project-memory/QUEUE.md` committed in `4a377bd`. README/FEATURE-GUIDE synced and committed in `4a377bd` to 114 tests in 8 files + Demo video section (verified 18:53 UTC).
- **Demo video:** `demo-video.mp4` recorded from the live site and committed in `4a377bd` — H.264 1920×1080 + AAC, 163.21 s, 6,565,602 bytes (6.6 MB), 30 fps, 19 scenes, narrated (Windows SAPI Zira) per recording worker; storyboard `docs/demo/storyboard.json`, poster `docs/demo/poster.jpg`, report `docs/demo/README.md` (frame verification DONE; tx hashes `4fceb767…` ledger 6507729 + Friendbot `499c3296…` ledger 6507724, both re-confirmed on Horizon 17:49 UTC). `public/demo-video.mp4` copy; hosted URL <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4> **HTTP 200** (6,565,602 bytes, video/mp4) at 18:44 and 18:53 UTC. No external upload.
- **Submission:** **DONE — P1.T12 complete.** DoraHacks **Build 57727** <https://dorahacks.io/build/57727> (title "Constella / Stellar Commons"), created 2026-12-31T10:32:36Z via `POST /api/v1/hub/buidls/v2` and submitted to *Stellar Hacks: Full Orbit* (hackathon 2507) via `POST /api/v1/hub/hackathons/2507/publish-buidl` (HTTP 200, `success: true`, application id **63488**, Default Track 4848, status code 4, review_status 1), confirmed by `GET /api/v1/hub/hackathons/2507/buidls/me`. Links in the submission: repo, live site and hosted demo video. Proof: `docs/submission/dorahacks-submission.json` (API observations; screenshot pending — shared Chrome browse extension stopped answering after submission).
- **Committed at `4a377bd`** (18:30:58 UTC, 23 files changed: 10 added, 13 modified): `DONE.md`, `SUBMISSION.md`, `demo-video.mp4`, `public/demo-video.mp4`, `docs/demo/*`, `docs/screenshots/live-verify-*.png`, refreshed `project-memory/`, README/FEATURE-GUIDE sync; Tests run 52587357607 success, Pages run 52587357548 success. At 18:49 UTC the working tree had only ` M docs/demo/README.md` (video worker one-line wording edit, not evidence worker); after the evidence worker's 18:58–19:23 UTC refresh it also has uncommitted `DONE.md`, `SUBMISSION.md` and `project-memory/*` updates (no untracked files; committed versions in `4a377bd`).

**Post-judge hardening track (H1–H11, from blind judge #2 = 73/100):** H1–H11 DONE. Blind judge #3 (fresh independent subagent) returned **81/100 SHIP** (working 28/30, innovation 18/25, market fit 19/25, code quality 16/20); its 9 defects were fixed in J1–J9 (see `CHECKLIST.md`, commit `eed9e84`).

**Known defects fixed during hardening:**
- Lesson runner passed display descriptor instead of `state` to dependent steps (found in browser test of Lesson 2 step 2) — fixed, all three lessons carry `state` explicitly.
- Lesson 3 step 4 read `inputs.memo` from a step with no inputs (found in browser test) — fixed by carrying `memo` in step 3's state.
- Showcase snippets squeezed into a narrow column beside the Copy button at 800 px viewport — fixed (button stacked on top, code full width).
- `record.ledger` is a method in Horizon JS SDK; ledger height is `record.ledger_attr` — fixed in `fetchTransactionMemo`.
- Judge #3 findings fixed 12:00 UTC (eed9e84): overclaim "every run is a real testnet call"; stale in-flight step result resurrecting state (run-token guard + tests); Handles "✓ Verified / belongs to" implied ownership proof; Showcase duplicate clipboard + unconditional "Copied"; README/guide smoke-script + timestamp + "exact code" inaccuracies; missing page `h1`s, tab ARIA/keyboard, aria-live copy feedback, focus-visible; static-only tests (20 new behaviour tests).
- Home Learn card said "Two interactive lessons" after Lesson 3 shipped — fixed to "Three".
- Favicon 404 on live site — fixed with an inline SVG data-URI icon.

## Phase 2 — Next event build-out — goal: real network features — NOT SHIPPED
- Backend (Supabase or Soroban contract) for handles: real SEP-2 federation server (FEDERATION_SERVER + stellar.toml), on-chain handle registry, real one-time tag expiry, wallet ownership proof (signature check)
- Accounts via wallet sign-in (Varial/Freighter, formerly Freighter), real DMs/groups, payment requests (FIO-style)
- Full **Build on Stellar** workspace: project pages (public/private), issues, guides, bounties (paid) and help/collaboration asks, applications, contributor profiles, builder ranking
- Community-taught classes/events (Playbook drops, live classes, RSVP, replays)
- Editable in-browser code mode in lessons; Lesson 4 (Soroban hello world) and a deployed contract of our own
- Paid / escrowed Marketplace listings and submissions flow (Phase 2–3); marketplace payments (x402 / Stellar patterns, escrow release)
- Wallet integrations; paste-guard browser extension; pitch deck; external video host upload only if a later form requires one (GitHub Pages video URL is live)
- Submit-your-build via GitHub PR

## Phase 3 — The full facility — goal: adoption engine — NOT SHIPPED
- One-time tags on-chain (ephemeral federation records / memo strategy), Telegram mini-app wallet embed, reverse records
- Component marketplace with Stellar-powered payments/escrow fully live
- Build-on-platform full workspace (B11): public/private projects, issues, bounty application + Stellar bounty payments, builder ranking
- Campaigns: ambassador challenges, share-your-build, rewards; moderation, reputation, multi-language

## Phase 1.5 — Post-submission hardening (deadline 2027-01-01 17:00 UTC) — goal: maximize rubric columns (idea /25, completeness /25, working /30, evidence /20)

Added 2026-12-31 after the DoraHacks extension. Each item needs real output; statuses: DONE / PARTIAL / NOT DONE / BLOCKED.

| # | Item | Owner artifact | Verification | Status |
|---|---|---|---|---|
| P1.5.1 | DoraHacks proof screenshot (`docs/submission/dorahacks-*.png`) | `docs/submission/` | screenshot of Build 57727 / submission row from the signed-in browser | BLOCKED at 2026-12-31 10:5x UTC — shared Chrome browse extension stopped answering after submission; API proof already in `docs/submission/dorahacks-submission.json` | Re-checked 2026-12-31 17:12 UTC: shared Chrome relay navigate timed out 17:04–17:07 UTC; local headless Edge hit DoraHacks' 'confirm you are human' check (deleted). Public API listing independently verified anonymously 17:02 UTC, so only the page screenshot is missing.
| P1.5.2 | Refresh `demo-video.mp4` to cover EVERY section (Home, Learn/Stellar Playbook all 3 lessons, Showcase, Marketplace six sibling products, Verified Handles, Opportunities, tour/guide/evidence) | `demo-video.mp4`, `public/demo-video.mp4`, `docs/demo/*` | ffprobe + frame check + real testnet tx shown + hosted URL HTTP 200 | NOT DONE (current video is the 2026-12-29 19-scene 163 s recording focused on Lesson 1 + tab tour) |
| P1.5.3 | On-chain "working" proof beyond XLM payments: deploy/call a real Soroban contract on testnet and surface it in the product + evidence (new Lesson or Showcase/contract proof block, honestly labelled) | new code + `DONE.md`/`docs/EVIDENCE.md` | real testnet contract id + invocation tx verified on Horizon/Soroban RPC + UI test | NOT DONE |
| P1.5.4 | End-to-end recorded proof of every interactive flow on the live site (all 5 tabs + Home + Tour), with screenshots under `docs/screenshots/` | `docs/screenshots/`, `docs/EVIDENCE.md` | browser run log + screenshots + 0 console errors | NOT DONE |
| P1.5.5 | Expand test suite (behaviour tests for every tab/interaction, validators, helpers, seed data; target more files/tests) | `tests/*.test.js` | `npx vitest run` output + CI Tests run on new commit | NOT DONE |
| P1.5.6 | Unified evidence pack `docs/EVIDENCE.md` (hashes, CI/Pages runs, live checks, blind judges, Horizon read-backs) linked from README/guide | `docs/EVIDENCE.md`, `README.md` | every claim links to a real artifact/hash | NOT DONE |
| P1.5.7 | Fresh blind judges (2–3 independent) on the current build; fix all high/medium findings | `project-memory/AUDIT.md` | judge reports + fixes committed + tests | NOT DONE |
| P1.5.8 | Refresh `docs/FEATURE-GUIDE.md` + `docs/tour/onboarding.html` after any UI change; regenerate tour from the new build | `docs/FEATURE-GUIDE.md`, `docs/tour/onboarding.html` | tour structure re-counted; 0 external refs | NOT DONE |
| P1.5.9 | Update DoraHacks Build 57727 fields if the video/live links change; re-verify via API (`GET /api/v1/hub/buidls/57727`) | DoraHacks + `docs/submission/dorahacks-submission.json` | API read-back shows updated fields | NOT DONE |

## Immediate next steps (queue — full list in `project-memory/QUEUE.md`)
1. **Done:** P1.T12 DoraHacks BUIDL submitted — Build 57727, application id 63488, proof in `docs/submission/dorahacks-submission.json`; trackers updated to Phase 1 = 15/15.
2. **Done:** working-tree refresh committed and pushed as `98dd931` (2026-12-31 09:5x UTC).
3. **Now:** Phase 1.5 items P1.5.2–P1.5.9 in priority order (video refresh, Soroban on-chain proof, e2e evidence, tests, evidence pack, blind judges); P1.5.1 when the shared Chrome recovers.

(Steps for Phases 2–3 get expanded into CHECKLIST items when Phase 2 starts.)
