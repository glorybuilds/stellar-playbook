# Constella / Stellar Commons — Phase 1 Completion Evidence (DONE)

**What this is:** the verified completion record for the Phase 1 submission of **Constella / Stellar Commons** (formerly *Stellar Playbook*; "Stellar Playbook" is now only the name of the Learn section). Phase 1 is a **frontend-only** Vite + React + `@stellar/stellar-sdk` MVP: no backend, no database, no API keys. Everything below was checked against the real repository, real test output and real Stellar testnet transactions. Nothing here is planned work — planned and unbuilt features are listed under [Honest remaining gaps](#honest-remaining-gaps-phase-23--not-shipped).

- **Repository:** <https://github.com/glorybuilds/stellar-playbook> (public, `main`, MIT)
- **Live app:** <https://glorybuilds.github.io/stellar-playbook/>
- **Guided tour (offline, self-contained):** [`docs/tour/onboarding.html`](docs/tour/onboarding.html) — double-click to open
- **Feature guide:** [`docs/FEATURE-GUIDE.md`](docs/FEATURE-GUIDE.md)
- **Recorded demo video (in repo, not yet uploaded):** [`demo-video.mp4`](demo-video.mp4)
- **DoraHacks BUIDL submission:** **PENDING** — being submitted in this session; no submission URL exists yet (see [`SUBMISSION.md`](SUBMISSION.md) and [`project-memory/STATE.json`](project-memory/STATE.json))
- **Snapshot time of this document:** 2026-12-29 17:52 UTC (started 16:50 UTC, refreshed 16:58, 17:32 and 17:52 UTC; deadline 20:00 UTC)

---

## 1. What shipped

| Area | Shipped in Phase 1 | Status |
|---|---|---|
| **Home** | Landing view (headline, lede, two shortcut buttons, five static summary cards). Reachable any time via the brand button **✦ Constella / Stellar Commons**. | Real |
| **Learn (Stellar Playbook)** | 3 interactive lessons run by one shared runner: **Lesson 1 — Your first Stellar payment** (4 steps), **Lesson 2 — Issue your own Stellar asset** (5 steps), **Lesson 3 — Pay with a memo** (4 steps, editable amount + memo). Key generation is local in the browser; funding (Friendbot), payments, trustlines, issuance and Horizon read-backs are real Stellar **testnet** calls. "Show me the code" on every step (read-only, core code). | Real |
| **Showcase** | 8 real Stellar projects/tools with copyable snippets and outbound links, link-verified with curl on 2026-12-29. | Real (external links can change) |
| **Marketplace** | 6 **free** sibling hackathon builds — TrustLayer, Guardrail, PayPerPage, Telegram Stellar Pay (OrbitPay), Proof of Impact, Proofgate. Each card: **What it is / How it was built / How to integrate / Where to reach out / Honest status** + quick-start command (Copy) + repo/issues link. Not an audit or endorsement; no payments, accounts, checkout or submission form. | Real (static, curated by hand) |
| **Verified Handles** | Client-side, SEP-2-shaped demo registry in `localStorage`: Register, Resolve, Reverse verify, One-time tag. Address validation uses Stellar's full **StrKey checksum** (`StrKey.isValidEd25519PublicKey`). | **Demo** — not on-chain, not server-backed, self-declared, **no wallet signature checked** |
| **Opportunities (Grow)** | 8 hand-verified Stellar grants / funding / learning / events links (deduped vs Showcase, curl-checked 2026-12-29). | Real (external links) |
| **App shell** | 5 tabs (Learn, Showcase, Marketplace, Verified Handles, Opportunities) + Home via brand button; ARIA tabs with ←/→ keys, `aria-current`, `h1` per page, `aria-live` copy feedback, `:focus-visible`. | Real |
| **Docs** | `README.md`, `docs/FEATURE-GUIDE.md`, 9-slide / 32-callout guided tour with real screenshots, `docs/screenshots/*.jpg`, `LICENSE` (MIT, "Constella / Stellar Commons contributors"). | Real |

### Learn — lesson details (from the shipped build)

- **Lesson 1 — Your first Stellar payment (4 steps):** generate keypair (local) → fund with Friendbot → send 10 XLM to a second auto-funded account → verify on the explorer.
- **Lesson 2 — Issue your own Stellar asset (5 steps):** create issuer + distributor → fund both with Friendbot → `changeTrust` trustline for `PLAY` → issue 1,000 `PLAY` → read balance from Horizon (`1000.0000000 PLAY`).
- **Lesson 3 — Pay with a memo (4 steps):** create sender + recipient → fund both → send a payment with your amount and text memo → read the memo back from Horizon (`memo_type: text`). Amount: positive, up to 7 decimals, max 12 chars. Memo: non-empty, max 28 UTF-8 bytes. Inputs are validated before any network call (`src/lesson/validate.js`).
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

`git log --oneline` — **9 commits** on `main` at the time of writing (HEAD = `fd63c7f`, `origin/main` = `fd63c7f`):

| Commit | Date (UTC) | Subject |
|---|---|---|
| `fd63c7f` | 2026-12-29 16:50:17 | Rename tests to .test.js for audit discovery; add constella core + flow tests (114 tests, 8 files) and CI test workflow |
| `b67b5a9` | 2026-12-29 13:45:39 | Add Marketplace tab with six free sibling listings; rename tour/docs to Constella / Stellar Commons; recaptured screenshots; 83 tests |
| `eed9e84` | 2026-12-29 12:10:13 | Judge-#3 fixes (J1-J9): honest local-vs-live copy, runner run-token guard, self-declared handle wording, shared clipboard failure state, a11y, 20 behaviour tests (74/74), docs + real-screenshot tour refresh |
| `5f922be` | 2026-12-29 11:51:35 | Docs: clarify human-only DoraHacks steps and note observed page deadline |
| `d06a401` | 2026-12-29 11:49:51 | Docs: live final-build evidence row, H1-H11 status, audit and session log |
| `672b2d8` | 2026-12-29 11:44:56 | H1-H9 hardening: StrKey checksum validation, 3 real-testnet lessons, expanded Showcase/Opportunities, real-screenshot tour, rewritten docs |
| `6e1be87` | 2026-12-29 11:11:51 | Add GitHub Pages deploy workflow, relative base, npm test script; trackers: push done (P1.T11) |
| `7bcbcb4` | 2026-12-29 11:10:14 | Phase 1 MVP: real-testnet lesson engine, verified handles demo, showcase, opportunities, docs, tests, README (P1.T02-T10, T13) |
| `f7cf603` | 2026-12-29 03:15:14 | Scaffold: Vite+React shell, theme, project memory, stubs (P1.T01) |

### Working tree at the time of writing (untracked — waiting on the lead's final commit)

`git status --short` at 2026-12-29 17:31 UTC, HEAD `fd63c7f`:

```text
 M README.md
 M docs/FEATURE-GUIDE.md
 M project-memory/AUDIT.md
 M project-memory/BACKLOG.md
 M project-memory/CHECKLIST.md
 M project-memory/HUMAN-TASKS.md
 M project-memory/PROGRESS.md
 M project-memory/ROADMAP.md
 M project-memory/SESSION_LOG.md
 M project-memory/STATUS.json
?? DONE.md
?? SUBMISSION.md
?? demo-video.mp4
?? docs/demo/
?? docs/screenshots/live-verify-handles.png
?? docs/screenshots/live-verify-home.png
?? docs/screenshots/live-verify-learn.png
?? docs/screenshots/live-verify-marketplace.png
?? project-memory/QUEUE.md
?? project-memory/STATE.json
?? public/
```

- **Committed and pushed in `fd63c7f`:** the 6 test files renamed `tests/*.test.mjs` → `tests/*.test.js`; 2 new test files (`tests/constella.test.js` 15 tests, `tests/constella-flows.test.js` 16 tests); CI workflow `.github/workflows/test.yml`; `.gitignore` (+`.demo-video-work/`); `docs/FEATURE-GUIDE.md` (`.test.mjs` → `.test.js` mentions). **CI ran on GitHub for `fd63c7f`: Tests run 52568021587 completed / success (created 16:50:39Z, updated 16:51:15Z)** — it ran `npm ci`, `npm test`, `npm run build`.
- **Uncommitted / untracked at 17:31 UTC (not committed, not pushed — lead's final commit pending):** `DONE.md`, `SUBMISSION.md`, `demo-video.mp4`, `public/demo-video.mp4` (copy, 6,565,602 bytes), `docs/demo/storyboard.json` + `docs/demo/poster.jpg` (207,587 bytes), the four `docs/screenshots/live-verify-*.png` live-site screenshots from the lead's browser pass, the refreshed `project-memory/` files written alongside this document (`QUEUE.md`, `STATE.json`, `CHECKLIST`, `PROGRESS`, `STATUS.json`, `ROADMAP`, `AUDIT`, `SESSION_LOG`, `HUMAN-TASKS`, `BACKLOG`), and the lead's working-tree edits to `README.md` + `docs/FEATURE-GUIDE.md`.
- **README / FEATURE-GUIDE working-tree edits (seen 17:30 UTC):** test counts updated to **114 tests in 8 files**, new **Demo video** section linking `demo-video.mp4` and `https://glorybuilds.github.io/stellar-playbook/demo-video.mp4`, links to `DONE.md` and `SUBMISSION.md`, CI note. At commit `fd63c7f` both files still say "83 tests in 6 files" and call the video not built. **The Pages-hosted video URL (`…/demo-video.mp4`) returned HTTP 404 at 17:30 UTC** because `public/` is not committed/pushed yet; it works only after the lead commits `public/` and Pages redeploys.
- `docs/demo/README.md` appeared at 17:47 UTC (13,789 bytes, untracked): provenance, exact recording command, ffprobe output, 19-scene list, frames checked, and the real testnet hashes shown in the video (`4fceb767…`, `499c3296…`), both re-confirmed on Horizon by the evidence worker at 17:49 UTC.

---

## 3. Live deployment

| Item | Value |
|---|---|
| URL | <https://glorybuilds.github.io/stellar-playbook/> |
| Host | GitHub Pages, built from `main` by `.github/workflows/pages.yml` |
| Pages workflow run (current) | **52568021498** — completed / **success**, commit `fd63c7f`, created `2026-12-29T16:50:39Z`, finished `16:51:21Z` — <https://github.com/glorybuilds/stellar-playbook/actions/runs/52568021498> |
| Pages workflow run (Marketplace + rename build) | **52533840044** — completed / **success**, commit `b67b5a9`, created `2026-12-29T13:45:59Z` — <https://github.com/glorybuilds/stellar-playbook/actions/runs/52533840044> |
| Bundle served | `assets/index-BFZkLT1z.js` (199.36 kB / 65.05 kB gzip) + `assets/index-C_7dRMV1.css` (4.97 kB, lazy chunks on demand). Same file names before and after `fd63c7f` because no `src/` file changed between `b67b5a9` and `fd63c7f` (only tests, CI workflow, `.gitignore` and guide text), so the content-hashed bundle is identical |
| Live HTTP check (this document, 16:45 UTC; repeated 16:57 UTC) | `index.html` → 200; `assets/index-BFZkLT1z.js` → 200 (199,465 bytes); `assets/index-C_7dRMV1.css` → 200 (4,972 bytes) |
| Live `index.html` (fetched 16:58 UTC) | `<title>Constella / Stellar Commons - Learn Stellar by building</title>`, `<script type="module" src="./assets/index-BFZkLT1z.js">`, `<link rel="stylesheet" href="./assets/index-C_7dRMV1.css">`, inline SVG favicon |
| Live browser verification (lead, in-app browser) | 5 tabs present; **Marketplace** shows **6 cards**, each with **What it is / How it was built / How to integrate / Where to reach out / Honest status**, all **Free**; zero console errors reported |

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

- **114 / 114 passing in 8 files** in the working tree (6 renamed files = 83 tests + 2 new files = 31 tests). The same tests are committed in `fd63c7f`, where the GitHub Actions **Tests** workflow run **52568021587** completed / **success** (created 16:50:39Z, updated 16:51:15Z).
- `README.md` and `docs/FEATURE-GUIDE.md` at `fd63c7f` still state 83 tests in 6 files — their test-count sync is pending the lead (the guide's `.test.mjs` → `.test.js` mentions were updated in `fd63c7f`).
- Earlier milestones: 74/74 in 5 files (commit `eed9e84`), 54/54 in 3 files (before judge #3).
- A second fresh run was made right before this document was finalized (see the final report / `project-memory/STATE.json` for its timestamp and summary).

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
- Rows 1–3 and 5–7 are the rows of the README evidence table (which at `b67b5a9` / `fd63c7f` contains 20 full 64-hex hash occurrences covering 12 distinct hashes: the 10 above plus the Friendbot hashes in rows 1 and 4). Row 4's two Lesson 3 funding hashes (`b6cf2678…`, `83e6d8c5…`) were supplied by the lead from the same 12:23 UTC run and are listed here in full; they are not in the README table. Row 8's two hashes and the tx hash shown in the video are documented in `docs/demo/README.md` and were re-checked on Horizon by the evidence worker at 17:49 UTC. That is **16 distinct full hashes** in this document, all taken from the README, the lead's verified records, or `docs/demo/README.md` — none invented.
- A judge's automated probe during blind judging funded the `stella` demo seed address with testnet XLM. The seed secret key was discarded at generation, so nobody can sign for it and the funds are unrecoverable — the UI and README say so. That probe is not our evidence and is not listed as a hash here.
- The transactions shown in `docs/tour/onboarding.html` screenshots are the 12:23 UTC run: Lesson 1 payment `0e820432…d01f51e60` (ledger 6504660) and Lesson 3 memo `5f1713df…52cb72d5c` (ledger 6504670).
- Scripts can be re-run with `node scripts/<name>.mjs` (Node 18+); they overwrite their own log in `scripts/evidence*.txt`.

---

## 7. How to run

Requirements: **Node 18+**, a modern browser. No API keys, no database, no server code.

```bash
npm install
npm run dev      # Vite dev server, default http://localhost:5173
npm test         # vitest suite — 114 tests in 8 files at HEAD fd63c7f / in the working tree (was 83 in 6 at b67b5a9)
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
| README | [`README.md`](README.md) | Live + source links, real-vs-demo section, evidence table, repo map. At commit `fd63c7f`: 83 tests in 6 files, video "not built". **Working tree (uncommitted, seen 17:30 UTC):** 114 tests in 8 files, Demo video section (`demo-video.mp4` + Pages-hosted URL), links to `DONE.md`/`SUBMISSION.md`, CI note |
| Feature guide | [`docs/FEATURE-GUIDE.md`](docs/FEATURE-GUIDE.md) | Written from the shipped build: 5 tabs + Home, 3 lessons with inputs/limits, Showcase 8, Marketplace 6, Opportunities 8, Verified Handles 4 modes + honest limits, run instructions, known limits table, guided-tour section (9 slides, 32 callouts). `.test.js` mentions updated in `fd63c7f`; working tree (uncommitted) updates counts to 114 tests in 8 files |
| Guided tour | [`docs/tour/onboarding.html`](docs/tour/onboarding.html) | Single self-contained file, **1,287,162 bytes**; **9 slides** (`<section class="step">` × 9), **32 numbered callouts**, **9 embedded data-URI screenshots**; **0** external `src`/`href` URLs; no `fetch`, `localStorage`, `XMLHttpRequest` or `<form>` (re-counted 16:45 UTC); opens by double-click; ←/→/Home/End/buttons/dots |
| Screenshots | [`docs/screenshots/`](docs/screenshots/) | `home.jpg`, `lesson1-payment.jpg`, `lesson3-memo.jpg` (batch 2, recaptured from the production build ~12:23 UTC after the rename/Marketplace); plus untracked `live-verify-{home,learn,marketplace,handles}.png` captured from the live site by the lead |
| License | [`LICENSE`](LICENSE) | MIT, "Copyright (c) 2026 Constella / Stellar Commons contributors" |
| Submission text | [`SUBMISSION.md`](SUBMISSION.md) | DoraHacks BUIDL submission copy, evidence table, and submitted/remaining checklist |
| Completion snapshot | [`project-memory/STATE.json`](project-memory/STATE.json) | Machine-readable state: commit, live URL, Pages run, tests, video, submission, done, pending |

### Demo video

[`demo-video.mp4`](demo-video.mp4) exists in the repository root (**untracked at 16:57 UTC** — not committed/pushed yet):

| Property | Value | Source |
|---|---|---|
| Format | MP4, H.264 video 1920×1080 + AAC audio, duration **163.21 s** | `ffprobe` on the file (evidence worker, 16:49 UTC) |
| Size | 6,565,602 bytes (6.6 MB) | file on disk |
| Recording | Real, unedited screenshots of the live site captured in a headless Chrome session on 2026-12-29 17:36–17:48 local time (16:36–16:48 UTC); 30 fps, 19 scenes (intro + 17 steps + outro), all 19 narrated with Windows SAPI voice "Zira"; storyboard at [`docs/demo/storyboard.json`](docs/demo/storyboard.json) (4,997 bytes) | recording worker, reported via lead; verified in [`docs/demo/README.md`](docs/demo/README.md) (13,789 bytes, present at 17:47 UTC); evidence worker's ffprobe matches |
| Frame verification / tx hash shown in the video | **Verified by the video worker** in [`docs/demo/README.md`](docs/demo/README.md): frame 14 of 19 shows Lesson 1 step 3 — payment tx `4fceb76735b9799193d3577b6d7d03c9bf8708a794525e70a4b7799669a8a427`, ledger **6507729**, settled `2026-12-29T16:38:26Z`, 10 XLM; Friendbot tx `499c3296c1578713e395031f237b2bb0b0d4d626ff90219620b73ffec698d0b7`, ledger **6507724**, `2026-12-29T16:38:01Z`. **Evidence worker independently re-confirmed both on Horizon testnet at 17:49 UTC (`successful: true`, matching ledgers/timestamps).** All 17 steps logged `okay`, all 19 scenes `voice=yes`; no error state in inspected frames | `docs/demo/README.md`, Horizon API |
| Poster | `docs/demo/poster.jpg` (207,587 bytes, 1920×1080 JPEG, frame 14 of 19 = Lesson 1 payment result; untracked at 17:50 UTC) | file on disk; `docs/demo/README.md` |
| Pages-hosted copy | `public/demo-video.mp4` in the working tree (6,565,602 bytes, byte-identical to `demo-video.mp4` per worker: SHA-256 `36E2138E825D9B17D490086741FDB54E83A114EB514EA726D76EA8A50ABDD9D6`); the lead's uncommitted README links `https://glorybuilds.github.io/stellar-playbook/demo-video.mp4` — **HTTP 404 when checked 17:30 UTC** (works only after commit + push + Pages redeploy; `dist/` predates the copy, so it also needs the CI/lead rebuild that the Pages workflow runs on push) | HTTP HEAD check, evidence worker; `docs/demo/README.md` |
| External public video URL (YouTube etc.) | **PENDING** — no external video-host upload exists; not invented here. If DoraHacks requires a link, either commit `public/demo-video.mp4` and wait for the Pages URL to return 200, or upload the file and record the real URL | PENDING |

---

## 9. DoraHacks submission status

- **PENDING — not yet submitted at 16:57 UTC.** No `docs/submission/` directory or `docs/submission/dorahacks-submission.json` exists yet (checked 16:57 UTC), so there is **no submission URL, no BUIDL ID and no confirmation** to report. Registration on DoraHacks is done (per lead); the BUIDL is being submitted by the agent through the signed-in browser.
- The ready-to-paste submission text, links, tags and checklist are in [`SUBMISSION.md`](SUBMISSION.md). Once the submission confirms, record the URL/BUIDL ID there, in `project-memory/STATE.json` (`submission`) and mark P1.T12 DONE in `project-memory/CHECKLIST.md` with that evidence.

---

## 10. Honest remaining gaps (Phase 2/3 — NOT shipped)

These are **not** in the build and are not claimed anywhere in the UI, README or this document:

- **No deployed smart contract of our own and no Soroban contract lesson.** (The Showcase links to Stellar's Soroban docs and example contracts; we wrote no contract.)
- **No full Build-on-Stellar section**: project pages (public/private), issue boards, bounties, applications, guides are not built.
- **No community-taught classes or events.**
- **No groups, DMs, chat or payments between users.**
- **No accounts or sign-in**, no backend/database, nothing syncs across devices or browsers.
- **Verified Handles is a demo only**: `localStorage` registry, self-declared mappings, **no wallet signature / ownership proof**, no real SEP-2 federation server, no `stellar.toml`, no on-chain registry, one-time tags do not actually expire server-side. Demo seed keys are sample data whose secrets were discarded (never send funds to them).
- **No editable in-browser code**: "Show me the code" panels are read-only; only Lesson 3 has editable amount/memo inputs.
- **Marketplace is static and free**: no paid listings, checkout, payments, escrow, accounts, search or submission form; external sibling projects are curated by hand and **not audited by us**; their links can change after 2026-12-29.
- **Showcase and Opportunities are static link lists** verified 2026-12-29; no live data fetching and no deadline tracking.
- **No builder ranking, campaigns, Telegram mini-app, paste-guard extension or wallet integrations.**
- **Demo video is recorded and verified but untracked and has no live URL yet**: `docs/demo/README.md` documents the real hashes (confirmed on Horizon), but `public/demo-video.mp4` is not committed/pushed, so the Pages-hosted URL the lead added to the README returned **HTTP 404 at 17:30 UTC** (and `dist/` predates the copy, so a fresh build is needed on push); no external video-host upload exists either.
- **Uncommitted at 17:50 UTC** (not committed/pushed): `DONE.md`, `SUBMISSION.md`, `demo-video.mp4`, `public/demo-video.mp4`, `docs/demo/` (`README.md`, `storyboard.json`, `poster.jpg`), the four `docs/screenshots/live-verify-*.png` screenshots, the refreshed `project-memory/` files, and the lead's `README.md` / `docs/FEATURE-GUIDE.md` updates (114/8 counts, Demo video section). They go into the repo only with the lead's final commit.
- **At commit `fd63c7f`** (what the live site serves), `README.md` and `docs/FEATURE-GUIDE.md` still said 83 tests in 6 files and listed the video as not built; the working-tree sync to 114/8 is uncommitted at 17:50 UTC.

---

*Evidence worker document, written 2026-12-29 16:50–17:52 UTC from real repo state, fresh `npx vitest run` output, live HTTP, Horizon testnet and GitHub Actions API checks, `git log`, `docs/demo/README.md`, and the lead's verified run records. Where something could not be verified, it is marked PENDING or "not verified" rather than guessed.*
