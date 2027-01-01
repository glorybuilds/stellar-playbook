# Constella / Stellar Commons

**Build on Stellar. Learn it. Build it. Share it. Sell it.**

**Live demo (Section 1 MVP):** <https://glorybuilds.github.io/stellar-playbook/> - **Source:** <https://github.com/glorybuilds/stellar-playbook>

**Demo video:** [`demo-video.mp4`](demo-video.mp4) (also hosted at <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4>) - **Evidence pack:** [`docs/EVIDENCE.md`](docs/EVIDENCE.md) - **Feature guide:** [`docs/FEATURE-GUIDE.md`](docs/FEATURE-GUIDE.md) - **Guided tour:** [`docs/tour/onboarding.html`](docs/tour/onboarding.html) - **Completion record:** [`DONE.md`](DONE.md) - **Submission record:** [`SUBMISSION.md`](SUBMISSION.md)

**Constella / Stellar Commons** is one platform whose purpose is to promote building on Stellar. This repository holds the Phase-1 MVP: **Stellar Playbook**, the learning section - an interactive Stellar class where every step explains the code, then generates keys locally or makes a real call to Stellar's testnet. Five lessons - your first payment, issuing your own asset, paying with a memo, deploying + calling a real **Soroban Stellar Asset Contract** (SAC), and issuing a completion certificate with our own Rust **Soroban contract** - run real transactions, contract calls and network reads with one click and give you explorer links you can verify yourself. Around them sit a Showcase of real Stellar ecosystem tools, docs and example contracts with copyable snippets (plus our own Soroban contract proofs: a built-in SAC and three custom Rust contracts compiled to WASM), a free hand-curated static Marketplace of six other Stellar Hacks: Full Orbit builds (five by eleven-smg, the same team as this project, and one by Soro-merge; each says what it is, how it was built, how to integrate it and where to reach out, plus an honest status note), an Opportunities board of live grants and programs (the Grow section), and **Handles (demo)**: a client-side, SEP-2-shaped demo of a payment-handle and address-spoofing check with a read-only lookup against our on-chain handle registry on testnet.

<p>
  <img src="docs/screenshots/home.jpg" alt="Constella / Stellar Commons home page" width="49%">
  <img src="docs/screenshots/lesson1-payment.jpg" alt="Lesson 1 step 3 — a real 10 XLM testnet payment" width="49%">
</p>

