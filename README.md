# Stellar Playbook

**Learn Stellar by building. Show what you built. Prove who you pay.**

**Live demo:** <https://glorybuilds.github.io/stellar-playbook/> · **Source:** <https://github.com/glorybuilds/stellar-playbook>

Stellar Playbook is an interactive Stellar class where every step explains the code and then runs it for real on Stellar's testnet. Three lessons — your first payment, issuing your own asset, and paying with a memo — each run real transactions with one click and give you explorer links you can verify yourself. Around them sit a Showcase of real Stellar projects with copyable snippets, an Opportunities board of live grants and programs, and Verified Handles: payment handles built on the shape of Stellar's SEP-2 federation standard that tackle address-spoofing.

## Quick start

```bash
npm install
npm run dev      # open the URL Vite prints (default http://localhost:5173)
npm test         # vitest suite — unit tests for the handle registry, lessons and seed data
npm run build    # production bundle in dist/
npm run preview  # serve the production build locally
```

Requirements: **Node 18+**, no API keys, no database. The app runs entirely in your browser and talks to Stellar's public testnet directly (Friendbot for funding, Horizon testnet for queries and transaction submission). Nothing to sign up for, nothing to configure.

You can also open the deployed site: **<https://glorybuilds.github.io/stellar-playbook/>** (GitHub Pages, built from `main` by `.github/workflows/pages.yml`).

## What's real vs. demo

We'd rather tell you exactly what works than let you guess.

### Real

- **Lesson 1 — Your first Stellar payment (4 steps).** Generates a keypair in your browser, funds it via Friendbot, sends 10 XLM to a second (auto-funded) account, and opens the result on the testnet explorer. Each step has **Run** and **Show me the code**.
- **Lesson 2 — Issue your own Stellar asset (5 steps).** Creates an issuer and a distributor account, funds both via Friendbot, opens a `changeTrust` trustline for `PLAY`, issues 1,000 `PLAY` with a payment from the issuer, and reads the distributor's balance straight back from Horizon.
- **Lesson 3 — Pay with a memo (4 steps).** You type the amount and a text memo yourself; the payment carries the memo inside the transaction envelope, and step 4 reads it back from Horizon (the invoice/exchange-deposit pattern).
- **Step integrity:** re-running a step invalidates every later step, so stale results from an old keypair can never linger. Completed lessons are remembered in this browser's `localStorage` (completion marks only — never keys).
- **StrKey checksum validation in Verified Handles.** Every G… address is checked against Stellar's built-in CRC16 checksum (`StrKey.isValidEd25519PublicKey`), not just the 56-character shape — a typo'd or character-swapped address is rejected instead of being shown as verified.
- **Showcase and Opportunities links** were checked with `curl` on 2026-12-29; the full verification table lives at the top of `src/pages/seed.js`.

### Demo (labelled as demo in the UI)

- **Verified Handles registry** is client-side: handles live in your browser's `localStorage` over a small seeded set, and the lookup functions return SEP-2-shaped responses (`account_id`, `memo`, `memo_type`) — but nothing is on-chain or server-backed yet. Phase 2 replaces the lookup with real HTTP calls to a live federation server (see `project-memory/BACKLOG.md` B3/B4). The seeded demo accounts are checksum-valid Stellar public keys generated for this demo (their secret keys were discarded): they are not funded accounts, hold nothing, and exist only so you can try resolve / reverse-verify immediately.

### Not built yet

Accounts/sign-in, direct messages, any backend, editable code inside the lesson panels (Lesson 3 lets you edit the payment amount and memo, not the code), and a live SEP-2 federation server. All are Phase 2 — see the roadmap below. This is a frontend-only MVP, and the README won't pretend otherwise.

## Evidence — real testnet transactions from this build

Every hash below was produced by real code in this repo against Stellar testnet on 2026-12-29. The two lesson smoke scripts import and call the **same** `src/lesson/stellar.js` functions the browser lesson runs.

