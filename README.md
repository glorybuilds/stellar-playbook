# Constella / Stellar Commons

**Build on Stellar. Learn it. Build it. Share it. Sell it.**

**Live demo (Section 1 MVP):** <https://glorybuilds.github.io/stellar-playbook/> - **Source:** <https://github.com/glorybuilds/stellar-playbook>

**Demo video:** [`demo-video.mp4`](demo-video.mp4) (also hosted at <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4>) - **Completion evidence:** [`DONE.md`](DONE.md) - **Submission record:** [`SUBMISSION.md`](SUBMISSION.md)

**Constella / Stellar Commons** is one platform whose purpose is to promote building on Stellar. This repository holds the Phase-1 MVP: **Stellar Playbook**, the learning section - an interactive Stellar class where every step explains the code, then generates keys locally or makes a real call to Stellar's testnet. Three lessons - your first payment, issuing your own asset, and paying with a memo - run real transactions and network reads with one click and give you explorer links you can verify yourself. Around them sit a Showcase of real Stellar projects with copyable snippets, a free Marketplace of six sibling hackathon builds (what each one is, how it was built, how to integrate it and where to reach out, each with an honest status note), an Opportunities board of live grants and programs (the Grow section), and Verified Handles: a client-side, SEP-2-shaped demo of a payment-handle and address-spoofing check.

<p>
  <img src="docs/screenshots/home.jpg" alt="Constella / Stellar Commons home page" width="49%">
  <img src="docs/screenshots/lesson1-payment.jpg" alt="Lesson 1 step 3 — a real 10 XLM testnet payment" width="49%">
</p>

