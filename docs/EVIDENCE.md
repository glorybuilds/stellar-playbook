# Evidence pack — Constella / Stellar Commons

One page of proof for judges. Everything below was produced by real code in this repository
against **Stellar testnet** and can be checked independently in a browser or from the command line.
See also [`DONE.md`](../DONE.md) §6 for the full history of earlier runs and
[`SUBMISSION.md`](../SUBMISSION.md) for the DoraHacks submission record.

- **Repository:** <https://github.com/glorybuilds/stellar-playbook>
- **Live app (GitHub Pages):** <https://glorybuilds.github.io/stellar-playbook/>
- **Demo video:** [`demo-video.mp4`](../demo-video.mp4) · hosted at <https://glorybuilds.github.io/stellar-playbook/demo-video.mp4>
- **Guided tour (offline, self-contained):** [`docs/tour/onboarding.html`](tour/onboarding.html) · also served at <https://glorybuilds.github.io/stellar-playbook/onboarding.html>
- **Feature guide:** [`docs/FEATURE-GUIDE.md`](FEATURE-GUIDE.md)
- **DoraHacks Build:** <https://dorahacks.io/build/57727> (application 63488, Stellar Hacks: Full Orbit, Default Track)

---

## 1. Soroban smart-contract proof (new in Phase 1.5)

`scripts/soroban-sac-smoke.mjs` calls the same `src/lesson/soroban.js` functions the browser's
Lesson 4 uses. Run on **2026-12-31** against `https://soroban-testnet.stellar.org` (RPC healthy,
latest ledger 6542698 at start):

