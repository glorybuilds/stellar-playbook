// Lesson 1 — "Your first Stellar payment".
// Each step's `code` is the EXACT real logic the Run button executes in
// stellar.js (minus app plumbing), so "Show me the code" never lies.

export const lesson = {
  id: 'lesson-1',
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
  },
  {
    id: 'step-4',
    title: 'Verify it on the explorer',
    explain:
      'Every settled transaction is public and permanent. The explorer shows your payment inside a testnet ledger — status success, 1 operation, 10 XLM moved. Anyone, anywhere, can verify it with just the transaction hash. This is the proof your payment really happened.',
    code: `// Paste the hash into the testnet explorer, or open:
const url = \`https://testnet.steexp.com/tx/\${txHash}\`

// You should see on the page:
//   status: success · 1 operation · payment of 10.0000000 XLM`,
  },
]
