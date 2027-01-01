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

// COMMONS_PROOF_START
// Custom Rust/Soroban contracts in contracts/ (completion-cert, handle-registry,
// bounty-registry), deployed and exercised on Stellar testnet by
// scripts/soroban-commons-proof.mjs. Filled from scripts/evidence-commons.json
// by scripts/apply-commons-evidence.mjs — do not hand-edit between the markers.
export const COMMONS_PROOF = {
  "generatedAt": "2027-01-01T00:29:22.862Z",
  "participants": {
    "deployerIssuerOwner": "GCINAR4NZCDU2WIPCFOSGNLLLXF5U4FPIJFV2MXBEJABE2APBEOFJDEI",
    "learnerHunter": "GCLKZGOUNHPZAE3J4DMY6KJHLU7IPXSVPYL3DWZOW727DXLF4HT37X5B",
    "handleOwner": "GCK3Z362NO4RCFGVN45BHNJG47JPOQ7Q5ML3JVZDTGAPO7YUMIFFO24L"
  },
  "completionCert": {
    "contractId": "CBOEI7NGOGP2E4XRT3ER5U4NDI7EMMV6ROKVIJCD4QJRCSW4OGCD5YWB",
    "explorerUrl": "https://stellar.expert/explorer/testnet/contract/CBOEI7NGOGP2E4XRT3ER5U4NDI7EMMV6ROKVIJCD4QJRCSW4OGCD5YWB",
    "wasmHash": "427585c2cff09dbbfb24a70c394cd01910c0f90e2b809fb60b096417f330c31c",
    "wasmBytes": 17695,
    "uploadTx": {
      "label": "completionCert uploadContractWasm",
      "hash": "89d1d60569e8468d7dc105793b81e9606d237264ce01ed0d3f89f57952be8749",
      "ledger": 6547920,
      "explorerUrl": "https://stellar.expert/explorer/testnet/tx/89d1d60569e8468d7dc105793b81e9606d237264ce01ed0d3f89f57952be8749"
    },
    "deployTx": {
      "label": "completionCert createCustomContract",
      "hash": "369971d6ec8e9ac583fdda0ac0d53e06127acb167ae09c8f2203f965f18963dd",
      "ledger": 6547921,
      "explorerUrl": "https://stellar.expert/explorer/testnet/tx/369971d6ec8e9ac583fdda0ac0d53e06127acb167ae09c8f2203f965f18963dd"
    },
    "issueTx": {
      "hash": "dc5c73d047249a5e798ce219c08579a71dbe16914a2759f5ccf770ca33468bfe",
      "ledger": 6547927,
      "explorerUrl": "https://stellar.expert/explorer/testnet/tx/dc5c73d047249a5e798ce219c08579a71dbe16914a2759f5ccf770ca33468bfe"
    },
    "certificateId": 1,
    "certificate": {
      "awarded_at": "1798763298",
      "course": "stellar_basics",
      "id": "1",
      "issuer": "GCINAR4NZCDU2WIPCFOSGNLLLXF5U4FPIJFV2MXBEJABE2APBEOFJDEI",
      "learner": "GCLKZGOUNHPZAE3J4DMY6KJHLU7IPXSVPYL3DWZOW727DXLF4HT37X5B"
    },
    "certificateCount": 1,
    "totalIssued": "1"
  },
  "handleRegistry": {
    "contractId": "CDI3NGOMNWTEUZ5DX4PKRQFLIDPIMEI6CLP3MWE37U5DGYZRBNSTXQKR",
    "explorerUrl": "https://stellar.expert/explorer/testnet/contract/CDI3NGOMNWTEUZ5DX4PKRQFLIDPIMEI6CLP3MWE37U5DGYZRBNSTXQKR",
    "wasmHash": "09c41e016208394d1ae1babfbe69d852bb6b41f5181d1ca303e5cd805fbe6877",
    "wasmBytes": 10399,
    "uploadTx": {
      "label": "handleRegistry uploadContractWasm",
      "hash": "051ca9ba8eef18a524ee428ebdc5e89f52e7c6fd8c705d130cc02f3f0529c553",
      "ledger": 6547922,
      "explorerUrl": "https://stellar.expert/explorer/testnet/tx/051ca9ba8eef18a524ee428ebdc5e89f52e7c6fd8c705d130cc02f3f0529c553"
    },
    "deployTx": {
      "label": "handleRegistry createCustomContract",
      "hash": "64233f9146fc8867a37d7647b24d3ff185e14ac58f168a372789e1cab1587345",
      "ledger": 6547923,
      "explorerUrl": "https://stellar.expert/explorer/testnet/tx/64233f9146fc8867a37d7647b24d3ff185e14ac58f168a372789e1cab1587345"
    },
    "registerTx": {
      "hash": "32462d25c77346e3b17a54937a778030e7470c75ff097113d37381329a99cafe",
      "ledger": 6547929,
      "explorerUrl": "https://stellar.expert/explorer/testnet/tx/32462d25c77346e3b17a54937a778030e7470c75ff097113d37381329a99cafe"
    },
    "registerSecondTx": {
      "hash": "ba03031a12fc83221e30c465c613c2cef5b069bfd6e6dc96585cc9d8e2f2218a",
      "ledger": 6547930,
      "explorerUrl": "https://stellar.expert/explorer/testnet/tx/ba03031a12fc83221e30c465c613c2cef5b069bfd6e6dc96585cc9d8e2f2218a"
    },
    "handles": {
      "orbitdev": "GCK3Z362NO4RCFGVN45BHNJG47JPOQ7Q5ML3JVZDTGAPO7YUMIFFO24L",
      "constella": "GCINAR4NZCDU2WIPCFOSGNLLLXF5U4FPIJFV2MXBEJABE2APBEOFJDEI"
    },
    "reverse": {
      "orbitdev": "orbitdev",
      "constella": "constella"
    },
    "handleCount": 2
  },
  "bountyRegistry": {
    "contractId": "CAYMZ6SZFPEB3KH6S553B6NQCZABGWHFCHAQ6UI54GS4VRTNA2XHT5KX",
    "explorerUrl": "https://stellar.expert/explorer/testnet/contract/CAYMZ6SZFPEB3KH6S553B6NQCZABGWHFCHAQ6UI54GS4VRTNA2XHT5KX",
    "wasmHash": "4d637bf480d2874bd2420b1ec4679fb1af053cfd34f866322d15b87b7e16d9f1",
    "wasmBytes": 17470,
    "uploadTx": {
      "label": "bountyRegistry uploadContractWasm",
      "hash": "f3dcc5dee6eca03659a8aac6af6c8a8642bb0da8a7ddcfbb3230460b12eab606",
      "ledger": 6547925,
      "explorerUrl": "https://stellar.expert/explorer/testnet/tx/f3dcc5dee6eca03659a8aac6af6c8a8642bb0da8a7ddcfbb3230460b12eab606"
    },
    "deployTx": {
      "label": "bountyRegistry createCustomContract",
      "hash": "8b91135b3b930f0f72cc925f0201ade175fb6b1414d1c509f21337723f5dbdc7",
      "ledger": 6547926,
      "explorerUrl": "https://stellar.expert/explorer/testnet/tx/8b91135b3b930f0f72cc925f0201ade175fb6b1414d1c509f21337723f5dbdc7"
    },
    "createTx": {
      "hash": "f9f127919e259f740c90e2445475d1beb5c20b4789167b98439994f190fbeb98",
      "ledger": 6547932,
      "explorerUrl": "https://stellar.expert/explorer/testnet/tx/f9f127919e259f740c90e2445475d1beb5c20b4789167b98439994f190fbeb98"
    },
    "claimTx": {
      "hash": "966ae8becde89667efce7279e9b02b874fd417892081b2560b236eaaa8c384d0",
      "ledger": 6547934,
      "explorerUrl": "https://stellar.expert/explorer/testnet/tx/966ae8becde89667efce7279e9b02b874fd417892081b2560b236eaaa8c384d0"
    },
    "approveTx": {
      "hash": "10a294d3647bab486bdc170c53dbb572fb2d012c0b47cb7e76e653451214b076",
      "ledger": 6547935,
      "explorerUrl": "https://stellar.expert/explorer/testnet/tx/10a294d3647bab486bdc170c53dbb572fb2d012c0b47cb7e76e653451214b076"
    },
    "createSecondTx": {
      "hash": "bb8a8a8bd81f73cec80b2a5ed4bae85a98485ed650858c1799ba1121ed41f27a",
      "ledger": 6547936,
      "explorerUrl": "https://stellar.expert/explorer/testnet/tx/bb8a8a8bd81f73cec80b2a5ed4bae85a98485ed650858c1799ba1121ed41f27a"
    },
    "cancelTx": {
      "hash": "6ffcbb5d2cdf79a54c7eb253dc3fc63b3b43b3032d6f2b2c82a53f783c367e78",
      "ledger": 6547937,
      "explorerUrl": "https://stellar.expert/explorer/testnet/tx/6ffcbb5d2cdf79a54c7eb253dc3fc63b3b43b3032d6f2b2c82a53f783c367e78"
    },
    "read": {
      "rewardRaw": "10000000",
      "rewardFormatted": "1.0000000",
      "token": "CDLZFC3SYJYDZT7K67VZ75HPJVIEUVNIXF47ZG2FB2RMQQVU2HHGCYSC",
      "hunterBalanceBefore": "100000000000",
      "hunterBalanceAfter": "100009986429",
      "hunterDeltaRaw": "9986429",
      "hunterDeltaFormatted": "0.9986429",
      "hunterNetworkFeeRaw": "13571",
      "hunterNetworkFeeFormatted": "0.0013571",
      "escrowAfterCreate": "10000000",
      "escrowAfterCancel": "0",
      "claimedStatus": 1,
      "paidStatus": 2,
      "paidHunter": "GCLKZGOUNHPZAE3J4DMY6KJHLU7IPXSVPYL3DWZOW727DXLF4HT37X5B",
      "cancelledStatus": 3,
      "bountyCount": 2
    }
  },
  "allConfirmed": true
}
// COMMONS_PROOF_END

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
