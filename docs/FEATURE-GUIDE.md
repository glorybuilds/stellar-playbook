# Stellar Playbook — Feature Guide

**Learn Stellar by building. Show what you built. Prove who you pay.**

A frontend-only hackathon MVP (Vite + React) with five pillars: interactive lessons on the Stellar
testnet, a showcase of real Stellar tools with copyable snippets, a client-side Verified Handles
demo shaped after Stellar's SEP-2 federation standard, and an opportunities board with hand-verified
links.

### How to read the tags

Every feature below carries one honest tag:

| Tag | Meaning |
|-----|---------|
| **[Real]** | Actually does the thing it claims — runs a real transaction, copies real text, opens a real verified link. |
| **[Demo]** | Works, but simulated in your browser (client-side). No server, no chain. Phase 2 replaces it with the real thing. |
| **[Pending]** | Part of tonight's scope, code not landed yet. Shipping tonight — final verification pending. |
| **[Phase 2]** | Not built in Phase 1 by design. Listed at the bottom. |

Run instructions live in the project README (being finalized as part of the submission).

---

## Home & navigation

These are the first things you see and how you move around. All verified in `src/App.jsx`.

### Home hero — the landing screen — **[Real]**
What it means: a one-screen pitch of the product with the two most important doors.
How to use it: open the app. You land on Home automatically.
- Big heading: **"Learn Stellar *by building.*"** with the short lede underneath.
- **"Start Lesson 1 — your first Stellar payment"** (purple primary button) → jumps to the Learn tab.
- **"See Verified Handles"** → jumps to the Verified Handles tab.
Defaults/limits: Home is not a tab in the top bar; you get back by clicking the brand button (next item).

### Four pillar cards — **[Real]**
What it means: static overview cards for 📚 Learn, 🛠️ Showcase, 🛡️ Verified Handles, 🚀 Grow.
How to use it: read them on Home. They are informative only — they do not navigate. To reach a
pillar, use the top tabs or the two hero buttons.

### Top tab navigation — **[Real]**
What it means: the way you move between the four working sections.
How to use it: click a tab in the sticky top bar — **Learn · Showcase · Verified Handles ·
Opportunities**. The active tab is highlighted.
Defaults/limits: navigation is client-side tab switching (no URL routes in Phase 1).

### Brand button "✦ Stellar Playbook" — **[Real]**
What it means: always-visible way back to Home.
How to use it: click "✦ Stellar Playbook" at the top-left from any tab.

### Footer SEP-2 link — **[Real]**
What it means: the footer states the app runs on Stellar testnet and handles follow the SEP-2
federation standard, with a direct link to the official spec.
How to use it: click **"SEP-2 spec"** in the footer → opens
`github.com/stellar/stellar-protocol/.../sep-0002.md` in a new tab.

---

## Pillar 1 — Learn (interactive lessons)

> **Status: landed and verified.** `src/lesson/LessonPage.jsx` + `stellar.js` + `lesson1.js` run real testnet calls; the production build passed and the smoke test paid 10 XLM on testnet (hash in README Evidence).

### Lesson 1 — your first Stellar payment — **[Real]**
What it means: a guided build that takes a newcomer from zero to a real on-testnet payment.
How to use it: click **Learn** in the top bar (or **"Start Lesson 1"** on Home) and follow the steps
top to bottom.
The four steps: ① generate a keypair (client-side) → ② fund it with Friendbot → ③ send 10 XLM to a second (auto-funded) testnet account → ④ open the real transaction on Stellar's explorer. Each step has its own Run button and "Show me the code" panel.

### Run buttons — real testnet transactions — **[Real]**
What it means: each lesson step has a Run action that executes *for real* against Stellar's test
network (no simulation) — Friendbot funds your test account, then your payment is submitted.
How to use it: click **Run** on a step and wait for the confirmation.

### "Show me the code" panel — **[Real]**
What it means: every step can show the exact code it is about to run, so you learn while you click.
How to use it: toggle **Show me the code** on any step.

### Explorer links — **[Real once P1.T03 lands]**
What it means: each real transaction renders its actual hash with a link to Stellar's explorer, so
you can independently verify the run.
How to use it: after a Run succeeds, click the explorer link in the result box.

### Editable in-browser code mode — **[Phase 2]**
Not in Phase 1 (see roadmap). Lessons run fixed code; editing comes later.

---

## Pillar 2 — Showcase

Verified in `src/pages/Showcase.jsx` + `src/pages/seed.js`.

### Showcase entries — real Stellar tools — **[Real]**
What it means: four hand-picked, real entries (no invented projects), each with a tag, description
and a working external link.
How to use it: click **Showcase** in the top bar. The entries:
1. **BasicPay — the official tutorial app** (Tutorial) → developers.stellar.org tutorial
2. **Varial wallet (formerly Freighter)** (Wallet) → freighter.app (redirects to varialwallet.com —
   the wallet was renamed; link kept as task-specified, browsers follow it)
