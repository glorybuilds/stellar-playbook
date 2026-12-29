# Constella / Stellar Commons — Feature Guide

**What shipped:** Constella / Stellar Commons, a frontend-only interactive Stellar learning app — 3 real-testnet lessons (local key generation, live testnet transactions and network reads), a Showcase of 8 real Stellar projects with copyable snippets, a free Marketplace of 6 sibling hackathon builds (each with an honest status note), 8 hand-verified funding/learning Opportunities, and Verified Handles (a client-side, SEP-2-shaped demo registry with StrKey checksum validation).

- **Live app:** <https://glorybuilds.github.io/stellar-playbook/>
- **Source:** <https://github.com/glorybuilds/stellar-playbook>
- **Guided tour (self-contained, real screenshots):** [`docs/tour/onboarding.html`](tour/onboarding.html) — double-click to open, use ← / → or the buttons.
- **Demo video:** [`demo-video.mp4`](../demo-video.mp4) (hosted copy: <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4>) — 1920×1080, 30 fps, H.264 + AAC, 163.2 s, 19 scenes, narrated (Windows SAPI Zira), recorded against the live site with the `demo-video` skill; storyboard in [`docs/demo/storyboard.json`](demo/storyboard.json), notes in [`docs/demo/README.md`](demo/README.md). See §11.
- **Completion record:** [`DONE.md`](../DONE.md) and [`SUBMISSION.md`](../SUBMISSION.md) (repo root).
- **Verified:** every feature below was checked in a real browser against the production build (`vite preview` of `npm run build`) and against the live GitHub Pages site on 2026-12-29, with zero console errors. Unit tests: `npm test` → **114 tests in 8 files** (`tests/*.test.js`).

This guide is written from the shipped build, not from the plan. Where something is a demo or not built yet, it says so.

---

## 1. App shell

**What it is:** one page with five tabs and a home screen (the logo opens Home; no tab is highlighted there); no router, no backend, no API keys.

| Control | What it does | How to use |
|---|---|---|
| **✦ Constella / Stellar Commons** (logo, top-left) | Returns to the home screen from any tab. | Click it. |
| **Learn** tab | Opens the interactive lessons (the default lesson is Lesson 1). | Click **Learn**. First time only: a short "Loading…" text appears while the Stellar SDK chunk downloads. |
| **Showcase** tab | Opens the 8-card project showcase. | Click **Showcase**. |
| **Marketplace** tab | Opens the 6-listing sibling-project Marketplace. | Click **Marketplace**. |
| **Verified Handles** tab | Opens the handle demo. | Click **Verified Handles**. Loads the SDK chunk on first open. |
| **Opportunities** tab | Opens the 8-row opportunities board. | Click **Opportunities**. |

**Notes and limits**
- **Performance:** the home screen loads about 199 kB of JS (~65 kB gzipped), which also contains Showcase, Marketplace and Opportunities. The Stellar SDK (~941 kB, ~256 kB gzipped) is in a separate chunk fetched only when you open **Learn** or **Verified Handles**; the lesson runner and handle demo are separate lazy chunks too.
- **Active tab** is highlighted with a rounded pill; the navigation has `aria-label="Main"` and the active tab is marked with `aria-current="page"`.
- **Keyboard focus** is visible on every button, tab and input (`:focus-visible` outline).
- **Footer** (bottom of every page): "Built for the Stellar community · lessons do real keygen and live testnet calls · Verified Handles is a client-side, SEP-2-shaped demo · SEP-2 spec" where "SEP-2 spec" is an external link to the Stellar protocol repository.
- **Browser support:** modern Chrome, Edge, Firefox, Safari. No mobile app; the layout is responsive but the tabs wrap at narrow widths.
- **Dead or disabled controls:** none in the shell.

---

## 2. Home screen

**What it is:** the landing view explaining the product, with two shortcuts.

- **Headline:** "Learn Stellar by building."
- **Lede:** "Not a course you read — a class you do. Every step explains the code, then does real work with one click: keys generated in your browser, transactions and reads on Stellar's test network. Learn by doing, see what others built, browse projects you can integrate in the Marketplace, and try a demo of an address-spoofing check with handles."
- **"Start Lesson 1 — your first Stellar payment"** (primary button) — opens the Learn tab.
- **"See Verified Handles"** — opens the Verified Handles tab.
- **Five summary cards** (not clickable — they are explanation only):
  - **Learn** — "Three interactive lessons: generate keys in your browser and send real transactions on Stellar testnet. Show-me-the-code on every step."
  - **Marketplace** — "6 sibling hackathon builds listed free — what each one is, how it was built, how to integrate it and where to reach out." (the count comes from `MARKETPLACE.length`, not hard-coded)
  - **Showcase** — "Real Stellar projects and tools, each with a snippet you can copy straight into your own build."
  - **Verified Handles** — "One username per address, as Stellar's SEP-2 federation describes. A client-side demo of an address-spoofing check — real server and wallet ownership proof are Phase 2."
  - **Grow** — "Grants, hackathons and programs in the Stellar ecosystem — verified links to your next step."