| Item | Value |
|---|---|
| Asset | `CENT:GALVB6W3U464G64GOPHUBBTKB7V5USMSJZ4O7UTQD2J3URDR7VTBU237` |
| Contract id (`Asset.contractId(Networks.TESTNET)`) | `CBXGYPKWIB7XS4KEIBJUAVKL5HGA2OOCBNQ6T4ZZ4AG3WUHZSAMIIDX3` |
| Contract explorer | <https://stellar.expert/explorer/testnet/contract/CBXGYPKWIB7XS4KEIBJUAVKL5HGA2OOCBNQ6T4ZZ4AG3WUHZSAMIIDX3> |
| Deploy tx (`Operation.createStellarAssetContract`) | [`6dc582a1f744ea4d74681f65bf88f84ec620b128394a507dbae713d93d7099a8`](https://stellar.expert/explorer/testnet/tx/6dc582a1f744ea4d74681f65bf88f84ec620b128394a507dbae713d93d7099a8) — ledger **6542703** |
| `mint()` tx (`Operation.invokeContractFunction`) | [`4806614c122f24813b216d00791e0b3d3e21314b4df2644f4fb983803e28f61e`](https://stellar.expert/explorer/testnet/tx/4806614c122f24813b216d00791e0b3d3e21314b4df2644f4fb983803e28f61e) — ledger **6542705** |
| Classic trustline for the asset (recipient) | [`7d638d101f77afcc3fb0d47022cb0f2d28704a793e74c0933e44cc510bad6131`](https://testnet.steexp.com/tx/7d638d101f77afcc3fb0d47022cb0f2d28704a793e74c0933e44cc510bad6131) — ledger 6542702 |
| Read-only `name()` (simulation) | `CENT:GALVB6W3U464G64GOPHUBBTKB7V5USMSJZ4O7UTQD2J3URDR7VTBU237` |
| Read-only `symbol()` / `decimals()` | `CENT` / `7` |
| Read-only `balance()` (raw i128) | `1000` (= 0.0001000 CENT at 7 decimals; classic trustline balance also showed `0.0001000 CENT`) |
| Independent re-checks | Horizon `/transactions/<hash>` HTTP 200 `successful: true` for both; raw Soroban RPC `getTransaction` status `SUCCESS` with matching ledgers; `getHealth` `{"status":"healthy"}` |

Full logs: [`scripts/evidence-soroban.txt`](../scripts/evidence-soroban.txt) and
[`scripts/evidence-soroban.json`](../scripts/evidence-soroban.json). Re-run it yourself with:

```bash
node scripts/soroban-sac-smoke.mjs
```

The script only prints public keys and transaction hashes; it never prints secret keys.

---

## 2. Classic Stellar transactions (verifiable on Horizon / Steexp)

These are the transactions shown in the Home proof strip and README. Each was confirmed on
`horizon-testnet.stellar.org` (`successful: true`) on 2026-12-29 or 2026-12-31.

| Lesson / flow | What it does | Transaction hash | Ledger |
|---|---|---|---|
| Lesson 1 | 10 XLM payment (video + live run) | [`4fceb76735b9799193d3577b6d7d03c9bf8708a794525e70a4b7799669a8a427`](https://testnet.steexp.com/tx/4fceb76735b9799193d3577b6d7d03c9bf8708a794525e70a4b7799669a8a427) | 6507729 |
| Lesson 1 | Friendbot funding for that run | `499c3296c1578713e395031f237b2bb0b0d4d626ff90219620b73ffec698d0b7` | 6507724 |
| Lesson 2 | `changeTrust` trustline (PLAY) | [`0d37651e43cf4bd4bcab2096e89682f29c20222b4f884c695bb9c184097686e3`](https://testnet.steexp.com/tx/0d37651e43cf4bd4bcab2096e89682f29c20222b4f884c695bb9c184097686e3) | 6503955 |
| Lesson 2 | Issue 1,000 PLAY (issuer payment) | [`9d9ff0fc16c367e137e27540ba45d3f56c3fe3e635ce741153c83e7279ca4e2d`](https://testnet.steexp.com/tx/9d9ff0fc16c367e137e27540ba45d3f56c3fe3e635ce741153c83e7279ca4e2d) | 6503956 |
| Lesson 3 | 12.5 XLM payment with memo `live-final-42` | [`81365d1b1f7c8fd983f9d058e24d88c6561d62b27a8b22b37b4dd47b7a4c0853`](https://testnet.steexp.com/tx/81365d1b1f7c8fd983f9d058e24d88c6561d62b27a8b22b37b4dd47b7a4c0853) | 6504238 |
| Lesson 3 | 42 XLM payment with memo `invoice-2026-42` | [`6136506a72f024f8c10486373f413d7d9d3366eddd1528d8045c459084acb29a`](https://testnet.steexp.com/tx/6136506a72f024f8c10486373f413d7d9d3366eddd1528d8045c459084acb29a) | 6504419 |

More hashes (16 distinct full hashes in `DONE.md` §6) come from the live-site runs and the smoke
scripts. Check any hash from the command line:

```powershell
Invoke-RestMethod "https://horizon-testnet.stellar.org/transactions/<hash>" | Select-Object hash, successful, ledger, memo_type, memo
```

---

## 3. Test suite, build and CI

- **Unit / behaviour tests:** `npm test` (vitest). **144 tests in 10 files passed on 2026-12-31** (10 passed files: handles-registry 29, constella-flows 19, constella 16, marketplace 11, lessons 17, unit-state 10, stellar-helpers 15, seed-data 12, soroban 8, render 7). The suite now includes:
  - real network-helper behaviour with mocked `fetch` (Friendbot, rate-limit retry, Horizon tx confirmation)
  - Soroban helpers (deterministic SAC contract id against the deployed contract, raw JSON-RPC `getTransaction`, `formatSacAmount`, explorer URLs)
  - sessionStorage lesson-run persistence (finished steps + inputs survive tab/lesson switches)
  - server-rendered React component tests (`react-dom/server`) for Home, Showcase and Marketplace
  - existing registry, marketplace, seed-data, lesson structure and runner-state tests
- **Build:** `npm run build` → production bundle in `dist/` (Vite).
- **CI:** `.github/workflows/test.yml` runs `npm ci`, `npm test`, `npm run build` on every push;
  `.github/workflows/pages.yml` deploys `dist/` to GitHub Pages.
- **Live check:** `Invoke-WebRequest https://glorybuilds.github.io/stellar-playbook/` → HTTP 200.

---

## 4. Re-run everything yourself

```powershell
npm install
npm test                 # vitest suite
npm run build            # production build
npm run preview          # serve the build locally
node scripts/soroban-sac-smoke.mjs   # real testnet SAC deploy + mint (writes scripts/evidence-soroban.*)
node scripts/lesson2-smoke.mjs       # classic asset path
node scripts/lesson3-smoke.mjs       # memo payment path
```

Each script talks only to Stellar's public testnet endpoints (Friendbot, Horizon, Soroban RPC) —
no API keys, no backend, no secrets stored in the repository.

---

## 5. Honest status matrix

| Area | Status | Notes |
|---|---|---|
| Lessons 1–3 (classic: payment, asset issue, memo) | **Real** | Live testnet transactions + Horizon read-backs; explorer links; real hashes above. |
| Lesson 4 (Soroban Stellar Asset Contract) | **Real** | Deploys a built-in SAC and calls `mint()` on testnet; reads via simulation. Contract + txs above. |
| Horizon verification (Lesson 1 step 4) | **Real** | Horizon `/transactions/<hash>` lookup replacing the old opaque `no-cors` probe. |
| In-progress lesson state | **Local (per tab)** | Finished steps + inputs kept in `sessionStorage` so switching tabs/lessons does not lose a run; completed lessons in `localStorage`. Never sent anywhere. |
| Handles (demo) — formerly "Verified Handles" | **Demo** | Client-side `localStorage` registry, SEP-2-shaped responses, StrKey checksum validation. No federation server, no wallet signature, no tag expiry. |
| Showcase | **Real links, curated** | Eight Stellar ecosystem tools, docs and example contracts (not hackathon entries) with copyable snippets; plus our real Soroban contract proof. |
| Marketplace | **Static, hand-curated** | Six free listings of other Stellar Hacks: Full Orbit builds (5 by eleven-smg, 1 by Soro-merge). No accounts, checkout, payments or submission form; not an audit. |
| Opportunities | **Real links, curated** | Eight verified Stellar grants/programs/learning links (checked 2026-12-29). |
| Demo video / tour / guide | **Real recordings/screenshots** | `demo-video.mp4` recorded from the live site; `docs/tour/onboarding.html` uses real screenshots. See `docs/demo/README.md` for the current video's coverage and provenance. |
| Accounts, backend, DB, real SEP-2 server, paid marketplace, workspace, SNS | **Not built (Phase 2/3)** | Listed honestly in README roadmap and `project-memory/ROADMAP.md`. |

## 6. DoraHacks submission record

- Build **57727** — title "Constella / Stellar Commons" — submitted to **Stellar Hacks: Full Orbit**
  (hackathon 2507), application **63488**, Default Track, status code 4 (submitted).
- Links on the BUIDL: repo, live site, hosted video.
- Proof: [`docs/submission/dorahacks-submission.json`](submission/dorahacks-submission.json)
  (recorded from the DoraHacks API while signed in). A screenshot of the public BUIDL page is still
  pending because the shared browser extension was unreliable at submission time; the signed-in API
  read-back is the evidence on file.