3. **Stellar Lab** (Tool) → lab.stellar.org
4. **Stellar Quest Learn** (Learn) → quest.stellar.org

How to open one: click the **`<domain> ↗`** link at the bottom of a card → opens in a new tab.

### "Use in your app" copy snippet — **[Real]**
What it means: every entry ships a snippet you can paste straight into your own project
(e.g. `npm install @stellar/stellar-sdk`, `npm install @stellar/freighter-api`).
How to use it: click **Copy** in the snippet row at the bottom of a card. The button flips to
**"Copied"** for ~2 seconds. Paste anywhere.
Defaults/limits: uses the browser clipboard API; on pages without it (non-secure context), it falls
back to a hidden-textarea copy, and the worst case is the text stays selectable by hand.

### Posting your own build — **[Phase 2]**
Phase 1 has no user-posted entries: the list is a fixed, real seed (`SHOWCASE` in
`src/pages/seed.js`). Phase 2 adds submit-your-build via GitHub PR.

---

## Pillar 3 — Verified Handles (anti-spoof payments)

Verified in `src/handles/HandleDemo.jsx` + `src/handles/registry.js`.
**Honest scope: the whole registry is a client-side demo** — localStorage in your browser, not
on-chain, not server-backed. The response shapes deliberately mirror SEP-2 federation fields
(`account_id`, `memo`, `memo_type`) so Phase 2 can swap in a real federation server with a small
change. The demo domain is **`*demo.stellarplaybook.dev`**.

### Four mode tabs — **[Real]**
What it means: the handle demo is four separate tools in one page.
How to use it: click **1 · Register**, **2 · Resolve**, **3 · Reverse verify** or **4 · One-time tag**
under the page intro. Each opens its own form in a card.

### Register a handle — **[Demo — client-side, SEP-2-shaped]**
What it means: claim a username and bind it to your Stellar account ID (G… address). One handle per
address, and one address per handle, so reverse verification stays unambiguous.
How to use it: tab **1 · Register** → type a username and your 56-character G… address → click
**Register handle**. On success a green box shows your SEP-2-style address
(`<username>*demo.stellarplaybook.dev`) and your `account_id`, each with a **Copy** button.
Defaults/limits (all enforced with inline error messages):
- Username: max **64 characters**, no `*`, no `>`, no whitespace; normalized to lowercase.
- Address: must be exactly **56 characters, starting with G** (uppercase A–Z and 2–7 only).
- Handles must be **unique**; an address already claimed by any entry (seed or yours) is rejected —
  "one handle per address keeps verification unambiguous".
- Storage: your browser's **localStorage only** (key `stellarplaybook.handles.v1`); if storage is
  unavailable, it silently falls back to an in-memory copy for the session. Corrupt stored entries
  are dropped, not trusted. Nothing leaves your browser.

### Resolve handle → address — **[Demo — client-side, SEP-2-shaped]**
What it means: pay a username instead of a raw G… address — the SEP-2 everyday flow.
How to use it: tab **2 · Resolve** → type a bare username (`stella`) or the full form
(`stella*demo.stellarplaybook.dev`) → click **Resolve**. On success you get the `account_id` and
`memo: none` as copy lines, plus a 4-step explainer of exactly how a real wallet does this lookup
(stellar.toml → FEDERATION_SERVER → `GET ?type=name&q=…` → pay the returned account).
Defaults/limits: this demo registry only serves **`*demo.stellarplaybook.dev`**; other domains are
rejected with a message pointing to Phase 2 (real federation query). Unknown handles get an explicit
"not registered in this demo registry" error.

### Reverse verify — the anti-spoof core — **[Demo — client-side, SEP-2-shaped]**
What it means: the scam-killer. Paste *any* G… address before you send and see whether it belongs to
a verified handle.
How to use it: tab **3 · Reverse verify** → paste the receiver's G… address → click
**Verify address**. Three outcomes:
- **✓ Verified** (green box): the address belongs to `<handle>*demo.stellarplaybook.dev` — handle
  shown with a Copy button.
