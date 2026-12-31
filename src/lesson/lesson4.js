// Lesson 4 — "Put your asset on Soroban (Stellar Asset Contract)".
// Deploys a real Stellar Asset Contract (SAC) for a fresh test asset and
// invokes its mint() function on Stellar testnet, then reads name, symbol,
// decimals and balance back through read-only simulation. No WASM upload is
// needed: a SAC is Stellar's built-in Soroban contract for a classic asset.

import {
  createKeypair,
  fundWithFriendbotRetry,
  createTrustline,
} from './stellar.js'
import {
  deploySac,
  mintSac,
  readSacInfo,
  readSacBalance,
  sacContractId,
  sorobanContractExplorerUrl,
  sorobanTxExplorerUrl,
  formatSacAmount,
} from './soroban.js'

export const ASSET_CODE = 'CENT'
export const MINT_AMOUNT = '1000000000' // 100.0000000 CENT (7 decimals, raw i128 base units)

export const lesson = {
  id: 'lesson-4',
  number: 4,
  title: 'Put your asset on Soroban',
  summary:
    'Deploy a real Stellar Asset Contract (SAC) for a fresh test asset, call its mint() function on testnet, and read the contract back through simulation. Five steps, every one of them hits Stellar testnet — no WASM upload needed.',
}

