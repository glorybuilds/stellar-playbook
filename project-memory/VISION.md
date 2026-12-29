# Constella / Stellar Commons — Vision

**Tagline:** Build on Stellar. Learn it. Build it. Share it. Sell it. Meet your crew.

**One platform, one purpose:** **Constella / Stellar Commons** is the Stellar commons that makes building on Stellar easier and louder. Stellar Playbook is **Section 1** of it, not the whole product.

## Sections

### 1. Stellar Playbook — Learn (shipped MVP)
Learn Stellar from zero to builder through interactive lessons that run for real on Stellar testnet: every step explains the code ("Show me the code") and runs it with one click (first payment, issue your own asset, pay with a memo — 3 lessons live). The beginner entry point.
- Community teaching joins here later: any builder can **drop a lesson or host a class/session**.

### 2. Build on Stellar — Build
Where builders bring what they are building:
- add a project, **public or private**;
- add **issues** and **guides** on how to build what they want to build;
- offer **bounties** (paid) or ask for **help / collaboration / contribution** (free);
- others **apply to bounties** and contribute;
- open a **Stellar class / training session** on what they are building, train people, and **hire** them;
- **ranking / reputation** for builders.

### 3. Marketplace — Show & Integrate
Builders list what they built (apps, components, templates, APIs, contracts) so others can **integrate it into their own app instead of building it twice**. Every listing has four parts: **what it is**, **how I built it**, **how to integrate**, **where to reach out** (DM/contact). Integration is **free, paid, or collaborate**.
- **Seed listings (free):** the user's other six hackathon products — TrustLayer, Guardrail, PayPerPage, Telegram Stellar Pay (OrbitPay), Proof of Impact, Proofgate.

### 4. Verified Handles — Identity (demo shipped)
Unique usernames bound to Stellar addresses on SEP-2 federation semantics (plus SEP-1 `stellar.toml`): paste any address to see the owner's handle, use a handle instead of a raw `G…` address, reverse display in wallets, one-time tags for single payments, and a stable handle whose underlying wallet ID can change. Anti-spoofing for payments. Design embeds in wallets (Freighter/Varial, XBull) and a future Telegram mini-app wallet.

### 5. Opportunities — Grow (8 verified links shipped)
Live Stellar grants, funding, bounties, hackathons and programs with real working links (SCF, SDF funds, audit bank, bug bounty, events).

### Proposed sections (pending user sign-off — see BACKLOG)
- **Classes & Events** — live classes, cohorts, workshops, hackathons, calendar + replays.
- **People / Talent** — profiles, portfolios, ranking, reviews, hire/collaborate.
- **Groups (Connect)** — interest groups (payments, Soroban, RWA, anchors, wallets), DMs, collaboration rooms.
- **Funding & Requests** — handle-to-handle payment requests, milestone/bounty escrow, grants matching/crowdfunding.
- **Showcase / Campaigns** — build-in-public posts, weekly build challenges, share-your-build campaigns.

## Users
(a) newcomers learning Stellar; (b) Stellar builders wanting visibility, collaborators, paying work and reusable parts; (c) founders/teams wanting to post projects, issues, bounties, classes and hire; (d) everyday Stellar users who need safe, spoof-proof payment handles.

## Phase 1 acceptance criteria (today, Full Orbit deadline 20:00 UTC)
1. Clone + 2 commands -> site runs, no API keys, no database.
2. Lesson 1 (plus Lesson 2 and Lesson 3) completable end-to-end in the browser with REAL testnet txs and explorer links.
3. Every lesson step has Run + "Show me the code".
4. Showcase/Marketplace entries with real, copyable integration snippets; Opportunities page with real working Stellar links; Handle demo (register, resolve, reverse verify, one-time tag).
5. Honest README about what runs and what doesn't.
6. **Phase-1 scope addition (11:45 UTC):** product renamed **Constella / Stellar Commons** across UI/docs; Marketplace section shows free listings for the six sibling hackathon products with what / how built / how to integrate / contact.

## Non-goals Phase 1
No backend, no real accounts/DMs, no real on-chain handle registry (client-side demo registry + SEP-2 design) — Phase 2/3. Real DMs/accounts/on-chain registry/marketplace payments = Phase 2+.

## Research notes (reference platforms)
- **Learn:** BuidlGuidl (Speedrun Ethereum, Learning Lab, Builds, Batches), buildspace, LearnWeb3, Metaschool, Chainshot, Questbook, Layer3, HackQuest, Galxe, Zealy.
- **Build/bounties/hiring:** Superteam Earn + Superteam Talent (Solana), Dework, Bountycaster, Gitcoin, Algora, HackerOne/Bugcrowd/Immunefi, Upwork/Fiverr/Codementor.
- **Marketplace:** Web3.Market, thirdweb, x402 Bazaar, RapidAPI, Apify Store, Gumroad, Lemon Squeezy, Whop, Framer/Webflow template marketplaces, shadcn/ui registries.
- **Handles:** ENS (records, reverse resolution, subnames), Farcaster Fnames, Bonfida/Solana Name Service (.sol), Lens, Space ID, FIO (payment requests), Unstoppable Domains.
- **Grow/funding (Stellar-native, fetched 2026-12-29):** Stellar Community Fund (Instawards via Ambassador chapters, Build award up to $150K in XLM, Grow - Marketing Fund, Matching Fund, Enterprise Fund, Soroban Audit Bank); SDF Bug Bounty up to $250K XLM / $50K USD; Academic research grants up to $150K; Marketing grants up to $500K; Stellar Ecosystem directory, Anchor directory, Meridian, Stellar House, Community Events, Stellar Ambassador Program, Stellar Discord / Reddit / X / Stack Exchange.
- **Groups:** Guild.xyz, Farcaster channels, Discord, Telegram.

Full research + feature ideas: `C:\Users\Devine\full-orbit\CONSTELLA_SCOPE.md`.