- **⚠ No verified handle — anonymous** (red warning box): *"this address is anonymous. Verify with
  the receiver before sending."* This is the honest default for the real world: an address with no
  handle here could still be someone real (this demo registry only knows this browser's entries) —
  treat it as unverified and check out-of-band.
- **Malformed** (red error): the text isn't a valid 56-character G… address.
Defaults/limits: checks this demo registry only. Phase 2: wallets run this same check against a live
federation server so the warning works for real addresses everywhere.

### One-time tag — **[Demo — client-side; expiry is Phase 2]**
What it means: for payments to an address many people share (exchanges, shared accounts) — a fresh,
single-use sub-identifier per payment, the same per-payment memo scheme exchanges use.
How to use it: tab **4 · One-time tag** → enter a handle (`stella`, `orbitaldev`, or one you
registered) → click **Generate one-time tag**. You get two copy lines: the tag
(`otp-xxxxxx.<handle>*demo.stellarplaybook.dev`) and the memo (labelled "attach to the payment").
Defaults/limits: generated in your browser from `crypto.getRandomValues` (Math.random fallback);
tags do **not** expire in Phase 1 — real resolve-once-then-expire behaviour needs the Phase 2
federation server.

### Demo users list — **[Real display of demo data]**
What it means: a card at the bottom of the page lists every handle the registry knows, so you can
try resolve/reverse-verify immediately.
How to use it: scroll to **"Demo users — not real accounts"**. Rows show the source pill
(`demo seed` or `yours (this browser)`), the handle address, and the G… key.
Defaults/limits: two seeded users (**stella**, **orbitaldev**) whose G… keys are syntactically valid
but **random** — they hold no XLM and exist only so the demo works out of the box.

---

## Pillar 4 — Grow / Opportunities

Verified in `src/pages/Opportunities.jsx` + `src/pages/seed.js`.

### Opportunities board — real, verified links — **[Real]**
What it means: six real ways to get funded, learn and compete in the Stellar ecosystem. Every link
was curl-verified on 2026-12-29 (the check table lives in `src/pages/seed.js`); two dead links found
during verification (`stellar.org/fund` → 404) were excluded and replaced with the live equivalent.
How to use it: click **Opportunities** in the top bar → click a card's CTA button → opens in a new tab.
The six entries (tag — title — CTA):
1. Grant — **Stellar Community Fund (SCF)** — Apply
2. Funding — **Stellar Grants & Funding hub** — Browse funding
3. Docs — **Stellar developer docs & quickstart** — Read the docs
4. Learn by doing — **Stellar Quest** — Play quests
5. Programs — **Rise In — Stellar programs** — See opportunities
6. Hackathon — **Stellar Hacks: Full Orbit (DoraHacks)** — View hackathon
   (DoraHacks' bot wall returns 405 to curl's default user-agent but loads normally in a browser —
   content confirmed: $10,000 prize pool, deadline 2026-12-29 20:00 UTC.)
Defaults/limits: curated seed list, no user submissions in Phase 1.

---

## Honest summary

| Feature | Status |
|---------|--------|
| Home hero, pillar cards, tab navigation, footer SEP-2 link | Real (verified in code) |
| Showcase: 4 real entries, external links | Real (verified in code) |
| Showcase: copy snippet w/ fallback | Real (verified in code) |
| Handles: register / resolve / reverse-verify / one-time tag | Demo — client-side, SEP-2-shaped, localStorage |
| Handles: seeded demo users (random keys, hold nothing) | Demo (labelled in UI) |
| Opportunities: 6 curl-verified links | Real (verification table in `seed.js`) |
| Learn tab: lesson engine + Lesson 1 (real Friendbot + XLM payment + explorer) | Real (build passed; live tx hash in README Evidence) |
| Accounts, DMs, backend, on-chain registry, editable code mode | Phase 2 — not built |

## Verified against code on 2026-12-29

This guide was written from the actual source files (not from plans): `src/App.jsx`, `src/styles.css`,
`src/pages/Showcase.jsx`, `src/pages/Opportunities.jsx`, `src/pages/seed.js`,
`src/handles/HandleDemo.jsx`, `src/handles/registry.js`, `src/lesson/LessonPage.jsx`,
`src/lesson/stellar.js`, `src/lesson/lesson1.js`, plus `project-memory/VISION.md`, `CHECKLIST.md`
and `ROADMAP.md`. Lead verification: `npm run build` passed (2026-12-29 ~05:20 UTC), dev server
returned HTTP 200, and the testnet smoke test paid 10 XLM (hash in README Evidence). Learn
sections were updated from [Pending] to [Real] after the lesson engine landed and the build passed.

## Not yet built (Phase 2+, from project-memory/ROADMAP.md)

- **Accounts / sign-in** — no user accounts in Phase 1; Phase 2 adds wallet sign-in (Freighter).
- **Direct messages** — Connect pillar: real DMs and payment requests for collaboration negotiation.
- **Backend** — no server or database; Phase 2 adds a real SEP-2 federation server
  (FEDERATION_SERVER + stellar.toml, Supabase or Soroban contract) and an on-chain handle registry.
- **Editable code mode** — lessons with in-browser editable code; plus Lesson 2 (Soroban hello world)
  and Lesson 3 (token issuance).
- **One-time tag expiry** — resolve-once-then-expire tags on a real server.
- **Wallet & platform integrations** — paste-guard browser extension, Freighter/Vibrant/XBull embeds,
  Telegram mini-app wallet.
- **Component marketplace with payments/escrow**, submit-your-build via GitHub PR,
  build-on-platform workspace (projects, issues, bounty payments), ambassador campaigns,
  reputation/moderation, multi-language.
