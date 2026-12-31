// Lesson 1 — "Your first Stellar payment".
// Each step's `code` is the EXACT real logic the Run button executes in
// stellar.js (minus app plumbing), so "Show me the code" never lies.
// Each step's `run(ctx)` performs the real testnet work and returns a result
// descriptor: { ok?, lines?: [{ label, value, secret? }], note?, link? }.

import {
  createKeypair,
  fundWithFriendbotRetry,
  sendPayment,
  verifyTransactionOnHorizon,
  explorerTxUrl,
} from './stellar.js'

export const lesson = {
  id: 'lesson-1',
  number: 1,
  title: 'Your first Stellar payment',
  summary:
    'Generate a keypair, fund it on the public test network, pay a second account 10 XLM for real, and verify it on the block explorer. Four steps, every one of them hits Stellar.',
}

export const steps = [
  {
    id: 'step-1',
    title: 'Generate a keypair',
    explain:
      'A Stellar account is just a keypair: a public key (starts with G) that receives funds, and a secret key (starts with S) that signs payments. Your browser generates both locally with cryptographic randomness — nothing is sent anywhere, and the same code runs in every real Stellar wallet.',
    code: `import { Keypair } from '@stellar/stellar-sdk'

// Generated in your browser, right now — no server involved.
const pair = Keypair.random()
const publicKey = pair.publicKey() // G…  share freely
const secret = pair.secret()       // S…  TESTNET-ONLY, never share on mainnet`,
    run: async () => {
      const kp = createKeypair()
      return {
        state: kp, // handed to steps 2 and 3 via prev('step-1')
        lines: [
          { label: 'Public key (G…)', value: kp.publicKey },
          { label: 'Secret (S…)', value: kp.secret, secret: true },
        ],
        note: 'Generated in your browser. The secret signs your payment in step 3 and never leaves this page.',
      }
    },
  },
  {
    id: 'step-2',
    title: 'Fund it on testnet with Friendbot',
    explain:
      'New accounts must hold a minimum balance, so testnet gives you a friendly faucet: Friendbot creates the account on-chain with 10,000 XLM. On mainnet there is no faucet — you buy or receive XLM — but the account mechanics are identical.',
    code: `// Friendbot creates the account on-chain with 10,000 XLM.
const res = await fetch(
  \`https://friendbot.stellar.org?addr=\${publicKey}\`
)
if (res.status === 429) {
  // rate limit per IP — wait a few seconds, retry
}
const body = await res.json()
console.log(body.hash) // the funding transaction on testnet`,
    run: async ({ prev }) => {
      const { publicKey } = prev('step-1')
      const r = await fundWithFriendbotRetry(publicKey)
      return {
        ok: r.alreadyFunded
          ? 'Account already existed on testnet.'
          : 'Account created and funded with 10,000 XLM.',
        lines: r.friendbotTx ? [{ label: 'Friendbot tx', value: r.friendbotTx }] : [],
      }
    },
  },
  {
    id: 'step-3',
    title: 'Send 10 XLM to a second account',
    explain:
      'A payment is a transaction: load the source account for its sequence number, add a payment operation (destination, asset, amount), set a time window, sign with the secret key, submit to Horizon. The button below builds a second random account for you and pays it 10 XLM — a real transaction, submitted to the real network.',
    code: `import {
  Horizon, Operation, Asset, Networks, TransactionBuilder,
} from '@stellar/stellar-sdk'

const server = new Horizon.Server('https://horizon-testnet.stellar.org')
const source = await server.loadAccount(publicKey)

const tx = new TransactionBuilder(source, {
  fee: await server.fetchBaseFee(),
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.payment({
    destination: recipientPublicKey, // G… of account 2
    asset: Asset.native(),           // XLM
    amount: '10',
  }))
  .setTimeout(30)
  .build()

tx.sign(Keypair.fromSecret(secret)) // sign locally
const submitted = await server.submitTransaction(tx)
console.log(submitted.hash) // your real tx hash`,
    run: async ({ prev }) => {
      const { publicKey, secret } = prev('step-1')
      // A payment needs an existing destination, so we create + fund a
      // recipient account first (a second real Friendbot transaction).
      const recipient = createKeypair()
      await fundWithFriendbotRetry(recipient.publicKey)
      const payment = await sendPayment(secret, recipient.publicKey, '10')
      return {
        state: { hash: payment.hash }, // handed to step 4 via prev('step-3')
        ok: 'Payment submitted and accepted by the network.',
        lines: [
          { label: 'Recipient (G…)', value: recipient.publicKey },
          { label: 'Tx hash', value: payment.hash },
        ],
        note: payment.ledger ? `Settled in testnet ledger ${payment.ledger}.` : undefined,
      }
    },
  },
  {
    id: 'step-4',
    title: 'Verify it on the explorer',
    explain:
      'Every settled transaction is public and permanent. This step asks Horizon — Stellar’s own API — for the transaction record by hash, and shows what the network reports: whether it succeeded, which ledger it landed in and which operations it contains. Then open the explorer to see the same thing rendered for humans. This is the proof your payment really happened.',
    code: `// Horizon is Stellar's API — CORS-enabled, so your browser can ask directly.
const res = await fetch(
  \`https://horizon-testnet.stellar.org/transactions/\${txHash}\`
)
const record = await res.json()
console.log(record.successful)       // true
console.log(record.ledger)           // e.g. 6507729
console.log(record.operation_types)  // ['payment']

// The human-readable explorer page for the same hash:
const url = \`https://testnet.steexp.com/tx/\${txHash}\``,
    run: async ({ prev }) => {
      const { hash } = prev('step-3')
      const url = explorerTxUrl(hash)
      const record = await verifyTransactionOnHorizon(hash)
      return {
        ok: record.successful
          ? `Horizon confirms the transaction succeeded in ledger ${record.ledger}.`
          : `Horizon reports the transaction did not succeed${record.ledger ? ` (ledger ${record.ledger})` : ''}.`,
        lines: [
          { label: 'Horizon status', value: record.successful ? 'successful ✓' : 'not successful' },
          { label: 'Ledger', value: String(record.ledger ?? 'unknown') },
          { label: 'Operations', value: record.operationTypes.join(', ') || 'none' },
          { label: 'Tx hash', value: hash },
        ],
        note: record.createdAt ? `Settled at ${record.createdAt} (from Horizon).` : undefined,
        link: { href: url, label: 'Open your transaction on testnet.steexp.com' },
      }
    },
  },
]

export const lesson1 = { ...lesson, steps }
