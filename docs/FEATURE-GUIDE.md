# Stellar Playbook — Feature Guide

**What shipped:** Stellar Playbook, a frontend-only interactive Stellar learning app — 3 real-testnet lessons, a Showcase of 8 real Stellar projects with copyable snippets, 8 hand-verified funding/learning Opportunities, and Verified Handles (a client-side, SEP-2-shaped demo registry with StrKey checksum validation).

- **Live app:** <https://glorybuilds.github.io/stellar-playbook/>
- **Source:** <https://github.com/glorybuilds/stellar-playbook>
- **Guided tour (self-contained, real screenshots):** [`docs/tour/onboarding.html`](tour/onboarding.html) — double-click to open, use ← / → or the buttons.
- **Verified:** every feature below was checked in a real browser against the production build (`vite preview` of `npm run build`) on 2026-12-29, with zero console errors. Unit tests: `npm test` → 54 tests in 3 files.

This guide is written from the shipped build, not from the plan. Where something is a demo or not built yet, it says so.

---

## 1. App shell

**What it is:** one page with four tabs and a home screen; no router, no backend, no API keys.

| Control | What it does | How to use |
|---|---|---|
| **✦ Stellar Playbook** (logo, top-left) | Returns to the home screen from any tab. | Click it. |
| **Learn** tab | Opens the interactive lessons (the default lesson is Lesson 1). | Click **Learn**. First time only: a short "Loading…" text appears while the Stellar SDK chunk downloads. |
| **Showcase** tab | Opens the 8-card project showcase. | Click **Showcase**. |
| **Verified Handles** tab | Opens the handle demo. | Click **Verified Handles**. Loads the SDK chunk on first open. |
| **Opportunities** tab | Opens the 8-row opportunities board. | Click **Opportunities**. |

**Notes and limits**
- **Performance:** the page loads ~184 kB of JS (~60 kB gzipped) on the home screen. The Stellar SDK (~942 kB, ~256 kB gzipped) is in a separate chunk fetched only when you open **Learn** or **Verified Handles**.
- **Active tab** is highlighted with a rounded pill.
- **Footer** (bottom of every page): "Built for the Stellar community · lessons run live on Stellar testnet · Verified Handles is a client-side, SEP-2-shaped demo · SEP-2 spec" where "SEP-2 spec" is an external link to the Stellar protocol repository.
- **Browser support:** modern Chrome, Edge, Firefox, Safari. No mobile app; the layout is responsive but the tabs wrap at narrow widths.
- **Dead or disabled controls:** none in the shell.

---

## 2. Home screen

**What it is:** the landing view explaining the three pillars, with two shortcuts.

- **Headline:** "Learn Stellar by building."
- **"Start Lesson 1 — your first Stellar payment"** (primary button) — opens the Learn tab.
- **"See Verified Handles"** — opens the Verified Handles tab.
- **Four summary cards** (not clickable — they are explanation only): Learn, Showcase, Verified Handles, Grow.
- **No dead controls here.** The cards are deliberately static text.

---

## 3. Learn — interactive lessons with real testnet transactions

**What it is:** three data-driven lessons (`src/lesson/lesson1.js`, `lesson2.js`, `lesson3.js`) run by one shared runner (`LessonPage.jsx`). Every step explains the concept, exposes the exact code it runs via **Show me the code**, and executes it for real against Stellar's public testnet (Friendbot for funding, Horizon testnet for queries and transaction submission). Nothing is mocked; errors are shown as real errors.

### 3.1 Lesson picker

- Three cards at the top: **Lesson 1 — Your first Stellar payment** (4 steps), **Lesson 2 — Issue your own Stellar asset** (5 steps), **Lesson 3 — Pay with a memo** (4 steps).
- Click a card to switch lessons. The active card is highlighted.
- A completed lesson shows **✓ Completed** instead of its step count.
- Below the cards: **"N/3 lessons completed in this browser"** — completion is saved in `localStorage` under `stellarplaybook.progress.v1` (only lesson IDs and timestamps; no keys or addresses). This count survives a page reload.