- **No dead controls here.** The cards are deliberately static text.

---

## 3. Learn — interactive lessons with real testnet transactions

**What it is:** three data-driven lessons (`src/lesson/lesson1.js`, `lesson2.js`, `lesson3.js`) run by one shared runner (`LessonPage.jsx`). Every step explains the concept, shows the core code it runs (trimmed of UI plumbing) via **Show me the code**, and then does real work: key generation happens locally in your browser, while funding, payments, trustlines, issuance and balance/memo/explorer reads are live calls to Stellar's public testnet (Friendbot for funding, Horizon testnet for queries and transaction submission). Nothing is mocked; errors are shown as real errors.

**Lesson header:** "Learn Stellar by building" and the summary "Real classes, not slideshows. Pick a lesson — keys are generated in your browser, and funding, payments, trustlines and reads are live calls to Stellar's public testnet. Every step shows the core code it runs (trimmed of UI plumbing)."

### 3.1 Lesson picker

- Three cards at the top: **Lesson 1 — Your first Stellar payment** (4 steps), **Lesson 2 — Issue your own Stellar asset** (5 steps), **Lesson 3 — Pay with a memo** (4 steps).
- Click a card to switch lessons. The active card is highlighted. Keyboard: the lesson tabs implement the ARIA tab pattern (`role="tab"`, `aria-selected`, `aria-controls`, roving `tabIndex`) and respond to **← / →** arrow keys; the runner is the associated `tabpanel`.
- A completed lesson shows **✓ Completed** instead of its step count.
- Below the cards: **"N/3 lessons completed in this browser"** — completion is saved in `localStorage` under `stellarplaybook.progress.v1` (only lesson IDs and timestamps; no keys or addresses). This count survives a page reload.

### 3.2 Lesson runner (shared by all three lessons)

**Progress area**
- **"Step X of N"** pill, **"n/N steps done · every step does real work — local key generation, a live testnet transaction or a network read"**, and a progress bar.
- **Start over** button — clears all step results, open code panels and edited inputs for the current lesson. **Disabled** (greyed out) until at least one step has run. It does **not** remove a saved ✓ Completed lesson mark.

**Each step card**
- Numbered badge that turns into a green ✓ when the step is done.
- Step title and explanation.
- **Show me the code / Hide the code** toggle — reveals the core code the step runs (for example `Operation.payment`, `Operation.changeTrust`, `Memo.text`, `Horizon.Server.loadAccount`), trimmed of UI plumbing. The panel is **read-only** — the code cannot be edited in the browser (editable inputs exist only where a step defines them, see Lesson 3).
- **Run this step** (primary button) — disabled until the previous step is done. A lock label **"🔒 finish step n first"** appears next to it. While running the button reads **Running…** and a line says "⏳ Running for real — local key generation or a live testnet call…" (`role="status"`, so screen readers announce it).
- **Run again** — shown once a step is done. **Re-running any step invalidates every later step:** their results are cleared and they must be run again, so stale keypairs or hashes can never be paired with fresh ones. A slow in-flight result from an older run is discarded when it resolves (a run-token guard; covered by unit tests), so it cannot bring stale state back after a re-run or **Start over**.
- If a step fails, its real error message is shown in red and nothing is faked. The only special retry control is **Retry funding**, shown when Friendbot rate-limits the request (see Limits). For other errors, fix the input or click **Run again**.
- Results show a green confirmation line; values (public keys, secrets, tx hashes, memos) sit in labelled rows with a **Copy** button. After a successful copy the button reads **Copied ✓** for about 1.6 seconds; if the browser blocks both the Clipboard API and the fallback, it reads **Copy failed** and the value stays selectable. A visually hidden `aria-live="polite"` region announces "Copied to clipboard" or "Copy failed".
- Secret keys (shown in step 1 of every lesson) are labelled as testnet-only; an amber warning banner at the top of every lesson says the same.
- When every step is done, a banner appears: **"🎉 Lesson complete — every step ran for real: keys generated in your browser, transactions and network reads on Stellar testnet. Progress is saved in this browser."** and the lesson's picker card changes to ✓ Completed.