More screenshots (the 2026-12-29 production build plus live captures from 2027-01-01 in `docs/screenshots/live-2027-01-01-*.jpg`) are in [`docs/screenshots/`](docs/screenshots/) and in the 15-step guided tour (Lesson 4, Lesson 5, the custom Rust contracts and the on-chain handle lookup included): open [`docs/tour/onboarding.html`](docs/tour/onboarding.html) by double-clicking it, or use the Home link (`/onboarding.html`). The recorded demo video is described under [Demo video](#demo-video).

The full platform scope - Stellar Playbook (Learn), Build on Stellar, Marketplace, Handles, Opportunities, plus proposed sections - is in [`project-memory/VISION.md`](project-memory/VISION.md) and the roadmap below. This README, the feature guide and the evidence pack are self-contained; nothing links to a private local file.

## Quick start

Works in PowerShell 5.1, PowerShell 7 and POSIX shells (one command per line - no `&&`, which PowerShell 5.1 rejects):

```powershell
npm install
npm run dev      # open the URL Vite prints (default http://localhost:5173)
npm test         # vitest suite — see docs/EVIDENCE.md §3 for the current count and what each file covers
npm run build    # production bundle in dist/
npm run preview  # serve the production build locally
```

Requirements: **Node 18+**, no API keys, no database. The app runs entirely in your browser and talks to Stellar's public testnet directly (Friendbot for funding, Horizon testnet for queries and transaction submission, Soroban testnet RPC for the Soroban lessons and the read-only handle-registry lookup). Nothing to sign up for, nothing to configure. A Rust toolchain (`wasm32v1-none` target) is only needed to rebuild or test the contracts in `contracts/`.

To re-run the real on-chain proofs outside the browser (no secrets stored or printed):

```powershell
node scripts/soroban-sac-smoke.mjs   # deploy a SAC + invoke mint() + read it back (writes scripts/evidence-soroban.*)
node scripts/lesson2-smoke.mjs       # classic asset: trustline + issuance
node scripts/lesson3-smoke.mjs       # memo payment + Horizon read-back

# Our own Rust/Soroban contracts (Lesson 5 + handle registry + bounty escrow):
cargo build --manifest-path contracts/Cargo.toml --release --target wasm32v1-none
node scripts/test-contracts.mjs
bun scripts/soroban-commons-proof.mjs   # 3 deploys + 8 calls, 14/14 confirmed on Soroban RPC
node scripts/apply-commons-evidence.mjs # copy the fresh evidence into src/pages/evidence.js
```

Run `soroban-commons-proof.mjs` with **Bun**, not Node: Node v24.18.0 silently exits with code -1 after repeated `@stellar/stellar-sdk` `rpc.Server` calls on this machine (Bun 1.3.14 completes the whole proof). Run the Rust contract host tests with `node scripts/test-contracts.mjs` — plain `cargo test` on Windows fails because the GNU linker hits `export ordinal too large` linking the `cdylib` DLL, so the script tests the crates as `rlib` in a temp copy (real tests, real Soroban testutils; **5/5 pass**).

You can also open the deployed site: **<https://glorybuilds.github.io/stellar-playbook/>** (GitHub Pages, built from `main` by `.github/workflows/pages.yml`). Continuous integration runs `npm test` and `npm run build` on every push (`.github/workflows/test.yml`).

## Demo video

[`demo-video.mp4`](demo-video.mp4) is a real screen recording of the **live site** (<https://glorybuilds.github.io/stellar-playbook/>) made with the `demo-video` skill (Playwright-driven Chrome + ffmpeg): **1920×1080, 30 fps, H.264 + AAC, 163.2 s, 19 scenes, 6.6 MB**, every scene narrated with the free Windows SAPI voice (Zira), with a red box + arrow drawn on the control used in each interactive step and a caption burned in at the bottom. Nothing in it is mocked: the Lesson 1 run inside the video performs a real testnet Friendbot funding, a real 10 XLM testnet payment and a real explorer check, and the transaction hash shown on screen is that run's real hash.

What the video covers, in order: Home → Marketplace (six free listings of other Full Orbit builds, five by eleven-smg and one by Soro-merge; their four parts and honest status) → Showcase (eight Stellar ecosystem tools, docs and example projects with copyable snippets) → Handles (demo) (resolve `stella` to a full Stellar address) → Opportunities (eight funding/learning routes) → Learn (Lesson 1: keypair, Friendbot, 10 XLM payment, Show me the code, explorer check, Lesson complete) → back to Home. Note: the video was recorded on 2026-12-29, before Lesson 4 (SAC), Lesson 5 (custom Rust contract), the three custom Soroban contracts, the on-chain handle lookup and the Home proof strip were added, so those newer surfaces are covered by the guided tour, `docs/FEATURE-GUIDE.md` and `docs/EVIDENCE.md` rather than by the video.

- Storyboard and recording notes: [`docs/demo/storyboard.json`](docs/demo/storyboard.json) and [`docs/demo/README.md`](docs/demo/README.md)
- Poster frame: [`docs/demo/poster.jpg`](docs/demo/poster.jpg)
- Hosted copy (GitHub Pages): <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4>

## What's real vs. demo

We'd rather tell you exactly what works than let you guess.

### Real

- **Lesson 1 — Your first Stellar payment (4 steps).** Generates a keypair in your browser, funds it via Friendbot (retried per account on HTTP 429), sends 10 XLM to a second (auto-funded) account, and step 4 confirms the transaction on **Horizon** (`/transactions/<hash>` → `successful`, `ledger`, `operation_types`), then links the human-readable explorer page. Each step has **Run** and **Show me the code** (the core code the step runs, trimmed of UI plumbing).
- **Lesson 2 — Issue your own Stellar asset (5 steps).** Creates an issuer and a distributor account, funds both via Friendbot (each account retried independently on rate limits), opens a `changeTrust` trustline for `PLAY`, issues 1,000 `PLAY` with a payment from the issuer, and reads the distributor's balance straight back from Horizon.
- **Lesson 3 — Pay with a memo (4 steps).** You type the amount and a text memo yourself; the payment carries the memo inside the transaction envelope, and step 4 reads it back from Horizon (the invoice/exchange-deposit pattern). Invalid amounts and memos over Stellar's 28-byte limit are rejected before anything is sent.
- **Lesson 4 — Put your asset on Soroban (5 steps).** Generates an issuer and recipient, funds both, opens a `CENT` trustline, deploys a real **Stellar Asset Contract** with `Operation.createStellarAssetContract` (no Rust, no WASM upload), invokes `mint()` through `Operation.invokeContractFunction` as the SAC admin, and reads `name()`, `symbol()`, `decimals()` and `balance()` back through read-only `simulateTransaction` calls. The contract id is deterministic (`Asset.contractId(Networks.TESTNET)`), and every transaction is linked on stellar.expert. Proof run: [`docs/EVIDENCE.md`](docs/EVIDENCE.md) §1a.
- **Lesson 5 — Issue a completion certificate on Soroban (4 steps).** Calls our own Rust contract `contracts/completion-cert`, already deployed on testnet (`CBOEI7NGOGP2E4XRT3ER5U4NDI7EMMV6ROKVIJCD4QJRCSW4OGCD5YWB`): creates an issuer and a learner, funds both, has the issuer sign `issue(issuer, learner, "stellar_basics")` through `Operation.invokeContractFunction`, then reads the certificate back with read-only `get_certificate(id)` and `certificate_count(learner)` simulations and checks the returned issuer/learner match the run. Proof run: [`docs/EVIDENCE.md`](docs/EVIDENCE.md) §1b.
- **Honest step labels:** key generation steps run locally in your browser; funding, payment, trustline, issuance, Soroban deploy/mint and custom-contract calls submit real testnet transactions; read-back steps make live Horizon / Soroban RPC calls. The UI says exactly that instead of claiming every button sends a transaction.
- **Step integrity:** re-running a step invalidates every later step, and a slow in-flight result from an older run is discarded (a run-token guard, covered by unit tests), so stale results from an old keypair can never linger. Completed lessons are remembered in this browser's `localStorage` (completion marks only — never keys). Finished steps and typed inputs are kept for the current browser tab in `sessionStorage`, so switching top tabs or lessons does not lose an in-progress run (transient "running"/error states are never persisted, and nothing is sent anywhere).
- **Home proof strip:** the landing page lists six real testnet transactions produced by this build (Lessons 1–4), the deployed Soroban SAC, and the three custom Rust Soroban contracts (completion-cert, handle-registry, bounty-registry) with explorer links, plus links to the demo video, offline tour, evidence pack and source.
- **StrKey checksum validation in Handles (demo).** Every G… address is checked against Stellar's built-in CRC16 checksum (`StrKey.isValidEd25519PublicKey`), not just the 56-character shape — a typo'd or character-swapped address is rejected instead of being looked up.
- **Showcase and Opportunities links** were checked with `curl` on 2026-12-29; the full verification table lives at the top of `src/pages/seed.js`. The Showcase **Copy** button uses one shared clipboard helper and reports **Copy failed** if the browser blocks both the Clipboard API and the fallback. The eight Showcase entries are Stellar ecosystem tools, docs and example contracts (not hackathon entries); the Showcase also shows our real deployed Soroban contracts: the Lesson 4 SAC with its two transactions, and the three custom Rust contracts (`contracts/`) with contract and transaction links.
- **Marketplace — six free listings of other Stellar Hacks: Full Orbit builds.** TrustLayer, Guardrail, PayPerPage, Telegram Stellar Pay (OrbitPay), Proof of Impact (all five by eleven-smg, the same team as this project) and Proofgate (by Soro-merge). Each card has the same four parts (what it is, how it was built, how to integrate, where to reach out), an **Honest status** block that states what is and is not done, a copyable quick-start command and a link to the real repository / issue tracker. It is a **static, hand-curated list**: listings are free, there are no accounts, checkout or payments yet, no paid placement, and a listing is not an audit or endorsement. Quick-start commands use `;` rather than `&&` so they run in Windows PowerShell 5.1 as well as POSIX shells. Every fact was checked on 2026-12-29 against the project's own GitHub repository, README, SUBMISSION/MAP docs and `package.json`; the verification note is at the top of `src/pages/marketplace.js`.

### Demo (labelled as demo in the UI)

- **Handles (demo)** — the tab is labelled "Handles (demo)" and the page heading is "Handles (demo)" with a "Verified Handles — Phase 1 client-side demo registry" pill, so the name never implies verification that is not delivered. The registry is client-side: handles live in your browser's `localStorage` over a small seeded set, and the lookup functions return SEP-2-shaped responses (`account_id`, `memo`, `memo_type`) — but nothing is on-chain or server-backed yet. Phase 2 replaces the lookup with real HTTP calls to a live federation server (see `project-memory/BACKLOG.md` B3/B4). **Registrations are self-declared:** Phase 1 checks no wallet signature, so a handle does not prove ownership of an address, and the reverse-lookup result box says so in plain words ("Has a handle (demo) … no wallet signature was checked, so ownership is not proven yet"). The page also has a read-only **On-chain registry** panel that resolves handles against our deployed testnet `handle-registry` contract via simulation (`orbitdev`, `constella` were registered by the proof run); writing to that registry from the browser needs a wallet signature and is not built yet. The seeded demo accounts are checksum-valid Stellar public keys generated for this demo; their secret keys were discarded, so nobody can sign for them and anything sent to one of those addresses is unrecoverable — treat them as sample data, never as payment destinations. (One seed address was funded by a judge's automated probe during testing; the key remains discarded.)

### Not built yet

Accounts/sign-in, direct messages, any backend, wallet ownership proof for handles, server-side one-time tag expiry, editable code inside the lesson panels (Lesson 3 lets you edit the payment amount and memo, not the code), and a live SEP-2 federation server. All are Phase 2 — see the roadmap below. This is a frontend-only MVP, and the README won't pretend otherwise.

## Evidence — real testnet transactions from this build

The Soroban Stellar Asset Contract proof (deploy + `mint()`, 2026-12-31) is in [`docs/EVIDENCE.md`](docs/EVIDENCE.md) §1a: contract `CBXGYPKWIB7XS4KEIBJUAVKL5HGA2OOCBNQ6T4ZZ4AG3WUHZSAMIIDX3`, deploy tx `6dc582a1…99a8` (ledger 6542703), mint tx `4806614c…f61e` (ledger 6542705), confirmed on both Horizon and Soroban RPC. Our own Rust/Soroban contracts are in §1b: **completion-cert** `CBOEI7NGOGP2E4XRT3ER5U4NDI7EMMV6ROKVIJCD4QJRCSW4OGCD5YWB`, **handle-registry** `CDI3NGOMNWTEUZ5DX4PKRQFLIDPIMEI6CLP3MWE37U5DGYZRBNSTXQKR`, **bounty-registry** `CAYMZ6SZFPEB3KH6S553B6NQCZABGWHFCHAQ6UI54GS4VRTNA2XHT5KX` — deployed and exercised on 2027-01-01 with **14/14 transactions confirmed SUCCESS** on Soroban RPC (3 WASM uploads, 3 deploys, 8 calls: certificate issued + read back, two handles registered/resolved/reversed, one 1 XLM bounty escrowed → claimed → paid and one 0.5 XLM bounty cancelled). Every classic hash below was produced by real code in this repo against Stellar testnet on 2026-12-29. `scripts/lesson2-smoke.mjs` and `scripts/lesson3-smoke.mjs` import and call the **same** `src/lesson/stellar.js` functions the browser lessons run; `scripts/testnet-smoke.mjs` predates the shared helpers and calls the Stellar SDK directly for the Lesson 1 path.

| Script (log) | What it did | Transaction / result |
|---|---|---|
| Live site, Lesson 1 click-through (~11:18 UTC) | Ran the deployed app at <https://glorybuilds.github.io/stellar-playbook/> in a real browser: keypair → Friendbot → 10 XLM payment → explorer | Friendbot tx `227597a141cf0061706086e804efff85252a0ac616bf3abb6158f976b86c3c91` (11:18:46Z); payment tx [`25a3f0adb723a7f669a82432604d145865ff8c2a551a3597c78c787a4bab2083`](https://testnet.steexp.com/tx/25a3f0adb723a7f669a82432604d145865ff8c2a551a3597c78c787a4bab2083), ledger 6503897, explorer reachable |
| Live site, Lesson 3 on final build (11:47 UTC, deployed Pages @ `672b2d8`) | Ran the deployed app end to end in a real browser: Lesson 3 with edited amount **12.5 XLM** and memo **`live-final-42`**, then the Horizon read-back step; also verified 8 Showcase cards, 8 Opportunities, Copy button, StrKey checksum rejection and a verified reverse lookup, zero console errors | Tx [`81365d1b1f7c8fd983f9d058e24d88c6561d62b27a8b22b37b4dd47b7a4c0853`](https://testnet.steexp.com/tx/81365d1b1f7c8fd983f9d058e24d88c6561d62b27a8b22b37b4dd47b7a4c0853), ledger 6504238; independent Horizon check: `successful: true`, `memo: "live-final-42"`, `memo_type: text` |
| Local production build (`vite preview`), 12:00–12:03 UTC | Lesson 1 steps 1→3 run in the browser (keypair, Friendbot, 10 XLM payment), then Lesson 3 run with edited **42 XLM** and memo **`invoice-2026-42`** and read back from Horizon | Payment tx [`7e22d831998f7800e3487e0a21f9f57d4f9d4dcbaaaee80d6b817fd0fbf23263`](https://testnet.steexp.com/tx/7e22d831998f7800e3487e0a21f9f57d4f9d4dcbaaaee80d6b817fd0fbf23263), ledger 6504409; memo tx [`6136506a72f024f8c10486373f413d7d9d3366eddd1528d8045c459084acb29a`](https://testnet.steexp.com/tx/6136506a72f024f8c10486373f413d7d9d3366eddd1528d8045c459084acb29a), ledger 6504419, Horizon read-back `memo_type: text`, `memo: "invoice-2026-42"` |
| Local production build (`vite preview`, Marketplace build), 12:23 UTC — screenshots recaptured for the renamed tour | Lesson 1 and Lesson 3 run again in the browser; Lesson 3 with edited **42 XLM** and memo **`invoice-2026-42`**, then Horizon read-back; Marketplace (6 cards), Showcase (8 cards) and Verified Handles checked with zero console errors | Friendbot tx `95dbe506bfb066e1b59964f9713c3680b71131d46b74781e67dc1c14d5561736`; Lesson 1 payment tx [`0e8204328ed2510c59bcd26a9833a8c9010fcb53ab32fc7f0bc6811d01f51e60`](https://testnet.steexp.com/tx/0e8204328ed2510c59bcd26a9833a8c9010fcb53ab32fc7f0bc6811d01f51e60), ledger 6504660; Lesson 3 memo tx [`5f1713df20cec47c301b74a8e83a83f36bc2fe370119670a406d1f252cb72d5c`](https://testnet.steexp.com/tx/5f1713df20cec47c301b74a8e83a83f36bc2fe370119670a406d1f252cb72d5c), ledger 6504670, settled `2026-12-29T12:23:31Z`, Horizon read-back `memo_type: text`, `memo: "invoice-2026-42"` |
| `scripts/testnet-smoke.mjs` ([`scripts/evidence.txt`](scripts/evidence.txt)) | Two accounts funded via Friendbot, then 10 XLM paid A→B | Payment tx [`315bf2ce98fc573c528bb8fdd935035242ebef6c593bbda0ce36aad27bdf8312`](https://testnet.steexp.com/tx/315bf2ce98fc573c528bb8fdd935035242ebef6c593bbda0ce36aad27bdf8312), `successful: true`, ledger 6499327 |
| `scripts/lesson2-smoke.mjs` ([`scripts/evidence-lesson2.txt`](scripts/evidence-lesson2.txt)) | Lesson 2 path: issuer + distributor funded, `changeTrust` for `PLAY`, 1,000 `PLAY` issued, balance read from raw Horizon | Trustline tx `0d37651e43cf4bd4bcab2096e89682f29c20222b4f884c695bb9c184097686e3` (ledger 6503955); issuance tx `9d9ff0fc16c367e137e27540ba45d3f56c3fe3e635ce741153c83e7279ca4e2d` (ledger 6503956); Horizon reports `1000.0000000 PLAY` |
| `scripts/lesson3-smoke.mjs` ([`scripts/evidence-lesson3.txt`](scripts/evidence-lesson3.txt)) | Lesson 3 path: 25 XLM paid with text memo `invoice-2026-001`, then memo read back via the app helper and raw Horizon | Tx [`9d801bd2e81460ad08d7eeddf653a2fd30a4d3bb5b174a2727deb8cac129aa11`](https://testnet.steexp.com/tx/9d801bd2e81460ad08d7eeddf653a2fd30a4d3bb5b174a2727deb8cac129aa11), ledger 6503989; raw Horizon: `successful: true`, `memo: "invoice-2026-001"`, `memo_type: text` |

You can re-run any of the scripts yourself with `node scripts/<name>.mjs` (they only need Node 18+, use the repo's installed dependencies, and overwrite their own evidence log).

## How Handles (demo) work

A handle looks like `stella*demo.stellarplaybook.dev`. Under [SEP-2 federation](https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0002.md), a wallet splits at the `*`, fetches the domain's `/.well-known/stellar.toml`, reads its `FEDERATION_SERVER`, and asks that server to resolve the name into a Stellar account ID (plus optional memo for single-use destinations). This MVP simulates that lookup in the browser with the same response fields, so swapping in a live federation server later is a small change.

The anti-spoofing half is **reverse verification**: paste any `G…` address and see whether it has a handle in this demo registry. Address validation is real — the 56-character check plus Stellar's StrKey checksum — so mistyped or swapped characters are called out as malformed, while a well-formed address with no handle in the registry is flagged anonymous ("treat this address as anonymous and verify with the receiver before sending"). When a handle is found, the result box states plainly that the mapping is self-declared in this browser and that ownership is not proven until Phase 2 adds wallet sign-in — a readable handle plus an honest reverse lookup is what a 56-character address can never give you by eye.

## Roadmap

Details and step-by-step status live in [`project-memory/ROADMAP.md`](project-memory/ROADMAP.md).

- **Phase 1 — this submission:** the working MVP in this repo (5 lessons with real testnet transactions, a real Soroban Stellar Asset Contract and our own Rust Soroban contracts, Showcase, free static Marketplace with six listings, Opportunities, Handles demo with read-only on-chain registry lookup, live site, recorded demo video, guided tour, test suite).
- **Phase 2:** accounts via wallet sign-in, real DMs, a real SEP-2 federation server, wallet-signed on-chain handle registration and bounty writes, editable in-browser code mode, in-browser contract deployment.
- **Phase 3:** paid component marketplace with Stellar-powered payments and escrow (the Phase 1 Marketplace is a free, static listing), share-your-build campaigns, wallet integrations, builder ranking, project workspace (B11).

## Repo map

- `src/lesson/` — the lesson runner (`LessonPage.jsx`), five lessons (`lesson1.js`–`lesson5.js`), classic Stellar network access (`stellar.js`), Soroban helpers (`soroban.js`: Stellar Asset Contract + custom-contract invoke/read/deploy), pure runner-state transitions (`runnerState.js`), Lesson 3 input validators (`validate.js`), completion + per-tab run progress (`progress.js`).
- `contracts/` — our own Rust/Soroban contracts (`completion-cert`, `handle-registry`, `bounty-registry`), workspace `Cargo.toml` + `Cargo.lock`; each `src/lib.rs` has inline `#[cfg(test)]` unit tests. Built to WASM with `cargo build --manifest-path contracts/Cargo.toml --release --target wasm32v1-none`; `contracts/target/` is build output and not committed.
- `src/handles/` — Handles (demo): client-side registry with StrKey validation (`registry.js`) plus register, resolve, reverse-verify and one-time-tag UI (`HandleDemo.jsx`).
- `src/pages/` — Showcase, Marketplace and Opportunities pages; the seeded/verified data and the full link-verification logs live in `src/pages/seed.js` (Showcase, Opportunities), `src/pages/evidence.js` (the six classic proof transactions, the deployed SAC proof `SOROBAN_PROOF`, and the custom-contract proof `COMMONS_PROOF` shown on Home, Showcase, Lesson 5 and Handles) and `src/pages/marketplace.js` (six Marketplace listings, checked 2026-12-29, PowerShell-safe quick starts).
- `src/components/CopyButton.jsx` — one Copy button component (Clipboard API + textarea fallback, honest Copy/Copied/Copy failed state, aria-live) used by Showcase and Marketplace; `src/utils/clipboard.js` is the shared helper underneath, shared by every Copy button.
- `tests/` — vitest suite (all `tests/*.test.js`). Run `npm test`; `docs/EVIDENCE.md` §3 lists the current file count and what each file covers. Includes real network-helper behaviour with mocked `fetch` (Friendbot 429 retry, Horizon transaction confirmation), Soroban helper behaviour against a mocked JSON-RPC endpoint, `sessionStorage` run persistence, and server-rendered React component tests (`react-dom/server`) for Home, Showcase and Marketplace, alongside the existing registry, lesson, seed-data, Marketplace and runner-state tests.
- `scripts/` — `testnet-smoke.mjs`, `lesson2-smoke.mjs`, `lesson3-smoke.mjs`, `soroban-sac-smoke.mjs`, `soroban-commons-proof.mjs` (run with Bun; deploys + exercises the three custom contracts), `test-contracts.mjs` (Rust host unit tests, 5/5) and `apply-commons-evidence.mjs` (copies `evidence-commons.json` into `src/pages/evidence.js`), plus their evidence logs (`evidence*.txt`, `evidence-soroban.json`, `evidence-commons.json/.txt`).
- `docs/` — feature guide (`docs/FEATURE-GUIDE.md`), evidence pack (`docs/EVIDENCE.md`), screenshots (`docs/screenshots/`), a self-contained guided tour with real screenshots (`docs/tour/onboarding.html`), and demo-video assets (`docs/demo/` — storyboard, poster, recording notes).
- `demo-video.mp4` — the recorded, narrated demo of the live site (also served from `public/demo-video.mp4` on GitHub Pages).
- `DONE.md`, `SUBMISSION.md` — the verified completion record and the DoraHacks submission record.
- `project-memory/` — vision, decisions, checklist, roadmap, backlog, audit: the project's single source of truth (plus `STATUS.json`, `STATE.json`, `QUEUE.md`).
- `.github/workflows/` — `pages.yml` (deploy `dist/` to GitHub Pages) and `test.yml` (CI: `npm ci`, `npm test`, `npm run build`).

## License

MIT — see [`LICENSE`](LICENSE).
