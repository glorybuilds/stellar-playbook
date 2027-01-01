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

## 1. Soroban smart-contract proofs (new in Phase 1.5)

### 1a. Built-in Stellar Asset Contract (Lesson 4)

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

### 1b. Our own Rust/Soroban contracts (Lesson 5 + handle registry + bounty escrow)

Three `#![no_std]` Rust contracts in `contracts/` (Soroban SDK 30.1.0, `wasm32v1-none` release builds with
`opt-level = "z"`, LTO, `panic = "abort"`, `overflow-checks = true`) were compiled on **2026-12-31**:

| Contract | Source | WASM Size |
|---|---|---|
| completion-cert | [`contracts/completion-cert/src/lib.rs`](../contracts/completion-cert/src/lib.rs) | 17,695 bytes |
| handle-registry | [`contracts/handle-registry/src/lib.rs`](../contracts/handle-registry/src/lib.rs) | 10,399 bytes |
| bounty-registry | [`contracts/bounty-registry/src/lib.rs`](../contracts/bounty-registry/src/lib.rs) | 17,470 bytes |

These contracts are exercised by Lesson 5 (`completion-cert`) and the Handles tab (`handle-registry`);
the Showcase and Home proof strip link to all three.

**Final proof run on Stellar testnet — 2027-01-01** (`scripts/soroban-commons-proof.mjs` under Bun;
evidence written 2027-01-01T00:29:22.862Z; **14/14 transactions confirmed SUCCESS** at ledgers 6547920-6547937 by raw
Soroban RPC `getTransaction`, `allConfirmed: true`). An earlier partial run on 2026-12-31 was superseded and is
not referenced by the app; the three contract ids below are the ones in `COMMONS_PROOF` and Lesson 5.

