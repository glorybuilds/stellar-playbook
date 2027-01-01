# Constella / Stellar Commons — Phase 1 Completion Evidence (DONE)

**What this is:** the verified completion record for the Phase 1 submission of **Constella / Stellar Commons** (formerly *Stellar Playbook*; "Stellar Playbook" is now only the name of the Learn section). Phase 1 is a **frontend-only** Vite + React + `@stellar/stellar-sdk` MVP: no backend, no database, no API keys. Everything below was checked against the real repository, real test output and real Stellar testnet transactions. Nothing here is planned work — planned and unbuilt features are listed under [Remaining roadmap gaps](#remaining-roadmap-gaps-phase-23--not-shipped).

- **Repository:** <https://github.com/glorybuilds/stellar-playbook> (public, `main`, MIT)
- **Live app:** <https://glorybuilds.github.io/stellar-playbook/>
- **Guided tour (offline, self-contained):** [`docs/tour/onboarding.html`](docs/tour/onboarding.html) — double-click to open
- **Feature guide:** [`docs/FEATURE-GUIDE.md`](docs/FEATURE-GUIDE.md)
- **Recorded demo video (2027-01-01 refresh; in repo + hosted on GitHub Pages):** [`demo-video.mp4`](demo-video.mp4) · <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4> — refreshed 2027-01-01 from the live site: 1920×1080, 30 fps, H.264+AAC, 100.69 s, 4,444,478 bytes, 10 narrated scenes (intro + 8 steps + outro); covers the five lessons (incl. Lesson 5 completion-cert), the three custom Rust contracts, Showcase and the read-only on-chain handle registry. Storyboard `docs/demo/storyboard.json`, poster `docs/demo/poster.jpg`, notes `docs/demo/README.md`. Video refresh gap resolved.
- **DoraHacks BUIDL submission:** **SUBMITTED** — **Build 57727** <https://dorahacks.io/build/57727>, application id **63488**, *Stellar Hacks: Full Orbit* (hackathon 2507), Default Track, submitted 2026-12-31 10:34:47 UTC; links include repo, live site and hosted demo video; proof [`docs/submission/dorahacks-submission.json`](docs/submission/dorahacks-submission.json) (API observations + live page screenshots `docs/submission/dorahacks-buidl-57727.png` and `docs/submission/dorahacks-buidl-57727-production.png`, captured 2027-01-01) — see [`SUBMISSION.md`](SUBMISSION.md) and [`project-memory/STATE.json`](project-memory/STATE.json)
- **Snapshot time of this document:** first written 2026-12-29 16:50–17:52 UTC, refreshed through 2026-12-31 11:00 UTC and 2027-01-01 13:05 and 16:58 UTC (deadline 2027-01-01 17:00 UTC). **2027-01-01 16:58 UTC update:** demo video refreshed (100.69 s, 4,444,478 bytes, 10 scenes) and deployed, live BUIDL 57727 description updated (3,100 chars, current-video note), public page screenshots captured, stale gaps cleared. See [Phase 1.5](#phase-15--post-submission-hardening-2026-12-31) and **Final verification** below.

### Final verification - 2027-01-01 (13:05 UTC)

- **Live DoraHacks BUIDL 57727 updated 2027-01-01 16:39 and 16:53 UTC:** description now **3,100 chars** with headings **The opportunity**, **What this addresses**, **Production readiness** and **Links** (no "The problem" / "Honest limitations"); vision 287 chars. The second PATCH replaced the stale-video note after the 2027-01-01 video refresh. Signed-in `GET /api/v1/hub/hackathons/2507/buidls/me` returned application 63488 status 4, Default Track 4848. **Public page screenshots captured 2027-01-01** in the in-app browser: `docs/submission/dorahacks-buidl-57727.png` (71,343 bytes) and `docs/submission/dorahacks-buidl-57727-production.png` (149,743 bytes). Proof in [`docs/submission/dorahacks-submission.json`](docs/submission/dorahacks-submission.json) `live_update_2027_01_01`.
- **Repository / live:** <https://github.com/glorybuilds/stellar-playbook> · <https://glorybuilds.github.io/stellar-playbook/> — refreshed site and demo video deployed from `a793736` by Pages run **53169384984** (success, 2027-01-01 16:57 UTC) with Tests run **53169385058** (success). Live checks 2027-01-01 16:58 UTC: index HTTP 200; `onboarding.html` HTTP 200 (15 slides); **`demo-video.mp4` HTTP 200, `video/mp4`, 4,444,478 bytes** (ETag `"6b37dadb-43d13e"`), range request returned MP4 `ftyp` header; refresh docs/proof/trackers committed after this deploy.
- **Tests:** `npx vitest run` -> **11 files passed, 156 tests passed** (2027-01-01).
- **Build:** `npm run build` (vite 5.4.21) -> green; 68 modules; `dist/assets/index-XDdmefeB.js` 214.65 kB, `soroban-BZjfBm1X.js` 946.70 kB.
- **Rust host contract tests:** `node scripts/test-contracts.mjs` -> **5/5 passed** (exit 0): completion-cert `issue_and_read_back`, `issue_requires_issuer_auth`; handle-registry `register_resolve_reverse_release`; bounty-registry `escrow_claim_and_pay`, `cancel_refunds_and_rejects_bad_states`.
- **Custom Rust/Soroban contracts (testnet, 2027-01-01 proof run; `allConfirmed: true`):**

| Contract | Contract id | WASM size | WASM SHA-256 | Upload WASM tx | Deploy tx |
|---|---|---|---|---|---|
| completion-cert | `CBOEI7NGOGP2E4XRT3ER5U4NDI7EMMV6ROKVIJCD4QJRCSW4OGCD5YWB` | 17,695 bytes | `427585c2cff09dbbfb24a70c394cd01910c0f90e2b809fb60b096417f330c31c` | [`89d1d60569e8468d7dc105793b81e9606d237264ce01ed0d3f89f57952be8749`](https://stellar.expert/explorer/testnet/tx/89d1d60569e8468d7dc105793b81e9606d237264ce01ed0d3f89f57952be8749) (ledger 6547920) | [`369971d6ec8e9ac583fdda0ac0d53e06127acb167ae09c8f2203f965f18963dd`](https://stellar.expert/explorer/testnet/tx/369971d6ec8e9ac583fdda0ac0d53e06127acb167ae09c8f2203f965f18963dd) (ledger 6547921) |
| handle-registry | `CDI3NGOMNWTEUZ5DX4PKRQFLIDPIMEI6CLP3MWE37U5DGYZRBNSTXQKR` | 10,399 bytes | `09c41e016208394d1ae1babfbe69d852bb6b41f5181d1ca303e5cd805fbe6877` | [`051ca9ba8eef18a524ee428ebdc5e89f52e7c6fd8c705d130cc02f3f0529c553`](https://stellar.expert/explorer/testnet/tx/051ca9ba8eef18a524ee428ebdc5e89f52e7c6fd8c705d130cc02f3f0529c553) (ledger 6547922) | [`64233f9146fc8867a37d7647b24d3ff185e14ac58f168a372789e1cab1587345`](https://stellar.expert/explorer/testnet/tx/64233f9146fc8867a37d7647b24d3ff185e14ac58f168a372789e1cab1587345) (ledger 6547923) |
| bounty-registry | `CAYMZ6SZFPEB3KH6S553B6NQCZABGWHFCHAQ6UI54GS4VRTNA2XHT5KX` | 17,470 bytes | `4d637bf480d2874bd2420b1ec4679fb1af053cfd34f866322d15b87b7e16d9f1` | [`f3dcc5dee6eca03659a8aac6af6c8a8642bb0da8a7ddcfbb3230460b12eab606`](https://stellar.expert/explorer/testnet/tx/f3dcc5dee6eca03659a8aac6af6c8a8642bb0da8a7ddcfbb3230460b12eab606) (ledger 6547925) | [`8b91135b3b930f0f72cc925f0201ade175fb6b1414d1c509f21337723f5dbdc7`](https://stellar.expert/explorer/testnet/tx/8b91135b3b930f0f72cc925f0201ade175fb6b1414d1c509f21337723f5dbdc7) (ledger 6547926) |

**All 14 transactions from the proof run (3 upload + 3 deploy + 8 calls; each re-checked `SUCCESS` via raw Soroban RPC `getTransaction`, ledgers 6547920-6547937):**

| # | What it did | Transaction hash | Ledger | RPC status |
|---|---|---|---|---|
| 1 | completionCert uploadContractWasm | [`89d1d60569e8468d7dc105793b81e9606d237264ce01ed0d3f89f57952be8749`](https://stellar.expert/explorer/testnet/tx/89d1d60569e8468d7dc105793b81e9606d237264ce01ed0d3f89f57952be8749) | 6547920 | SUCCESS |
| 2 | completionCert createCustomContract | [`369971d6ec8e9ac583fdda0ac0d53e06127acb167ae09c8f2203f965f18963dd`](https://stellar.expert/explorer/testnet/tx/369971d6ec8e9ac583fdda0ac0d53e06127acb167ae09c8f2203f965f18963dd) | 6547921 | SUCCESS |
| 3 | handleRegistry uploadContractWasm | [`051ca9ba8eef18a524ee428ebdc5e89f52e7c6fd8c705d130cc02f3f0529c553`](https://stellar.expert/explorer/testnet/tx/051ca9ba8eef18a524ee428ebdc5e89f52e7c6fd8c705d130cc02f3f0529c553) | 6547922 | SUCCESS |
| 4 | handleRegistry createCustomContract | [`64233f9146fc8867a37d7647b24d3ff185e14ac58f168a372789e1cab1587345`](https://stellar.expert/explorer/testnet/tx/64233f9146fc8867a37d7647b24d3ff185e14ac58f168a372789e1cab1587345) | 6547923 | SUCCESS |
| 5 | bountyRegistry uploadContractWasm | [`f3dcc5dee6eca03659a8aac6af6c8a8642bb0da8a7ddcfbb3230460b12eab606`](https://stellar.expert/explorer/testnet/tx/f3dcc5dee6eca03659a8aac6af6c8a8642bb0da8a7ddcfbb3230460b12eab606) | 6547925 | SUCCESS |
| 6 | bountyRegistry createCustomContract | [`8b91135b3b930f0f72cc925f0201ade175fb6b1414d1c509f21337723f5dbdc7`](https://stellar.expert/explorer/testnet/tx/8b91135b3b930f0f72cc925f0201ade175fb6b1414d1c509f21337723f5dbdc7) | 6547926 | SUCCESS |
| 7 | completion-cert issue(issuer, learner, stellar_basics) | [`dc5c73d047249a5e798ce219c08579a71dbe16914a2759f5ccf770ca33468bfe`](https://stellar.expert/explorer/testnet/tx/dc5c73d047249a5e798ce219c08579a71dbe16914a2759f5ccf770ca33468bfe) | 6547927 | SUCCESS |
| 8 | handle-registry register(orbitdev) | [`32462d25c77346e3b17a54937a778030e7470c75ff097113d37381329a99cafe`](https://stellar.expert/explorer/testnet/tx/32462d25c77346e3b17a54937a778030e7470c75ff097113d37381329a99cafe) | 6547929 | SUCCESS |
| 9 | handle-registry register(constella) | [`ba03031a12fc83221e30c465c613c2cef5b069bfd6e6dc96585cc9d8e2f2218a`](https://stellar.expert/explorer/testnet/tx/ba03031a12fc83221e30c465c613c2cef5b069bfd6e6dc96585cc9d8e2f2218a) | 6547930 | SUCCESS |
| 10 | bounty-registry create_bounty(orbit_docs, 1 XLM) | [`f9f127919e259f740c90e2445475d1beb5c20b4789167b98439994f190fbeb98`](https://stellar.expert/explorer/testnet/tx/f9f127919e259f740c90e2445475d1beb5c20b4789167b98439994f190fbeb98) | 6547932 | SUCCESS |
| 11 | bounty-registry claim_bounty(#1, learner) | [`966ae8becde89667efce7279e9b02b874fd417892081b2560b236eaaa8c384d0`](https://stellar.expert/explorer/testnet/tx/966ae8becde89667efce7279e9b02b874fd417892081b2560b236eaaa8c384d0) | 6547934 | SUCCESS |
| 12 | bounty-registry approve_work(#1) | [`10a294d3647bab486bdc170c53dbb572fb2d012c0b47cb7e76e653451214b076`](https://stellar.expert/explorer/testnet/tx/10a294d3647bab486bdc170c53dbb572fb2d012c0b47cb7e76e653451214b076) | 6547935 | SUCCESS |
| 13 | bounty-registry create_bounty(orbit_audit, 0.5 XLM) | [`bb8a8a8bd81f73cec80b2a5ed4bae85a98485ed650858c1799ba1121ed41f27a`](https://stellar.expert/explorer/testnet/tx/bb8a8a8bd81f73cec80b2a5ed4bae85a98485ed650858c1799ba1121ed41f27a) | 6547936 | SUCCESS |
| 14 | bounty-registry cancel_bounty(#2) | [`6ffcbb5d2cdf79a54c7eb253dc3fc63b3b43b3032d6f2b2c82a53f783c367e78`](https://stellar.expert/explorer/testnet/tx/6ffcbb5d2cdf79a54c7eb253dc3fc63b3b43b3032d6f2b2c82a53f783c367e78) | 6547937 | SUCCESS |

- Full logs: [`scripts/evidence-commons.txt`](scripts/evidence-commons.txt), [`scripts/evidence-commons.json`](scripts/evidence-commons.json), [`docs/EVIDENCE.md`](docs/EVIDENCE.md) §1b.
- **DoraHacks:** Build 57727 <https://dorahacks.io/build/57727>, application 63488, *Stellar Hacks: Full Orbit*, status 4 (submitted 2026-12-31 10:34:47 UTC); proof [`docs/submission/dorahacks-submission.json`](docs/submission/dorahacks-submission.json).
- **Remaining gaps (not claimed done):** fresh blind judges not re-run (P1.5.7) and a fresh recorded browser click-through of every tab/flow is not done (P1.5.4). **Resolved 2027-01-01:** demo video refreshed from the live site (100.69 s, 4,444,478 bytes, 10 scenes; covers Lessons 4-5, three custom contracts, Showcase, on-chain handle registry) and DoraHacks BUIDL 57727 public page screenshots captured (`docs/submission/dorahacks-buidl-57727.png`, `docs/submission/dorahacks-buidl-57727-production.png`). Also DONE and verified 2027-01-01: 15-slide / 55-callout guided tour, live Lesson 5 browser run (4/4 steps, tx `dcd06eb7...`, ledger 6557213), live BUIDL description updated with "The opportunity", "What this addresses" and "Production readiness" (read back via API).

---

## Phase 1.5 — post-submission hardening (2026-12-31)

### Update 2027-01-01 — custom Rust/Soroban contracts, Lesson 5 and on-chain handle lookup

Committed in `67a0f23` (docs), `32510a1` (trackers): `67a0f23` docs/tour rebuild (15 slides, 55 callouts), `32510a1` tracker refresh. Base feature commits `30fb5b9` (feature) and `9a542e3` (hygiene: ignore contract build output, commit `Cargo.lock`, document the Bun run). Pushed to `origin/main`. **GitHub Actions Tests run 53064760704 → success; Pages run 53064762274 → success** on `9a542e3`. Live <https://glorybuilds.github.io/stellar-playbook/> returns HTTP 200 and serves the new bundles (`assets/index-XDdmefeB.js` 214,853 B, `HandleDemo-ehQ27n1P.js` 17,376 B, `LessonPage-65oRUj_I.js` 46,313 B, `soroban-BZjfBm1X.js` 946,716 B, all HTTP 200); the live JS contains "Learn — 5 lessons", "completion-cert", "handle-registry", "bounty-registry" and "On-chain registry".

| What shipped | Details | Evidence |
|---|---|---|
| Three custom Rust/Soroban contracts | `contracts/completion-cert`, `contracts/handle-registry`, `contracts/bounty-registry` (`#![no_std]`, Soroban SDK, inline `#[cfg(test)]` tests, workspace `Cargo.toml` + committed `Cargo.lock`) built to WASM with `cargo build --release --target wasm32v1-none`: 17,695 B / 10,399 B / 17,470 B. | Sources in `contracts/`; WASM hashes + sizes in `docs/EVIDENCE.md` §1b (build output in `contracts/target/` is gitignored). |
| Real testnet proof — 3 deploys + 8 calls, 14/14 confirmed | `scripts/soroban-commons-proof.mjs` run with **Bun 1.3.14** on 2027-01-01 (script start 00:27:23Z, evidence written 00:29:22Z). Node 24.18.0 silently exits with code -1 after repeated `@stellar/stellar-sdk` `rpc.Server` calls, so the script must run with Bun (documented in its header). Deployed **completion-cert** `CBOEI7NGOGP2E4XRT3ER5U4NDI7EMMV6ROKVIJCD4QJRCSW4OGCD5YWB`, **handle-registry** `CDI3NGOMNWTEUZ5DX4PKRQFLIDPIMEI6CLP3MWE37U5DGYZRBNSTXQKR`, **bounty-registry** `CAYMZ6SZFPEB3KH6S553B6NQCZABGWHFCHAQ6UI54GS4VRTNA2XHT5KX`; issued and read back certificate #1 (`stellar_basics`, issuer/learner match, `awarded_at=1798763298`, `certificate_count=1`, `total_issued=1`); registered/resolved/reversed `orbitdev` and `constella` (`handle_count=2`); escrowed a 1 XLM bounty → claimed → paid (net **+0.9986429 XLM** after the **0.0013571 XLM** hunter-paid fee) and cancelled a 0.5 XLM bounty (status 3, escrow 0). Every transaction re-checked with raw Soroban RPC `getTransaction`: **14/14 SUCCESS** at the recorded ledgers 6547920–6547937. | [`scripts/evidence-commons.txt`](scripts/evidence-commons.txt) / [`scripts/evidence-commons.json`](scripts/evidence-commons.json); `docs/EVIDENCE.md` §1b; `COMMONS_PROOF` in `src/pages/evidence.js` (filled by `node scripts/apply-commons-evidence.mjs`). |
| Lesson 5 — Issue a completion certificate on Soroban (4 steps) | `src/lesson/lesson5.js`: create issuer + learner → fund both → call our deployed `completion-cert` `issue(issuer, learner, "stellar_basics")` signed by the issuer → read-only simulation `get_certificate(id)` + `certificate_count(learner)` (fails honestly if returned issuer/learner do not match this run). Wired into `LESSONS`: Learn picker shows **5 cards** and "N/5 lessons completed". | `src/lesson/lesson5.js`, `src/lesson/lessons.js`, `tests/lessons.test.js` (20), `tests/constella.test.js` (16), `tests/commons-proof.test.js` (5 — asserts `CERT_CONTRACT_ID` equals the deployed contract). |
| Read-only on-chain handle registry panel | Handles page resolves `orbitdev` / `constella` against the deployed `handle-registry` via `simulateTransaction`; clearly read-only — writing on-chain needs a wallet signature (not built). | `src/handles/HandleDemo.jsx`, `src/handles/handles.css`, `tests/render.test.js` (10 — includes HandleDemo). |
| Home + Showcase proof surfaces | Home **ProofStrip** adds the three custom contract links; Home Learn card says "📚 Learn — 5 lessons"; Showcase adds the "Custom Rust/Soroban contracts" block (contract ids, deploy/register/pay tx links, 14/14 confirmed note). Hero/footer/cards updated. | `src/App.jsx`, `src/pages/Showcase.jsx`, `tests/render.test.js`. |
| Tests — 156 in 11 files | `npx vitest run` → **11 passed files, 156 passed tests** (2027-01-01): handles-registry 29, lessons 20, constella-flows 19, constella 16, stellar-helpers 16, marketplace 11, seed-data 12, unit-state 10, soroban 8, render 10, commons-proof 5. Fixes: `tests/render.test.js` uses ESM import for JSX; restored the Lesson 1 Horizon test; Friendbot retry now also covers "Could not reach Friendbot". | `npx vitest run` output; `npm run build` ✓ (`vite build`, 68 modules, `dist/assets/index-XDdmefeB.js` 214.65 kB, `soroban-BZjfBm1X.js` 946.70 kB). |
| Contract host tests — 5/5 passed | `node scripts/test-contracts.mjs` → **5/5 passed, exit 0** on 2027-01-01 (completion-cert: `issue_and_read_back`, `issue_requires_issuer_auth`; handle-registry: `register_resolve_reverse_release`; bounty-registry: `escrow_claim_and_pay`, `cancel_refunds_and_rejects_bad_states`). Plain `cargo test` on Windows fails at the cdylib link (`export ordinal too large`; MSVC toolchain has no linker/Windows SDK here), so the script tests the crates as `rlib` in a temp copy with the real Soroban testutils; warnings only are deprecated `Events::publish`. | `scripts/test-contracts.mjs`; `contracts/*/src/lib.rs` `#[cfg(test)]` modules; `docs/EVIDENCE.md` §1b. |

*The tables in §1–§9 below remain the Phase 1 record as of 2026-12-31 11:00 UTC; where they say "four lessons", "144 tests" or "custom contract upload not built", this 2027-01-01 section supersedes them (custom contracts now exist and are called by Lesson 5 and the handle panel, though in-browser WASM upload/deploy is still not built).*

A blind judge review (Judge A, 67/100 FIX) and a second blind review (Judge B, 59/100 FIX, run on the `08ff559` build) listed concrete gaps. This is what changed after them, all committed and pushed in `c81683c` (Phase 1.5 code + docs):

| Gap raised | What shipped now | Evidence |
|---|---|---|
| No Soroban; "Soroban lesson" only listed as Phase 2 | **Lesson 4 — Put your asset on Soroban** (5 steps): issuer/recipient keys, Friendbot, `CENT` trustline, `Operation.createStellarAssetContract` deploy, `Operation.invokeContractFunction` `mint()`, then read-only simulation reads of `name()`, `symbol()`, `decimals()`, `balance()`. Helpers in `src/lesson/soroban.js`; shared by the browser and `scripts/soroban-sac-smoke.mjs`. | Real testnet proof: contract `CBXGYPKWIB7XS4KEIBJUAVKL5HGA2OOCBNQ6T4ZZ4AG3WUHZSAMIIDX3`; deploy tx `6dc582a1f744ea4d74681f65bf88f84ec620b128394a507dbae713d93d7099a8` ledger **6542703**; mint tx `4806614c122f24813b216d00791e0b3d3e21314b4df2644f4fb983803e28f61e` ledger **6542705**; Horizon `successful: true` + raw RPC `status: SUCCESS` for both. Logs: `scripts/evidence-soroban.txt` / `.json`, `docs/EVIDENCE.md` §1. |
| Blind Judge B: Lesson 4 "dead code" not wired into the UI (true of `08ff559`) | `src/lesson/lessons.js` now exports all four lessons; the Learn picker shows 4 cards and "N/4 lessons completed". | `tests/constella.test.js`, `tests/lessons.test.js`, `tests/render.test.js`; build; live site. |
| Home lacked proof strip / video / tour links | Home now has a **proof strip** of six real testnet transactions (Lessons 1–4, each linked to an explorer with ledger) + the deployed contract, and a links row: demo video, offline tour, evidence pack, source. | `src/App.jsx`, `src/pages/evidence.js`, `tests/render.test.js`. |
| Lesson 1 step 4 "explorer check" was an opaque `no-cors` probe | Replaced with **`verifyTransactionOnHorizon(hash)`**: Horizon `/transactions/<hash>` lookup returning `successful`, `ledger`, `operation_types`, `memo`, `createdAt`; honest 404/503/offline errors. | `src/lesson/stellar.js`, `src/lesson/lesson1.js`, 5 mocked-fetch tests in `tests/stellar-helpers.test.js`. |
| Step progress lost on tab/lesson switch | Finished steps and typed inputs are kept per browser tab in `sessionStorage` (`stellarplaybook.run.v1.<lessonId>`), restored on return; transient running/error states never persisted; **Start over** clears it. | `src/lesson/progress.js`, `src/lesson/LessonPage.jsx`, `tests/constella-flows.test.js` (3 tests). |
| Lesson 2 two sequential Friendbot calls brittle | `fundWithFriendbotRetry` retries HTTP 429 up to 4 times (3 s apart) per account, used by Lessons 1–4. | `src/lesson/stellar.js`, tests. |
| Showcase "eight real testnet projects" overclaim | Copy now says "eight real Stellar ecosystem tools, docs and example contracts — not hackathon entries"; adds **our Soroban contract proof block** with contract id + deploy/mint tx links. | `src/pages/Showcase.jsx`, `src/App.jsx`, `tests/render.test.js`. |
| Marketplace static, 5/6 by eleven-smg, `&&` quickstarts break PowerShell 5.1 | Page and data now disclose: static hand-curated list; "five by eleven-smg (the same team as this project) and one by Soro-merge"; no accounts/checkout/payments yet; not an audit or endorsement. All quick starts use `;` instead of `&&` (test-enforced). README quick start also PowerShell-safe. | `src/pages/Marketplace.jsx`, `src/pages/marketplace.js`, `tests/marketplace.test.js`, `tests/render.test.js`. |
| Handles tab name implied verification | Tab and page `h1` renamed **Handles (demo)**; pill "Verified Handles — Phase 1 client-side demo registry"; copy says the tab label never overstates the demo. | `src/App.jsx`, `src/handles/HandleDemo.jsx`, `tests/constella.test.js`, `tests/render.test.js`. |
| README pointed at private local scope file | Removed; README links only public files. | `tests/constella.test.js` asserts `C:\Users\Devine` and "eight real testnet projects" absent from README. |
| Tests mostly source-string assertions | Added behaviour tests: mocked-fetch Friendbot/retry/Horizon (15), Soroban helpers vs mocked JSON-RPC + deterministic contract id against the real deployed contract (8), server-rendered React components for Home/Showcase/Marketplace via `react-dom/server` (7), sessionStorage run persistence (3), marketplace honesty/PowerShell (2). | `npx vitest run`: **144/144 tests in 10 files passed** (2026-12-31); `npm run build` ✓. |
| No unified evidence document | Added [`docs/EVIDENCE.md`](docs/EVIDENCE.md): Soroban proof, classic tx table, test/build/CI status, re-run commands, honest status matrix, DoraHacks record. | README links it from the top; Home links it. |

Still not shipped (honest, as of the 2026-12-31 batch): custom Rust/WASM contract upload, a real SEP-2 federation server, wallet ownership proof, accounts/backend/DMs, paid marketplace — all Phase 2/3. (The custom Rust contracts themselves shipped on 2027-01-01 — see the update above; in-browser upload/deploy, wallet-signed on-chain writes and federation remain unbuilt.)

---

## 1. What shipped

| Area | Shipped in Phase 1 | Status |
|---|---|---|
| **Home** | Landing view (headline, lede, two shortcut buttons, video/tour/evidence/source links, a **proof strip** of six real testnet transactions + the deployed Soroban contract, and five static summary cards). Reachable any time via the brand button **✦ Constella / Stellar Commons**. | Real |
| **Learn (Stellar Playbook)** | 4 interactive lessons run by one shared runner: **Lesson 1 — Your first Stellar payment** (4 steps), **Lesson 2 — Issue your own Stellar asset** (5 steps), **Lesson 3 — Pay with a memo** (4 steps, editable amount + memo), **Lesson 4 — Put your asset on Soroban** (5 steps: deploy a real Stellar Asset Contract and invoke `mint()`). Key generation is local in the browser; funding (Friendbot), payments, trustlines, issuance, Soroban deploy/mint and Horizon/Soroban reads are real Stellar **testnet** calls. "Show me the code" on every step (read-only, core code). Finished steps are kept per browser tab in `sessionStorage`. | Real |
| **Showcase** | 8 real Stellar projects/tools with copyable snippets and outbound links, link-verified with curl on 2026-12-29. | Real (external links can change) |
| **Marketplace** | 6 **free** sibling hackathon builds — TrustLayer, Guardrail, PayPerPage, Telegram Stellar Pay (OrbitPay), Proof of Impact, Proofgate. Each card: **What it is / How it was built / How to integrate / Where to reach out / Honest status** + quick-start command (Copy) + repo/issues link. Not an audit or endorsement; no payments, accounts, checkout or submission form. | Real (static, curated by hand) |
| **Handles (demo)** (in-page name "Verified Handles") | Client-side, SEP-2-shaped demo registry in `localStorage`: Register, Resolve, Reverse verify, One-time tag. Address validation uses Stellar's full **StrKey checksum** (`StrKey.isValidEd25519PublicKey`). | **Demo** — not on-chain, not server-backed, self-declared, **no wallet signature checked** |
| **Opportunities (Grow)** | 8 hand-verified Stellar grants / funding / learning / events links (deduped vs Showcase, curl-checked 2026-12-29). | Real (external links) |
| **App shell** | 5 tabs (Learn, Showcase, Marketplace, Verified Handles, Opportunities) + Home via brand button; ARIA tabs with ←/→ keys, `aria-current`, `h1` per page, `aria-live` copy feedback, `:focus-visible`. | Real |
| **Docs** | `README.md`, `docs/FEATURE-GUIDE.md`, 15-slide / 55-callout guided tour with real screenshots (rebuilt 2027-01-01), `docs/screenshots/*.jpg` (incl. `live-2027-01-01-*.jpg`), `LICENSE` (MIT, "Constella / Stellar Commons contributors"). | Real |

### Learn — lesson details (from the shipped build)

- **Lesson 1 — Your first Stellar payment (4 steps):** generate keypair (local) → fund with Friendbot → send 10 XLM to a second auto-funded account → verify on the explorer.
- **Lesson 2 — Issue your own Stellar asset (5 steps):** create issuer + distributor → fund both with Friendbot → `changeTrust` trustline for `PLAY` → issue 1,000 `PLAY` → read balance from Horizon (`1000.0000000 PLAY`).
- **Lesson 3 — Pay with a memo (4 steps):** create sender + recipient → fund both → send a payment with your amount and text memo → read the memo back from Horizon (`memo_type: text`). Amount: positive, up to 7 decimals, max 12 chars. Memo: non-empty, max 28 UTF-8 bytes. Inputs are validated before any network call (`src/lesson/validate.js`).
- **Lesson 4 — Put your asset on Soroban (5 steps, added in Phase 1.5):** issuer + recipient keys → fund both → `CENT` trustline → deploy a real Stellar Asset Contract (`Operation.createStellarAssetContract`) → invoke `mint()` (`Operation.invokeContractFunction`) and read `name()`, `symbol()`, `decimals()`, `balance()` back via read-only `simulateTransaction`. Real proof in `docs/EVIDENCE.md` §1 (`CBXGYPKWIB7XS4KEIBJUAVKL5HGA2OOCBNQ6T4ZZ4AG3WUHZSAMIIDX3`, deploy ledger 6542703, mint ledger 6542705).
- **Runner safeguards:** re-running a step invalidates every later step; a run-token guard discards stale in-flight results (`src/lesson/runnerState.js`); completion marks only are kept in `localStorage` (`stellarplaybook.progress.v1`, never keys); **Start over** resets the current lesson's step results.
- **Honest labels in the UI:** keygen steps say they run locally; funding/payment/trustline/issuance steps say they submit real testnet transactions; read-back steps say they make live Horizon/explorer calls. Errors are shown as real errors; Friendbot rate-limits surface a **Retry funding** button.

### Marketplace — the 6 listings

| # | Listing | By | Links |
|---|---|---|---|
| 1 | TrustLayer | eleven-smg | [repo](https://github.com/eleven-smg/trustlayer) · [issues](https://github.com/eleven-smg/trustlayer/issues) |
| 2 | Guardrail | eleven-smg | [repo](https://github.com/eleven-smg/guardrail) · [issues](https://github.com/eleven-smg/guardrail/issues) |
| 3 | PayPerPage | eleven-smg | [repo](https://github.com/eleven-smg/payperpage) · [issues](https://github.com/eleven-smg/payperpage/issues) |
| 4 | Telegram Stellar Pay (OrbitPay) | eleven-smg | [repo](https://github.com/eleven-smg/telegram-stellar-pay) · [issues](https://github.com/eleven-smg/telegram-stellar-pay/issues) |
| 5 | Proof of Impact | eleven-smg | [repo](https://github.com/eleven-smg/proof-of-impact) · [issues](https://github.com/eleven-smg/proof-of-impact/issues) |
| 6 | Proofgate | Soro-merge | [repo](https://github.com/Soro-merge/proofgate) · [issues](https://github.com/Soro-merge/proofgate/issues) · [live dashboard](https://soro-merge.github.io/proofgate/) |

All six cards carry the **Free** pill and an **Honest status** block quoting the project's own gaps (testnet only, no hosted demo where none was found, etc.). Facts were checked 2026-12-29 against each project's GitHub repository, README/`SUBMISSION.md`/`MAP.md` and `package.json`; the verification log is the comment at the top of `src/pages/marketplace.js`. Listings are **not audited by us**.

---

## 2. Git history

`git log --oneline` — **13 commits** on `main` before this documentation commit; HEAD = `08ff559f8ad5032015f00f5d9e8ba16860848468`, `origin/main` = same (pushed 2026-12-31). This doc-only refresh sits on top of `08ff559`:

| Commit | Date (UTC) | Subject |
|---|---|---|
| `08ff559` | 2026-12-31 11:52:06 | Evidence refresh 11:45Z: update STATE.json HEAD/checks, QUEUE.md header; Phase 1 complete, DoraHacks DONE, video 200 verified |
| `137d2bb` | 2026-12-31 11:19:45 | Submit DoraHacks Build 57727 (app 63488, Stellar Hacks: Full Orbit); mark P1.T12 DONE, Phase 1 15/15; add submission proof JSON and Phase 1.5 roadmap |
| `98dd931` | 2026-12-31 09:50:46 | Refresh evidence records and trackers (4a377bd live, video 200, 114 tests/8 files, submission pending) |
| `4a377bd` | 2026-12-29 18:30:58 | Add narrated demo video (19 scenes, 163s), DONE/SUBMISSION records, live-site verification, 114 tests in README/FEATURE-GUIDE, project trackers |
| `fd63c7f` | 2026-12-29 16:50:17 | Rename tests to .test.js for audit discovery; add constella core + flow tests (114 tests, 8 files) and CI test workflow |
| `b67b5a9` | 2026-12-29 13:45:39 | Add Marketplace tab with six free sibling listings; rename tour/docs to Constella / Stellar Commons; recaptured screenshots; 83 tests |
| `eed9e84` | 2026-12-29 12:10:13 | Judge-#3 fixes (J1-J9): honest local-vs-live copy, runner run-token guard, self-declared handle wording, shared clipboard failure state, a11y, 20 behaviour tests (74/74), docs + real-screenshot tour refresh |
| `5f922be` | 2026-12-29 11:51:35 | Docs: clarify human-only DoraHacks steps and note observed page deadline |
| `d06a401` | 2026-12-29 11:49:51 | Docs: live final-build evidence row, H1-H11 status, audit and session log |
| `672b2d8` | 2026-12-29 11:44:56 | H1-H9 hardening: StrKey checksum validation, 3 real-testnet lessons, expanded Showcase/Opportunities, real-screenshot tour, rewritten docs |
| `6e1be87` | 2026-12-29 11:11:51 | Add GitHub Pages deploy workflow, relative base, npm test script; trackers: push done (P1.T11) |
| `7bcbcb4` | 2026-12-29 11:10:14 | Phase 1 MVP: real-testnet lesson engine, verified handles demo, showcase, opportunities, docs, tests, README (P1.T02-T10, T13) |
| `f7cf603` | 2026-12-29 03:15:14 | Scaffold: Vite+React shell, theme, project memory, stubs (P1.T01) |

### Final commit `4a377bd` and working tree at 18:49 UTC

`git status --short` at 2026-12-29 18:49 UTC, HEAD `4a377bd`:

```text
 M docs/demo/README.md
```

- **Committed and pushed in `4a377bd`** (2026-12-29 18:30:58 UTC, full hash `4a377bdc53717891cdfc4d7e0a54dfec84d41441`; 23 files changed, 10 added, 13 modified): `DONE.md`, `SUBMISSION.md`, `demo-video.mp4`, `public/demo-video.mp4`, `docs/demo/README.md`, `docs/demo/storyboard.json`, `docs/demo/poster.jpg`, `docs/screenshots/live-verify-{home,learn,marketplace,handles}.png`, the README/FEATURE-GUIDE sync to 114 tests in 8 files + Demo video section + `DONE.md`/`SUBMISSION.md` links + CI note, and the refreshed `project-memory/` files (`CHECKLIST`, `PROGRESS`, `STATUS.json`, `ROADMAP`, `AUDIT`, `SESSION_LOG`, `HUMAN-TASKS`, `BACKLOG`, `STATE.json`, `QUEUE.md`).
- **GitHub Actions on `4a377bd`:** Tests run **52587357607** completed / **success** (created 18:36:24Z, updated 18:36:49Z, `npm ci`, `npm test`, `npm run build`); Pages run **52587357548** completed / **success** (created 18:36:24Z, updated 18:37:06Z).
- **Remaining working-tree change at 18:49 UTC:** ` M docs/demo/README.md` — a one-line wording clarification of frame-09 written by the video worker (not the evidence worker). The committed version is 13,789 bytes. No other modified or untracked files at 18:49 UTC.
- **After the evidence worker's 18:58–19:23 UTC refresh**, the working tree also carries uncommitted updates to `DONE.md`, `SUBMISSION.md` and `project-memory/{AUDIT,CHECKLIST,HUMAN-TASKS,PROGRESS,QUEUE,ROADMAP,SESSION_LOG,STATE.json,STATUS.json}` (no untracked files); the committed versions are in `4a377bd`. Evidence worker made no commit; lead to commit or discard.
- **Previous commit `fd63c7f`** (2026-12-29 16:50:17 UTC): the 6 test files renamed `tests/*.test.mjs` → `tests/*.test.js`; 2 new test files (`tests/constella.test.js` 15 tests, `tests/constella-flows.test.js` 16 tests); CI workflow `.github/workflows/test.yml`; `.gitignore` (+`.demo-video-work/`); `docs/FEATURE-GUIDE.md` (`.test.mjs` → `.test.js` mentions). Tests run **52568021587** completed / success on `fd63c7f`; Pages run **52568021498** completed / success on `fd63c7f`.
- **History note:** before `4a377bd`, the working tree held the untracked evidence batch and the working-tree README/FEATURE-GUIDE sync (seen 17:30 UTC); `4a377bd` committed all of it. `docs/demo/README.md` first appeared at 17:47 UTC (13,789 bytes) and was committed in `4a377bd`.

---

## 3. Live deployment

| Item | Value |
|---|---|
| URL | <https://glorybuilds.github.io/stellar-playbook/> |
| Host | GitHub Pages, built from `main` by `.github/workflows/pages.yml` |
| Pages workflow run (current HEAD) | **52960407775** — completed / **success**, commit `08ff559`, created `2026-12-31T11:58:04Z`, finished `11:58:45Z` — <https://github.com/glorybuilds/stellar-playbook/actions/runs/52960407775>. Serves the identical content-hashed bundle as `4a377bd` (docs/project-memory only since) |
| Pages workflow run (final evidence batch, code build) | **52587357548** — completed / **success**, commit `4a377bd`, created `2026-12-29T18:36:24Z`, finished `18:37:06Z` — <https://github.com/glorybuilds/stellar-playbook/actions/runs/52587357548> |
| Pages workflow run (test rename + constella tests) | **52568021498** — completed / **success**, commit `fd63c7f`, created `2026-12-29T16:50:39Z`, finished `16:51:21Z` — <https://github.com/glorybuilds/stellar-playbook/actions/runs/52568021498> |
| Pages workflow run (Marketplace + rename build) | **52533840044** — completed / **success**, commit `b67b5a9`, created `2026-12-29T13:45:59Z` — <https://github.com/glorybuilds/stellar-playbook/actions/runs/52533840044> |
| Bundle served | `assets/index-BFZkLT1z.js` (199.36 kB / 65.05 kB gzip) + `assets/index-C_7dRMV1.css` (4.97 kB, lazy chunks on demand). Same file names before and after `fd63c7f` / `4a377bd` because no `src/` file changed since `b67b5a9` (only tests, CI workflow, `.gitignore`, docs, demo video and project trackers), so the content-hashed bundle is identical |
| Live HTTP check (this document, 16:45 UTC; repeated 16:57, 18:44 and 18:53 UTC) | `index.html` → 200 (18:44 & 18:53 UTC); `assets/index-BFZkLT1z.js` → 200 (199,465 bytes, 16:58 UTC); `assets/index-C_7dRMV1.css` → 200 (4,972 bytes, 16:58 UTC); hosted video `https://glorybuilds.github.io/stellar-playbook/demo-video.mp4` → **200**, Content-Length 6,565,602, Content-Type video/mp4, ETag `"6b33fdcc-642ee2"` (18:44 & 18:53 UTC; it returned 404 at 17:30 UTC before `4a377bd` was pushed); re-checked 2026-12-31 17:01 UTC: index **200**, hosted video **200** (6,565,602 bytes, video/mp4); public DoraHacks build page <https://dorahacks.io/build/57727> **200** (271,994 bytes) |
| Live `index.html` (fetched 16:58 UTC) | `<title>Constella / Stellar Commons - Learn Stellar by building</title>`, `<script type="module" src="./assets/index-BFZkLT1z.js">`, `<link rel="stylesheet" href="./assets/index-C_7dRMV1.css">`, inline SVG favicon |
| Live browser verification (lead, in-app browser) | 5 tabs present; **Marketplace** shows **6 cards**, each with **What it is / How it was built / How to integrate / Where to reach out / Honest status**, all **Free**; zero console errors reported. This browser pass was on the `b67b5a9` build; `4a377bd` serves the identical bundle names/sizes (no `src/` change). The evidence worker HTTP-checked `4a377bd` live but did not re-click the UI in a browser |

Earlier Pages runs: 52508208177 (first deploy, `6e1be87`), 52513602095 (`672b2d8`), 52514340234 (`d06a401`), 52514618772 (`5f922be`), 52517627471 (`eed9e84`).

---

## 4. Tests

**Command:** `npx vitest run` (same suite as `npm test`).

**Fresh run in this working tree — 2026-12-29 16:47:39–16:48:04 UTC:**

```text
 RUN  v2.1.9 C:/Users/Devine/Desktop/help oc/stellar-playbook

 ✓ tests/constella-flows.test.js (16 tests) 127ms
 ✓ tests/constella.test.js (15 tests) 239ms
 ✓ tests/handles-registry.test.js (29 tests) 184ms
 ✓ tests/marketplace.test.js (9 tests) 58ms
 ✓ tests/unit-state.test.js (10 tests) 21ms
 ✓ tests/lessons.test.js (13 tests) 70ms
 ✓ tests/seed-data.test.js (12 tests) 66ms
 ✓ tests/stellar-helpers.test.js (10 tests) 54ms

 Test Files  8 passed (8)
      Tests  114 passed (114)
   Start at  17:47:39
   Duration  24.67s (transform 707ms, setup 0ms, collect 33.29s, tests 817ms, environment 6ms, prepare 12.06s)
```

- **114 / 114 passing in 8 files** in the working tree (6 renamed files = 83 tests + 2 new files = 31 tests). The same tests are committed since `fd63c7f`, where the GitHub Actions **Tests** workflow run **52568021587** completed / **success** (created 16:50:39Z, updated 16:51:15Z). After the final commit `4a377bd` (no `src/` or `tests/` change since `fd63c7f`), GitHub Actions **Tests** run **52587357607** completed / **success** on `4a377bd` (created 18:36:24Z, updated 18:36:49Z) — `npm ci`, `npm test`, `npm run build`. The evidence worker did not re-run the suite locally after `4a377bd`. Later commits (`98dd931`, `137d2bb`, `08ff559`) changed docs and trackers only; GitHub Actions **Tests** run **52960407658** completed / **success** on `08ff559` (created 2026-12-31T11:58:04Z, updated 11:58:25Z); Tests run **52955301912** also succeeded on `137d2bb` (2026-12-31T11:20:12Z).
- A second fresh local run was made at **17:12:59–17:13:51 UTC**: **Test Files 8 passed (8), Tests 114 passed (114)**, duration 52.02s (recorded in `project-memory/STATE.json`).
- `README.md` and `docs/FEATURE-GUIDE.md` are **synced and committed in `4a377bd`**: both state **114 tests in 8 files** and include the Demo video section (verified via `git show HEAD:README.md` / `HEAD:docs/FEATURE-GUIDE.md` at 18:53 UTC).
- Earlier milestones: 74/74 in 5 files (commit `eed9e84`), 54/54 in 3 files (before judge #3).

Coverage by file: `constella` (identity, 5 tabs, 3 lessons, validators, explorer URL, seed data, Marketplace, docs), `constella-flows` (handle registry round trips, one-time tags, progress helpers, runner stale-token guard), `handles-registry` (registration rules, StrKey checksum rejection, resolve, reverse lookup, one-time tags), `marketplace` (6 listings, required parts, free, https-only, honest-status notes, shared CopyButton), `lessons` (lesson structure, code panels, step wiring), `seed-data` (Showcase/Opportunities integrity, no duplicates/overlap), `stellar-helpers` (Friendbot/explorer helpers vs mocked fetch: 200, already-funded, 429, 500, non-JSON, offline), `unit-state` (amount/memo validators, `beginRun`/`settleRun`).

---

## 5. Production build (lead-run)

`npm run build` → ✓ built in **44.91s** (lead run at ~13:58 local time; not re-run by the evidence worker). `dist/` artifacts on disk (mtime 2026-12-29 13:56:56 local) — names and byte sizes match what the live site serves:

| File | Build output | On disk / live |
|---|---|---|
| `dist/index.html` | — | 1,011 bytes (live `index.html` 200) |
| `dist/assets/index-BFZkLT1z.js` | 199.36 kB (gzip 65.05 kB) | 199,465 bytes; live 200 (199,465 bytes) |
| `dist/assets/index-C_7dRMV1.css` | 4.97 kB | 4,972 bytes; live 200 (4,972 bytes) |
| `dist/assets/LessonPage-Nt_2l5jF.js` | 28.31 kB | 28,471 bytes |
| `dist/assets/HandleDemo-Cr0NXUDG.js` | 14.18 kB | 14,228 bytes |
| `dist/assets/stellar-sdk.min-BxGQKCie.js` | 941.39 kB | 941,397 bytes (lazy chunk, loaded only on Learn / Verified Handles) |
| `dist/assets/LessonPage-CI0GRDYx.css` | — | 3,349 bytes |
| `dist/assets/HandleDemo-CZoVENkb.css` | — | 1,486 bytes |

The evidence worker did not re-run the build (lead owns the final build); the build output above is the lead's verified run, and the live HTTP check in section 3 was re-run independently at 16:45 UTC.

---

## 6. Evidence — real Stellar testnet transactions

Every hash below was produced by real code in this repository against Stellar **testnet** on 2026-12-29. Testnet XLM has no value. Explorer links use `https://testnet.steexp.com/tx/<hash>`.

| # | Run / source | What it did | Transaction hash (full) | Ledger / result |
|---|---|---|---|---|
| 1 | Live site, Lesson 1 click-through (~11:18 UTC) | Keypair → Friendbot → 10 XLM payment → explorer | Friendbot: `227597a141cf0061706086e804efff85252a0ac616bf3abb6158f976b86c3c91`; payment: [`25a3f0adb723a7f669a82432604d145865ff8c2a551a3597c78c787a4bab2083`](https://testnet.steexp.com/tx/25a3f0adb723a7f669a82432604d145865ff8c2a551a3597c78c787a4bab2083) | Friendbot 11:18:46Z; payment ledger **6503897**; explorer reachable |
| 2 | Live site, Lesson 3 on final build (`672b2d8`, 11:47 UTC) | Lesson 3 end to end with edited **12.5 XLM** and memo **`live-final-42`** + Horizon read-back | [`81365d1b1f7c8fd983f9d058e24d88c6561d62b27a8b22b37b4dd47b7a4c0853`](https://testnet.steexp.com/tx/81365d1b1f7c8fd983f9d058e24d88c6561d62b27a8b22b37b4dd47b7a4c0853) | Ledger **6504238**; independent Horizon check: `successful: true`, `memo: "live-final-42"`, `memo_type: text` |
| 3 | Local production build (`vite preview`), 12:00–12:03 UTC | Lesson 1 steps 1→3; Lesson 3 with edited **42 XLM** and memo **`invoice-2026-42`** + Horizon read-back | Payment: [`7e22d831998f7800e3487e0a21f9f57d4f9d4dcbaaaee80d6b817fd0fbf23263`](https://testnet.steexp.com/tx/7e22d831998f7800e3487e0a21f9f57d4f9d4dcbaaaee80d6b817fd0fbf23263); memo payment: [`6136506a72f024f8c10486373f413d7d9d3366eddd1528d8045c459084acb29a`](https://testnet.steexp.com/tx/6136506a72f024f8c10486373f413d7d9d3366eddd1528d8045c459084acb29a) | Payment ledger **6504409**; memo ledger **6504419**; Horizon read-back `memo_type: text`, `memo: "invoice-2026-42"` |
| 4 | Local production build (Marketplace build), 12:23 UTC — screenshots recaptured for the renamed tour | Lesson 1 and Lesson 3 run again in the browser; Lesson 3 with edited **42 XLM** and memo **`invoice-2026-42`** + Horizon read-back; Marketplace (6 cards), Showcase (8 cards), Verified Handles checked with zero console errors | Friendbot: `95dbe506bfb066e1b59964f9713c3680b71131d46b74781e67dc1c14d5561736`; Lesson 1 payment: [`0e8204328ed2510c59bcd26a9833a8c9010fcb53ab32fc7f0bc6811d01f51e60`](https://testnet.steexp.com/tx/0e8204328ed2510c59bcd26a9833a8c9010fcb53ab32fc7f0bc6811d01f51e60); Lesson 3 funding: `b6cf26789619495add227e57c7ac64378f437fa161907f2898a9249bfa5aa2ec` and `83e6d8c5d81b9b693f01255268903635113b7f880a14fb9b3c41bf28ba0964ae`; Lesson 3 memo payment: [`5f1713df20cec47c301b74a8e83a83f36bc2fe370119670a406d1f252cb72d5c`](https://testnet.steexp.com/tx/5f1713df20cec47c301b74a8e83a83f36bc2fe370119670a406d1f252cb72d5c) | L1 payment ledger **6504660**, recipient `GAVWMEQH2C4ZMGE3X3NAKFULRYNEMGGORVSBXXZFN7DVGCHT7TCNSD5M`; L3 memo ledger **6504670**, **42 XLM**, memo **`invoice-2026-42`**, type `text`, settled **2026-12-29T12:23:31Z**, read-back confirmed on Horizon |
| 5 | `scripts/testnet-smoke.mjs` (`scripts/evidence.txt`) | Two accounts funded via Friendbot, then 10 XLM paid A→B (SDK called directly) | Payment: [`315bf2ce98fc573c528bb8fdd935035242ebef6c593bbda0ce36aad27bdf8312`](https://testnet.steexp.com/tx/315bf2ce98fc573c528bb8fdd935035242ebef6c593bbda0ce36aad27bdf8312) | `successful: true`, ledger **6499327** |
| 6 | `scripts/lesson2-smoke.mjs` (`scripts/evidence-lesson2.txt`) | Lesson 2 path via the app's own `src/lesson/stellar.js` helpers: issuer + distributor funded, `changeTrust` for `PLAY`, 1,000 `PLAY` issued, balance read from raw Horizon | Trustline: [`0d37651e43cf4bd4bcab2096e89682f29c20222b4f884c695bb9c184097686e3`](https://testnet.steexp.com/tx/0d37651e43cf4bd4bcab2096e89682f29c20222b4f884c695bb9c184097686e3); issuance: [`9d9ff0fc16c367e137e27540ba45d3f56c3fe3e635ce741153c83e7279ca4e2d`](https://testnet.steexp.com/tx/9d9ff0fc16c367e137e27540ba45d3f56c3fe3e635ce741153c83e7279ca4e2d) | Trustline ledger **6503955**; issuance ledger **6503956**; Horizon reports `1000.0000000 PLAY` |
| 7 | `scripts/lesson3-smoke.mjs` (`scripts/evidence-lesson3.txt`) | Lesson 3 path: 25 XLM paid with text memo `invoice-2026-001`, read back via app helper and raw Horizon | [`9d801bd2e81460ad08d7eeddf653a2fd30a4d3bb5b174a2727deb8cac129aa11`](https://testnet.steexp.com/tx/9d801bd2e81460ad08d7eeddf653a2fd30a4d3bb5b174a2727deb8cac129aa11) | Ledger **6503989**; raw Horizon: `successful: true`, `memo: "invoice-2026-001"`, `memo_type: text` |
| 8 | Demo video recording, Lesson 1 on the **live site** (16:38 UTC; headless Chrome; see [`docs/demo/README.md`](docs/demo/README.md)) | Keypair → Friendbot → 10 XLM payment → explorer check, recorded in `demo-video.mp4` | Friendbot: `499c3296c1578713e395031f237b2bb0b0d4d626ff90219620b73ffec698d0b7`; payment: [`4fceb76735b9799193d3577b6d7d03c9bf8708a794525e70a4b7799669a8a427`](https://testnet.steexp.com/tx/4fceb76735b9799193d3577b6d7d03c9bf8708a794525e70a4b7799669a8a427) | Friendbot ledger **6507724**, created `2026-12-29T16:38:01Z`; payment ledger **6507729**, created `2026-12-29T16:38:26Z`, 10 XLM, source `GAVIIQRLXUJG3ZGCQHVT5CXFGOUKDZKFGVW36KWMT6ZCAS6YYPNEIVVZ` → `GCHHVJC6HJ67ZCAHDU5KIWTHPX2Q7WEFMHCZ6UPGZRI3B4K54IHSNIG0`. **Both independently re-confirmed on Horizon testnet by the evidence worker at 17:49 UTC: `successful: true`, matching ledgers and timestamps.** |

Notes on hashes:
- Rows 1–3 and 5–7 are the rows of the README evidence table (which at `b67b5a9` / `fd63c7f` contains 20 full 64-hex hash occurrences covering 12 distinct hashes: the 10 above plus the Friendbot hashes in rows 1 and 4). Row 4's two Lesson 3 funding hashes (`b6cf2678…`, `83e6d8c5…`) were supplied by the lead from the same 12:23 UTC run and are listed here in full; they are not in the README table. Row 8's two hashes and the tx hash shown in the video are documented in `docs/demo/README.md` and were re-checked on Horizon by the evidence worker at 17:49 UTC. That is **16 distinct full hashes** from the Phase 1 runs, all taken from the README, the lead's verified records, or `docs/demo/README.md` — none invented. **Plus the 14 confirmed custom-contract proof transactions listed in “Final verification — 2027-01-01” above = 33 distinct transaction hashes in `DONE.md` (19 Phase 1 + 14 Soroban proof; the 19 also includes the video file SHA-256), plus the 3 WASM SHA-256 hashes = 36 distinct 64-hex values.**
- A judge's automated probe during blind judging funded the `stella` demo seed address with testnet XLM. The seed secret key was discarded at generation, so nobody can sign for it and the funds are unrecoverable — the UI and README say so. That probe is not our evidence and is not listed as a hash here.
- The transactions shown in the carried-over `docs/tour/onboarding.html` screenshots (slides 2–4, 10–12, 14–15, captured 2026-12-29) are the 12:23 UTC run: Lesson 1 payment `0e820432…d01f51e60` (ledger 6504660) and Lesson 3 memo `5f1713df…52cb72d5c` (ledger 6504670). Slides 1, 5–9 and 13 are live captures from 2027-01-01 (real contract IDs and proof blocks).
- Scripts can be re-run with `node scripts/<name>.mjs` (Node 18+); they overwrite their own log in `scripts/evidence*.txt`.

---

## 7. How to run

Requirements: **Node 18+**, a modern browser. No API keys, no database, no server code.

```bash
npm install
npm run dev      # Vite dev server, default http://localhost:5173
npm test         # vitest suite — 114 tests in 8 files at HEAD 4a377bd and in the working tree (was 83 in 6 at b67b5a9)
npx vitest run   # the same run with per-file output
npm run build    # production bundle in dist/
npm run preview  # serve the production build locally
```

- Open the deployed site directly: <https://glorybuilds.github.io/stellar-playbook/>
- Optional real-testnet smoke scripts: `node scripts/testnet-smoke.mjs`, `node scripts/lesson2-smoke.mjs`, `node scripts/lesson3-smoke.mjs` (each prints real hashes and overwrites its own `scripts/evidence*.txt` log).
- Lesson steps call Stellar testnet directly: Friendbot (`friendbot.stellar.org`) and Horizon (`horizon-testnet.stellar.org`). Showcase, Marketplace, Opportunities and the local parts of Verified Handles work offline.
- Verified Handles is a client-side demo: handles live in the browser's `localStorage` (`stellarplaybook.handles.v1`), seeded with checksum-valid demo keys whose secrets were discarded; registrations are self-declared and **no wallet signature is checked**; nothing is on-chain or server-backed.

### What to click (2-minute verification path)

1. Open the live URL → Home (headline "Learn Stellar by building.", five summary cards, two shortcut buttons).
2. **Learn** → Lesson 1 → run steps 1–4 (fresh testnet keypair, Friendbot funding, 10 XLM payment, explorer check) → open the explorer link. **Show me the code** on any step; **Run again** on step 1 clears the later steps.
3. **Marketplace** → 6 cards, each Free, with What it is / How it was built / How to integrate / Where to reach out / Honest status; **Copy** copies the quick-start command.
4. **Showcase** → 8 cards with Copy (button shows Copied, or Copy failed if the browser blocks the clipboard).
5. **Verified Handles** → Resolve `stella`; paste a mistyped G-address into Reverse verify (rejected by checksum); paste a known demo address (shows "✓ Has a handle (demo)" **and** the self-declared / no-signature disclaimer).
6. **Opportunities** → 8 rows of real links.

---

## 8. Docs, tour and demo video

| Artifact | Path | Verified facts |
|---|---|---|
| README | [`README.md`](README.md) | Live + source links, real-vs-demo section, evidence table, repo map, refreshed demo-video section (2027-01-01) |
| Feature guide | [`docs/FEATURE-GUIDE.md`](docs/FEATURE-GUIDE.md) | Written from the shipped build: 5 tabs + Home, 5 lessons, custom contracts, Showcase 8, Marketplace 6, Opportunities 8, Handles demo + read-only on-chain registry, run instructions, Production readiness table, guided-tour section (15 slides, 55 callouts) and refreshed demo video section (2027-01-01) |
| Guided tour | [`docs/tour/onboarding.html`](docs/tour/onboarding.html) | Single self-contained file, **2,197,666 bytes**; **15 slides** (`<section class="step">` × 15), **55 numbered callouts**, **15 embedded data-URI screenshots**; **0** external `src`/`href` URLs; no `fetch`, `localStorage`, `XMLHttpRequest` or `<form>`; rebuilt 2027-01-01 from `docs/tour/slides.json` + `docs/tour/shots/` with `python scripts/build_tour.py` (7 new live captures 2027-01-01 + 8 carried-over 2026-12-29 captures); opens by double-click; ←/→/Home/End/buttons/dots; Playwright `file://` check 2027-01-01: title ok, `1 of 15`, ArrowRight × 6 → slide 7 (Lesson 5), dot 13 → slide 13 (Handles), End → slide 15 with button “Finish”, Back → slide 14, 0 external requests, 0 page errors |
| Screenshots | [`docs/screenshots/`](docs/screenshots/) | Batch 1/2 production-build screenshots plus live captures and `live-2027-01-01-lesson5-run.jpg`; DoraHacks public page screenshots in `docs/submission/dorahacks-buidl-57727.png` (71,343 bytes) and `docs/submission/dorahacks-buidl-57727-production.png` (149,743 bytes), captured 2027-01-01 |
| License | [`LICENSE`](LICENSE) | MIT, "Copyright (c) 2026 Constella / Stellar Commons contributors" |
| Submission text + status | [`SUBMISSION.md`](SUBMISSION.md), [`docs/submission/dorahacks-submission.json`](docs/submission/dorahacks-submission.json) | DoraHacks submission copy and status: **SUBMITTED** — Build 57727 <https://dorahacks.io/build/57727>, application 63488, hackathon 2507; API proof JSON |
| Completion snapshot | [`project-memory/STATE.json`](project-memory/STATE.json) | Machine-readable state: commit, live URL, Pages run, tests, refreshed video, submission (SUBMITTED, Build 57727), done, pending (updated 2027-01-01) |
| Demo recording notes | [`docs/demo/README.md`](docs/demo/README.md) | Refreshed 2027-01-01: 100.69 s, 4,444,478 bytes, 10 scenes (8 steps + intro/outro), SHA-256, storyboard, poster, frames inspected, provenance against the live site |

### Demo video

[`demo-video.mp4`](demo-video.mp4) (repo root) and byte-identical `public/demo-video.mp4` were **refreshed on 2027-01-01** from the live site and are served at <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4>:

| Property | Value | Source |
|---|---|---|
| Format | MP4, H.264 video 1920×1080 at 30 fps + AAC audio, duration **100.69 s** | `ffprobe demo-video.mp4` |
| Size | **4,444,478 bytes** (4.4 MB) | file on disk; matches `public/demo-video.mp4` |
| SHA-256 | `E5D634CAAD42E5EF65F66353248E72835033C22B01183AB157A1034A3743D7E0` | `Get-FileHash demo-video.mp4` |
| Recording | Re-recorded 2027-01-01 against the **live site** with the `demo-video` skill (Playwright-driven Chrome + ffmpeg); 8 storyboard steps + intro/outro = **10 scenes**, all narrated with Windows SAPI voice Zira, captions burned in, red box/arrow on clicked controls; all 8 steps logged `okay` | recorder log; [`docs/demo/README.md`](docs/demo/README.md) |
| Coverage | Home proof strip, Showcase custom Rust/Soroban contracts (custom contract ids + proof transactions), Learn five lessons + Lesson 5 completion-cert, Handles (demo) read-only on-chain registry resolve | [`docs/demo/storyboard.json`](docs/demo/storyboard.json) |
| Frames inspected | `frame-03` (proof strip/custom contracts), `frame-07` (Handles on-chain resolve), `frame-09` (outro) showed expected live UI, no error state | `.demo-video-work/frames/` |
| Poster | `docs/demo/poster.jpg` (270,054 bytes, extracted from the refreshed video at 32 s) | file on disk |
| Hosted copy | `public/demo-video.mp4` (4,444,478 bytes) served at <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4>, HTTP 200 `video/mp4` after the Pages rebuild from HEAD | live HTTP HEAD check |
| External public video URL | **Not uploaded** — Pages URL is the only hosted copy; no external video-host upload exists | — |

The previous 2026-12-29 recording (163.21 s, 6,565,602 bytes, 19 scenes, Lesson 1 testnet run) is superseded. The refreshed recording navigates the live site and runs the read-only on-chain resolve simulation; it does not claim new testnet transactions from the recording itself.
---

## 9. DoraHacks submission status

- **SUBMITTED — 2026-12-31 10:34:47 UTC** (public API `submit_time` 1798713287; build created 10:32:36Z per `edit_time` 1798713156). DoraHacks **Build 57727** — <https://dorahacks.io/build/57727> — was created and submitted to *Stellar Hacks: Full Orbit* (hackathon 2507, **Default Track** 4848) from the signed-in DoraHacks session (handle `eleven-smg`). Build fields read back from the API: name "Constella / Stellar Commons", vision (244 chars), description (2,063 chars), `image_url` `#7b6cff`, `github_url` `https://github.com/glorybuilds/stellar-playbook`, `demo_url` `https://glorybuilds.github.io/stellar-playbook/`, `demo_video_url` `https://glorybuilds.github.io/stellar-playbook/demo-video.mp4`, `links` listing repo + live + video, `team_description`, `telegram_username` `jaero_yt`, `discord` `dhillic`, `is_private` false, `review_status` 1.
- **How it was submitted (honest record):** the DoraHacks UI Create-Build modal froze repeatedly in the shared Chrome/browse-extension session, so after the signed-in session was confirmed, the BUIDL was created with same-origin `POST /api/v1/hub/buidls/v2` (HTTP 200, id 57727) and submitted with `POST /api/v1/hub/hackathons/2507/publish-buidl` (HTTP 200, `success: true`, `result.id` 63488) from that signed-in tab using the session cookie and `x-csrf-token` header. `GET /api/v1/hub/hackathons/2507/buidls/me` returned the submission row `{id: 63488, buidl.id: 57727, name: "Constella / Stellar Commons", status: 4, tracks: [{id: 4848, name: "Default Track"}]}` alongside the account's two earlier submitted builds (OrbitPay 57508/63276 and Proofgate 55387/61205, both status 4). Application status 4 / build review_status 1 match those earlier submitted builds; no public-approval claim is made.
- **Proof:** [`docs/submission/dorahacks-submission.json`](docs/submission/dorahacks-submission.json) records the API observations, timestamps and screenshots. **2027-01-01 updates:** signed-in PATCH `/api/v1/hub/buidls/57727` (HTTP 200) refreshed description (3,100 chars, headings The opportunity / What this addresses / Production readiness / Links, vision 287 chars; no The problem / Honest limitations); signed-in `GET /api/v1/hub/hackathons/2507/buidls/me` returned application 63488 status 4 Default Track 4848; public build API HTTP 200; **public page screenshots captured** in the in-app browser at `docs/submission/dorahacks-buidl-57727.png` (71,343 bytes, full page) and `docs/submission/dorahacks-buidl-57727-production.png` (149,743 bytes, Production readiness section).
- The ready-to-paste submission text, links, tags and checklist are in [`SUBMISSION.md`](SUBMISSION.md). Phase 1 is **15/15 DONE** (overall 55%); P1.T12 is marked DONE in `project-memory/CHECKLIST.md`, `STATE.json` and `STATUS.json` with this evidence. Post-submission improvements before the extended deadline (2027-01-01 17:00 UTC) are tracked as Phase 1.5 in `project-memory/ROADMAP.md`.

---

## 10. Remaining roadmap gaps (Phase 2/3 - NOT shipped)

These are **not** in the build and are not claimed anywhere in the UI, README or this document. Solved Phase 1 items (custom Rust contracts, the Soroban contract lessons, the guided tour) were removed from this list on 2027-01-01.

- **No full Build-on-Stellar section**: project pages (public/private), issue boards, bounties, applications and guides are not built.
- **No community-taught classes or events.**
- **No groups, DMs, chat or payments between users.**
- **No accounts or sign-in**, no backend/database, nothing syncs across devices or browsers.
- **Verified Handles is a demo plus a read-only on-chain registry panel**: the client-side registry is `localStorage` and self-declared, **no wallet signature / ownership proof** is checked, there is no real SEP-2 federation server or `stellar.toml`, and the deployed `handle-registry` contract is only read from the browser (writing handles on-chain needs a wallet and is Phase 2). One-time tags do not expire server-side. Demo seed keys are sample data whose secrets were discarded (never send funds to them).
- **No editable in-browser code**: "Show me the code" panels are read-only; only Lesson 3 has editable amount/memo inputs.
- **No in-browser contract deployment or on-chain writes**: Lessons 4-5 and the three custom contracts were deployed by the proof script and call the deployed contracts; uploading WASM or deploying from the browser is not built.
- **Marketplace is static and free**: no paid listings, checkout, payments, escrow, accounts, search or submission form; external sibling projects are curated by hand and **not audited by us**; their links can change after 2026-12-29.
- **Showcase and Opportunities are static link lists** verified 2026-12-29; no live data fetching and no deadline tracking.
- **No builder ranking, campaigns, Telegram mini-app, paste-guard extension or wallet integrations.**
- **Recorded browser passes (2027-01-01)**: the rebuilt guided tour passed a Playwright `file://` navigation test (15 slides, 55 callouts, 0 external requests, 0 page errors); Lesson 5 passed a live browser end-to-end run (4/4 steps done, real completion-certificate tx `dcd06eb7...` ledger 6557213, no secrets exposed, redacted screenshot `docs/screenshots/live-2027-01-01-lesson5-run.jpg`). A fresh recorded click-through of **every** tab/flow (P1.5.4) and fresh blind judges (P1.5.7) are NOT DONE.

---

*Evidence document first written 2026-12-29; refreshed 2027-01-01 16:5x UTC: live BUIDL 57727 description updated at 16:39 and 16:53 UTC (3,100 chars, current-video note, no stale-video gap); refreshed demo video (100.69 s, 4,444,478 bytes, 10 scenes) committed; DoraHacks public page screenshots captured; Pages rebuilt from HEAD and live video/index verified (see `docs/submission/dorahacks-submission.json` and live HEAD/Pages run in `project-memory/STATE.json`). Remaining true gaps: P1.5.4 every-flow recorded browser pass and P1.5.7 fresh blind judges.*