### 3.2 Lesson runner (shared by all three lessons)

**Progress area**
- **"Step X of N"** pill, **"n/N steps done · every run is a real testnet call"**, and a progress bar.
- **Start over** button — clears all step results, open code panels and edited inputs for the current lesson. **Disabled** (greyed out) until at least one step has run. It does **not** remove a saved ✓ Completed lesson mark.

**Each step card**
- Numbered badge that turns into a green ✓ when the step is done.
- Step title and explanation.
- **Show me the code / Hide the code** toggle — reveals the exact code the step executes (for example `Operation.payment`, `Operation.changeTrust`, `Memo.text`, `Horizon.Server.loadAccount`). The panel is **read-only** — the code cannot be edited in the browser (editable inputs exist only where a step defines them, see Lesson 3).
- **Run this step** (primary button) — disabled until the previous step is done. A lock label **"🔒 finish step n first"** appears next to it. While running the button reads **Running…** and a line says "⏳ Running for real on Stellar testnet…".
- **Run again** — shown once a step is done. **Re-running any step invalidates every later step:** their results are cleared and they must be run again, so stale keypairs or hashes can never be paired with fresh ones.
- If a step fails, its real error message is shown in red and nothing is faked. The only special retry control is **Retry funding**, shown when Friendbot rate-limits the request (see Limits). For other errors, fix the input or click **Run again**.
- Results show a green confirmation line; values (public keys, secrets, tx hashes, memos) sit in labelled rows with a **Copy** button. After copying, the button reads **Copied ✓** for about 1.6 seconds.
- Secret keys (shown in step 1 of every lesson) are labelled as testnet-only; an amber warning banner at the top of every lesson says the same.
- When every step is done, a banner appears: **"🎉 Lesson complete — every step just ran for real on Stellar testnet. Progress is saved in this browser."** and the lesson's picker card changes to ✓ Completed.

