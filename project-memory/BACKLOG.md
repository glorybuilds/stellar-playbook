# Backlog (research-derived; each gets an ID, then slotted into a phase — never dropped)

- B1 (P2): Reverse records — wallets/apps display handle instead of raw G… address (ENS "primary name" pattern; SNS docs say reverse record is "frequently skipped" = our wedge).
- B2 (P2): FIO-style encrypted payment requests between handles ("Venmo request for crypto") — feeds the Connect/DMs pillar.
- B3 (P2): Real SEP-2 federation server + .well-known/stellar.toml so ANY federation-capable wallet resolves our handles today; wallets that only take G… keep working via copy-address fallback.
- B4 (P3): One-time tags on-chain: ephemeral handle record per payment (auto-expiring), or per-request memo strategy like exchange federation servers.
- B5 (P3): Paste-guard browser extension: detects pasted G… address, reverse-lookups handle, warns if none/claimed. Scam context: clipboard hijackers swap addresses; long addresses defeat visual verification.
- B6 (P3): Wallet integrations (Freighter, Vibrant, XBull) + SEP-7 `web+stellar:pay` links so a handle works wallet-agnostically.
- B7 (P2): Telegram mini-app wallet embed (user's separate project) — same handle SDK; Telegram username ↔ handle mapping with changeable underlying ID.
- B8 (P3): Handle squatting policy: expiry/renewal, reserved names, price curve by length (SNS model).
- B9 (P3): Records beyond address: avatar, social links, showcase link (ENS records pattern).
- B10 (P2): Reputation badge on showcase entries ("verified builder" via handle).
- B11 (user idea, 2026-12-29 ~03:40 UTC → Phase 1-lite + Phase 2): **Build-on-platform project workspace.** Add a project you're building (public or private), attach needs: issues, bounties (pay), or open help/collaboration/contribution requests (free); others apply to bounties and help requests; builder ranking system (leaderboard from completed bounties/help + handles reputation). Phase-1 LITE (only if core ships with time left): "Build" tab with client-side project cards (title, public/private, need help / bounty / collaborators), seeded examples, apply = contact link. Full version (public/private visibility, real apply flows, bounty payments on Stellar, rankings) = Phase 2; bounty escrow = Phase 3 (marketplace rails).

- B12 (Phase 1 addition P1.T14, then P2): **Marketplace section (Show & Integrate)** - listings with four parts: what it is, how I built it, how to integrate, where to reach out (DM/contact); free / paid / collaborate; copyable snippets and integration guide. **Seed with the six sibling hackathon products listed free:** TrustLayer, Guardrail, PayPerPage, Telegram Stellar Pay (OrbitPay), Proof of Impact, Proofgate (see CONSTELLA_SCOPE.md section 4 for what/repo of each).
- B13 (P2): **Build section - full workspace:** project pages (public/private), issue board, guides ("how to build what I'm building"), bounties (paid) and help/collaboration/contribution asks (free), applications, open classes/training sessions, hiring, contributor profiles.
- B14 (P2): **Builder ranking / reputation** - leaderboard from completed bounties, help given, classes taught, reviews + Verified Handle badge (research: Superteam Earn proof-of-work, BuidlGuidl builds, Dework profiles).
- B15 (P2): **Community teaching in Playbook** - builders drop lessons or host classes; lesson template, review, verified-tutor badge, "teach to earn" (research: BuidlGuidl batches, buildspace cohorts, Codementor).
- B16 (P2): **Classes & Events** - live class calendar, RSVP, reminders, replays, hackathons/workshops (research: buildspace, BuidlGuidl Batches, Meridian, Stellar House, Community Events, Lu.ma).
- B17 (P2): **Groups (Connect)** - interest groups (payments, Soroban, RWA, anchors, wallets, gaming), DMs, collaboration rooms (research: Guild.xyz roles, Farcaster channels, Superteam chapters).
- B18 (P2): **People / Talent** - profiles, portfolios, open-to-work / open-to-collaborate, reviews, hire flow (research: Superteam Talent, Dework, Upwork/Fiverr/Codementor).
- B19 (P2): **Funding & Requests** - handle-to-handle payment requests (FIO-style), milestone/bounty escrow (Proof of Impact/TrustLayer patterns), grants matching/crowdfunding (research: Gitcoin, Giveth, Optimism Retro Funding, SCF).
- B20 (P2): **Showcase / Campaigns** - build-in-public posts, weekly build challenges, share-your-build campaigns, rewards, ambassador challenges.
- B21 (P2): **Grow section upgrade** - filters by type (grant / bounty / job / hackathon / bug bounty) and deadline, alerts, auto-ingest SCF; live links verified (Stellar Community Fund, SDF bug bounty, academic/marketing grants, Soroban Audit Bank, ecosystem/anchor directories).
- B22 (P2): **Marketplace payments** - paid integration via x402 / Stellar (PayPerPage, TrustLayer patterns), escrow release on delivery, revenue split for collaborators.
- B23 (P3): **Handle enhancements from research** - sub-handles, expiry/renewal + reserved names + length price curve (SNS), records (avatar, socials, showcase link) (ENS), QR + `web+stellar:pay` links, wallet extensions.
- B24 (P2): **Lesson tracks & credentials** - learning tracks with XP/streaks, completion badges/certificates (POAP-like), Lesson 4 Soroban hello world, editable in-browser code (research: LearnWeb3, Layer3, HackQuest, Questbook, Metaschool).
