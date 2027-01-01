# Constella / Stellar Commons — Feature Guide

**What shipped:** Constella / Stellar Commons, a frontend-only interactive Stellar learning app — **5 real-testnet lessons** (local key generation, live testnet transactions and network reads, a real Soroban Stellar Asset Contract deploy + `mint()` + simulation reads, and a completion certificate issued and read back through our own Rust/Soroban `completion-cert` contract), a Home **proof strip** of six real testnet transactions plus the deployed built-in SAC and three custom Rust Soroban contracts, a Showcase of 8 real Stellar ecosystem tools/docs/examples with copyable snippets (plus our Soroban contract proofs: the built-in SAC and the three custom Rust contracts), a free hand-curated static Marketplace of 6 other Stellar Hacks: Full Orbit builds (five by eleven-smg, one by Soro-merge; each with an honest status note), 8 hand-verified funding/learning Opportunities, **Handles (demo)** — a client-side, SEP-2-shaped demo registry with StrKey checksum validation plus a read-only on-chain resolve panel against the deployed testnet `handle-registry` contract (the tab and heading say "demo"; the in-page feature name is "Verified Handles") — and the **Rust contract source** for the three custom contracts in `contracts/` (with inline unit tests).

- **Evidence pack:** [`docs/EVIDENCE.md`](EVIDENCE.md) — built-in SAC proof, custom Rust contract proof (3 contracts, 14/14 confirmed transactions), classic tx hashes, test/build/CI status and an honest status matrix.

- **Live app:** <https://glorybuilds.github.io/stellar-playbook/>
- **Source:** <https://github.com/glorybuilds/stellar-playbook>
- **Guided tour (self-contained, real screenshots):** [`docs/tour/onboarding.html`](tour/onboarding.html) — double-click to open, use ← / → or the buttons.
- **Demo video:** [`demo-video.mp4`](../demo-video.mp4) (hosted copy: <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4>) — 1920×1080, 30 fps, H.264 + AAC, 100.69 s, 10 scenes, 4,444,478 bytes, narrated (Windows SAPI Zira), re-recorded against the live site on 2027-01-01 covering the five lessons, three custom contracts, Showcase and on-chain handle registry; storyboard in [`docs/demo/storyboard.json`](demo/storyboard.json), notes in [`docs/demo/README.md`](demo/README.md). See §11.
- **Completion record:** [`DONE.md`](../DONE.md) and [`SUBMISSION.md`](../SUBMISSION.md) (repo root).
- **Verified:** features were checked in a real browser against the production build (`vite preview` of `npm run build`) and against the live GitHub Pages site on 2026-12-29, with zero console errors. The Phase 1.5 additions (Lesson 4 SAC, Home proof strip, Horizon verification, per-tab run persistence, PowerShell-safe quick starts, renamed Handles tab) were verified by the test suite, a production build and the real Soroban smoke run on 2026-12-31. The 2027-01-01 increment (three custom Rust contracts, Lesson 5, on-chain handle-registry resolve panel, Home/Showcase contract proof blocks) was verified by `npx vitest run` (**156 tests in 11 files**), `npm run build`, and the real testnet proof run (`scripts/soroban-commons-proof.mjs` under Bun; 14/14 transactions confirmed SUCCESS) — see `docs/EVIDENCE.md` for exactly what was re-checked live after deploy. Tests: `npm test` → **156 tests in 11 files** on 2027-01-01 (see `docs/EVIDENCE.md` §3 for coverage).

This guide is written from the shipped build, not from the plan. Where something is a demo or not built yet, it says so.

---

## 1. App shell

**What it is:** one page with five tabs and a home screen; **six summary cards** on the home screen; no router, no backend, no API keys.

| Control | What it does | How to use |
|---|---|---|
| **✦ Constella / Stellar Commons** (logo, top-left) | Returns to the home screen from any tab. | Click it. |
| **Learn** tab | Opens the interactive lessons (the default lesson is Lesson 1). | Click **Learn**. First time only: a short "Loading…" text appears while the Stellar SDK chunk downloads. |
| **Showcase** tab | Opens the 8-card project showcase plus custom contract proofs. | Click **Showcase**. |
| **Marketplace** tab | Opens the 6-listing sibling-project Marketplace. | Click **Marketplace**. |
| **Handles (demo)** tab | Opens the handle demo with on-chain registry panel. | Click **Handles (demo)**. Loads the SDK chunk on first open. |
| **Opportunities** tab | Opens the 8-row opportunities board. | Click **Opportunities**. |

**Notes and limits**
- **Performance:** the home screen loads about 199 kB of JS (~65 kB gzipped), which also contains Showcase, Marketplace and Opportunities. The Stellar SDK (~941 kB, ~256 kB gzipped) is in a separate chunk fetched only when you open **Learn** or **Verified Handles**; the lesson runner and handle demo are separate lazy chunks too.
- **Active tab** is highlighted with a rounded pill; the navigation has `aria-label="Main"` and the active tab is marked with `aria-current="page"`.
- **Keyboard focus** is visible on every button, tab and input (`:focus-visible` outline).
- **Footer** (bottom of every page): "Built for the Stellar community · lessons do real keygen, live testnet calls and Soroban contract calls · Handles (demo) is a client-side, SEP-2-shaped demo · SEP-2 spec" where "SEP-2 spec" is an external link to the Stellar protocol repository.
- **Browser support:** modern Chrome, Edge, Firefox, Safari. No mobile app; the layout is responsive but the tabs wrap at narrow widths.
- **Dead or disabled controls:** none in the shell.

---

## 2. Home screen

**What it is:** the landing view explaining the product, with two shortcuts, four link shortcuts, a proof strip and five summary cards.