**Defaults and limits**
- The first lesson (Lesson 1) is selected when you open the Learn tab.
- Switching lesson tabs discards the in-progress step results of the lesson you leave (completion marks persist; re-entering a lesson starts from step 1).
- Testnet XLM has no value. Testnet accounts and transactions are real on Stellar's test network and verifiable on a block explorer, but are not mainnet.
- Friendbot (Stellar's testnet funding service) can rate-limit or be temporarily slow. The app surfaces that as a real error with a **Retry funding** button; waiting a little and retrying is the fix.

### 3.3 Lesson 1 — Your first Stellar payment (4 steps)

| Step | What it does | Result shown |
|---|---|---|
| 1. Generate a keypair | Creates a random Stellar keypair in your browser (`Keypair.random()`). | "Public key (G…)" and "Secret (S…)" rows with Copy buttons (the secret is marked testnet-only), plus a note. The secret is kept only in memory for this run. |
| 2. Fund it on testnet with Friendbot | Calls Friendbot to create the account with testnet XLM. | "Account created and funded with 10,000 XLM." and a copyable **Friendbot tx** hash. (If the account already existed, it says so and shows no hash.) |
| 3. Send 10 XLM to a second account | Creates and funds a second random account, then signs and submits a **real 10 XLM payment** to it. | "Payment submitted and accepted by the network.", recipient address, **Tx hash**, and the ledger it settled in. |
| 4. Verify it on the explorer | Builds the explorer URL for your hash and checks that the explorer responds. | "Explorer responded: <status>", the **Explorer URL** with Copy, and the link **Open your transaction on testnet.steexp.com ↗**. |

### 3.4 Lesson 2 — Issue your own Stellar asset (5 steps)

Asset used: **PLAY** (asset code), issued amount **1000 PLAY**.

| Step | What it does | Result shown |
|---|---|---|
| 1. Create an issuer and a distribution account | Generates two keypairs. | **Issuer public key**, **Issuer secret**, **Distributor public key**, **Distributor secret** (secrets marked testnet-only), and a note that the issuer secret is the key that can create more PLAY. |
| 2. Fund both accounts with Friendbot | Funds both accounts with testnet XLM (two separate real Friendbot calls). | "Both accounts are live on testnet, funded with 10,000 XLM each." and copyable **Issuer funding tx** / **Distributor funding tx** hashes. |
| 3. Open a trustline for PLAY | The distributor signs a real `changeTrust` transaction for the PLAY asset issued by the issuer. | "Trustline created: the distributor now accepts PLAY.", **Trustline tx**, the **Asset** id (`PLAY:<issuer>`), and the ledger. |
| 4. Issue 1000 PLAY to the distributor | The issuer sends a real payment of 1000 PLAY to the distributor — on Stellar, issuing an asset is a payment from the issuer. | "Issued 1000 PLAY from the issuer to the distributor.", **Issuance tx**, and the ledger. |
| 5. Read the balance straight from Horizon | Loads the distributor account from Horizon and reads its PLAY balance. | "Horizon reports the distributor holds 1000.0000000 PLAY.", copyable **Balance** and **Asset issuer**, and the link **Open the distributor account on testnet.steexp.com ↗**. |

### 3.5 Lesson 3 — Pay with a memo (4 steps, editable inputs)

| Step | What it does | Result shown |
|---|---|---|
| 1. Create sender and recipient accounts | Generates two keypairs. | **Sender public key**, **Sender secret**, **Recipient public key**, **Recipient secret** (secrets marked testnet-only). |
| 2. Fund both accounts with Friendbot | Funds both with testnet XLM. | "Both accounts are live on testnet, funded with 10,000 XLM each." and copyable **Sender funding tx** / **Recipient funding tx** hashes. |
| 3. Send a payment with your amount and memo | Sends a real payment with a text memo attached to the transaction envelope (`Memo.text`). | Confirmation line "Sent <amount> XLM with memo “<memo>”", recipient, tx hash, and the ledger it settled in. |
| 4. Read the memo back from Horizon | Fetches the transaction from Horizon and reads `memo` and `memo_type`. | "Horizon confirms memo_type “text” with value “<memo>”." plus copyable **Memo**, **Memo type**, **Tx hash**, the settlement timestamp, and the link **Open the transaction on testnet.steexp.com ↗**. |

**Editable inputs on step 3** (the only editable inputs in the app):

| Input | Default | Limits and validation |
|---|---|---|
| **Amount (XLM)** | `25` | Free text, up to 12 characters; must match a positive decimal with at most 7 decimal places (Stellar's precision). Invalid input shows: "Amount must be a positive number with up to 7 decimals (Stellar's precision) — e.g. 25 or 0.5." |
| **Memo (text, max 28 bytes)** | `invoice-2026-001` | Input capped at 28 characters; the memo must be non-empty and at most 28 UTF-8 bytes (Stellar's text-memo limit). Errors: "Enter a memo — writing and verifying the memo is the point of this lesson." / "A Stellar text memo is limited to 28 bytes — shorten the memo (e.g. "invoice-2026-001")." |

Step 4 reads back the memo actually sent in step 3 (including your edit). Changing the inputs and clicking **Run again** re-sends a fresh payment and invalidates step 4 until it is re-run.

### 3.6 Not built in Learn

- No accounts, sign-in, progress sync across devices, or server-side leaderboard — progress is this browser's `localStorage` only.
- Code in the **Show me the code** panels cannot be edited and run.
- No Soroban smart-contract lesson yet (listed in Roadmap, Phase 2).

---

## 4. Showcase — 8 real Stellar projects with copyable snippets

**What it is:** eight real Stellar tools, tutorials, SDKs, a standard and contract examples. Every entry has a category pill, a name, a short description, a link to the real site (host name shown, opens in a new tab), a **Use in your app** code block, a **Copy** button, and a one-line note saying what the snippet does.

| # | Tag | Entry | Outbound link |
|---|---|---|---|
| 1 | Tutorial | BasicPay — the official tutorial app | `developers.stellar.org` (official example-application tutorial) |
| 2 | Wallet | Varial wallet (formerly Freighter) | `www.freighter.app` (301 → `varialwallet.com`) |
| 3 | Tool | Stellar Lab | `lab.stellar.org` |
| 4 | SDK | Stellar JavaScript SDK on GitHub | `github.com/stellar/js-stellar-sdk` |
| 5 | Docs | Stellar JS SDK API reference | `stellar.github.io/js-stellar-sdk` |
| 6 | Standard | SEP-0002: Federation protocol | `github.com/stellar/stellar-protocol` |
| 7 | Contracts | Smart contracts on Stellar — overview | `developers.stellar.org` (Soroban overview) |
| 8 | Examples | Soroban example contracts | `github.com/stellar/soroban-examples` |

**How to use:** click **Copy** on any card — the whole multi-line snippet goes to the clipboard and the button reads **Copied** for 2 seconds. Click the host link to open the real project in a new tab.

**Details**
- Snippets are real code or commands from each project's own documentation (npm installs, `requestAccess()` wallet flow, Horizon balance and payment code, a SEP-0002 federation `curl`, Stellar CLI contract commands). Multi-line snippets wrap inside the card.
- The clipboard write uses the Clipboard API with a hidden-textarea fallback for browsers or contexts that block it.
- **Link verification:** all 8 URLs were checked with curl on 2026-12-29. The full log — status codes, redirects, npm package checks and excluded dead links — lives in the comment at the top of `src/pages/seed.js`. One link (`www.freighter.app`) returns 301 to `varialwallet.com`, which returns 200; browsers follow it automatically.
- In the tab's data, no URL appears twice and no URL is shared with Opportunities (enforced by `tests/seed-data.test.mjs`).

---

## 5. Opportunities — 8 hand-verified funding and learning routes

**What it is:** a board of real Stellar ecosystem programmes. Each row has a category pill, a title, a short description, and an action link (Apply, Browse funding, Read the docs, Play quests, See opportunities, View hackathon, See events, Join the community) that opens the real page in a new tab.

| # | Tag | Opportunity | Outbound link |
|---|---|---|---|
| 1 | Grant | Stellar Community Fund (SCF) | `communityfund.stellar.org` |
| 2 | Funding | Stellar Grants & Funding hub | `stellar.org/grants-and-funding` |
| 3 | Docs | Stellar developer docs & quickstart | `developers.stellar.org/docs` |
| 4 | Learn by doing | Stellar Quest | `quest.stellar.org` |
| 5 | Programs | Rise In — Stellar programs | `risein.com/stellar` |
| 6 | Hackathon | Stellar Hacks: Full Orbit (DoraHacks) | `dorahacks.io` hackathon page |
| 7 | Events | Stellar Events Hub | `stellar.org/events` |
| 8 | Community | Stellar Community hub | `stellar.org/community` |

**Details**
- All 8 links were checked on 2026-12-29 (the verification table lives at the top of `src/pages/seed.js`). Dead links found during verification (`stellar.org/fund`, `www.stellar.org/fund`) were replaced, not kept.
- The DoraHacks page blocks curl's default user agent (HTTP 405) but loads normally in a browser (HTTP 200 with a browser user agent).
- The hackathon entry states the deadline shown on the DoraHacks page at verification time (2027-01-01 17:00 UTC, an extension of the original 2026-12-29 20:00 UTC deadline). The app does not track deadlines live — always confirm on the linked page.

---

## 6. Verified Handles — client-side, SEP-2-shaped demo registry

**What it is:** a working demonstration of the anti-spoofing idea behind the product: one unique username bound to one Stellar address, resolved the way SEP-2 federation resolves `name*domain`, plus a reverse lookup you run before sending.

**Honest scope (stated in the UI):** everything runs in your browser. The registry is `localStorage` only — **not on-chain and not server-backed** in Phase 1. The lookup functions return SEP-2-shaped response fields (`account_id`, `memo`, `memo_type`) so a live federation server can replace them in Phase 2.

**Header pills:** "Phase 1: client-side demo registry" and "Phase 2: real federation server (SEP-2)". Demo domain: `demo.stellarplaybook.dev`.

### 6.1 Four modes

**1 · Register** *(default mode)*
- Enter a **Username** and a **Stellar account ID** (56 characters, starts with G), then click **Register handle**.
- Username rules: trimmed, lowercased, no `*`, no `>`, no whitespace, maximum 64 characters. The `*demo.stellarplaybook.dev` part is added automatically.
- Address rules: must be 56 characters in Stellar's base32 alphabet **and pass Stellar's built-in StrKey CRC16 checksum** (`StrKey.isValidEd25519PublicKey`). A character-swapped or mistyped address is rejected with: "That address fails Stellar's built-in checksum — one or more characters are wrong or swapped. Copy it again from the wallet; a typo'd address can never be a real account."
- Uniqueness: each username can be claimed once, and each address can hold only one handle — so reverse verification is always unambiguous. Clashes explain which rule was hit.
- On success the inputs clear; a green box shows the full SEP-2-style address and `account_id`, each with a **Copy** button, plus the note that the mapping is stored in this browser's `localStorage` only.
- Saved registrations persist under `localStorage` key `stellarplaybook.handles.v1` (falls back to in-memory if storage is unavailable). Invalid or corrupt stored entries are dropped on load.

**2 · Resolve**
- Type a bare username (e.g. `stella`) or a full handle (`stella*demo.stellarplaybook.dev`), click **Resolve**.
- On success it shows the resolved address, the `account_id`, `memo: none`, and a four-step explanation of how a real SEP-2 wallet resolves it (`/.well-known/stellar.toml` → `FEDERATION_SERVER` → `GET ?type=name&q=…` → `{ "account_id": "G…", "memo_type": "none" }`).
- Errors: empty input, missing username before `*`, a different domain ("This demo registry only serves *demo.stellarplaybook.dev. Other domains need a live federation query (Phase 2)."), or a name that is not registered in this demo registry.

**3 · Reverse verify** — the anti-spoof check
- Paste any G… address and click **Verify address**. Three outcomes:
  - **Known address → green "✓ Verified"** box: "This address belongs to `<handle>*demo.stellarplaybook.dev`." with a copyable handle row.
  - **Well-formed but unknown address → warning**: "⚠ No verified handle — this address is anonymous. Verify with the receiver before sending." plus a note that this checked only the demo registry.
  - **Malformed or checksum-invalid address → red error** explaining the shape rules or the checksum failure.

**4 · One-time tag**
- For shared handles (exchanges, shared accounts). Enter a handle (a seeded one or one you registered; the last handle you registered is pre-filled), click **Generate one-time tag**.
- Returns a fresh tag of the form `otp-<6 random chars>.<handle>*demo.stellarplaybook.dev` and an 8-character random memo, each with **Copy**. The suffix uses an unambiguous alphabet (no `l`, `1`, `o`, `0`).
- **What is honest about it:** the tag and memo are generated locally with `crypto.getRandomValues`. The one-time *expiry* behaviour described on the page (a tag resolving once, then expiring) requires a federation server and is **Phase 2**; in this demo the tag is simply a fresh random string you can inspect.

### 6.2 Demo users list

- Two seeded users appear at the bottom: **stella** and **orbitaldev**, each shown with a "demo seed" pill, their full handle and their G… address. Handles you register appear below with a "yours (this browser)" pill.
- The seeded G… keys are **checksum-valid Stellar public keys generated for this demo** (their secret keys were discarded). They are **not funded accounts**, hold nothing, and exist only so resolve and reverse-verify work immediately. The list's heading and caption say so in the UI.

### 6.3 Not built in Verified Handles (Phase 2 backlog)

- No real federation server, no `stellar.toml` hosting, no on-chain registry, no server-side uniqueness across devices or browsers.
- No wallet sign-in proving ownership of an address (so a registered handle is a self-declared binding in this browser, not a verified identity claim).
- One-time tags do not actually expire server-side yet.

---

## 7. Running it locally

```bash
npm install
npm run dev      # development server, default http://localhost:5173
npm test         # vitest: 54 tests (handle registry 29, lessons 13, seed data 12)
npm run build    # production bundle in dist/
npm run preview  # serve the production build locally
```

- **Requirements:** Node 18+ and a browser. No API keys, no database, no server code.
- **Network:** lessons talk directly to Stellar testnet: Friendbot (`friendbot.stellar.org`) and Horizon (`horizon-testnet.stellar.org`). Showcase, Opportunities and the local parts of Verified Handles work offline.
- **Tests cover:** handle registry rules and StrKey checksum rejection; lesson structure, input definitions and code-panel content for all three lessons; lesson progress helpers; seed-data integrity (counts ≥ 8, non-empty fields, https-only, no duplicate IDs or URLs, no Showcase↔Opportunities URL overlap, snippets are code not bare URLs).
- **Smoke scripts (optional, real testnet):**
  - `node scripts/testnet-smoke.mjs` — Lesson 1 path; log in `scripts/evidence.txt`.
  - `node scripts/lesson2-smoke.mjs` — Lesson 2 path (trustline + issuance + balance); log in `scripts/evidence-lesson2.txt`.
  - `node scripts/lesson3-smoke.mjs` — Lesson 3 path (memo payment + read-back); log in `scripts/evidence-lesson3.txt`.
  Each script prints real transaction hashes and overwrites its own log; they import the same `src/lesson/stellar.js` helpers the browser lesson uses.

---

## 8. Known limits and honest gaps

| Area | Status |
|---|---|
| Lessons 1–3 on Stellar testnet | **Real** — every run creates fresh testnet accounts and real transactions; errors are shown, never hidden. |
| Progress marks | **Local only** — `localStorage`; clearing browser storage resets them. |
| Showcase / Opportunities links | **Real and curl-verified on 2026-12-29**; external sites can change after that date. |
| Verified Handles registry | **Demo** — client-side `localStorage`, SEP-2-shaped responses, checksum-valid demo keys that are not funded accounts. |
| One-time tag expiry | **Not built** — tag and memo are generated locally; server-side single-use expiry is Phase 2. |
| Accounts, sign-in, DMs | **Not built** — Phase 2. |
| Editable code in lesson panels | **Not built** — panels are read-only; only Lesson 3 has editable amount/memo inputs. |
| Soroban contract lesson, demo video | **Not built** — Roadmap Phase 2. |

Nothing in the UI claims a capability that is not in this table: demo features are labelled "demo" or "Phase 2" where they appear, and the footer states the split on every page.

---

## 9. Guided tour

Open **`docs/tour/onboarding.html`** by double-clicking it. It is a single self-contained file (screenshots embedded as data URIs, no external requests, no scripts that save or post anything) with 7 numbered slides:

1. The landing page
2. Lesson 1 — a real testnet payment, with the code panel and tx hash called out
3. Lesson 3 — editable amount and memo inputs
4. Lesson 3 — the memo read back from Horizon
5. Showcase — 8 projects with copyable snippets
6. Opportunities — 8 verified programmes
7. Verified Handles — reverse verification with StrKey checksum validation

Navigate with **Next → / ← Back**, the arrow keys (**←** / **→**), **Home / End**, the dot buttons, or the numbered callouts listed under each screenshot. Every screenshot was captured from the production build on 2026-12-29, and the transactions shown in them are real testnet transactions.
