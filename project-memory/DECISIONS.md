# Decisions

- 2026-12-29 02:12 UTC (S1): Hybrid lesson style (click-to-run + code panel). Solo+AI build. Frontend-only MVP; backend deferred. Vite+React over Next.js for smallest judge-run friction.
- 2026-12-29 02:31 UTC (S2): Adopted MASTER_BUILD_PROMPT process (project-memory/, sub-agent orchestration, blind judges, evidence-only status).
- 2026-12-29 02:31 UTC (S2): User's username idea adopted as Pillar 5 "Verified Handles", implemented on Stellar's native SEP-2 Federation (name*domain → G-address, discovered via stellar.toml FEDERATION_SERVER). Alternatives rejected for Phase 1: custom on-chain registry (Soroban) — too slow for tonight, kept as Phase 2; ENS-style NFT domains — not Stellar-native.
- 2026-12-29 02:31 UTC (S2): One-time tags designed as ephemeral federation records / per-request memo (exchanges already use per-user memos); Phase 1 = client-side demo, Phase 2 = real federation server.
- 2026-12-29 02:31 UTC (S2): Authoritative roadmap moved to project-memory/ROADMAP.md; root ROADMAP.md becomes a pointer (single source of truth).
- 2026-12-29 02:31 UTC (S2): Handle demo registry is client-side (localStorage + seeded JSON) and will be labelled demo in UI — no fake backend claims.
- 2026-12-29 ~02:45 UTC (S2): Options agent's Route C adopted — real-testnet spine, cut periphery. Order: fix shell → Lesson 1 (real Friendbot+Horizon) → Handles lite (register/resolve/reverse; one-time tag = designed-only panel, UI deferred) → minimal Showcase/Opportunities → README with pre-run tx hash as insurance evidence → deploy → human push/submit. Last 2h reserved for human-only steps. Checklist P1.T04 scope reduced accordingly.