- **Headline:** "Learn Stellar by building."
- **Lede:** "Not a course you read — a class you do. Every step explains the code, then does real work with one click: keys generated in your browser, transactions and reads on Stellar's test network, including a Soroban Stellar Asset Contract and our own custom Rust smart contracts. Learn by doing, see what others built, browse projects you can integrate in the Marketplace, and try the handle demo with its live on-chain lookup."
- **"Start Lesson 1 — your first Stellar payment"** (primary button) — opens the Learn tab.
- **"Try Handles (demo)"** — opens the Handles (demo) tab.
- **Home links row** (external/static, open in a new tab): **▶ Watch demo video** (`demo-video.mp4`), **🧭 Guided tour (offline)** (`onboarding.html`, served from `public/onboarding.html`, a copy of `docs/tour/onboarding.html`), **📄 Evidence pack** (`docs/EVIDENCE.md` on GitHub), **💻 Source on GitHub**.
- **Proof strip — "✅ Verified on Stellar testnet — check any hash yourself":** six rows, each showing what it proves, a shortened transaction hash linking to a public explorer, and the ledger number:
  - Lesson 1 — 10 XLM payment → `testnet.steexp.com/tx/4fceb76735…`
  - Lesson 2 — trustline changeTrust → `0d37651e43…` (ledger 6503955)
  - Lesson 2 — issue 1,000 PLAY → `9d9ff0fc16…` (ledger 6503956)
  - Lesson 3 — 12.5 XLM with memo → `81365d1b1f…` (ledger 6504238)
  - Lesson 4 — deploy Stellar Asset Contract → `6dc582a1f7…` (ledger 6542703, stellar.expert)
  - Lesson 4 — invoke SAC `mint()` → `4806614c12…` (ledger 6542705, stellar.expert)
  - The strip also links the deployed SAC contract (`CBXGYPKWIB7…`, stellar.expert) and names the ledgers.
  - Below the list it names our own Rust/Soroban contracts deployed on testnet — `completion-cert` (`CBOEI7NGOGP2…`), `handle-registry` (`CDI3NGOMNWTE…`) and `bounty-registry` (`CAYMZ6SZFPEB…`) — each linking to stellar.expert, saying their issue/resolve/escrow/pay/cancel calls were confirmed on Soroban RPC.
- **Five summary cards** (not clickable — explainer text only):
  - **📚 Learn — 5 lessons** — "Five interactive lessons: generate keys in your browser, send real payments, issue an asset, deploy + call a Stellar Asset Contract on Soroban, and issue + verify a completion certificate with our own Rust Soroban contract. Show-me-the-code on every step."
  - **🧩 Marketplace** — "6 other Stellar Hacks: Full Orbit builds (5 by eleven-smg, 1 by Soro-merge) in a free, hand-curated static list — what each one is, how it was built, how to integrate it and where to reach out. No accounts, checkout or payments yet." (the count comes from `MARKETPLACE.length`)
  - **🛠️ Showcase** — "Eight real Stellar tools, docs and example contracts — not hackathon entries — each with a snippet you can copy straight into your own build, plus our own Soroban contract proofs (built-in SAC + three custom Rust contracts)."
  - **🛡️ Handles (demo)** — "One username per address, as Stellar's SEP-2 federation describes. A client-side demo of an address-spoofing check, with a read-only lookup against our deployed on-chain handle-registry contract — demo registrations stay self-declared and no wallet signature is checked yet (Phase 2)."
  - **🚀 Grow** — "Grants, hackathons and programs in the Stellar ecosystem — verified links to your next step."
- **No dead controls here.** The cards are deliberately static text; the proof-strip hashes are real links to public explorers.

---

## 3. Learn — interactive lessons with real testnet transactions

**What it is:** five data-driven lessons (`src/lesson/lesson1.js` … `lesson5.js`) run by one shared runner (`LessonPage.jsx`). Every step explains the concept, shows the core code it runs (trimmed of UI plumbing) via **Show me the code**, and then does real work: key generation happens locally in your browser, while funding, payments, trustlines, issuance, Soroban contract deploy/mint calls, custom-contract calls and balance/memo/Horizon/contract reads are live calls to Stellar's public testnet (Friendbot for funding, Horizon testnet for queries and classic transaction submission, Soroban testnet RPC for the Soroban lessons and the handle-registry lookup). Nothing is mocked; errors are shown as real errors.

**Lesson header:** "Learn Stellar by building" and the summary "Real classes, not slideshows. Pick a lesson — keys are generated in your browser, and funding, payments, trustlines, Horizon reads and Soroban contract calls are live calls to Stellar's public testnet. Every step shows the core code it runs (trimmed of UI plumbing)."

### 3.1 Lesson picker

- Five cards at the top: **Lesson 1 — Your first Stellar payment** (4 steps), **Lesson 2 — Issue your own Stellar asset** (5 steps), **Lesson 3 — Pay with a memo** (4 steps), **Lesson 4 — Put your asset on Soroban** (5 steps), **Lesson 5 — Issue a completion certificate on Soroban** (4 steps).
- Click a card to switch lessons. The active card is highlighted. Keyboard: the lesson tabs implement the ARIA tab pattern (`role="tab"`, `aria-selected`, `aria-controls`, roving `tabIndex`) and respond to **← / →** arrow keys; the runner is the associated `tabpanel`.
- A completed lesson shows **✓ Completed** instead of its step count.
- Below the cards: **"N/5 lessons completed in this browser"** — completion is saved in `localStorage` under `stellarplaybook.progress.v1` (only lesson IDs and timestamps; no keys or addresses). This count survives a page reload.

### 3.2 Lesson runner (shared by all five lessons)

