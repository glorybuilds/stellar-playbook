// Lesson 2 — "Issue your own Stellar asset".
// The classic Stellar workflow, done for real on testnet: issuer +
// distribution accounts, a trustline, an issuance payment, and a balance
// read straight back from Horizon. Each `run(ctx)` returns a result
// descriptor ({ ok?, lines?, note?, link? }) rendered by LessonPage.

import {
  createKeypair,
  fundWithFriendbotRetry,
  createTrustline,
  issueAsset,
  fetchAssetBalance,
  explorerAccountUrl,
} from './stellar.js'

export const ASSET_CODE = 'PLAY'
export const ISSUE_AMOUNT = '1000'

export const lesson = {
  id: 'lesson-2',
  number: 2,
  title: 'Issue your own Stellar asset',
  summary:
    'Create an issuer and a distribution account, open a trustline, issue 1,000 units of a custom asset called PLAY, and read the balance straight from the ledger. Five steps, all real testnet transactions.',
}

export const steps = [
  {
    id: 'step-1',
    title: 'Create an issuer and a distribution account',
    explain:
      'Every asset on Stellar has an issuer account — its address becomes part of the asset’s identity. A second account, the distributor, will hold and send the asset to users. Both are ordinary Stellar keypairs generated in your browser. Keep the issuer secret safe: whoever holds it can create more units.',
    code: `import { Keypair } from '@stellar/stellar-sdk'

// Two independent accounts, both generated locally.
const issuer = Keypair.random()
const distributor = Keypair.random()

// The asset is named by CODE + ISSUER address:
const assetId = \`PLAY:\${issuer.publicKey()}\``,
    run: async () => {
      const issuer = createKeypair()
      const distributor = createKeypair()
      return {
        state: { issuer, distributor }, // handed to steps 2–5 via prev('step-1')
        lines: [
          { label: 'Issuer public key', value: issuer.publicKey },
          { label: 'Issuer secret', value: issuer.secret, secret: true },
          { label: 'Distributor public key', value: distributor.publicKey },
          { label: 'Distributor secret', value: distributor.secret, secret: true },
        ],
        note: 'Keep the issuer secret safe — it is the only key that can create more PLAY.',
      }
    },
  },
  {
    id: 'step-2',
    title: 'Fund both accounts with Friendbot',
    explain:
      'Every new Stellar account needs its minimum reserve. Friendbot creates both accounts on testnet with 10,000 XLM each in two separate funding transactions — the issuer needs XLM to pay fees when it issues, and the distributor needs XLM for its own reserve and fees.',
    code: `async function fund(publicKey) {
  const res = await fetch(
    \`https://friendbot.stellar.org?addr=\${publicKey}\`
  )
  if (res.status === 429) { /* rate limit — retry */ }
  return res.json() // { hash } = the funding tx
}

await fund(issuerPublic)

await fund(distributorPublic)`,
    run: async ({ prev }) => {
      const { issuer, distributor } = prev('step-1')
      const r1 = await fundWithFriendbotRetry(issuer.publicKey)
      const r2 = await fundWithFriendbotRetry(distributor.publicKey)
      const lines = []
      if (r1.friendbotTx) lines.push({ label: 'Issuer funding tx', value: r1.friendbotTx })
      if (r2.friendbotTx) lines.push({ label: 'Distributor funding tx', value: r2.friendbotTx })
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
    title: 'Open a trustline for PLAY',
    explain:
      'On Stellar an account cannot simply receive an asset — it must explicitly opt in with a trustline (a changeTrust operation) that names the asset code and issuer. This is what stops random tokens being air-dropped into your account. The distributor signs this transaction itself.',
    code: `const asset = new Asset('PLAY', issuerPublic)

const source = await server.loadAccount(distributorPublic)
const tx = new TransactionBuilder(source, {
  fee: await server.fetchBaseFee(),
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.changeTrust({ asset }))
  .setTimeout(30)
  .build()

tx.sign(Keypair.fromSecret(distributorSecret))
const submitted = await server.submitTransaction(tx)
console.log(submitted.hash)`,
    run: async ({ prev }) => {
      const { issuer, distributor } = prev('step-1')
      const r = await createTrustline(distributor.secret, ASSET_CODE, issuer.publicKey)
      return {
        ok: `Trustline created: the distributor now accepts ${ASSET_CODE}.`,
        lines: [
          { label: 'Trustline tx', value: r.hash },
          { label: 'Asset', value: `${ASSET_CODE}:${issuer.publicKey}` },
        ],
        note: r.ledger
          ? `Settled in testnet ledger ${r.ledger}. A trustline is Stellar’s opt-in: no account can hold your asset without it.`
          : undefined,
      }
    },
  },
  {
    id: 'step-4',
    title: `Issue ${ISSUE_AMOUNT} ${ASSET_CODE} to the distributor`,
    explain:
      'Issuing an asset on Stellar is just a payment from the issuer. The issuer does not need a trustline for its own asset, and no smart contract is involved: one payment operation creates the units directly in the distributor’s trustline. From here the distributor can pay them to anyone who has opened a trustline for PLAY.',
    code: `const asset = new Asset('PLAY', issuerPublic)

const source = await server.loadAccount(issuerPublic)
const tx = new TransactionBuilder(source, {
  fee: await server.fetchBaseFee(),
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.payment({
    destination: distributorPublic,
    asset,                    // custom asset, not XLM
    amount: '1000',
  }))
  .setTimeout(30)
  .build()

tx.sign(Keypair.fromSecret(issuerSecret))
const submitted = await server.submitTransaction(tx)
console.log(submitted.hash)`,
    run: async ({ prev }) => {
      const { issuer, distributor } = prev('step-1')
      const r = await issueAsset(issuer.secret, distributor.publicKey, ASSET_CODE, ISSUE_AMOUNT)
      return {
        ok: `Issued ${ISSUE_AMOUNT} ${ASSET_CODE} from the issuer to the distributor.`,
        lines: [{ label: 'Issuance tx', value: r.hash }],
        note: r.ledger
          ? `Settled in testnet ledger ${r.ledger}. The issuer’s secret can always create more; the distributor’s cannot.`
          : undefined,
      }
    },
  },
  {
    id: 'step-5',
    title: 'Read the balance straight from Horizon',
    explain:
      'No receipt to trust: ask the network itself. Horizon’s account endpoint lists every balance an account holds — including each custom asset with its code, issuer and limit. Below is the distributor account’s real PLAY balance, fetched live right now.',
    code: `const account = await server.loadAccount(distributorPublic)

const play = account.balances.find(
  (b) => b.asset_code === 'PLAY' &&
         b.asset_issuer === issuerPublic
)

console.log(play.balance, play.limit)
// '1000.0000000'  — the units you just issued`,
    run: async ({ prev }) => {
      const { issuer, distributor } = prev('step-1')
      const bal = await fetchAssetBalance(distributor.publicKey, ASSET_CODE, issuer.publicKey)
      const url = explorerAccountUrl(distributor.publicKey)
      return {
        ok: `Horizon reports the distributor holds ${bal.balance} ${bal.code}.`,
        lines: [
          { label: 'Balance', value: `${bal.balance} ${bal.code}` },
          { label: 'Asset issuer', value: issuer.publicKey },
        ],
        note: 'An issued asset is identified by its code AND issuer — the same code from a different issuer is a different asset.',
        link: { href: url, label: 'Open the distributor account on testnet.steexp.com' },
      }
    },
  },
]

export const lesson2 = { ...lesson, steps }
