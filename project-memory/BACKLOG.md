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
