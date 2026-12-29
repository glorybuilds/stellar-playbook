# DoraHacks Submission — Constella / Stellar Commons

> **STATUS: PENDING — NOT YET SUBMITTED (as of 2026-12-29 18:12 UTC).**
> Registration for *Stellar Hacks: Full Orbit* is done (per lead). The BUIDL submission is being entered by the agent through the signed-in browser. No submission URL, BUIDL ID or confirmation exists yet; `docs/submission/dorahacks-submission.json` does not exist yet (checked 18:12 UTC). When the submission confirms, record the real URL/ID in the box below, in `project-memory/STATE.json` (`submission`), and mark P1.T12 DONE in `project-memory/CHECKLIST.md`.
>
> - **Submission URL (BUIDL page):** PENDING
> - **Submitted at (UTC):** PENDING
> - **Confirmation screenshot / JSON:** PENDING (`docs/submission/`)

Hackathon: **Stellar Hacks: Full Orbit** on DoraHacks — <https://dorahacks.io/hackathon/stellar-hacks-full-orbit/detail>. Deadline 2026-12-29 **20:00 UTC** (the DoraHacks page showed an extension to 2027-01-01 17:00 UTC when checked at 11:30 UTC on 2026-12-29; we do not rely on it).

---

## 1. Form fields (ready to paste)

| Field | Value |
|---|---|
| **Project title** | `Constella / Stellar Commons` |
| **Tagline (one line)** | Learn Stellar by doing — real testnet transactions in your browser, a free Marketplace of six sibling builds, and an honest demo of address-spoofing checks with handles. |
| **GitHub / repo** | <https://github.com/glorybuilds/stellar-playbook> |
| **Live demo** | <https://glorybuilds.github.io/stellar-playbook/> |
| **Video** | `demo-video.mp4` at repo root (MP4, H.264 1920×1080 + AAC, 163.2 s, 6,565,602 bytes, recorded from the live site in headless Chrome on 2026-12-29 16:36–16:48 UTC, 19 narrated scenes; untracked at 18:12 UTC; provenance + frame verification in [`docs/demo/README.md`](docs/demo/README.md); poster `docs/demo/poster.jpg`). A copy `public/demo-video.mp4` is in the working tree; the Pages URL <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4> is linked by the lead's uncommitted README but returned **HTTP 404 at 17:30 UTC** — it works only after commit + push + Pages redeploy (the Pages workflow rebuilds, which copies `public/` into `dist/`). **External public video URL: PENDING** (no YouTube/other upload exists). If the form requires a URL right now, use nothing that does not return 200: either wait for the Pages URL after the push or upload the file and paste the real link; do not invent one. |
| **Guided tour (offline)** | `docs/tour/onboarding.html` in the repo — single self-contained file, 9 slides, 32 callouts, real screenshots; double-click to open. |
| **Feature guide** | `docs/FEATURE-GUIDE.md` in the repo. |
| **Completion evidence** | `DONE.md` in the repo. |
| **License** | MIT (`LICENSE`, "Constella / Stellar Commons contributors") |
| **Built with** | React, Vite, `@stellar/stellar-sdk` (JavaScript), Vitest; `localStorage` only — no backend, no database, no API keys |
| **Network** | Stellar **testnet** only (Friendbot + Horizon testnet). Testnet XLM has no value. |
| **Tags** | `stellar`, `testnet`, `react`, `vite`, `education`, `developer-tools`, `marketplace`, `federation-sep2`, `hackathon` |

### Short description (one paragraph)

Constella / Stellar Commons is one platform for building on Stellar. Phase 1 ships **Stellar Playbook** (the Learn section): three interactive lessons — your first Stellar payment, issuing your own asset, and paying with a memo — where every step explains the core code and then runs real work: keys generated locally in your browser, and funding, payments, trustlines, issuance and Horizon read-backs on Stellar's public testnet, with explorer links you can verify yourself. Around it sit a Showcase of 8 real Stellar projects with copyable snippets, a free Marketplace of 6 sibling hackathon builds (what each one is, how it was built, how to integrate it, where to reach out, and an honest status note), an Opportunities board of 8 verified grants, programmes and learning routes, and Verified Handles — a client-side, SEP-2-shaped demo registry with full StrKey checksum validation and a plain-language "self-declared, no wallet signature checked yet" disclaimer. Frontend-only: no backend, no database, no API keys.