export const steps = [
  {
    id: 'step-1',
    title: 'Create an issuer and a recipient account',
    explain:
      'A Stellar Asset Contract wraps a classic Stellar asset — it is identified by asset code plus issuer address. Generate both accounts in your browser: the issuer is the contract admin (only it can mint), and the recipient holds the tokens.',
    code: `import { Keypair } from '@stellar/stellar-sdk'

const issuer = Keypair.random()      // SAC admin — only it can mint
const recipient = Keypair.random()   // receives the minted tokens

// Contract id is deterministic for code + issuer:
const asset = new Asset('CENT', issuer.publicKey())
const contractId = asset.contractId(Networks.TESTNET)`,
    run: async () => {
      const issuer = createKeypair()
      const recipient = createKeypair()
      return {
        state: { issuer, recipient }, // handed to later steps via prev('step-1')
        lines: [
          { label: 'Issuer public key', value: issuer.publicKey },
          { label: 'Issuer secret', value: issuer.secret, secret: true },
          { label: 'Recipient public key', value: recipient.publicKey },
          { label: 'Recipient secret', value: recipient.secret, secret: true },
        ],
        note: 'Both keys are testnet-only and generated locally. The issuer is the SAC admin.',
      }
    },
  },
  {
    id: 'step-2',
    title: 'Fund both accounts with Friendbot',
    explain:
      'The issuer needs XLM to pay transaction fees for deploying the contract and minting, and the recipient needs XLM for its account reserve. Friendbot creates both accounts on testnet with 10,000 XLM each. Rate-limited calls are retried per account automatically.',
    code: `async function fundWithRetry(publicKey) {
  for (let i = 0; i < 4; i++) {
    const res = await fetch(
      \`https://friendbot.stellar.org?addr=\${publicKey}\`
    )
    if (res.status === 429) { await sleep(3000); continue } // rate limit
    return res.json() // { hash }
  }
}

await fundWithRetry(issuer.publicKey())
await fundWithRetry(recipient.publicKey())`,
    run: async ({ prev }) => {
      const { issuer, recipient } = prev('step-1')
      const r1 = await fundWithFriendbotRetry(issuer.publicKey)
      const r2 = await fundWithFriendbotRetry(recipient.publicKey)
      const lines = []
      if (r1.friendbotTx) lines.push({ label: 'Issuer funding tx', value: r1.friendbotTx })
      if (r2.friendbotTx) lines.push({ label: 'Recipient funding tx', value: r2.friendbotTx })
      return {
        ok: 'Both accounts are live on testnet, funded with 10,000 XLM each.',
        lines,
        note:
          r1.alreadyFunded || r2.alreadyFunded
            ? 'One account already existed on testnet, so Friendbot skipped it.'
            : undefined,
      }
    },
  },
  {
    id: 'step-3',
    title: 'Open a trustline for CENT',
    explain:
      'For an account (G…) to hold a classic asset — and the Stellar Asset Contract that wraps it — it needs a trustline naming the asset code and issuer. The recipient signs this changeTrust transaction itself.',
    code: `const asset = new Asset('CENT', issuerPublic)

const source = await server.loadAccount(recipientPublic)
const tx = new TransactionBuilder(source, {
  fee: await server.fetchBaseFee(),
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.changeTrust({ asset }))
  .setTimeout(30)
  .build()

tx.sign(Keypair.fromSecret(recipientSecret))
const submitted = await server.submitTransaction(tx)
console.log(submitted.hash)`,
    run: async ({ prev }) => {
      const { issuer, recipient } = prev('step-1')
      const r = await createTrustline(recipient.secret, ASSET_CODE, issuer.publicKey)
      return {
        ok: `Trustline created: the recipient now accepts ${ASSET_CODE}.`,
        lines: [
          { label: 'Trustline tx', value: r.hash },
          { label: 'Asset', value: `${ASSET_CODE}:${issuer.publicKey}` },
        ],
        note: r.ledger ? `Settled in testnet ledger ${r.ledger}.` : undefined,
      }
    },
  },
  {
    id: 'step-4',
    title: 'Deploy the Stellar Asset Contract',
    explain:
      'A Stellar Asset Contract is a built-in Soroban contract that gives a classic asset a smart-contract interface (mint, transfer, balance, name, symbol, decimals). The issuer deploys it with one createStellarAssetContract operation — no Rust, no WASM upload. The contract id is deterministic for the asset code + issuer.',
    code: `import { Operation, Asset, TransactionBuilder, Networks, rpc } from '@stellar/stellar-sdk'

const server = new rpc.Server('https://soroban-testnet.stellar.org')
const asset = new Asset('CENT', issuerPublic)

// 1. Build the deploy operation; 2. prepare adds footprint + fee
const account = await server.getAccount(issuerPublic)
const tx = new TransactionBuilder(account, {
  fee: '100',
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.createStellarAssetContract({ asset }))
  .setTimeout(60)
  .build()

const prepared = await server.prepareTransaction(tx)
prepared.sign(Keypair.fromSecret(issuerSecret))
const sent = await server.sendTransaction(prepared)
// poll getTransaction(hash) until SUCCESS
const contractId = asset.contractId(Networks.TESTNET)`,
    run: async ({ prev }) => {
      const { issuer, recipient } = prev('step-1')
      const deployed = await deploySac({ issuerSecret: issuer.secret, assetCode: ASSET_CODE })
      return {
        state: { contractId: deployed.contractId },
        ok: `Stellar Asset Contract deployed in ledger ${deployed.ledger}.`,
        lines: [
          { label: 'Contract id', value: deployed.contractId },
          { label: 'Deploy tx', value: deployed.hash },
          { label: 'Ledger', value: String(deployed.ledger ?? 'unknown') },
        ],
        note: `The same id can be derived offline: sacContractId('${ASSET_CODE}', issuer) = ${sacContractId(ASSET_CODE, issuer.publicKey)}.`,
        link: {
          href: sorobanContractExplorerUrl(deployed.contractId),
          label: 'Open the contract on stellar.expert',
        },
        extraLinks: [
          { href: sorobanTxExplorerUrl(deployed.hash), label: 'Open the deploy transaction' },
        ],
      }
    },
  },
  {
    id: 'step-5',
    title: 'Mint through the contract and read it back',
    explain:
      'Now invoke the contract’s mint(recipient, amount) function as the issuer (the SAC admin), then read name, symbol, decimals and balance back with read-only simulateTransaction calls that never sign or submit. Balances are raw i128 base units with 7 decimals.',
    code: `import { Address, nativeToScVal } from '@stellar/stellar-sdk'

// Invoke mint(recipient, 1000000000) — issuer is the SAC admin
const args = [
  Address.fromString(recipientPublic).toScVal(),
  nativeToScVal(1000000000n, { type: 'i128' }),
]
const tx = new TransactionBuilder(account, {
  fee: '100',
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.invokeContractFunction({
    contract: contractId,
    function: 'mint',
    args,
  }))
  .setTimeout(60)
  .build()

const prepared = await server.prepareTransaction(tx) // adds auth + footprint
prepared.sign(Keypair.fromSecret(issuerSecret))
const sent = await server.sendTransaction(prepared)

// Read-only: simulateTransaction returns result.retval (no signature)
const call = new TransactionBuilder(account, {
  fee: '100',
  networkPassphrase: Networks.TESTNET,
}).addOperation(Operation.invokeContractFunction({
  contract: contractId,
  function: 'balance',
  args: [Address.fromString(recipientPublic).toScVal()],
})).setTimeout(30).build()
const sim = await server.simulateTransaction(call)
const balance = scValToNative(sim.result.retval) // 1000000000n`,
    run: async ({ prev }) => {
      const { issuer, recipient } = prev('step-1')
      const { contractId } = prev('step-4')
      const minted = await mintSac({
        issuerSecret: issuer.secret,
        contractId,
        recipientPublic: recipient.publicKey,
        amount: MINT_AMOUNT,
      })
      const info = await readSacInfo({ sourcePublic: recipient.publicKey, contractId })
      const bal = await readSacBalance({
        sourcePublic: recipient.publicKey,
        contractId,
        holderPublic: recipient.publicKey,
      })
      const formatted = formatSacAmount(bal.balance, info.decimals)
      return {
        state: { mintHash: minted.hash, balance: String(bal.balance) },
        ok: `mint() confirmed in ledger ${minted.ledger}; the contract reports balance ${formatted} ${info.symbol}.`,
        lines: [
          { label: 'Mint tx', value: minted.hash },
          { label: 'Ledger', value: String(minted.ledger ?? 'unknown') },
          { label: 'Contract', value: contractId },
          { label: 'name()', value: info.name },
          { label: 'symbol()', value: info.symbol },
          { label: 'decimals()', value: String(info.decimals) },
          { label: 'balance() raw i128', value: String(bal.balance) },
          { label: 'balance() formatted', value: `${formatted} ${info.symbol}` },
        ],
        note: `Read-only simulation at ledger ${bal.latestLedger ?? info.latestLedger ?? 'latest'} — no signature, nothing submitted for the reads.`,
        link: {
          href: sorobanTxExplorerUrl(minted.hash),
          label: 'Open the mint transaction on stellar.expert',
        },
        extraLinks: [
          { href: sorobanContractExplorerUrl(contractId), label: 'Open the contract on stellar.expert' },
        ],
      }
    },
  },
]

export const lesson4 = { ...lesson, steps }
