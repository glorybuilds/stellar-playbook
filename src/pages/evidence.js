// Verified on-chain proof shown in the app (Home proof strip + Showcase
// Soroban block). Every hash below is a real Stellar testnet transaction that
// was produced by this repository's code and independently confirmed on
// Horizon / Soroban RPC on 2026-12-31. See docs/EVIDENCE.md and DONE.md §6.

export const REPO_URL = 'https://github.com/glorybuilds/stellar-playbook'

export const SOROBAN_PROOF = {
  assetCode: 'CENT',
  issuer: 'GALVB6W3U464G64GOPHUBBTKB7V5USMSJZ4O7UTQD2J3URDR7VTBU237',
  recipient: 'GAHEHLWIWH5HC4EXK45FOWEOY5OU7RH4N4RMUFAGMWOAGN3P4UNVBMIB',
  contractId: 'CBXGYPKWIB7XS4KEIBJUAVKL5HGA2OOCBNQ6T4ZZ4AG3WUHZSAMIIDX3',
  contractUrl:
    'https://stellar.expert/explorer/testnet/contract/CBXGYPKWIB7XS4KEIBJUAVKL5HGA2OOCBNQ6T4ZZ4AG3WUHZSAMIIDX3',
  deployHash: '6dc582a1f744ea4d74681f65bf88f84ec620b128394a507dbae713d93d7099a8',
  deployLedger: 6542703,
  deployUrl:
    'https://stellar.expert/explorer/testnet/tx/6dc582a1f744ea4d74681f65bf88f84ec620b128394a507dbae713d93d7099a8',
  mintHash: '4806614c122f24813b216d00791e0b3d3e21314b4df2644f4fb983803e28f61e',
  mintLedger: 6542705,
  mintUrl:
    'https://stellar.expert/explorer/testnet/tx/4806614c122f24813b216d00791e0b3d3e21314b4df2644f4fb983803e28f61e',
  name: 'CENT:GALVB6W3U464G64GOPHUBBTKB7V5USMSJZ4O7UTQD2J3URDR7VTBU237',
  symbol: 'CENT',
  decimals: 7,
  balanceRaw: '1000',
}

export const PROOF_TRANSACTIONS = [
  {
    id: 'lesson1-payment',
    label: 'Lesson 1 — 10 XLM payment',
    hash: '4fceb76735b9799193d3577b6d7d03c9bf8708a794525e70a4b7799669a8a427',
    ledger: 6507729,
    url: 'https://testnet.steexp.com/tx/4fceb76735b9799193d3577b6d7d03c9bf8708a794525e70a4b7799669a8a427',
  },
  {
    id: 'lesson2-trustline',
    label: 'Lesson 2 — trustline changeTrust',
    hash: '0d37651e43cf4bd4bcab2096e89682f29c20222b4f884c695bb9c184097686e3',
    ledger: 6503955,
    url: 'https://testnet.steexp.com/tx/0d37651e43cf4bd4bcab2096e89682f29c20222b4f884c695bb9c184097686e3',
  },
  {
    id: 'lesson2-issuance',
    label: 'Lesson 2 — issue 1,000 PLAY',
    hash: '9d9ff0fc16c367e137e27540ba45d3f56c3fe3e635ce741153c83e7279ca4e2d',
    ledger: 6503956,
    url: 'https://testnet.steexp.com/tx/9d9ff0fc16c367e137e27540ba45d3f56c3fe3e635ce741153c83e7279ca4e2d',
  },
  {
    id: 'lesson3-memo',
    label: 'Lesson 3 — 12.5 XLM with memo',
    hash: '81365d1b1f7c8fd983f9d058e24d88c6561d62b27a8b22b37b4dd47b7a4c0853',
    ledger: 6504238,
    url: 'https://testnet.steexp.com/tx/81365d1b1f7c8fd983f9d058e24d88c6561d62b27a8b22b37b4dd47b7a4c0853',
  },
  {
    id: 'soroban-deploy',
    label: 'Lesson 4 — deploy Stellar Asset Contract',
    hash: SOROBAN_PROOF.deployHash,
    ledger: SOROBAN_PROOF.deployLedger,
    url: SOROBAN_PROOF.deployUrl,
  },
  {
    id: 'soroban-mint',
    label: 'Lesson 4 — invoke SAC mint()',
    hash: SOROBAN_PROOF.mintHash,
    ledger: SOROBAN_PROOF.mintLedger,
    url: SOROBAN_PROOF.mintUrl,
  },
]