**Defaults and limits**
- The first lesson (Lesson 1) is selected when you open the Learn tab.
- Switching lesson tabs discards the in-progress step results of the lesson you leave (completion marks persist; re-entering a lesson starts from step 1).
- Testnet XLM has no value. Testnet accounts and transactions are real on Stellar's test network and verifiable on a block explorer, but are not mainnet.
- Friendbot (Stellar's testnet funding service) can rate-limit or be temporarily slow. The app surfaces that as a real error with a **Retry funding** button; waiting a little and retrying is the fix.
- Lesson footer note: "Lesson runs 100% in your browser against Stellar's public testnet — no API keys, no backend. Re-run it as many times as you like; a full run creates fresh accounts and new transactions you can verify on the explorer. Key generation happens locally in your browser; funding, payments, trustlines and reads are live calls to Stellar testnet."

### 3.3 Lesson 1 — Your first Stellar payment (4 steps)

| Step | What it does | Result shown |
|---|---|---|
| 1. Generate a keypair | Creates a random Stellar keypair locally in your browser (`Keypair.random()`) — no network call. | "Public key (G…)" and "Secret (S…)" rows with Copy buttons (the secret is marked testnet-only), plus a note. The secret is kept only in memory for this run. |
| 2. Fund it on testnet with Friendbot | Calls Friendbot to create the account with testnet XLM. | "Account created and funded with 10,000 XLM." and a copyable **Friendbot tx** hash. (If the account already existed, it says so and shows no hash.) |
| 3. Send 10 XLM to a second account | Creates and funds a second random account, then signs and submits a **real 10 XLM payment** to it. | "Payment submitted and accepted by the network.", recipient address, **Tx hash**, and the ledger it settled in. |
| 4. Verify it on the explorer | Builds the explorer URL for your hash and checks that the explorer responds. | "Explorer responded: <status>", the **Explorer URL** with Copy, and the link **Open your transaction on testnet.steexp.com ↗**. |

### 3.4 Lesson 2 — Issue your own Stellar asset (5 steps)

Asset used: **PLAY** (asset code), issued amount **1000 PLAY**.

| Step | What it does | Result shown |
|---|---|---|
| 1. Create an issuer and a distribution account | Generates two keypairs locally. | **Issuer public key**, **Issuer secret**, **Distributor public key**, **Distributor secret** (secrets marked testnet-only), and a note that the issuer secret is the key that can create more PLAY. |
| 2. Fund both accounts with Friendbot | Funds both accounts with testnet XLM (two separate real Friendbot calls). | "Both accounts are live on testnet, funded with 10,000 XLM each." and copyable **Issuer funding tx** / **Distributor funding tx** hashes. |
| 3. Open a trustline for PLAY | The distributor signs a real `changeTrust` transaction for the PLAY asset issued by the issuer. | "Trustline created: the distributor now accepts PLAY.", **Trustline tx**, the **Asset** id (`PLAY:<issuer>`), and the ledger. |
| 4. Issue 1000 PLAY to the distributor | The issuer sends a real payment of 1000 PLAY to the distributor — on Stellar, issuing an asset is a payment from the issuer. | "Issued 1000 PLAY from the issuer to the distributor.", **Issuance tx**, and the ledger. |
| 5. Read the balance straight from Horizon | Loads the distributor account from Horizon and reads its PLAY balance. | "Horizon reports the distributor holds 1000.0000000 PLAY.", copyable **Balance** and **Asset issuer**, and the link **Open the distributor account on testnet.steexp.com ↗**. |

### 3.5 Lesson 3 — Pay with a memo (4 steps, editable inputs)

| Step | What it does | Result shown |
|---|---|---|
| 1. Create sender and recipient accounts | Generates two keypairs locally. | **Sender public key**, **Sender secret**, **Recipient public key**, **Recipient secret** (secrets marked testnet-only). |
| 2. Fund both accounts with Friendbot | Funds both with testnet XLM. | "Both accounts are live on testnet, funded with 10,000 XLM each." and copyable **Sender funding tx** / **Recipient funding tx** hashes. |
| 3. Send a payment with your amount and memo | Validates the inputs, then sends a real payment with a text memo attached to the transaction envelope (`Memo.text`). | Confirmation line "Sent <amount> XLM with memo “<memo>”", recipient, tx hash, and the ledger it settled in. |
| 4. Read the memo back from Horizon | Fetches the transaction from Horizon and reads `memo` and `memo_type`. | "Horizon confirms memo_type “text” with value “<memo>”." plus copyable **Memo**, **Memo type**, **Tx hash**, the settlement timestamp, and the link **Open the transaction on testnet.steexp.com ↗**. |

**Editable inputs on step 3** (the only editable inputs in the app; validation lives in `src/lesson/validate.js` and runs before any network call):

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

**What it is:** eight real Stellar tools, tutorials, SDKs, a standard and contract examples, under a visible page heading (**Showcase**, an `h1`). Every entry has a category pill, a name, a short description, a link to the real site (host name shown, opens in a new tab), a **Use in your app** code block, a **Copy** button, and a one-line note saying what the snippet does.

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

**How to use:** click **Copy** on any card — the whole multi-line snippet goes to the clipboard and the button reads **Copied** for 2 seconds. If the browser blocks both the Clipboard API and the fallback, the button reads **Copy failed** instead of pretending, and a hidden `aria-live` region announces the outcome. Click the host link to open the real project in a new tab.

**Details**
- Snippets are real code or commands from each project's own documentation (npm installs, `requestAccess()` wallet flow, Horizon balance and payment code, a SEP-0002 federation `curl`, Stellar CLI contract commands). Multi-line snippets wrap inside the card.
- The button is the shared component `src/components/CopyButton.jsx` (used by Showcase and Marketplace) on top of the clipboard helper `src/utils/clipboard.js`: Clipboard API with a hidden-textarea fallback for browsers or contexts that block it, returning `true`/`false` so callers can show the real result.
- **Link verification:** all 8 URLs were checked with curl on 2026-12-29. The full log — status codes, redirects, npm package checks and excluded dead links — lives in the comment at the top of `src/pages/seed.js`. One link (`www.freighter.app`) returns 301 to `varialwallet.com`, which returns 200; browsers follow it automatically.
- In the tab's data, no URL appears twice and no URL is shared with Opportunities (enforced by `tests/seed-data.test.js`).

---

## 5. Marketplace — 6 free sibling hackathon builds

**What it is:** a free, hand-curated list of six sibling projects from Stellar Hacks: Full Orbit under the `h1` **Marketplace**. Under the title: "Free listings from sibling Stellar Hacks: Full Orbit builds. Every card says what it is, how it was built, how to integrate it and where to reach out." and a meta line: "6 listings · links and facts checked 2026-12-29 · free to list, no paid placement · each listing is a public GitHub repository."

**Each card** (two columns on desktop, one on narrow screens) has:
- Three pills: the category tag, **Free**, and **by <owner>**.
- An `h2` project name.
- Four labelled parts: **What it is**, **How it was built**, **How to integrate**, **Where to reach out** (a link to the owner's GitHub issues, opens in a new tab).
- An **Honest status** block: the real gaps and limits of that project.
- **Quick start**: the command to run it locally in a code block with a **Copy** button, then the repository link and, for Proofgate only, a **Live dashboard** link.

| # | Listing | Tag | By | Quick start | Links |
|---|---|---|---|---|---|
| 1 | **TrustLayer** | Escrow · Agent payments | eleven-smg | `npm install && npm run dev:api   # backend on http://127.0.0.1:8787` | [repo](https://github.com/eleven-smg/trustlayer) · [issues](https://github.com/eleven-smg/trustlayer/issues) |
| 2 | **Guardrail** | Spending rules · Subscriptions | eleven-smg | `npm install && npm run test:contracts && npm test` | [repo](https://github.com/eleven-smg/guardrail) · [issues](https://github.com/eleven-smg/guardrail/issues) |
| 3 | **PayPerPage** | x402 · Publisher paywall | eleven-smg | `pnpm install && pnpm run setup && pnpm run judge` | [repo](https://github.com/eleven-smg/payperpage) · [issues](https://github.com/eleven-smg/payperpage/issues) |
| 4 | **Telegram Stellar Pay (OrbitPay)** | Telegram · Social payments | eleven-smg | `pnpm install && pnpm setup && pnpm dev   # then open http://localhost:5173` | [repo](https://github.com/eleven-smg/telegram-stellar-pay) · [issues](https://github.com/eleven-smg/telegram-stellar-pay/issues) |
| 5 | **Proof of Impact** | Milestone funding · Escrow | eleven-smg | `pnpm install && pnpm judge   # then open http://localhost:5173` | [repo](https://github.com/eleven-smg/proof-of-impact) · [issues](https://github.com/eleven-smg/proof-of-impact/issues) |
| 6 | **Proofgate** | Soroban upgrades · Verifier | Soro-merge | `powershell -ExecutionPolicy Bypass -File scripts/demo.ps1` | [repo](https://github.com/Soro-merge/proofgate) · [issues](https://github.com/Soro-merge/proofgate/issues) · [live dashboard](https://soro-merge.github.io/proofgate/) |

**What each Honest status says (short form)**
- **TrustLayer:** early prototype — frontend is a scaffold only, `agents/` holds only a `package.json`, x402 endpoints are placeholder stubs, `npm run judge` / `seed` / `smoke` point at scripts not in the repo yet, the escrow `fund()` policy hook is not active, and the policy API signs with committed testnet-only keys and is not admin-gated (do not expose it publicly). No hosted demo; testnet only, no audit. Needs Node 24+.
- **Guardrail:** the README is a short summary and SUBMISSION.md was marked in progress; no hosted demo linked when checked (GitHub Pages 404) — run it locally. Testnet only; MIT.
- **PayPerPage:** testnet only — TUSD is the project's own demo token (not Circle USDC), the browser demo uses an embedded testnet key, storage is a JSON file, no hosted demo linked. Needs Node 22+; MIT.
- **Telegram Stellar Pay:** no root README at check time (docs live in SUBMISSION.md, MAP.md and `docs/`); a live bot needs a BotFather token and a public HTTPS host (human steps in SUBMISSION.md). Testnet only, demo TUSD; no hosted demo linked.
- **Proof of Impact:** testnet only (demo TUSD); some actions are API/script only — evidence upload, refund claim, expiry, factory launch and judge seed are not wired as UI buttons. No hosted demo linked. Needs Node 22.6+.
- **Proofgate:** the default demo is an offline replay against the recorded testnet IDs; publishing a fresh attestation needs `--live` plus the Stellar CLI and a testnet identity. Maintained under Soro-merge; MIT.

**How to use:** click **Copy** to copy the quick-start command (shared Copy button, same behaviour as Showcase: Copied → Copy failed if the browser blocks the clipboard). Click **Where to reach out** / the repository link / **Live dashboard** to open the real page in a new tab.

**Details**
- Listings are **free**: no payment, no sign-up, no paid placement. Listings are curated by hand and nothing is published automatically. The page footer says: "Want a project listed here? Listings are free — open an issue at github.com/glorybuilds/stellar-playbook/issues ↗ with a link to the public repo."
- **Fact checking (2026-12-29, ~12:15–12:25 UTC):** each fact was checked against the project's own GitHub repository (GitHub API 200 for all six, default branch `main`), its README (or `SUBMISSION.md` + `MAP.md` for Guardrail and Telegram Stellar Pay), and `package.json`. Hosted pages were probed: Proofgate's dashboard returns 200; the `eleven-smg.github.io` pages returned 404 at check time, so those listings say there was no hosted demo linked. The full log is the comment at the top of `src/pages/marketplace.js`; the date shown on the page is `MARKETPLACE_CHECKED`.
- **Not an endorsement or audit:** listings describe third-party sibling projects and quote their own docs and status; external repos and links can change after 2026-12-29.
- **Tests:** `tests/marketplace.test.js` (9 tests) checks the six listings exist exactly once, every field is non-empty, every listing is `Free`, links are https-only GitHub repos/issues, quick starts are commands and contain no placeholder text, the check date is present, the tab is registered, every card label is rendered, and Showcase/Marketplace reuse `CopyButton` instead of duplicating clipboard code.
- **Not built in Marketplace (Phase 1):** no accounts, payments, checkout, submissions form, search, or database. No paid/escrowed transactions (that is Phase 3). No live data fetching from the listed repos.

---

## 6. Opportunities — 8 hand-verified funding and learning routes

**What it is:** a board of real Stellar ecosystem programmes under a visible page heading (**Opportunities**, an `h1`). Each row has a category pill, a title, a short description, and an action link (Apply, Browse funding, Read the docs, Play quests, See opportunities, View hackathon, See events, Join the community) that opens the real page in a new tab.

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

## 7. Verified Handles — client-side, SEP-2-shaped demo registry

**What it is:** a working demonstration of the anti-spoofing idea behind the product: one unique username bound to one Stellar address, resolved the way SEP-2 federation resolves `name*domain`, plus a reverse lookup you run before sending. The page header is an `h1`: **Verified Handles**.

**Honest scope (stated in the UI):** the lead paragraph says "Verified Handles is a Phase 1 demo of that idea: one unique username mapped to a G… address with SEP-2 federation-shaped lookups — pay stella\*demo.stellarplaybook.dev instead of a 56-character string. Everything below runs in your browser: the registry is localStorage only, not on-chain and not server-backed, and registrations are self-declared (no wallet signature is checked yet — Phase 2)." The lookup functions return SEP-2-shaped response fields (`account_id`, `memo`, `memo_type`) so a live federation server can replace them in Phase 2.

**Header pills:** "Phase 1: client-side demo registry" and "Phase 2: real federation server (SEP-2)". Demo domain: `demo.stellarplaybook.dev`.

### 7.1 Four modes

The four mode buttons implement the ARIA tab pattern (`role="tablist"` / `role="tab"` / `role="tabpanel"`, `aria-selected`, roving `tabIndex`) and respond to **← / →** arrow keys.

**1 · Register** *(default mode)*
- Enter a **Username** and a **Stellar account ID** (56 characters, starts with G), then click **Register handle**.
- Username rules: trimmed, lowercased, no `*`, no `>`, no whitespace, maximum 64 characters. The `*demo.stellarplaybook.dev` part is added automatically.
- Address rules: must be 56 characters in Stellar's base32 alphabet **and pass Stellar's built-in StrKey CRC16 checksum** (`StrKey.isValidEd25519PublicKey`). A character-swapped or mistyped address is rejected with: "That address fails Stellar's built-in checksum — one or more characters are wrong or swapped. Copy it again from the wallet; a typo'd address can never be a real account."
- Uniqueness: each username can be claimed once, and each address can hold only one handle — so reverse verification is always unambiguous. Clashes explain which rule was hit.
- On success the inputs clear; a green box shows the full SEP-2-style address and `account_id`, each with a **Copy** button, plus the note that the mapping is stored in this browser's `localStorage` only and: **"Phase 1 checks no wallet signature: a registration is a self-declared binding, not proof of ownership."**
- Saved registrations persist under `localStorage` key `stellarplaybook.handles.v1` (falls back to in-memory if storage is unavailable). Invalid or corrupt stored entries are dropped on load.

**2 · Resolve**
- Type a bare username (e.g. `stella`) or a full handle (`stella*demo.stellarplaybook.dev`), click **Resolve**.
- On success it shows the resolved address, the `account_id`, `memo: none`, and a four-step explanation of how a real SEP-2 wallet resolves it (`/.well-known/stellar.toml` → `FEDERATION_SERVER` → `GET ?type=name&q=…` → `{ "account_id": "G…", "memo_type": "none" }`).
- Errors: empty input, missing username before `*`, a different domain ("This demo registry only serves *demo.stellarplaybook.dev. Other domains need a live federation query (Phase 2)."), or a name that is not registered in this demo registry.

**3 · Reverse verify** — the anti-spoof check
- Intro line: "This checks this browser's demo registry only."
- Paste any G… address and click **Verify address**. Three outcomes:
  - **Known address → green "✓ Has a handle (demo)" box**: "This address is registered to `<handle>*demo.stellarplaybook.dev` in this browser's demo registry." with a copyable handle row, and the disclaimer: "The mapping is self-declared in this browser — no wallet signature was checked, so ownership is not proven yet. Phase 2: wallet sign-in plus a live federation server turn this into a real verification."
  - **Well-formed but unknown address → warning**: "⚠ No handle found — treat this address as anonymous and verify with the receiver before sending." plus the note "Checked against this demo registry only. Phase 2: wallets run this same check against a live federation server, so the warning works for real addresses everywhere."
  - **Malformed or checksum-invalid address → red error** explaining the shape rules or the checksum failure.

**4 · One-time tag**
- For shared handles (exchanges, shared accounts). Enter a handle (a seeded one or one you registered; the last handle you registered is pre-filled), click **Generate one-time tag**.
- Returns a fresh tag of the form `otp-<6 random chars>.<handle>*demo.stellarplaybook.dev` and an 8-character random memo, each with **Copy**. The suffix uses an unambiguous alphabet (no `l`, `1`, `o`, `0`).
- **What is honest about it:** the tag and memo are generated locally with `crypto.getRandomValues`. The one-time *expiry* behaviour described on the page (a tag resolving once, then expiring) requires a federation server and is **Phase 2**; in this demo the tag is simply a fresh random string you can inspect.

Copy buttons inside the handle demo read **Copied!** for ~1.6 s on success or **Copy failed** if the browser blocks the clipboard, with a hidden `aria-live` announcement.

### 7.2 Demo users list

- Two seeded users appear at the bottom: **stella** and **orbitaldev**, each shown with a "demo seed" pill, their full handle and their G… address. Handles you register appear below with a "yours (this browser)" pill.
- The list heading is **"Demo users — sample keys, not accounts anyone controls"** and the caption reads: "Their secret keys were discarded, so nobody can sign for them and anything sent to one of these addresses is unrecoverable. Treat them as sample data, never as payment destinations."
- The seeded G… keys are **checksum-valid Stellar public keys generated for this demo** (their secret keys were discarded). They exist only so resolve and reverse-verify work immediately. Note: during testing on 2026-12-29 an automated judge probe funded the `stella` seed address with testnet XLM (testnet only); its secret key remains unknown to everyone, so the warning above still applies.

### 7.3 Not built in Verified Handles (Phase 2 backlog)

- No real federation server, no `stellar.toml` hosting, no on-chain registry, no server-side uniqueness across devices or browsers.
- No wallet sign-in proving ownership of an address (so a registered handle is a self-declared binding in this browser, not a verified identity claim).
- One-time tags do not actually expire server-side yet.

---

## 8. Running it locally

```bash
npm install
npm run dev      # development server, default http://localhost:5173
npm test         # vitest: 114 tests in 8 files (handle registry, lessons, seed data, validators + runner state, network helpers, Marketplace, Constella core + flows)
npm run build    # production bundle in dist/
npm run preview  # serve the production build locally
```

- **Requirements:** Node 18+ and a browser. No API keys, no database, no server code.
- **Network:** lessons talk directly to Stellar testnet: Friendbot (`friendbot.stellar.org`) and Horizon (`horizon-testnet.stellar.org`). Showcase, Marketplace, Opportunities and the local parts of Verified Handles work offline.
- **Tests cover:** handle registry rules and StrKey checksum rejection; lesson structure, input definitions and code-panel content for all three lessons; lesson progress helpers; Lesson 3 amount/memo validators (`src/lesson/validate.js`); the runner's step-invalidation and stale-result guard (`src/lesson/runnerState.js`); the Friendbot and explorer helpers against a mocked `fetch` (success, already-funded in both error shapes, 429 rate limit, 500, non-JSON reply, offline); seed-data integrity (counts ≥ 8, non-empty fields, https-only, no duplicate IDs or URLs, no Showcase↔Opportunities URL overlap, snippets are code not bare URLs); Marketplace data and wiring (6 listings, four parts + honest status + quick start, free, https-only, tab registered, shared CopyButton); and Constella core/flows (package identity, page title, five tabs + brand-to-Home wiring, three lessons and their step contracts, explorer URLs, registry register → resolve → reverse round trip, one-time tag format, stale-run guard, docs presence). CI: `.github/workflows/test.yml` runs `npm ci`, `npm test`, `npm run build` on every push/PR.
- **Smoke scripts (optional, real testnet):**
  - `node scripts/testnet-smoke.mjs` — Lesson 1 path; log in `scripts/evidence.txt`. This script predates the shared helpers and calls `@stellar/stellar-sdk` directly.
  - `node scripts/lesson2-smoke.mjs` — Lesson 2 path (trustline + issuance + balance); log in `scripts/evidence-lesson2.txt`. Imports and calls the same `src/lesson/stellar.js` helpers the browser lesson uses.
  - `node scripts/lesson3-smoke.mjs` — Lesson 3 path (memo payment + read-back); log in `scripts/evidence-lesson3.txt`. Imports and calls the same `src/lesson/stellar.js` helpers the browser lesson uses.
  Each script prints real transaction hashes and overwrites its own log.

---

## 9. Known limits and honest gaps

| Area | Status |
|---|---|
| Lessons 1–3 on Stellar testnet | **Real** — key generation is local in the browser; funding, payments, trustlines, issuance and reads are live testnet calls. Every full run creates fresh testnet accounts and real transactions; errors are shown, never hidden. |
| Progress marks | **Local only** — `localStorage`; clearing browser storage resets them. |
| Showcase / Opportunities links | **Real and curl-verified on 2026-12-29**; external sites can change after that date. |
| Marketplace listings | **Real third-party sibling projects, checked 2026-12-29** against their own repos/docs; free static listings, no accounts, payment, checkout or submissions form, no paid placement, not an endorsement or audit; repos and links can change after 2026-12-29. |
| Verified Handles registry | **Demo** — client-side `localStorage`, SEP-2-shaped responses, self-declared mappings (no wallet signature checked), checksum-valid demo keys whose secret keys were discarded. |
| One-time tag expiry | **Not built** — tag and memo are generated locally; server-side single-use expiry is Phase 2. |
| Accounts, sign-in, DMs | **Not built** — Phase 2. |
| Editable code in lesson panels | **Not built** — panels are read-only and show the core code trimmed of UI plumbing; only Lesson 3 has editable amount/memo inputs. |
| Soroban contract lesson | **Not built** — Roadmap Phase 2. |

Nothing in the UI claims a capability that is not in this table: demo features are labelled "demo" or "Phase 2" where they appear, and the footer states the split on every page.

---

## 10. Guided tour

Open **`docs/tour/onboarding.html`** by double-clicking it. It is a single self-contained file (screenshots embedded as data URIs, no external requests, no scripts that save or post anything) with 9 numbered slides and 32 numbered callouts, in tab order:

1. The landing page — 5 tabs and the new Marketplace card (4 callouts)
2. Lesson 1 — a real testnet payment, with the code panel and tx hash called out (3 callouts)
3. Lesson 3 — editable amount and memo inputs (4 callouts)
4. Lesson 3 — the memo read back from Horizon (4 callouts)
5. Showcase — 8 projects with copyable snippets (3 callouts)
6. Marketplace — six free sibling hackathon builds, with the four parts and reach-out link called out (4 callouts)
7. Marketplace — honest status, quick start, Copy button and repository link (4 callouts)
8. Verified Handles — reverse verification with StrKey checksum validation and the demo/ownership disclaimer (4 callouts)
9. Opportunities — 8 verified programmes (2 callouts)

Navigate with **Next → / ← Back**, the arrow keys (**←** / **→**), **Home / End**, the dot buttons, or the numbered callouts listed under each screenshot. Every screenshot was captured from the production build on 2026-12-29 (renamed tour recaptured at ~12:23 UTC), and the transactions shown in them are real testnet transactions (Lesson 1 payment tx `0e820432…d01f51e60`, ledger 6504660; Lesson 3 memo tx `5f1713df…52cb72d5c`, ledger 6504670, settled `2026-12-29T12:23:31Z`). Earlier evidence runs are listed in the README table.

---

## 11. Demo video and live-site verification

**Demo video:** [`demo-video.mp4`](../demo-video.mp4) (6.6 MB, 1920×1080, 30 fps, H.264 + AAC, 163.2 s, 19 scenes, every scene narrated with Windows SAPI voice Zira, captions burned in, red box + arrow on each control used). It was recorded against the **live site** <https://glorybuilds.github.io/stellar-playbook/> with the `demo-video` skill (`make_demo.py record docs/demo/storyboard.json`); the storyboard is [`docs/demo/storyboard.json`](demo/storyboard.json), the recording notes are [`docs/demo/README.md`](demo/README.md), and the poster frame is [`docs/demo/poster.jpg`](demo/poster.jpg). A hosted copy is served by GitHub Pages at <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4>.

Scene order in the video: 1 intro card → Home → Marketplace (six free listings; scrolls to show the four parts and honest status) → Showcase → Verified Handles (Resolve → `stella` → full address) → Opportunities → Learn (Lesson 1: generate keypair, Friendbot funding, 10 XLM testnet payment, Show me the code, explorer check, Lesson complete) → back to Home → outro card. The Lesson 1 transactions in the video are a real run on Stellar testnet, and the hash shown on screen is that run's real transaction hash.

**Live-site verification (2026-12-29 ~17:10 UTC, fresh headless Chromium):** HTTP 200; title `Constella / Stellar Commons — Learn Stellar by building`; `h1` "Learn Stellar by building."; tabs `Learn, Showcase, Marketplace, Verified Handles, Opportunities`; Marketplace → 6 `article.market-card` cards, all 6 show `Free`, each card carries **WHAT IT IS / HOW IT WAS BUILT / HOW TO INTEGRATE / WHERE TO REACH OUT / HONEST STATUS**; Showcase → 8 cards; Verified Handles → Resolve `stella` → `stella*demo.stellarplaybook.dev` → `GCEXPUUKTW2MPNQLAK2WITHWSRQTIC7PKKVZHDRH6ODLZCDMZ75WOZKX`; Opportunities → 8 cards; Learn → 3 lessons, Lesson 1 step 1 → "Public key (G…)"; brand button returns Home; **0 console errors**. Screenshots: [`docs/screenshots/live-verify-home.png`](screenshots/live-verify-home.png), [`live-verify-marketplace.png`](screenshots/live-verify-marketplace.png), [`live-verify-handles.png`](screenshots/live-verify-handles.png), [`live-verify-learn.png`](screenshots/live-verify-learn.png).

**Honest limit:** there is no community section (groups, DMs, classes/events) or full Build-on-Stellar section in this Phase 1 build, so the video does not show one; those remain Phase 2/3 roadmap items listed in §9 and `DONE.md`.
