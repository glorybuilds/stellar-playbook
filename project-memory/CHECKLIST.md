# Checklist — Phase 1 (all weights within-phase equal; phase weight 55%)

| ID | Task | Acceptance criteria | Evidence | Status |
|----|------|--------------------|----------|--------|
| P1.T01 | Scaffold Vite+React, deps install | `npm install` exits 0 | "added 128 packages in 2m"; esbuild script approved, `npx esbuild --version` → 0.21.5 | DONE |
| P1.T02 | App shell: nav, routing, base styles | `npm run build` passes; pages reachable | build output | NOT DONE |
| P1.T03 | Lesson engine + Lesson 1 (Friendbot fund → payment → explorer) | real tx hash + explorer URL rendered; Run + Show-code per step | build + manual click-through | NOT DONE |
| P1.T04 | Handle demo (register/resolve/reverse/one-time tag) | unique-handle check, G-address resolve, reverse verify works | build + manual test | NOT DONE |
| P1.T05 | Showcase page + seeded real entries + copy snippet | entries render; copy works | build + manual test | NOT DONE |
| P1.T06 | Opportunities page, real links | all links resolve (spot-check 3) | manual check | NOT DONE |
| P1.T07 | Smoke test dev server | HTTP 200 on / | curl output | NOT DONE |
| P1.T08 | README with verified run instructions | fresh-clone steps match reality | file + build re-run | NOT DONE |
| P1.T09 | docs/FEATURE-GUIDE.md + docs/tour/onboarding.html | files exist; tour opens standalone | files | NOT DONE |
| P1.T10 | git init + commit memory+code | clean tree after commit | git log | NOT DONE |
| P1.T11 | Push to public GitHub | repo URL loads | URL | NOT DONE (needs user account choice → HUMAN-TASKS) |
| P1.T12 | DoraHacks submission before 20:00 UTC | submission page shows submitted | screenshot/user confirm | NOT DONE (human-only) |
