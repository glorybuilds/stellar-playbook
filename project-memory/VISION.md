# Stellar Playbook — Vision

**Tagline:** Learn Stellar by building. Show what you built. Prove who you pay.

**Final product:** A facility for Stellar adoption with five pillars:
1. **Learn** — interactive guided builds; every step explains the code and runs for real on Stellar testnet (hybrid: click-to-run + "Show me the code" panel).
2. **Showcase** — builders post products/components; anyone can grab a snippet and plug it into their own app.
3. **Connect** — profiles + DMs to negotiate collaborations and reuse.
4. **Grow** — opportunities board (grants, bounties, jobs) + share-your-build campaigns that market Stellar.
5. **Verified Handles (anti-spoof payments)** — unique usernames bound to Stellar addresses, built on Stellar's native SEP-2 Federation standard: paste any address, see the owner's handle; use a handle instead of a raw G… address; one-time tags for single payments. Designed to embed in wallets (Freighter, Vibrant, XBull) and a future Telegram mini-app wallet.

**Target users:** (a) newcomers who want to build on Stellar; (b) Stellar builders wanting visibility/collaboration; (c) everyday Stellar users burned or scared by address-spoofing scams.

**Acceptance criteria (hackathon judges, Full Orbit rubric 30/25/25/20):**
1. Clone + 2 commands → site runs, no API keys, no database.
2. Lesson 1 completable end-to-end in browser with REAL testnet txs (Friendbot funding + payment) and explorer links.
3. Every lesson step has Run + "Show me the code".
4. Showcase with real entries + copyable "use in your app" snippet.
5. Opportunities page with real, working Stellar links.
6. Handle demo: register unique handle, resolve handle→address (SEP-2 semantics), reverse-verify address→handle, one-time tag demo.
7. README honest about what runs and what doesn't.

**Non-goals (Phase 1, deadline Dec 29 2026 20:00 UTC):** no backend, no accounts, no real DMs, no on-chain handle registry (client-side demo registry + SEP-2 spec compliance design). Real DMs/accounts/on-chain registry = Phase 2+.

**Hard constraints:** solo builder + AI agents; frontend-only (Vite + React + @stellar/stellar-sdk); every claim in README/roadmap must have real evidence.