More screenshots (all captured from the production build on 2026-12-29) are in [`docs/screenshots/`](docs/screenshots/) and in the 9-step guided tour: open [`docs/tour/onboarding.html`](docs/tour/onboarding.html) by double-clicking it. The recorded demo video is described under [Demo video](#demo-video).

The full platform scope - Stellar Playbook (Learn), Build on Stellar, Marketplace, Verified Handles, Opportunities, plus proposed sections - is in [`project-memory/VISION.md`](project-memory/VISION.md) and `C:\Users\Devine\full-orbit\CONSTELLA_SCOPE.md`.

## Quick start

```bash
npm install
npm run dev      # open the URL Vite prints (default http://localhost:5173)
npm test         # vitest suite — 114 tests in 8 files (handle registry, lessons, validators, runner state, network helpers, seed data, Marketplace, Constella core + flows)
npm run build    # production bundle in dist/
npm run preview  # serve the production build locally
```

Requirements: **Node 18+**, no API keys, no database. The app runs entirely in your browser and talks to Stellar's public testnet directly (Friendbot for funding, Horizon testnet for queries and transaction submission). Nothing to sign up for, nothing to configure.

You can also open the deployed site: **<https://glorybuilds.github.io/stellar-playbook/>** (GitHub Pages, built from `main` by `.github/workflows/pages.yml`). Continuous integration runs `npm test` and `npm run build` on every push (`.github/workflows/test.yml`).

## Demo video

[`demo-video.mp4`](demo-video.mp4) is a real screen recording of the **live site** (<https://glorybuilds.github.io/stellar-playbook/>) made with the `demo-video` skill (Playwright-driven Chrome + ffmpeg): **1920×1080, 30 fps, H.264 + AAC, 163.2 s, 19 scenes, 6.6 MB**, every scene narrated with the free Windows SAPI voice (Zira), with a red box + arrow drawn on the control used in each interactive step and a caption burned in at the bottom. Nothing in it is mocked: the Lesson 1 run inside the video performs a real testnet Friendbot funding, a real 10 XLM testnet payment and a real explorer check, and the transaction hash shown on screen is that run's real hash.

What the video covers, in order: Home → Marketplace (six free sibling listings, their four parts and honest status) → Showcase (eight real testnet projects) → Verified Handles (resolve `stella` to a full Stellar address) → Opportunities (eight funding/learning routes) → Learn (Lesson 1: keypair, Friendbot, 10 XLM payment, Show me the code, explorer check, Lesson complete) → back to Home.

- Storyboard and recording notes: [`docs/demo/storyboard.json`](docs/demo/storyboard.json) and [`docs/demo/README.md`](docs/demo/README.md)
- Poster frame: [`docs/demo/poster.jpg`](docs/demo/poster.jpg)
- Hosted copy (GitHub Pages): <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4>

## What's real vs. demo

We'd rather tell you exactly what works than let you guess.

### Real

- **Lesson 1 — Your first Stellar payment (4 steps).** Generates a keypair in your browser, funds it via Friendbot, sends 10 XLM to a second (auto-funded) account, and checks that the testnet explorer page for the transaction responds. Each step has **Run** and **Show me the code** (the core code the step runs, trimmed of UI plumbing).
- **Lesson 2 — Issue your own Stellar asset (5 steps).** Creates an issuer and a distributor account, funds both via Friendbot, opens a `changeTrust` trustline for `PLAY`, issues 1,000 `PLAY` with a payment from the issuer, and reads the distributor's balance straight back from Horizon.
- **Lesson 3 — Pay with a memo (4 steps).** You type the amount and a text memo yourself; the payment carries the memo inside the transaction envelope, and step 4 reads it back from Horizon (the invoice/exchange-deposit pattern). Invalid amounts and memos over Stellar's 28-byte limit are rejected before anything is sent.
- **Honest step labels:** key generation steps run locally in your browser; funding, payment, trustline and issuance steps submit real testnet transactions; read-back steps make live Horizon/explorer calls. The UI says exactly that instead of claiming every button sends a transaction.
- **Step integrity:** re-running a step invalidates every later step, and a slow in-flight result from an older run is discarded (a run-token guard, covered by unit tests), so stale results from an old keypair can never linger. Completed lessons are remembered in this browser's `localStorage` (completion marks only — never keys).
- **StrKey checksum validation in Verified Handles.** Every G… address is checked against Stellar's built-in CRC16 checksum (`StrKey.isValidEd25519PublicKey`), not just the 56-character shape — a typo'd or character-swapped address is rejected instead of being looked up.
- **Showcase and Opportunities links** were checked with `curl` on 2026-12-29; the full verification table lives at the top of `src/pages/seed.js`. The Showcase **Copy** button uses one shared clipboard helper and reports **Copy failed** if the browser blocks both the Clipboard API and the fallback.
- **Marketplace — six free sibling hackathon builds.** TrustLayer, Guardrail, PayPerPage, Telegram Stellar Pay (OrbitPay), Proof of Impact and Proofgate, each with the same four parts (what it is, how it was built, how to integrate, where to reach out), an **Honest status** block that states what is and is not done, a copyable quick-start command and a link to the real repository / issue tracker. Listings are free (no payment, no sign-up, no paid placement). Every fact was checked on 2026-12-29 against the project's own GitHub repository, README, SUBMISSION/MAP docs and `package.json`; the verification note is at the top of `src/pages/marketplace.js`. The Copy button is the same shared component the Showcase uses.

### Demo (labelled as demo in the UI)

- **Verified Handles registry** is client-side: handles live in your browser's `localStorage` over a small seeded set, and the lookup functions return SEP-2-shaped responses (`account_id`, `memo`, `memo_type`) — but nothing is on-chain or server-backed yet. Phase 2 replaces the lookup with real HTTP calls to a live federation server (see `project-memory/BACKLOG.md` B3/B4). **Registrations are self-declared:** Phase 1 checks no wallet signature, so a handle does not prove ownership of an address, and the reverse-lookup result box says so in plain words ("Has a handle (demo) … no wallet signature was checked, so ownership is not proven yet"). The seeded demo accounts are checksum-valid Stellar public keys generated for this demo; their secret keys were discarded, so nobody can sign for them and anything sent to one of those addresses is unrecoverable — treat them as sample data, never as payment destinations. (One seed address was funded by a judge's automated probe during testing; the key remains discarded.)

### Not built yet

Accounts/sign-in, direct messages, any backend, wallet ownership proof for handles, server-side one-time tag expiry, editable code inside the lesson panels (Lesson 3 lets you edit the payment amount and memo, not the code), and a live SEP-2 federation server. All are Phase 2 — see the roadmap below. This is a frontend-only MVP, and the README won't pretend otherwise.

## Evidence — real testnet transactions from this build

Every hash below was produced by real code in this repo against Stellar testnet on 2026-12-29. `scripts/lesson2-smoke.mjs` and `scripts/lesson3-smoke.mjs` import and call the **same** `src/lesson/stellar.js` functions the browser lessons run; `scripts/testnet-smoke.mjs` predates the shared helpers and calls the Stellar SDK directly for the Lesson 1 path.

| Script (log) | What it did | Transaction / result |
|---|---|---|
| Live site, Lesson 1 click-through (~11:18 UTC) | Ran the deployed app at <https://glorybuilds.github.io/stellar-playbook/> in a real browser: keypair → Friendbot → 10 XLM payment → explorer | Friendbot tx `227597a141cf0061706086e804efff85252a0ac616bf3abb6158f976b86c3c91` (11:18:46Z); payment tx [`25a3f0adb723a7f669a82432604d145865ff8c2a551a3597c78c787a4bab2083`](https://testnet.steexp.com/tx/25a3f0adb723a7f669a82432604d145865ff8c2a551a3597c78c787a4bab2083), ledger 6503897, explorer reachable |
| Live site, Lesson 3 on final build (11:47 UTC, deployed Pages @ `672b2d8`) | Ran the deployed app end to end in a real browser: Lesson 3 with edited amount **12.5 XLM** and memo **`live-final-42`**, then the Horizon read-back step; also verified 8 Showcase cards, 8 Opportunities, Copy button, StrKey checksum rejection and a verified reverse lookup, zero console errors | Tx [`81365d1b1f7c8fd983f9d058e24d88c6561d62b27a8b22b37b4dd47b7a4c0853`](https://testnet.steexp.com/tx/81365d1b1f7c8fd983f9d058e24d88c6561d62b27a8b22b37b4dd47b7a4c0853), ledger 6504238; independent Horizon check: `successful: true`, `memo: "live-final-42"`, `memo_type: text` |
| Local production build (`vite preview`), 12:00–12:03 UTC | Lesson 1 steps 1→3 run in the browser (keypair, Friendbot, 10 XLM payment), then Lesson 3 run with edited **42 XLM** and memo **`invoice-2026-42`** and read back from Horizon | Payment tx [`7e22d831998f7800e3487e0a21f9f57d4f9d4dcbaaaee80d6b817fd0fbf23263`](https://testnet.steexp.com/tx/7e22d831998f7800e3487e0a21f9f57d4f9d4dcbaaaee80d6b817fd0fbf23263), ledger 6504409; memo tx [`6136506a72f024f8c10486373f413d7d9d3366eddd1528d8045c459084acb29a`](https://testnet.steexp.com/tx/6136506a72f024f8c10486373f413d7d9d3366eddd1528d8045c459084acb29a), ledger 6504419, Horizon read-back `memo_type: text`, `memo: "invoice-2026-42"` |
| Local production build (`vite preview`, Marketplace build), 12:23 UTC — screenshots recaptured for the renamed tour | Lesson 1 and Lesson 3 run again in the browser; Lesson 3 with edited **42 XLM** and memo **`invoice-2026-42`**, then Horizon read-back; Marketplace (6 cards), Showcase (8 cards) and Verified Handles checked with zero console errors | Friendbot tx `95dbe506bfb066e1b59964f9713c3680b71131d46b74781e67dc1c14d5561736`; Lesson 1 payment tx [`0e8204328ed2510c59bcd26a9833a8c9010fcb53ab32fc7f0bc6811d01f51e60`](https://testnet.steexp.com/tx/0e8204328ed2510c59bcd26a9833a8c9010fcb53ab32fc7f0bc6811d01f51e60), ledger 6504660; Lesson 3 memo tx [`5f1713df20cec47c301b74a8e83a83f36bc2fe370119670a406d1f252cb72d5c`](https://testnet.steexp.com/tx/5f1713df20cec47c301b74a8e83a83f36bc2fe370119670a406d1f252cb72d5c), ledger 6504670, settled `2026-12-29T12:23:31Z`, Horizon read-back `memo_type: text`, `memo: "invoice-2026-42"` |
| `scripts/testnet-smoke.mjs` ([`scripts/evidence.txt`](scripts/evidence.txt)) | Two accounts funded via Friendbot, then 10 XLM paid A→B | Payment tx [`315bf2ce98fc573c528bb8fdd935035242ebef6c593bbda0ce36aad27bdf8312`](https://testnet.steexp.com/tx/315bf2ce98fc573c528bb8fdd935035242ebef6c593bbda0ce36aad27bdf8312), `successful: true`, ledger 6499327 |
| `scripts/lesson2-smoke.mjs` ([`scripts/evidence-lesson2.txt`](scripts/evidence-lesson2.txt)) | Lesson 2 path: issuer + distributor funded, `changeTrust` for `PLAY`, 1,000 `PLAY` issued, balance read from raw Horizon | Trustline tx `0d37651e43cf4bd4bcab2096e89682f29c20222b4f884c695bb9c184097686e3` (ledger 6503955); issuance tx `9d9ff0fc16c367e137e27540ba45d3f56c3fe3e635ce741153c83e7279ca4e2d` (ledger 6503956); Horizon reports `1000.0000000 PLAY` |
| `scripts/lesson3-smoke.mjs` ([`scripts/evidence-lesson3.txt`](scripts/evidence-lesson3.txt)) | Lesson 3 path: 25 XLM paid with text memo `invoice-2026-001`, then memo read back via the app helper and raw Horizon | Tx [`9d801bd2e81460ad08d7eeddf653a2fd30a4d3bb5b174a2727deb8cac129aa11`](https://testnet.steexp.com/tx/9d801bd2e81460ad08d7eeddf653a2fd30a4d3bb5b174a2727deb8cac129aa11), ledger 6503989; raw Horizon: `successful: true`, `memo: "invoice-2026-001"`, `memo_type: text` |

You can re-run any of the three scripts yourself with `node scripts/<name>.mjs` (they only need Node 18+, use the repo's installed dependencies, and overwrite their own evidence log).

## How Verified Handles work

A handle looks like `stella*demo.stellarplaybook.dev`. Under [SEP-2 federation](https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0002.md), a wallet splits at the `*`, fetches the domain's `/.well-known/stellar.toml`, reads its `FEDERATION_SERVER`, and asks that server to resolve the name into a Stellar account ID (plus optional memo for single-use destinations). This MVP simulates that lookup in the browser with the same response fields, so swapping in a live federation server later is a small change.

The anti-spoofing half is **reverse verification**: paste any `G…` address and see whether it has a handle in this demo registry. Address validation is real — the 56-character check plus Stellar's StrKey checksum — so mistyped or swapped characters are called out as malformed, while a well-formed address with no handle in the registry is flagged anonymous ("treat this address as anonymous and verify with the receiver before sending"). When a handle is found, the result box states plainly that the mapping is self-declared in this browser and that ownership is not proven until Phase 2 adds wallet sign-in — a readable handle plus an honest reverse lookup is what a 56-character address can never give you by eye.

## Roadmap

Details and step-by-step status live in [`project-memory/ROADMAP.md`](project-memory/ROADMAP.md).

- **Phase 1 — this submission:** the working MVP in this repo (3 lessons with real testnet transactions, Showcase, free Marketplace with six sibling listings, Opportunities, Verified Handles demo, live site, recorded demo video, guided tour, 114-test suite).
- **Phase 2:** accounts via wallet sign-in, real DMs, a real SEP-2 federation server with an on-chain handle registry, editable in-browser code mode, Soroban smart-contract lesson.
- **Phase 3:** paid component marketplace with Stellar-powered payments and escrow (the Phase 1 Marketplace is a free, static listing), share-your-build campaigns, wallet integrations, builder ranking, project workspace (B11).

## Repo map

- `src/lesson/` — the lesson runner (`LessonPage.jsx`), three lessons (`lesson1.js`, `lesson2.js`, `lesson3.js`), all Stellar network access (`stellar.js`), pure runner-state transitions (`runnerState.js`), Lesson 3 input validators (`validate.js`), completion progress (`progress.js`).
- `src/handles/` — Verified Handles demo: client-side registry with StrKey validation (`registry.js`) plus register, resolve, reverse-verify and one-time-tag UI (`HandleDemo.jsx`).
- `src/pages/` — Showcase, Marketplace and Opportunities pages; the seeded/verified data and the full link-verification logs live in `src/pages/seed.js` (Showcase, Opportunities) and `src/pages/marketplace.js` (six Marketplace listings, checked 2026-12-29).
- `src/components/CopyButton.jsx` — one Copy button component (Clipboard API + textarea fallback, honest Copy/Copied/Copy failed state, aria-live) used by Showcase and Marketplace; `src/utils/clipboard.js` is the shared helper underneath, shared by every Copy button.
- `tests/` — vitest suite (**114 tests in 8 files**; all `tests/*.test.js`). Run `npm test`. Covers the handle registry (including StrKey checksum rejection), lesson structure and code panels, lesson progress helpers, Lesson 3 amount/memo validators, the runner's step-invalidation and stale-result guard, the Friendbot/explorer helpers against a mocked `fetch` (429, already-funded, HTTP error, offline), seed-data integrity, the Marketplace data (six listings, required parts, https links, honest-status notes) plus the shared Copy button contract, and the Constella core/flows checks (package identity, five tabs, three lessons, explorer URLs, registry round trip, one-time tag format, stale-run guard, docs presence).
- `scripts/` — `testnet-smoke.mjs`, `lesson2-smoke.mjs`, `lesson3-smoke.mjs` and their evidence logs (`evidence*.txt`).
- `docs/` — feature guide (`docs/FEATURE-GUIDE.md`), screenshots (`docs/screenshots/`), a self-contained 9-step guided tour with real screenshots (`docs/tour/onboarding.html`), and demo-video assets (`docs/demo/` — storyboard, poster, recording notes).
- `demo-video.mp4` — the recorded, narrated demo of the live site (also served from `public/demo-video.mp4` on GitHub Pages).
- `DONE.md`, `SUBMISSION.md` — the verified completion record and the DoraHacks submission record.
- `project-memory/` — vision, decisions, checklist, roadmap, backlog, audit: the project's single source of truth (plus `STATUS.json`, `STATE.json`, `QUEUE.md`).
- `.github/workflows/` — `pages.yml` (deploy `dist/` to GitHub Pages) and `test.yml` (CI: `npm ci`, `npm test`, `npm run build`).

## License

MIT — see [`LICENSE`](LICENSE).