### Longer description (if a multi-paragraph box is needed)

**What it is.** Constella / Stellar Commons is one platform whose purpose is to promote building on Stellar. This submission is the Phase 1 MVP, a frontend-only React + Vite app using the official `@stellar/stellar-sdk`. "Stellar Playbook" is the Learn section inside it. The app has five tabs plus a home screen (reachable any time via the brand button):

1. **Learn — Stellar Playbook.** Three data-driven lessons run by one shared runner:
   - *Lesson 1 — Your first Stellar payment (4 steps):* keypair → Friendbot funding → 10 XLM payment → explorer check.
   - *Lesson 2 — Issue your own Stellar asset (5 steps):* issuer + distributor → Friendbot ×2 → `changeTrust` trustline for PLAY → issue 1,000 PLAY → read the balance from Horizon.
   - *Lesson 3 — Pay with a memo (4 steps):* sender + recipient → funding → payment with your own amount and text memo (validated: positive, up to 7 decimals; memo max 28 UTF-8 bytes) → memo read back from Horizon.
   Every step has **Show me the code** (the core code it runs, read-only), honest step labels (local key generation vs live testnet transaction vs network read), real error messages, and a real testnet transaction hash. Re-running a step invalidates every later step, and a run-token guard discards stale in-flight results so an old keypair can never be paired with a fresh hash. Lesson completion is saved in this browser's `localStorage` (completion marks only — never keys).