| Contract | Contract id | WASM size | WASM SHA-256 | Upload WASM tx | Deploy tx |
|---|---|---|---|---|---|
| completion-cert | `CBOEI7NGOGP2E4XRT3ER5U4NDI7EMMV6ROKVIJCD4QJRCSW4OGCD5YWB` | 17,695 bytes | `427585c2cff09dbbfb24a70c394cd01910c0f90e2b809fb60b096417f330c31c` | [`89d1d60569e8468d7dc105793b81e9606d237264ce01ed0d3f89f57952be8749`](https://stellar.expert/explorer/testnet/tx/89d1d60569e8468d7dc105793b81e9606d237264ce01ed0d3f89f57952be8749) (ledger 6547920) | [`369971d6ec8e9ac583fdda0ac0d53e06127acb167ae09c8f2203f965f18963dd`](https://stellar.expert/explorer/testnet/tx/369971d6ec8e9ac583fdda0ac0d53e06127acb167ae09c8f2203f965f18963dd) (ledger 6547921) |
| handle-registry | `CDI3NGOMNWTEUZ5DX4PKRQFLIDPIMEI6CLP3MWE37U5DGYZRBNSTXQKR` | 10,399 bytes | `09c41e016208394d1ae1babfbe69d852bb6b41f5181d1ca303e5cd805fbe6877` | [`051ca9ba8eef18a524ee428ebdc5e89f52e7c6fd8c705d130cc02f3f0529c553`](https://stellar.expert/explorer/testnet/tx/051ca9ba8eef18a524ee428ebdc5e89f52e7c6fd8c705d130cc02f3f0529c553) (ledger 6547922) | [`64233f9146fc8867a37d7647b24d3ff185e14ac58f168a372789e1cab1587345`](https://stellar.expert/explorer/testnet/tx/64233f9146fc8867a37d7647b24d3ff185e14ac58f168a372789e1cab1587345) (ledger 6547923) |
| bounty-registry | `CAYMZ6SZFPEB3KH6S553B6NQCZABGWHFCHAQ6UI54GS4VRTNA2XHT5KX` | 17,470 bytes | `4d637bf480d2874bd2420b1ec4679fb1af053cfd34f866322d15b87b7e16d9f1` | [`f3dcc5dee6eca03659a8aac6af6c8a8642bb0da8a7ddcfbb3230460b12eab606`](https://stellar.expert/explorer/testnet/tx/f3dcc5dee6eca03659a8aac6af6c8a8642bb0da8a7ddcfbb3230460b12eab606) (ledger 6547925) | [`8b91135b3b930f0f72cc925f0201ade175fb6b1414d1c509f21337723f5dbdc7`](https://stellar.expert/explorer/testnet/tx/8b91135b3b930f0f72cc925f0201ade175fb6b1414d1c509f21337723f5dbdc7) (ledger 6547926) |

Participants (all fresh testnet accounts funded by Friendbot in the same run):
`deployerIssuerOwner` = `GCINAR4NZCDU2WIPCFOSGNLLLXF5U4FPIJFV2MXBEJABE2APBEOFJDEI`,
`learnerHunter` = `GCLKZGOUNHPZAE3J4DMY6KJHLU7IPXSVPYL3DWZOW727DXLF4HT37X5B`,
`handleOwner` = `GCK3Z362NO4RCFGVN45BHNJG47JPOQ7Q5ML3JVZDTGAPO7YUMIFFO24L`.

**All 14 transactions (3 upload + 3 deploy + 8 calls), each independently confirmed `SUCCESS`:**

| # | What it did | Transaction hash | Ledger | RPC status |
|---|---|---|---|---|
| 1 | completionCert uploadContractWasm | [`89d1d60569e8468d7dc105793b81e9606d237264ce01ed0d3f89f57952be8749`](https://stellar.expert/explorer/testnet/tx/89d1d60569e8468d7dc105793b81e9606d237264ce01ed0d3f89f57952be8749) | 6547920 | SUCCESS |
| 2 | completionCert createCustomContract | [`369971d6ec8e9ac583fdda0ac0d53e06127acb167ae09c8f2203f965f18963dd`](https://stellar.expert/explorer/testnet/tx/369971d6ec8e9ac583fdda0ac0d53e06127acb167ae09c8f2203f965f18963dd) | 6547921 | SUCCESS |
| 3 | handleRegistry uploadContractWasm | [`051ca9ba8eef18a524ee428ebdc5e89f52e7c6fd8c705d130cc02f3f0529c553`](https://stellar.expert/explorer/testnet/tx/051ca9ba8eef18a524ee428ebdc5e89f52e7c6fd8c705d130cc02f3f0529c553) | 6547922 | SUCCESS |
| 4 | handleRegistry createCustomContract | [`64233f9146fc8867a37d7647b24d3ff185e14ac58f168a372789e1cab1587345`](https://stellar.expert/explorer/testnet/tx/64233f9146fc8867a37d7647b24d3ff185e14ac58f168a372789e1cab1587345) | 6547923 | SUCCESS |
| 5 | bountyRegistry uploadContractWasm | [`f3dcc5dee6eca03659a8aac6af6c8a8642bb0da8a7ddcfbb3230460b12eab606`](https://stellar.expert/explorer/testnet/tx/f3dcc5dee6eca03659a8aac6af6c8a8642bb0da8a7ddcfbb3230460b12eab606) | 6547925 | SUCCESS |
| 6 | bountyRegistry createCustomContract | [`8b91135b3b930f0f72cc925f0201ade175fb6b1414d1c509f21337723f5dbdc7`](https://stellar.expert/explorer/testnet/tx/8b91135b3b930f0f72cc925f0201ade175fb6b1414d1c509f21337723f5dbdc7) | 6547926 | SUCCESS |
| 7 | completion-cert issue(issuer, learner, stellar_basics) | [`dc5c73d047249a5e798ce219c08579a71dbe16914a2759f5ccf770ca33468bfe`](https://stellar.expert/explorer/testnet/tx/dc5c73d047249a5e798ce219c08579a71dbe16914a2759f5ccf770ca33468bfe) | 6547927 | SUCCESS |
| 8 | handle-registry register(orbitdev) | [`32462d25c77346e3b17a54937a778030e7470c75ff097113d37381329a99cafe`](https://stellar.expert/explorer/testnet/tx/32462d25c77346e3b17a54937a778030e7470c75ff097113d37381329a99cafe) | 6547929 | SUCCESS |
| 9 | handle-registry register(constella) | [`ba03031a12fc83221e30c465c613c2cef5b069bfd6e6dc96585cc9d8e2f2218a`](https://stellar.expert/explorer/testnet/tx/ba03031a12fc83221e30c465c613c2cef5b069bfd6e6dc96585cc9d8e2f2218a) | 6547930 | SUCCESS |
| 10 | bounty-registry create_bounty(orbit_docs, 1 XLM) | [`f9f127919e259f740c90e2445475d1beb5c20b4789167b98439994f190fbeb98`](https://stellar.expert/explorer/testnet/tx/f9f127919e259f740c90e2445475d1beb5c20b4789167b98439994f190fbeb98) | 6547932 | SUCCESS |
| 11 | bounty-registry claim_bounty(#1, learner) | [`966ae8becde89667efce7279e9b02b874fd417892081b2560b236eaaa8c384d0`](https://stellar.expert/explorer/testnet/tx/966ae8becde89667efce7279e9b02b874fd417892081b2560b236eaaa8c384d0) | 6547934 | SUCCESS |
| 12 | bounty-registry approve_work(#1) | [`10a294d3647bab486bdc170c53dbb572fb2d012c0b47cb7e76e653451214b076`](https://stellar.expert/explorer/testnet/tx/10a294d3647bab486bdc170c53dbb572fb2d012c0b47cb7e76e653451214b076) | 6547935 | SUCCESS |
| 13 | bounty-registry create_bounty(orbit_audit, 0.5 XLM) | [`bb8a8a8bd81f73cec80b2a5ed4bae85a98485ed650858c1799ba1121ed41f27a`](https://stellar.expert/explorer/testnet/tx/bb8a8a8bd81f73cec80b2a5ed4bae85a98485ed650858c1799ba1121ed41f27a) | 6547936 | SUCCESS |
| 14 | bounty-registry cancel_bounty(#2) | [`6ffcbb5d2cdf79a54c7eb253dc3fc63b3b43b3032d6f2b2c82a53f783c367e78`](https://stellar.expert/explorer/testnet/tx/6ffcbb5d2cdf79a54c7eb253dc3fc63b3b43b3032d6f2b2c82a53f783c367e78) | 6547937 | SUCCESS |

What was exercised (8 call transactions, all linked on stellar.expert):

| Call | Transaction | Ledger | Result read back by simulation |
|---|---|---|---|
| completion-cert `issue(issuer, learner, stellar_basics)` | [`dc5c73d047249a5e798ce219c08579a71dbe16914a2759f5ccf770ca33468bfe`](https://stellar.expert/explorer/testnet/tx/dc5c73d047249a5e798ce219c08579a71dbe16914a2759f5ccf770ca33468bfe) | 6547927 | certificate #1 (issuer/learner match, course `stellar_basics`, `awarded_at` `1798763298`); `certificate_count(learner)` = 1; `total_issued` = 1 |
| handle-registry `register(orbitdev)` | [`32462d25c77346e3b17a54937a778030e7470c75ff097113d37381329a99cafe`](https://stellar.expert/explorer/testnet/tx/32462d25c77346e3b17a54937a778030e7470c75ff097113d37381329a99cafe) | 6547929 | `resolve(orbitdev)` = handleOwner |
| handle-registry `register(constella)` | [`ba03031a12fc83221e30c465c613c2cef5b069bfd6e6dc96585cc9d8e2f2218a`](https://stellar.expert/explorer/testnet/tx/ba03031a12fc83221e30c465c613c2cef5b069bfd6e6dc96585cc9d8e2f2218a) | 6547930 | `resolve(constella)` = deployer; reverse lookups return `orbitdev` / `constella`; `handle_count` = 2; unknown handle resolves to `null` |
| bounty-registry `create_bounty(orbit_docs, 1 XLM)` | [`f9f127919e259f740c90e2445475d1beb5c20b4789167b98439994f190fbeb98`](https://stellar.expert/explorer/testnet/tx/f9f127919e259f740c90e2445475d1beb5c20b4789167b98439994f190fbeb98) | 6547932 | bounty #1 escrow 1.0000000 XLM (XLM SAC `CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC`) |
| bounty-registry `claim_bounty(#1, learner)` | [`966ae8becde89667efce7279e9b02b874fd417892081b2560b236eaaa8c384d0`](https://stellar.expert/explorer/testnet/tx/966ae8becde89667efce7279e9b02b874fd417892081b2560b236eaaa8c384d0) | 6547934 | status 1 (claimed) |
| bounty-registry `approve_work(#1)` | [`10a294d3647bab486bdc170c53dbb572fb2d012c0b47cb7e76e653451214b076`](https://stellar.expert/explorer/testnet/tx/10a294d3647bab486bdc170c53dbb572fb2d012c0b47cb7e76e653451214b076) | 6547935 | status 2 (paid); hunter received 1 XLM reward, net **+0.9986429 XLM** after the **0.0013571 XLM** (13,571 raw) hunter-paid network fee |
| bounty-registry `create_bounty(orbit_audit, 0.5 XLM)` | [`bb8a8a8bd81f73cec80b2a5ed4bae85a98485ed650858c1799ba1121ed41f27a`](https://stellar.expert/explorer/testnet/tx/bb8a8a8bd81f73cec80b2a5ed4bae85a98485ed650858c1799ba1121ed41f27a) | 6547936 | bounty #2 escrow 0.5 XLM |
| bounty-registry `cancel_bounty(#2)` | [`6ffcbb5d2cdf79a54c7eb253dc3fc63b3b43b3032d6f2b2c82a53f783c367e78`](https://stellar.expert/explorer/testnet/tx/6ffcbb5d2cdf79a54c7eb253dc3fc63b3b43b3032d6f2b2c82a53f783c367e78) | 6547937 | status 3 (cancelled); escrow after cancel = 0; `bounty_count` = 2 |

**Independent confirmation:** after submitting, the script waited for each transaction and then
re-checked all **14/14** (3 x upload + 3 x deploy + 8 calls) with raw Soroban RPC `getTransaction`:
every one returned `status: "SUCCESS"` at the recorded ledger (`allConfirmed: true`). It only
printed public keys and transaction hashes; secret keys stay in memory and are never written.

Full logs: [`scripts/evidence-commons.txt`](../scripts/evidence-commons.txt) and
[`scripts/evidence-commons.json`](../scripts/evidence-commons.json). The app reads the same data
through `COMMONS_PROOF` in [`src/pages/evidence.js`](../src/pages/evidence.js) (filled from the JSON
by `node scripts/apply-commons-evidence.mjs`), which powers the Home proof strip, the Showcase
custom-contracts block, Lesson 5 (`CERT_CONTRACT_ID`) and the Handles on-chain registry panel.

**Deployed SAC proof (Lesson 4):** The built-in Stellar Asset Contract for `CENT` was deployed and minted:
- Contract: `CBXGYPKWIB7XS4KEIBJUAVKL5HGA2OOCBNQ6T4ZZ4AG3WUHZSAMIIDX3`
- Deploy tx: `6dc582a1f744ea4d74681f65bf88f84ec620b128394a507dbae713d93d7099a8` - ledger 6542703
- Mint tx: `4806614c122f24813b216d00791e0b3d3e21314b4df2644f4fb983803e28f61e` - ledger 6542705

**Host unit tests (2027-01-01):** `node scripts/test-contracts.mjs` -> **5/5 passed, exit 0**:
`completion-cert` - `issue_and_read_back`, `issue_requires_issuer_auth`; `handle-registry` -
`register_resolve_reverse_release`; `bounty-registry` - `escrow_claim_and_pay`,
`cancel_refunds_and_rejects_bad_states`. (Compiler warnings only: deprecated
`soroban_sdk::events::Events::publish`; no failures.)

**How to re-run it yourself:**

```powershell
cargo build --manifest-path contracts/Cargo.toml --release --target wasm32v1-none
node scripts/test-contracts.mjs
bun scripts/soroban-commons-proof.mjs
node scripts/apply-commons-evidence.mjs
```

- **Run the proof script with Bun, not Node.** On this machine Node v24.18.0 silently exits with
  code `-1` / `4294967295` after repeated `@stellar/stellar-sdk` `rpc.Server` calls (reproduced with
  a `getLatestLedger` loop; plain `fetch` loops and Bun 1.3.14 work). The script header documents this.
- **Run the Rust host tests through `scripts/test-contracts.mjs`, not plain `cargo test`.** The
  contract crates are `cdylib` + `rlib`; on Windows `cargo test` tries to link the `cdylib` DLL and
  the GNU linker fails with `export ordinal too large` (`collect2.exe: ld returned 1 exit status`).
  The MSVC Rust toolchain is installed but this machine has no MSVC linker / Windows SDK (and
  `RUSTUP_TOOLCHAIN` pins the GNU toolchain), so it cannot link either. The script copies the
  workspace to a temp directory, switches the members to `crate-type = ["rlib"]` for the host test
  build, shares `contracts/target` and runs `cargo test` there - the real `#[cfg(test)]` tests run
  against the Soroban SDK testutils. The WASM build command above (`--target wasm32v1-none`) is
  unaffected and works with the default toolchain.
- Soroban `Symbol` values cannot contain hyphens, so the contract arguments use `stellar_basics`,
  `orbit_docs`, `orbit_audit`.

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

More hashes: the 14 custom-contract proof transactions are listed in full in §1b above, and the
classic-transaction and smoke-script runs are listed in full in `DONE.md` (Final verification —
2027-01-01 and §6; 33 distinct transaction hashes). Check any hash from the command line:

```powershell
Invoke-RestMethod "https://horizon-testnet.stellar.org/transactions/<hash>" | Select-Object hash, successful, ledger, memo_type, memo
```

---

## 3. Test suite, build and CI

- **Unit / behaviour tests:** `npm test` (vitest). **156 tests in 11 files passed on 2027-01-01** (11 passed files: handles-registry 29, lessons 20, constella-flows 19, constella 16, stellar-helpers 16, marketplace 11, seed-data 12, unit-state 10, soroban 8, render 10, commons-proof 5). The suite now includes:
  - real network-helper behaviour with mocked `fetch` (Friendbot, rate-limit retry, Horizon tx confirmation)
  - Soroban helpers (deterministic SAC contract id against the deployed contract, raw JSON-RPC `getTransaction`, `formatSacAmount`, explorer URLs)
  - sessionStorage lesson-run persistence (finished steps + inputs survive tab/lesson switches)
  - server-rendered React component tests (`react-dom/server`) for Home (5-lesson card + custom-contract proof links), Showcase (including the three custom Rust contract proofs), Marketplace and HandleDemo (including the read-only on-chain registry panel)
  - `tests/commons-proof.test.js`: the evidence log and the app cannot drift — 3 contracts, 14/14 confirmed txs, well-formed hashes/ids, `COMMONS_PROOF` mirrors `scripts/evidence-commons.json`, Lesson 5's `CERT_CONTRACT_ID` equals the deployed completion-cert contract, and the Rust sources + proof scripts are present
  - existing registry, marketplace, seed-data, lesson structure (all five lessons) and runner-state tests
- **Build:** `npm run build` → production bundle in `dist/` (Vite; green on 2027-01-01 after the Lesson 5 / custom-contract UI changes).
- **CI:** `.github/workflows/test.yml` runs `npm ci`, `npm test`, `npm run build` on every push;
  `.github/workflows/pages.yml` deploys `dist/` to GitHub Pages. Run ids for the current commit are recorded in `DONE.md` and `project-memory/STATE.json` once finished.
- **Live check:** `Invoke-WebRequest https://glorybuilds.github.io/stellar-playbook/` → HTTP 200 (re-checked after deploy; see `DONE.md`).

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

# Our own Rust/Soroban contracts (Lesson 5 + handle registry + bounty escrow):
cargo build --manifest-path contracts/Cargo.toml --release --target wasm32v1-none
node scripts/test-contracts.mjs         # Rust host unit tests (5/5; rlib workaround for Windows GNU ld)
bun scripts/soroban-commons-proof.mjs   # 3 deploys + 8 calls, 14/14 confirmed (writes scripts/evidence-commons.*)
node scripts/apply-commons-evidence.mjs # copy the fresh evidence into src/pages/evidence.js
```

Each script talks only to Stellar's public testnet endpoints (Friendbot, Horizon, Soroban RPC) —
no API keys, no backend, no secrets stored in the repository.

---

## 5. Honest status matrix

| Area | Status | Notes |
|---|---|---|
| Lessons 1–3 (classic: payment, asset issue, memo) | **Real** | Live testnet transactions + Horizon read-backs; explorer links; real hashes above. |
| Lesson 4 (Soroban Stellar Asset Contract) | **Real** | Deploys a built-in SAC and calls `mint()` on testnet; reads via simulation. Contract + txs above. |
| Lesson 5 (Completion Certificate on Soroban) | **Real** | Calls our own `completion-cert` Rust contract already deployed on testnet: issuer signs `issue(issuer, learner, "stellar_basics")`, then read-only simulation reads `get_certificate(id)` and `certificate_count(learner)`. Contract `CBOEI7NG…D5YWB`; proof above §1b. |
| Custom Rust Soroban contracts | **Real (testnet)** | `contracts/completion-cert`, `contracts/handle-registry`, `contracts/bounty-registry` — compiled to WASM, deployed and exercised on testnet (14/14 txs confirmed SUCCESS). Source + inline unit tests in `contracts/`; currently the app uses the pre-deployed testnet instances (no in-browser contract upload/deploy; no mainnet; no audit). |
| Horizon verification (Lesson 1 step 4) | **Real** | Horizon `/transactions/<hash>` lookup replacing the old opaque `no-cors` probe. |
| In-progress lesson state | **Local (per tab)** | Finished steps + inputs kept in `sessionStorage` so switching tabs/lessons does not lose a run; completed lessons in `localStorage`. Never sent anywhere. |
| Handles (demo) — formerly "Verified Handles" | **Demo + read-only testnet lookup** | Client-side `localStorage` registry, SEP-2-shaped responses, StrKey checksum validation; plus a read-only `resolve` simulation against the deployed testnet `handle-registry` contract (`orbitdev` → `GCK3Z3…FO24L`, `constella` → `GCINAR…FJDEI`). No federation server, no wallet signature, no on-chain write from the browser, no tag expiry. |
| Showcase | **Real links, curated** | Eight Stellar ecosystem tools, docs and example contracts (not hackathon entries) with copyable snippets; plus our real Soroban contract proofs (built-in SAC + the three custom Rust contracts). |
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