| Script (log) | What it did | Transaction / result |
|---|---|---|
| Live site, Lesson 1 click-through (~05:55 UTC) | Ran the deployed app at <https://glorybuilds.github.io/stellar-playbook/> in a real browser: keypair → Friendbot → 10 XLM payment → explorer | Friendbot tx `227597a141cf0061706086e804efff85252a0ac616bf3abb6158f976b86c3c91`; payment tx [`25a3f0adb723a7f669a82432604d145865ff8c2a551a3597c78c787a4bab2083`](https://testnet.steexp.com/tx/25a3f0adb723a7f669a82432604d145865ff8c2a551a3597c78c787a4bab2083), ledger 6503897, explorer reachable |
| Live site, Lesson 3 on final build (11:47 UTC, deployed Pages @ `672b2d8`) | Ran the deployed app end to end in a real browser: Lesson 3 with edited amount **12.5 XLM** and memo **`live-final-42`**, then the Horizon read-back step; also verified 8 Showcase cards, 8 Opportunities, Copy button, StrKey checksum rejection and a verified reverse lookup, zero console errors | Tx [`81365d1b1f7c8fd983f9d058e24d88c6561d62b27a8b22b37b4dd47b7a4c0853`](https://testnet.steexp.com/tx/81365d1b1f7c8fd983f9d058e24d88c6561d62b27a8b22b37b4dd47b7a4c0853), ledger 6504238; independent Horizon check: `successful: true`, `memo: "live-final-42"`, `memo_type: text` |
| `scripts/testnet-smoke.mjs` ([`scripts/evidence.txt`](scripts/evidence.txt)) | Two accounts funded via Friendbot, then 10 XLM paid A→B | Payment tx [`315bf2ce98fc573c528bb8fdd935035242ebef6c593bbda0ce36aad27bdf8312`](https://testnet.steexp.com/tx/315bf2ce98fc573c528bb8fdd935035242ebef6c593bbda0ce36aad27bdf8312), `successful: true`, ledger 6499327 |
| `scripts/lesson2-smoke.mjs` ([`scripts/evidence-lesson2.txt`](scripts/evidence-lesson2.txt)) | Lesson 2 path: issuer + distributor funded, `changeTrust` for `PLAY`, 1,000 `PLAY` issued, balance read from raw Horizon | Trustline tx `0d37651e43cf4bd4bcab2096e89682f29c20222b4f884c695bb9c184097686e3` (ledger 6503955); issuance tx `9d9ff0fc16c367e137e27540ba45d3f56c3fe3e635ce741153c83e7279ca4e2d` (ledger 6503956); Horizon reports `1000.0000000 PLAY` |
| `scripts/lesson3-smoke.mjs` ([`scripts/evidence-lesson3.txt`](scripts/evidence-lesson3.txt)) | Lesson 3 path: 25 XLM paid with text memo `invoice-2026-001`, then memo read back via the app helper and raw Horizon | Tx [`9d801bd2e81460ad08d7eeddf653a2fd30a4d3bb5b174a2727deb8cac129aa11`](https://testnet.steexp.com/tx/9d801bd2e81460ad08d7eeddf653a2fd30a4d3bb5b174a2727deb8cac129aa11), ledger 6503989; raw Horizon: `successful: true`, `memo: "invoice-2026-001"`, `memo_type: text` |

You can re-run any of the three scripts yourself with `node scripts/<name>.mjs` (they only need Node 18+, use the repo's installed dependencies, and overwrite their own evidence log).

## How Verified Handles work

A handle looks like `stella*demo.stellarplaybook.dev`. Under [SEP-2 federation](https://github.com/stellar/stellar-protocol/blob/master/ecosystem/sep-0002.md), a wallet splits at the `*`, fetches the domain's `/.well-known/stellar.toml`, reads its `FEDERATION_SERVER`, and asks that server to resolve the name into a Stellar account ID (plus optional memo for single-use destinations). This MVP simulates that lookup in the browser with the same response fields, so swapping in a live federation server later is a small change.

The anti-spoofing half is **reverse verification**: paste any `G…` address and see who it belongs to. Address validation is real — the 56-character check plus Stellar's StrKey checksum — so mistyped or swapped characters are called out as malformed, while a well-formed address with no handle in the registry is flagged anonymous ("verify with the receiver before sending"). A readable handle plus a reverse lookup is what a 56-character address can never give you by eye.

## Roadmap

Details and step-by-step status live in [`project-memory/ROADMAP.md`](project-memory/ROADMAP.md).

- **Phase 1 — this submission:** the working MVP in this repo (3 lessons with real testnet transactions, Showcase, Opportunities, Verified Handles demo, live site).
- **Phase 2:** accounts via wallet sign-in, real DMs, a real SEP-2 federation server with an on-chain handle registry, editable in-browser code mode, Soroban smart-contract lesson, demo video.
- **Phase 3:** component marketplace with Stellar-powered payments and escrow, share-your-build campaigns, wallet integrations, builder ranking, project workspace (B11).

## Repo map

- `src/lesson/` — the lesson runner (`LessonPage.jsx`), three lessons (`lesson1.js`, `lesson2.js`, `lesson3.js`), all Stellar network access (`stellar.js`), completion progress (`progress.js`).
- `src/handles/` — Verified Handles demo: client-side registry with StrKey validation (`registry.js`) plus register, resolve, reverse-verify and one-time-tag UI (`HandleDemo.jsx`).
- `src/pages/` — Showcase and Opportunities pages; the seeded data and the full link-verification log live in `src/pages/seed.js`.
- `src/utils/clipboard.js` — one clipboard helper with a fallback, shared by both CopyLine components.
- `tests/` — vitest suite. Run `npm test`. Covers the handle registry (including StrKey checksum rejection), lesson structure and code panels, lesson progress helpers, and seed-data integrity.
- `scripts/` — `testnet-smoke.mjs`, `lesson2-smoke.mjs`, `lesson3-smoke.mjs` and their evidence logs (`evidence*.txt`).
- `docs/` — feature guide (`docs/FEATURE-GUIDE.md`) and a self-contained guided tour with real screenshots (`docs/tour/onboarding.html`).
- `project-memory/` — vision, decisions, checklist, roadmap, backlog, audit: the project's single source of truth.

## License

MIT — see [`LICENSE`](LICENSE).