2. **Showcase.** 8 real Stellar projects, tools, docs and contract examples with copyable snippets; links checked on 2026-12-29.
3. **Marketplace.** Six free listings from sibling Stellar Hacks: Full Orbit builds — TrustLayer, Guardrail, PayPerPage, Telegram Stellar Pay (OrbitPay), Proof of Impact and Proofgate — each with What it is, How it was built, How to integrate, Where to reach out, an **Honest status** block, a copyable quick-start command and links to the real repository/issues. Free listings, no accounts, no payments, no paid placement; not an audit or endorsement.
4. **Verified Handles (demo).** A client-side, SEP-2-shaped registry: register a handle for a Stellar address, resolve `name*demo.stellarplaybook.dev`, reverse-verify an address before sending (real StrKey CRC16 checksum validation rejects typo'd or swapped addresses), and generate a one-time tag. Everything runs in the browser's `localStorage`; registrations are self-declared and **no wallet signature is checked yet** — the UI says so plainly, and the reverse-lookup result explicitly says ownership is not proven.
5. **Opportunities.** 8 hand-verified Stellar grants, funding, docs, quests, hackathon and community links (deduplicated against Showcase, curl-checked 2026-12-29).

**What is real vs. demo.** Real: the three lessons' keygen + live testnet calls and Horizon reads; StrKey checksum validation; Showcase / Marketplace / Opportunities links (verified 2026-12-29); copy buttons with an honest "Copy failed" state when the clipboard is blocked. Demo, labelled as such in the UI: the Verified Handles registry (localStorage, self-declared, not on-chain, not server-backed) and the one-time tag (a random local tag; server-side single-use expiry is Phase 2).

**Not built yet (Phase 2/3, not claimed):** accounts/sign-in, backend, real SEP-2 federation server with `stellar.toml` and wallet ownership proof, DMs/groups, the full Build-on-Stellar workspace (projects, issues, bounties), community-taught classes and events, editable in-browser code, a Soroban contract lesson or our own deployed contract, paid/escrowed marketplace listings.

### Testnet evidence (real hashes, testnet only — verify at `https://testnet.steexp.com/tx/<hash>`)

| What | Transaction hash | Ledger / result |
|---|---|---|
| Lesson 1 payment (local prod build, 12:23 UTC; shown in tour screenshots) | [`0e8204328ed2510c59bcd26a9833a8c9010fcb53ab32fc7f0bc6811d01f51e60`](https://testnet.steexp.com/tx/0e8204328ed2510c59bcd26a9833a8c9010fcb53ab32fc7f0bc6811d01f51e60) | Ledger 6504660; recipient `GAVWMEQH2C4ZMGE3X3NAKFULRYNEMGGORVSBXXZFN7DVGCHT7TCNSD5M` |
| Lesson 3 funding txs (same run) | `b6cf26789619495add227e57c7ac64378f437fa161907f2898a9249bfa5aa2ec`, `83e6d8c5d81b9b693f01255268903635113b7f880a14fb9b3c41bf28ba0964ae` | Friendbot funding x2 |
| Lesson 3 memo payment (same run; shown in tour screenshots) | [`5f1713df20cec47c301b74a8e83a83f36bc2fe370119670a406d1f252cb72d5c`](https://testnet.steexp.com/tx/5f1713df20cec47c301b74a8e83a83f36bc2fe370119670a406d1f252cb72d5c) | Ledger 6504670; 42 XLM; memo `invoice-2026-42`; type `text`; settled `2026-12-29T12:23:31Z`; read-back confirmed on Horizon |
| Lesson 3 on the live site, build `672b2d8` (11:47 UTC) | [`81365d1b1f7c8fd983f9d058e24d88c6561d62b27a8b22b37b4dd47b7a4c0853`](https://testnet.steexp.com/tx/81365d1b1f7c8fd983f9d058e24d88c6561d62b27a8b22b37b4dd47b7a4c0853) | Ledger 6504238; 12.5 XLM; memo `live-final-42`; Horizon `successful: true`, `memo_type: text` |
| Lesson 1 live-site payment (~11:18 UTC) | [`25a3f0adb723a7f669a82432604d145865ff8c2a551a3597c78c787a4bab2083`](https://testnet.steexp.com/tx/25a3f0adb723a7f669a82432604d145865ff8c2a551a3597c78c787a4bab2083) | Ledger 6503897 |
| Lesson 2 trustline | [`0d37651e43cf4bd4bcab2096e89682f29c20222b4f884c695bb9c184097686e3`](https://testnet.steexp.com/tx/0d37651e43cf4bd4bcab2096e89682f29c20222b4f884c695bb9c184097686e3) | Ledger 6503955 (`PLAY`, `scripts/lesson2-smoke.mjs`) |
| Lesson 2 issuance | [`9d9ff0fc16c367e137e27540ba45d3f56c3fe3e635ce741153c83e7279ca4e2d`](https://testnet.steexp.com/tx/9d9ff0fc16c367e137e27540ba45d3f56c3fe3e635ce741153c83e7279ca4e2d) | Ledger 6503956; Horizon balance `1000.0000000 PLAY` |
| Lesson 3 smoke script | [`9d801bd2e81460ad08d7eeddf653a2fd30a4d3bb5b174a2727deb8cac129aa11`](https://testnet.steexp.com/tx/9d801bd2e81460ad08d7eeddf653a2fd30a4d3bb5b174a2727deb8cac129aa11) | Ledger 6503989; 25 XLM; memo `invoice-2026-001`; `memo_type: text` |
| Lesson 1 smoke script | [`315bf2ce98fc573c528bb8fdd935035242ebef6c593bbda0ce36aad27bdf8312`](https://testnet.steexp.com/tx/315bf2ce98fc573c528bb8fdd935035242ebef6c593bbda0ce36aad27bdf8312) | Ledger 6499327; `successful: true` |
| Demo video recording — Lesson 1 payment on the live site (16:38 UTC; shown in `demo-video.mp4` + poster) | [`4fceb76735b9799193d3577b6d7d03c9bf8708a794525e70a4b7799669a8a427`](https://testnet.steexp.com/tx/4fceb76735b9799193d3577b6d7d03c9bf8708a794525e70a4b7799669a8a427); Friendbot funding: `499c3296c1578713e395031f237b2bb0b0d4d626ff90219620b73ffec698d0b7` | Payment ledger 6507729, settled `2026-12-29T16:38:26Z`, 10 XLM, source `GAVIIQRLXUJG3ZGCQHVT5CXFGOUKDZKFGVW36KWMT6ZCAS6YYPNEIVVZ`; Friendbot ledger 6507724 (`16:38:01Z`). Documented in `docs/demo/README.md`; both re-confirmed on Horizon testnet by the evidence worker at 17:49 UTC (`successful: true`) |

The full table (including Friendbot funding hashes) is in [`DONE.md`](DONE.md) and [`README.md`](README.md). A judge's automated probe also funded the demo seed address `stella` with testnet XLM; that seed's secret key was discarded, so it is not an account anyone controls and that probe is not our evidence.

### Team / contact notes (nothing invented)

- Repository owner and submitter GitHub account: **@glorybuilds** (the single active vault identity used for the push on 2026-12-29).
- Team member names, email addresses, country/timezone and social handles are **not recorded in this repository** — enter them in the DoraHacks form only if the account owner supplies real values; do not invent contact details.
- Contact route for the project: GitHub issues at <https://github.com/glorybuilds/stellar-playbook/issues>.

---

## 2. Submission checklist

| Step | Status | Evidence |
|---|---|---|
| DoraHacks account registered for *Stellar Hacks: Full Orbit* | DONE (per lead; registration completed before 16:50 UTC) | reported by lead; not independently re-checked by the evidence worker |
| Submission copy prepared (title, links, descriptions, tags, evidence, checklist) | DONE | this file (`SUBMISSION.md`) |
| Repo public, MIT, `main` at `fd63c7f` (= `origin/main`) | DONE | <https://github.com/glorybuilds/stellar-playbook> |
| Tests renamed to `.test.js`, 2 new test files, CI workflow committed (`fd63c7f`) | DONE | `npx vitest run`: 114/114 pass in 8 files (16:47 UTC); GitHub Actions **Tests** run 52568021587 completed/success on `fd63c7f` — <https://github.com/glorybuilds/stellar-playbook/actions/runs/52568021587> |
| Live site serving `fd63c7f` (Pages run 52568021498 completed/success, 16:50:39–16:51:21 UTC) | DONE | <https://glorybuilds.github.io/stellar-playbook/> — live `index.html` 200, `assets/index-BFZkLT1z.js` 200, `assets/index-C_7dRMV1.css` 200 (checked 16:58 UTC; bundle unchanged because no `src/` file changed since `b67b5a9`) |
| Demo video recorded | DONE | `demo-video.mp4` in repo root, 1920×1080 H.264+AAC, 163.2 s, 6,565,602 bytes (untracked at 18:12 UTC); poster `docs/demo/poster.jpg` (207,587 bytes); `public/demo-video.mp4` byte-identical copy |
| Demo video frame verification + tx hash | DONE | [`docs/demo/README.md`](docs/demo/README.md) (present 17:47 UTC): 19 scenes / 17 steps, ffprobe output, frames checked, real hashes shown (payment `4fceb767…9a8a427` ledger 6507729; Friendbot `499c3296…698d0b7` ledger 6507724), no error frames. Evidence worker re-confirmed both on Horizon testnet 17:49 UTC: `successful: true`, matching ledgers/timestamps |
| Demo video reachable at a public URL | **PENDING** | No external upload. `public/demo-video.mp4` is in the working tree; Pages URL `…/demo-video.mp4` → HTTP 404 at 17:30 UTC (not pushed; needs commit + rebuild + Pages redeploy) |
| Final evidence batch committed and pushed (`DONE.md`, `SUBMISSION.md`, `STATE.json`, `QUEUE.md`, refreshed `project-memory/`, `demo-video.mp4`, `public/demo-video.mp4`, `docs/demo/` incl. README, live-verify screenshots, README/FEATURE-GUIDE sync to 114/8 + Demo video section) | **PENDING** — lead | working tree at 18:12 UTC: untracked files above + ` M README.md`, ` M docs/FEATURE-GUIDE.md`, ` M project-memory/*`; at commit `fd63c7f` README/guide still say 83 tests in 6 files and list the video as not built |
| BUIDL submitted on DoraHacks (form filled, saved) | **PENDING** — in progress by agent (signed-in browser) | no `docs/submission/dorahacks-submission.json` yet (checked 18:12 UTC) |
| Submission confirmation URL / BUIDL ID recorded | **PENDING** | record here + `project-memory/STATE.json` + `CHECKLIST.md` P1.T12 → DONE |
| Confirmation screenshot saved under `docs/submission/` | **PENDING** | — |

**Do not mark P1.T12 DONE until the DoraHacks BUIDL page itself shows the project as submitted and the URL/BUIDL ID is recorded here.**
