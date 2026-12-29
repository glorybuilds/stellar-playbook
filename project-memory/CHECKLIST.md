# Checklist — Phase 1 (phase weight 55%; in-phase items equal weight)

| ID | Task | Acceptance criteria | Evidence | Status |
|----|------|--------------------|----------|--------|
| P1.T01 | Scaffold Vite+React, deps install | `npm install` exits 0 | "added 128 packages in 2m"; esbuild approved; `npx esbuild --version` → 0.21.5 | DONE |
| P1.T02 | App shell: nav, routing, base styles | `npm run build` passes; pages reachable | `npm run build` → "✓ built in 27.14s" (2026-12-29 ~05:17 UTC); dist bundle contains friendbot/horizon code | DONE |
| P1.T03 | Lesson engine + Lesson 1 | real tx hash + explorer URL rendered; Run + Show-code per step | Worker A: 4 steps (keypair → Friendbot → 10 XLM payment → explorer); scripts/evidence.txt green run 04:57:57Z: tx 315bf2ce98fc573c528bb8fdd935035242ebef6c593bbda0ce36aad27bdf8312, SUCCESS, ledger 6499327, explorer 200; esbuild clean | DONE |
| P1.T04 | Handle demo (register/resolve/reverse/one-time tag) | unique-handle check, G-address resolve, reverse verify works | Worker C: registry.js + HandleDemo.jsx; 26 vitest tests pass; honesty guardrails; build passed | DONE |
| P1.T05 | Showcase page + seeded real entries + copy snippet | entries render; copy works | Worker B: 4 real entries, clipboard+fallback, "Copied" feedback; 8 seed tests pass; build passed | DONE |
| P1.T06 | Opportunities page, real links | all links resolve (spot-check 3) | Worker B: 6 links curl-verified 2026-12-29 (table in seed.js); excluded dead stellar.org/fund (404) + www.stellar.org/fund (308); build passed | DONE |
| P1.T07 | Smoke test prod server | HTTP 200 on / | dev server HTTP 200 (curl ~05:05 UTC); preview HTTP 200 (vite preview :4173, 05:27 UTC) | DONE |
| P1.T08 | README with verified run instructions | fresh-clone steps match reality | README 7 sections; evidence synced by lead to latest run (315bf2ce…, ledger 6499327); build re-run passed after sync | DONE |
| P1.T09 | docs/FEATURE-GUIDE.md + docs/tour/onboarding.html | files exist; tour opens standalone | guide 14.9KB (Learn tags flipped Pending→Real after build pass); tour 25.8KB self-contained, 3 slides flipped to Real; UTF-8 check clean | DONE |
| P1.T10 | git init + commit memory+code | clean tree after commit | commit 1 scaffold (f7cf603); commit 2 = Phase 1 MVP (this commit; see git log) | DONE |
| P1.T13 | Unit tests (added S2) | vitest suite passes | `npx vitest run` 2026-12-29 05:27 UTC: 2 files, 34/34 passed (26 registry + 8 seed); no registry bugs found | DONE |
| P1.T11 | Push to public GitHub | repo URL loads | BLOCKED: needs user GitHub account choice (HUMAN-TASKS.md #2); local git ready | NOT DONE |
| P1.T12 | DoraHacks submission before 20:00 UTC | submission page shows submitted | BLOCKED: human-only (HUMAN-TASKS.md #1, #3) | NOT DONE |

Phase 1: 11/13 DONE (85%). Overall = 0.55 × 11/13 = 46.5% → 47%.