**Progress area**
- **"Step X of N"** pill, **"n/N steps done · finished steps are kept for this browser tab · every step does real work — local key generation, a live testnet transaction or a network read"**, and a progress bar.
- **Start over** button — clears all step results, open code panels and edited inputs for the current lesson (and its saved per-tab run state). **Disabled** (greyed out) until at least one step has run. It does **not** remove a saved ✓ Completed lesson mark.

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
- **Switching tabs or lessons keeps your run.** Finished steps and typed inputs are saved in `sessionStorage` under `stellarplaybook.run.v1.<lessonId>` for the current browser tab only (never `localStorage`, never sent anywhere; transient "running"/error states are never saved). Switching to another tab or lesson and back restores the finished steps and inputs, so you continue from where you were. Closing the tab clears it; **Start over** clears it immediately.
- Testnet XLM has no value. Testnet accounts and transactions are real on Stellar's test network and verifiable on a block explorer, but are not mainnet.
- Friendbot (Stellar's testnet funding service) can rate-limit or be temporarily slow. Each Friendbot call is retried automatically up to 4 times (3 s apart) on HTTP 429, per account, so funding two accounts in Lesson 2/3/4/5 does not lose the first account; if it still fails, the app surfaces that as a real error with a **Retry funding** button. Rate-limit and "Could not reach Friendbot" responses are both treated as retryable.
- Lesson footer note: "Lesson runs 100% in your browser against Stellar's public testnet — no API keys, no backend. Re-run it as many times as you like; a full run creates fresh accounts and new transactions you can verify on the explorer. Key generation happens locally in your browser; funding, payments, trustlines, Horizon reads and Soroban contract calls are live calls to Stellar testnet. Finished steps are kept for this browser tab only (sessionStorage), so switching tabs or lessons does not lose your run."

### 3.3 Lesson 1 — Your first Stellar payment (4 steps)

| Step | What it does | Result shown |
|---|---|---|
| 1. Generate a keypair | Creates a random Stellar keypair locally in your browser (`Keypair.random()`) — no network call. | "Public key (G…)" and "Secret (S…)" rows with Copy buttons (the secret is marked testnet-only), plus a note. The secret is kept only in memory for this run. |
| 2. Fund it on testnet with Friendbot | Calls Friendbot to create the account with testnet XLM. | "Account created and funded with 10,000 XLM." and a copyable **Friendbot tx** hash. (If the account already existed, it says so and shows no hash.) |
| 3. Send 10 XLM to a second account | Creates and funds a second random account, then signs and submits a **real 10 XLM payment** to it. | "Payment submitted and accepted by the network.", recipient address, **Tx hash**, and the ledger it settled in. |
| 4. Verify it on Horizon and the explorer | Asks Horizon — Stellar's own API, CORS-enabled — for the transaction record by hash (`GET /transactions/<hash>`) and shows what the network reports. Then links the human-readable explorer page. A 404 means Horizon has not seen the hash yet (shown as a real error, never faked as "reachable"); failed transactions report `not successful` honestly. | "Horizon confirms the transaction succeeded in ledger <n>.", **Horizon status** (`successful ✓` / `not successful`), **Ledger**, **Operations** (e.g. `payment`), **Tx hash** with Copy, the settlement time note, and the link **Open your transaction on testnet.steexp.com ↗**. |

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

### 3.6 Lesson 4 — Put your asset on Soroban (5 steps)

Asset used: **CENT** (asset code), minted amount **1000000000** raw i128 base units (= 100.0000000 CENT at 7 decimals). This lesson deploys a real **Stellar Asset Contract (SAC)** — Stellar's built-in Soroban contract for a classic asset — and invokes its `mint()` function. No Rust and no WASM upload are needed. Helpers live in `src/lesson/soroban.js`; the same functions are called by `scripts/soroban-sac-smoke.mjs`.

| Step | What it does | Result shown |
|---|---|---|
| 1. Create an issuer and a recipient account | Generates two keypairs locally (`Keypair.random()`). The issuer is the SAC admin — only it can mint. | **Issuer public key**, **Issuer secret**, **Recipient public key**, **Recipient secret** (secrets marked testnet-only). |
| 2. Fund both accounts with Friendbot | Funds both accounts with testnet XLM (each call retried on 429). | "Both accounts are live on testnet, funded with 10,000 XLM each." and copyable **Issuer funding tx** / **Recipient funding tx** hashes. |
| 3. Open a trustline for CENT | The recipient signs a real `changeTrust` transaction for `CENT` issued by the issuer. | "Trustline created: the recipient now accepts CENT.", **Trustline tx**, **Asset** id (`CENT:<issuer>`), and the ledger. |
| 4. Deploy the Stellar Asset Contract | The issuer submits `Operation.createStellarAssetContract({ asset })` through `rpc.Server.prepareTransaction` → `sendTransaction`, polls raw JSON-RPC `getTransaction` until `SUCCESS`, and derives the deterministic contract id with `new Asset(code, issuer).contractId(Networks.TESTNET)`. | "Stellar Asset Contract deployed in ledger <n>.", **Contract id**, **Deploy tx**, **Ledger**, the offline-derivation note, the link **Open the contract on stellar.expert ↗**, and **Open the deploy transaction ↗**. |
| 5. Mint through the contract and read it back | Invokes `mint(recipient, 1000000000)` via `Operation.invokeContractFunction` (signed by the issuer, the SAC admin), then reads `name()`, `symbol()`, `decimals()` and `balance()` with read-only `simulateTransaction` calls (no signature, nothing submitted). | "mint() confirmed in ledger <n>; the contract reports balance 100.0000000 CENT.", **Mint tx**, **Ledger**, **Contract**, **name()**, **symbol()**, **decimals()**, **balance() raw i128** (`1000` was used for the recorded smoke asset — the lesson mints 1000000000; both are reported exactly as returned), **balance() formatted**, a read-only simulation ledger note, the link **Open the mint transaction on stellar.expert ↗** and **Open the contract on stellar.expert ↗**. |

**Scope of Lesson 4:** it deploys the built-in Stellar Asset Contract (no WASM upload in this lesson — Lesson 5 calls our own pre-deployed Rust contract instead; in-browser contract deployment is not built). The step poll reads raw JSON-RPC `getTransaction` because the SDK 13.3.0 parsed `getTransaction` throws "Bad union switch" on some host-function result metas; the raw response carries the same status and ledger. A known real proof run (contract `CBXGYPKWIB7XS4KEIBJUAVKL5HGA2OOCBNQ6T4ZZ4AG3WUHZSAMIIDX3`, deploy ledger 6542703, mint ledger 6542705) is in `docs/EVIDENCE.md` §1a and `scripts/evidence-soroban.txt`.

### 3.7 Lesson 5 — Issue a completion certificate on Soroban (4 steps)

Uses our own Rust contract `contracts/completion-cert`, already deployed on Stellar testnet at **`CBOEI7NGOGP2E4XRT3ER5U4NDI7EMMV6ROKVIJCD4QJRCSW4OGCD5YWB`** (course symbol `stellar_basics`; Soroban symbols cannot contain hyphens). The lesson calls the same contract the proof script deployed and exercised (`docs/EVIDENCE.md` §1b). Helpers: `invokeContract` / `readContract` in `src/lesson/soroban.js`.

| Step | What it does | Result shown |
|---|---|---|
| 1. Create an issuer and a learner account | Generates two keypairs locally (`createKeypair()`); shows the deployed certificate contract id. The issuer will sign the certificate; the learner earns it. | **Issuer public key**, **Issuer secret**, **Learner public key**, **Learner secret** (secrets marked testnet-only), **Certificate contract** (`CBOEI7NG…D5YWB`). |
| 2. Fund both accounts with Friendbot | Funds both accounts with testnet XLM (each call retried on rate limits / reachability). | "Both accounts are live on testnet with 10,000 XLM each." and copyable **Issuer funding tx** / **Learner funding tx** hashes. |
| 3. Issue the `stellar_basics` certificate | The issuer signs a real Soroban transaction calling `issue(issuer, learner, "stellar_basics")` on the `completion-cert` contract via `Operation.invokeContractFunction` → `rpc.Server.prepareTransaction` (simulation + auth) → `sendTransaction`; the contract checks `require_auth()` on the issuer, stores the certificate, increments the learner's count, returns the new id. The lesson reads `total_issued()` back to learn the certificate id. | Certificate id (#1 on a fresh contract instance, higher on repeats), **Issue tx**, **Ledger**, **Contract**, link to the transaction and contract on stellar.expert, and "Certificate #N issued and stored by the contract in ledger L." |
| 4. Read the certificate back from the contract | Read-only `simulateTransaction` calls (nothing signed, nothing submitted): `get_certificate(id)` returns `{ id, issuer, learner, course, awarded_at }`, and `certificate_count(learner)` returns how many certificates the learner holds. The step fails honestly if the returned issuer/learner do not match this run's keys. | "The contract confirms certificate #N: “stellar_basics” for the learner, issued by the issuer.", **certificate id**, **issuer**, **learner**, **course**, **awarded_at (unix)**, **certificate_count(learner)**, **Contract**, the simulation ledger note and a contract link. |

**Scope of Lesson 5:** the contract is already deployed (the browser does not upload WASM or deploy contracts); the certificate id is derived from `total_issued()` after the call, so a concurrent issuer on the same shared testnet instance could theoretically race (the step-4 read then fails honestly if the issuer/learner do not match). It runs on testnet only.

### 3.8 Not built in Learn

- No accounts, sign-in, progress sync across devices, or server-side leaderboard — completion marks are this browser's `localStorage` only, and in-progress step state is this browser tab's `sessionStorage` only.
- Code in the **Show me the code** panels cannot be edited and run.
- No in-browser contract upload/deploy: Lesson 4 deploys Stellar's built-in Stellar Asset Contract, and Lesson 5 calls our own pre-deployed Rust `completion-cert` contract. The Rust sources and their build/test commands live in `contracts/`.

---

## 4. Showcase — 8 real Stellar projects with copyable snippets

**What it is:** eight real Stellar ecosystem tools, tutorials, SDKs, a standard and contract examples — **not hackathon entries** — under a visible page heading (**Showcase**, an `h1`). The lede says the entries are not hackathon entries and points to the Soroban proofs below (a Stellar Asset Contract and three custom Rust contracts). Every entry has a category pill, a name, a short description, a link to the real site (host name shown, opens in a new tab), a **Use in your app** code block, a **Copy** button, and a one-line note saying what the snippet does.

**Our Soroban SAC proof block** (above the eight cards): a pill "Real Soroban on testnet — deployed by this build", a heading "Stellar Asset Contract for CENT", the read-only values the contract returned (`name()`, `symbol()`, `decimals()`, `balance()` raw i128), and linked rows for the **contract id**, the **deploy tx** (ledger 6542703) and the **mint() tx** (ledger 6542705), each opening stellar.expert. It closes by pointing at `scripts/evidence-soroban.txt` and `docs/EVIDENCE.md`. This is the real contract and transactions produced by Lesson 4 / `scripts/soroban-sac-smoke.mjs` on 2026-12-31.

**Our custom Rust/Soroban contracts block:** a pill "Custom Rust/Soroban contracts — compiled to WASM and live on testnet", the heading "Completion certificate · Handle registry · Bounty registry", a paragraph explaining the three `#![no_std]` Rust contracts in `contracts/` (built with the Soroban SDK, deployed with `uploadContractWasm` + `createCustomContract`, then called for real: Lesson 5 certificate issue + read-back; handle register/resolve/reverse; a 1 XLM bounty escrowed → claimed → approved → paid and a 0.5 XLM bounty cancelled), and three rows with each **contract id** (stellar.expert contract link) and a key tx link — completion-cert deploy tx, handle-registry register tx, bounty-registry approve (pay) tx. It closes with: 14 transactions executed, all 14 independently confirmed SUCCESS at the recorded ledger by raw Soroban RPC `getTransaction`, logs in `scripts/evidence-commons.txt` / `.json` and `docs/EVIDENCE.md` (§1b). The data comes from `COMMONS_PROOF` in `src/pages/evidence.js`.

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

## 5. Marketplace — 6 free static listings of other Stellar Hacks: Full Orbit builds

**What it is:** a free, hand-curated **static** list of six other projects from Stellar Hacks: Full Orbit under the `h1` **Marketplace** — five by **eleven-smg** (the same team as this project: TrustLayer, Guardrail, PayPerPage, Telegram Stellar Pay, Proof of Impact) and one by **Soro-merge** (Proofgate). Under the title: "A free, hand-curated static list of six other Stellar Hacks: Full Orbit builds — five by eleven-smg (the same team as this project) and one by Soro-merge. Every card says what it is, how it was built, how to integrate it and where to reach out." and a meta line: "6 listings · links and facts checked 2026-12-29 · free, hand-curated static list — no accounts, checkout or payments yet · no paid placement · each listing is a public GitHub repository · not an audit or endorsement."

**Each card** (two columns on desktop, one on narrow screens) has:
- Three pills: the category tag, **Free**, and **by <owner>**.
- An `h2` project name.
- Four labelled parts: **What it is**, **How it was built**, **How to integrate**, **Where to reach out** (a link to the owner's GitHub issues, opens in a new tab).
- An **Honest status** block: the real gaps and limits of that project.
- **Quick start**: the command to run it locally in a code block with a **Copy** button, then the repository link and, for Proofgate only, a **Live dashboard** link.

| # | Listing | Tag | By | Quick start | Links |
|---|---|---|---|---|---|
| 1 | **TrustLayer** | Escrow · Agent payments | eleven-smg | `npm install; npm run dev:api   # backend on http://127.0.0.1:8787` | [repo](https://github.com/eleven-smg/trustlayer) · [issues](https://github.com/eleven-smg/trustlayer/issues) |
| 2 | **Guardrail** | Spending rules · Subscriptions | eleven-smg | `npm install; npm run test:contracts; npm test` | [repo](https://github.com/eleven-smg/guardrail) · [issues](https://github.com/eleven-smg/guardrail/issues) |
| 3 | **PayPerPage** | x402 · Publisher paywall | eleven-smg | `pnpm install; pnpm run setup; pnpm run judge` | [repo](https://github.com/eleven-smg/payperpage) · [issues](https://github.com/eleven-smg/payperpage/issues) |
| 4 | **Telegram Stellar Pay (OrbitPay)** | Telegram · Social payments | eleven-smg | `pnpm install; pnpm setup; pnpm dev   # then open http://localhost:5173` | [repo](https://github.com/eleven-smg/telegram-stellar-pay) · [issues](https://github.com/eleven-smg/telegram-stellar-pay/issues) |
| 5 | **Proof of Impact** | Milestone funding · Escrow | eleven-smg | `pnpm install; pnpm judge   # then open http://localhost:5173` | [repo](https://github.com/eleven-smg/proof-of-impact) · [issues](https://github.com/eleven-smg/proof-of-impact/issues) |
| 6 | **Proofgate** | Soroban upgrades · Verifier | Soro-merge | `powershell -ExecutionPolicy Bypass -File scripts/demo.ps1` | [repo](https://github.com/Soro-merge/proofgate) · [issues](https://github.com/Soro-merge/proofgate/issues) · [live dashboard](https://soro-merge.github.io/proofgate/) |

**What each Honest status says (short form)**
- **TrustLayer:** early prototype — frontend is a scaffold only, `agents/` holds only a `package.json`, the x402 endpoints are stub routes with no implementation behind them, `npm run judge` / `seed` / `smoke` point at scripts not in the repo yet, the escrow `fund()` policy hook is not active, and the policy API signs with committed testnet-only keys and is not admin-gated (do not expose it publicly). No hosted demo; testnet only, no audit. Needs Node 24+.
- **Guardrail:** the README is a short summary and SUBMISSION.md was marked in progress; no hosted demo linked when checked (GitHub Pages 404) — run it locally. Testnet only; MIT.
- **PayPerPage:** testnet only — TUSD is the project's own demo token (not Circle USDC), the browser demo uses an embedded testnet key, storage is a JSON file, no hosted demo linked. Needs Node 22+; MIT.
- **Telegram Stellar Pay:** no root README at check time (docs live in SUBMISSION.md, MAP.md and `docs/`); a live bot needs a BotFather token and a public HTTPS host (human steps in SUBMISSION.md). Testnet only, demo TUSD; no hosted demo linked.
- **Proof of Impact:** testnet only (demo TUSD); some actions are API/script only — evidence upload, refund claim, expiry, factory launch and judge seed are not wired as UI buttons. No hosted demo linked. Needs Node 22.6+.
- **Proofgate:** the default demo is an offline replay against the recorded testnet IDs; publishing a fresh attestation needs `--live` plus the Stellar CLI and a testnet identity. Maintained under Soro-merge; MIT.

**How to use:** click **Copy** to copy the quick-start command (shared Copy button, same behaviour as Showcase: Copied → Copy failed if the browser blocks the clipboard). Quick starts use `;` rather than `&&`, so they run in Windows PowerShell 5.1 (which rejects `&&`) as well as POSIX shells. Click **Where to reach out** / the repository link / **Live dashboard** to open the real page in a new tab.

**Details**
- **Static list, honest ownership:** the page is hand-curated seed data — no accounts, submission form, search, checkout, payments, database or live fetching from the listed repos; five of six listings are by eleven-smg, the same team as this project, and the page says so; a listing is not an audit or endorsement. Listings are **free**: no payment, no sign-up, no paid placement. The page footer says: "Want a project listed here? Listings are free — open an issue at github.com/glorybuilds/stellar-playbook/issues ↗ with a link to the public repo."
- **Fact checking (2026-12-29, ~12:15–12:25 UTC):** each fact was checked against the project's own GitHub repository (GitHub API 200 for all six, default branch `main`), its README (or `SUBMISSION.md` + `MAP.md` for Guardrail and Telegram Stellar Pay), and `package.json`. Hosted pages were probed: Proofgate's dashboard returns 200; the `eleven-smg.github.io` pages returned 404 at check time, so those listings say there was no hosted demo linked. The full log is the comment at the top of `src/pages/marketplace.js`; the date shown on the page is `MARKETPLACE_CHECKED`.
- **Not an endorsement or audit:** listings describe third-party sibling projects and quote their own docs and status; external repos and links can change after 2026-12-29.
- **Tests:** `tests/marketplace.test.js` (11 tests) checks the six listings exist exactly once, every field is non-empty, every listing is `Free`, links are https-only GitHub repos/issues, quick starts are commands and contain no unfilled template markers and no PowerShell-breaking `&&`, the check date is present, ownership is disclosed (5 eleven-smg, 1 Soro-merge), the static-list disclosure is present, the tab is registered, every card label is rendered, and Showcase/Marketplace reuse `CopyButton` instead of duplicating clipboard code.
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

## 7. Handles (demo) — client-side, SEP-2-shaped demo registry

**What it is:** a working demonstration of the anti-spoofing idea behind the product: one unique username bound to one Stellar address, resolved the way SEP-2 federation resolves `name*domain`, plus a reverse lookup you run before sending. The top tab and the page `h1` are both **Handles (demo)**; the in-page feature name is "Verified Handles" and the first pill reads "Verified Handles — Phase 1 client-side demo registry", so the name never overstates what is delivered.

**Honest scope (stated in the UI):** the lead paragraph says "Stellar addresses are long, and scammers swap them. “Verified Handles” here is a Phase 1 demo of that idea: one unique username mapped to a G… address with SEP-2 federation-shaped lookups — pay stella\*demo.stellarplaybook.dev instead of a 56-character string. Everything below runs in your browser: the registry is localStorage only, not on-chain and not server-backed, and registrations are self-declared (no wallet signature is checked yet — Phase 2). The tab is labelled “Handles (demo)” so the name never overstates what is delivered." The lookup functions return SEP-2-shaped response fields (`account_id`, `memo`, `memo_type`) so a live federation server can replace them in Phase 2.

**Header pills:** "Verified Handles — Phase 1 client-side demo registry" and "Phase 2: real federation server (SEP-2)". Demo domain: `demo.stellarplaybook.dev`.

**On-chain registry — live on Stellar testnet (read-only resolve panel):** a card below the four local demo modes. It explains that `contracts/handle-registry` is deployed on testnet at `CDI3NGOMNWTEUZ5DX4PKRQFLIDPIMEI6CLP3MWE37U5DGYZRBNSTXQKR` (linking the contract and the register tx on stellar.expert), that `orbitdev` → `GCK3Z3…FO24L` and `constella` → `GCINAR…FJDEI` were registered and resolved by the proof run, and that the lookup is a **read-only `resolve` simulation** — writing on-chain needs a wallet signature and is not built yet. Enter a handle (2–32 chars: lowercase letters, digits or underscore — Soroban Symbol rules; defaults to `orbitdev`) and click **Resolve on-chain**; the panel shows the returned address (or a clear "not registered" / contract-error message). Never signs or submits anything.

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

### 7.3 Not built in Handles (demo) (Phase 2 backlog)

- No real federation server, no `stellar.toml` hosting, no server-side uniqueness across devices or browsers. An on-chain `handle-registry` contract exists on testnet and the panel resolves its registered handles read-only, but the local demo registry is **not** synced to it and the browser cannot write to it.
- No wallet sign-in proving ownership of an address (so a registered handle is a self-declared binding in this browser, not a verified identity claim; writing on-chain registrations with a wallet signature is not built).
- One-time tags do not actually expire server-side yet.

---

## 8. Running it locally

Works in PowerShell 5.1, PowerShell 7 and POSIX shells (one command per line — no `&&`):

```powershell
npm install
npm run dev      # development server, default http://localhost:5173
npm test         # vitest suite — see docs/EVIDENCE.md §3 for the current count and coverage
npm run build    # production bundle in dist/
npm run preview  # serve the production build locally
```

- **Requirements:** Node 18+ and a browser. No API keys, no database, no server code.
- **Network:** lessons talk directly to Stellar testnet: Friendbot (`friendbot.stellar.org`), Horizon (`horizon-testnet.stellar.org`) and Soroban RPC (`soroban-testnet.stellar.org`). Showcase, Marketplace, Opportunities and the local parts of Handles (demo) work offline.
- **Tests cover:** handle registry rules and StrKey checksum rejection; lesson structure, input definitions and code-panel content for all five lessons; lesson progress helpers and per-tab `sessionStorage` run persistence; Lesson 3 amount/memo validators (`src/lesson/validate.js`); the runner's step-invalidation and stale-result guard (`src/lesson/runnerState.js`); the Friendbot, rate-limit/reachability retry and Horizon confirmation helpers against a mocked `fetch`; the Soroban helper module against mocked JSON-RPC/`fetch` (deterministic SAC contract id checked against the real deployed contract, raw JSON-RPC `getTransaction`, `formatSacAmount`, explorer URLs) and the six proof transactions in `src/pages/evidence.js`; `tests/commons-proof.test.js` (3 contracts, 14/14 confirmed txs, `COMMONS_PROOF` mirrors `scripts/evidence-commons.json`, Lesson 5's `CERT_CONTRACT_ID` equals the deployed completion-cert contract, Rust sources present); seed-data integrity; Marketplace data and wiring; server-rendered React component tests (`react-dom/server`) for Home (5-lesson card, proof strip incl. custom contracts, video/tour/evidence links), Showcase (8 cards + SAC proof + custom Rust contract proofs), Marketplace and HandleDemo (four demo modes + on-chain registry panel); and Constella core/flows (package identity, page title, five tabs, five lessons, explorer URLs, registry round trip, stale-run guard, docs presence). CI: `.github/workflows/test.yml` runs `npm ci`, `npm test`, `npm run build` on every push/PR.
- **Smoke scripts (optional, real testnet):**
  - `node scripts/soroban-sac-smoke.mjs` — Lesson 4 path: deploy a real Stellar Asset Contract, invoke `mint()`, read `name`/`symbol`/`decimals`/`balance` via simulation, then re-check both transactions independently on Horizon and raw Soroban RPC; log in `scripts/evidence-soroban.txt` / `.json`. Imports and calls the same `src/lesson/soroban.js` helpers the browser lesson uses.
  - `bun scripts/soroban-commons-proof.mjs` — ours: build the three Rust contracts in `contracts/` to WASM, upload + deploy them on testnet, then exercise completion-cert (issue + read back), handle-registry (register/resolve/reverse), bounty-registry (escrow → claim → approve/pay → cancel) and confirm all 14 transactions with raw Soroban RPC `getTransaction`; log in `scripts/evidence-commons.txt` / `.json`. **Run with Bun**: Node v24.18.0 silently exits with code -1 after repeated `@stellar/stellar-sdk` `rpc.Server` calls on this machine. `node scripts/apply-commons-evidence.mjs` copies the JSON into `COMMONS_PROOF` in `src/pages/evidence.js`. Rust source + inline tests live in `contracts/<name>/src/lib.rs`; run the host tests with `node scripts/test-contracts.mjs` (5/5 pass on 2027-01-01; the script avoids a Windows GNU linker failure `export ordinal too large` by testing the crates as `rlib` in a temp copy — plain `cargo test` on Windows fails at the `cdylib` link step, and the MSVC toolchain has no linker installed here).
  - `node scripts/testnet-smoke.mjs` — Lesson 1 path; log in `scripts/evidence.txt`. This script predates the shared helpers and calls `@stellar/stellar-sdk` directly.
  - `node scripts/lesson2-smoke.mjs` — Lesson 2 path (trustline + issuance + balance); log in `scripts/evidence-lesson2.txt`. Imports and calls the same `src/lesson/stellar.js` helpers the browser lesson uses.
  - `node scripts/lesson3-smoke.mjs` — Lesson 3 path (memo payment + read-back); log in `scripts/evidence-lesson3.txt`. Imports and calls the same `src/lesson/stellar.js` helpers the browser lesson uses.
  Each script prints real transaction hashes (never secret keys) and overwrites its own log.

---

## 9. Production readiness

| Area | Status |
|---|---|
| Lessons 1–3 on Stellar testnet | **Real** — key generation is local in the browser; funding, payments, trustlines, issuance and reads are live testnet calls. Lesson 1 step 4 confirms the transaction on Horizon (no opaque explorer probe). Every full run creates fresh testnet accounts and real transactions; errors are shown, never hidden. |
| Lesson 4 on Stellar testnet (Soroban) | **Real** — deploys a built-in Stellar Asset Contract for a fresh test asset, invokes `mint()` as the SAC admin, and reads `name`/`symbol`/`decimals`/`balance` via read-only simulation. Proof: contract `CBXGYPKWIB7XS4KEIBJUAVKL5HGA2OOCBNQ6T4ZZ4AG3WUHZSAMIIDX3`, deploy ledger 6542703, mint ledger 6542705 (`docs/EVIDENCE.md` §1a). |
| Lesson 5 on Stellar testnet (our own Rust contract) | **Real** — calls the deployed `completion-cert` contract `CBOEI7NGOGP2E4XRT3ER5U4NDI7EMMV6ROKVIJCD4QJRCSW4OGCD5YWB`: issuer signs `issue(issuer, learner, "stellar_basics")`, then read-only simulation reads `get_certificate(id)` and `certificate_count(learner)` and checks the returned issuer/learner (`docs/EVIDENCE.md` §1b). The contract is pre-deployed; no in-browser WASM upload. |
| Custom Rust contracts (`contracts/`) | **Real on testnet** — `completion-cert`, `handle-registry`, `bounty-registry` compiled to WASM, deployed and exercised in one proof run (14/14 transactions confirmed SUCCESS on Soroban RPC; `docs/EVIDENCE.md` §1b). Testnet only, no audit; the browser reads the handle registry read-only and does not write to it. |
| Progress marks | **Completion** in `localStorage` (lesson ids + timestamps only); **in-progress run** in `sessionStorage` per browser tab (finished steps + typed inputs only; never keys sent anywhere, cleared when the tab closes or **Start over** is pressed). Clearing browser storage resets them. |
| Showcase / Opportunities links | **Real and curl-verified on 2026-12-29**; external sites can change after that date. |
| Marketplace listings | **Real third-party sibling projects, checked 2026-12-29** against their own repos/docs; free static listings, no accounts, payment, checkout or submissions form, no paid placement, not an endorsement or audit; repos and links can change after 2026-12-29. |
| Handles (demo) registry | **Demo + read-only testnet lookup** — client-side `localStorage`, SEP-2-shaped responses, self-declared mappings (no wallet signature checked), checksum-valid demo keys whose secret keys were discarded; plus an on-chain registry panel that resolves `orbitdev` / `constella` read-only from the deployed testnet `handle-registry` contract. Tab and heading say "Handles (demo)". |
| One-time tag expiry | **Not built** — tag and memo are generated locally; server-side single-use expiry is Phase 2. |
| Accounts, sign-in, DMs | **Not built** — Phase 2. |
| Editable code in lesson panels | **Not built** — panels are read-only and show the core code trimmed of UI plumbing; only Lesson 3 has editable amount/memo inputs. |
| In-browser contract deploy / on-chain writes | **Not built** — custom Rust contracts are deployed by the proof script, not from the browser; writing registrations or bounties on-chain needs a wallet signature (Phase 2). |

Nothing in the UI claims a capability that is not in this table: demo features are labelled "demo" or "Phase 2" where they appear, and the footer states the split on every page.

---

## 10. Guided tour

Open **`docs/tour/onboarding.html`** by double-clicking it (or click the Home link, which serves the same file at `/onboarding.html` from `public/onboarding.html`). It is a single self-contained file (screenshots embedded as data URIs, no external requests, no scripts that save or post anything) with **15 numbered slides** and **55 numbered callouts**, rebuilt 2027-01-01 from `docs/tour/slides.json` + `docs/tour/shots/` by `python scripts/build_tour.py`, in tab order:

1. The landing page — 5 tabs, the proof strip (real testnet transactions, Lesson 4 Stellar Asset Contract and the three custom Rust contracts) and links (5 callouts) — screenshot 2027-01-01
2. Lesson 1 — a real testnet payment, with the code panel and tx hash called out (3 callouts) — 2026-12-29 screenshot
3. Lesson 3 — editable amount and memo inputs (4 callouts) — 2026-12-29 screenshot
4. Lesson 3 — the memo read back from Horizon (4 callouts) — 2026-12-29 screenshot
5. Learn — five lessons, including two Soroban lessons (Lesson 4 SAC, Lesson 5 completion-cert) (4 callouts) — screenshot 2027-01-01
6. Lesson 4 — put your asset on Soroban (3 callouts) — screenshot 2027-01-01
7. Lesson 5 — issue a completion certificate on Soroban (4 callouts) — screenshot 2027-01-01
8. Showcase — built-in and custom Soroban contracts (2 callouts) — screenshot 2027-01-01
9. Showcase — contract ids and proof transactions for completion-cert, handle-registry and bounty-registry (5 callouts) — screenshot 2027-01-01
10. Showcase — 8 Stellar projects with copyable snippets (3 callouts) — 2026-12-29 screenshot
11. Marketplace — six free sibling hackathon builds, with the four parts and reach-out link called out (4 callouts) — 2026-12-29 screenshot
12. Marketplace — honest status, quick start, Copy button and repository link (4 callouts) — 2026-12-29 screenshot
13. Handles — read-only on-chain registry resolve against the deployed `handle-registry` contract (4 callouts) — screenshot 2027-01-01
14. Verified Handles — reverse verification with StrKey checksum validation and the demo/ownership disclaimer (4 callouts) — 2026-12-29 screenshot
15. Opportunities — 8 verified programmes (2 callouts) — 2026-12-29 screenshot

Navigate with **Next → / ← Back**, the arrow keys (**←** / **→**), **Home / End**, the dot buttons, or the numbered callouts listed under each screenshot. The 7 screenshots captured 2027-01-01 come from the live site (<https://glorybuilds.github.io/stellar-playbook/>); the 8 carried-over screenshots come from the 2026-12-29 production build (Lesson 1 payment tx `0e820432…d01f51e60`, ledger 6504660; Lesson 3 memo tx `5f1713df…52cb72d5c`, ledger 6504670, settled `2026-12-29T12:23:31Z`). All transactions shown are real testnet transactions; earlier evidence runs are listed in the README table.

**Verified 2027-01-01:** opened from `file://` in headless Chrome via Playwright — title “Constella / Stellar Commons — guided tour”, `1 of 15`; ArrowRight × 6 → slide 7 (Lesson 5); dot 13 → slide 13 (Handles); End → slide 15 with the button reading “Finish”; Back → slide 14; 0 external requests, 0 page errors.

---

## 11. Demo video and live-site verification

**Demo video:** [`demo-video.mp4`](../demo-video.mp4) (4,444,478 bytes, 1920×1080, 30 fps, H.264 + AAC, 100.69 s, 10 scenes, every scene narrated with Windows SAPI voice Zira, captions burned in, red box + arrow on each control used). It was re-recorded against the **live site** <https://glorybuilds.github.io/stellar-playbook/> on 2027-01-01 with the `demo-video` skill (`make_demo.py record docs/demo/storyboard.json`); the storyboard is [`docs/demo/storyboard.json`](demo/storyboard.json), the recording notes are [`docs/demo/README.md`](demo/README.md), and the poster frame is [`docs/demo/poster.jpg`](poster.jpg). A hosted copy is served by GitHub Pages at <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4>.

Scene order in the video: 1 intro card → Home → proof strip (real testnet transactions and the three custom Rust/Soroban contracts) → Showcase (custom contracts, contract ids and proof transactions) → Learn (five lessons, Lesson 5 completion-cert) → Handles (demo) with read-only on-chain registry resolve of `orbitdev` against the deployed `handle-registry` contract → back to Home → outro card. Recorded 2027-01-01 from the live site; the transactions are not re-run during the recording and the real proof hashes are shown in the app, `docs/EVIDENCE.md` and the guided tour.

**Live-site verification (2026-12-29 ~17:10 UTC, fresh headless Chromium):** HTTP 200; title `Constella / Stellar Commons — Learn Stellar by building`; `h1` "Learn Stellar by building."; tabs `Learn, Showcase, Marketplace, Verified Handles, Opportunities`; Marketplace → 6 `article.market-card` cards, all 6 show `Free`, each card carries **WHAT IT IS / HOW IT WAS BUILT / HOW TO INTEGRATE / WHERE TO REACH OUT / HONEST STATUS**; Showcase → 8 cards; Verified Handles → Resolve `stella` → `stella*demo.stellarplaybook.dev` → `GCEXPUUKTW2MPNQLAK2WITHWSRQTIC7PKKVZHDRH6ODLZCDMZ75WOZKX`; Opportunities → 8 cards; Learn → 3 lessons, Lesson 1 step 1 → "Public key (G…)"; brand button returns Home; **0 console errors**. Screenshots: [`docs/screenshots/live-verify-home.png`](screenshots/live-verify-home.png), [`live-verify-marketplace.png`](screenshots/live-verify-marketplace.png), [`live-verify-handles.png`](screenshots/live-verify-handles.png), [`live-verify-learn.png`](screenshots/live-verify-learn.png).

**Scope:** there is no community section (groups, DMs, classes/events) or full Build-on-Stellar section in this build, so the video does not show one; those remain Phase 2/3 roadmap items listed in §9 and `DONE.md`. The 2027-01-01 recording covers Home proof strip, Showcase custom contracts, five lessons including Lesson 5, and the on-chain handle registry resolve.
