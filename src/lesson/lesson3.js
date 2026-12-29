// Lesson 3 — "Pay with a memo (invoice-style payments)".
// The step-3 inputs are editable: the learner chooses the amount and the
// 28-byte text memo, which is attached to the real testnet transaction and
// then read back from Horizon in step 4.

import {
  createKeypair,
  fundWithFriendbot,
  sendPayment,
  fetchTransactionMemo,
  explorerTxUrl,
} from './stellar.js'

export const lesson = {
  id: 'lesson-3',
  number: 3,
  title: 'Pay with a memo',
  summary:
    'Write an amount and a memo yourself, send a real 25 XLM-style payment that carries the memo inside the transaction, then read that memo back from Horizon. This is how invoices and exchange deposits are matched on Stellar.',
}

export const steps = [
  {
    id: 'step-1',
    title: 'Create sender and recipient accounts',
    explain:
      'Two fresh keypairs: the sender signs the payment, the recipient receives it. In a real invoice flow the recipient would be the business you are paying, and their address would sit on the invoice next to a reference code — the memo you are about to write.',
    code: `import { Keypair } from '@stellar/stellar-sdk'

const sender = Keypair.random()       // signs the payment
const recipient = Keypair.random()    // gets paid`,
    run: async () => {
      const sender = createKeypair()
      const recipient = createKeypair()
      return {
        state: { sender, recipient }, // handed to step 3 via prev('step-1')
        lines: [
          { label: 'Sender public key', value: sender.publicKey },
          { label: 'Sender secret', value: sender.secret, secret: true },
          { label: 'Recipient public key', value: recipient.publicKey },
          { label: 'Recipient secret', value: recipient.secret, secret: true },
        ],
        note: 'Testnet-only keys. Never share a mainnet secret with anyone — including this page.',
      }
    },
  },
  {
    id: 'step-2',
    title: 'Fund both accounts with Friendbot',
    explain:
      'Both accounts need their minimum reserve before they can take part. Friendbot creates each one on testnet with 10,000 XLM in two separate funding transactions.',
    code: `async function fund(publicKey) {
  const res = await fetch(
    \`https://friendbot.stellar.org?addr=\${publicKey}\`
  )
  if (res.status === 429) { /* rate limit — retry */ }
  return res.json() // { hash }
}

await fund(senderPublic)

await fund(recipientPublic)`,
    run: async ({ prev }) => {
      const { sender, recipient } = prev('step-1')
      const r1 = await fundWithFriendbot(sender.publicKey)
      const r2 = await fundWithFriendbot(recipient.publicKey)
      const lines = []
      if (r1.friendbotTx) lines.push({ label: 'Sender funding tx', value: r1.friendbotTx })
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
    title: 'Send a payment with your amount and memo',
    explain:
      'A memo is a small note that travels inside the transaction envelope, signed together with the payment. Anyone looking at the transaction on Horizon or an explorer sees it. Edit the amount and memo below if you like — the defaults are 25 XLM and “invoice-2026-001”. A text memo is limited to 28 bytes, which is why real invoice references are short and unique.',
    code: `// Memo.text() attaches up to 28 bytes to the transaction envelope.
const tx = new TransactionBuilder(source, {
  fee: await server.fetchBaseFee(),
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.payment({
    destination: recipientPublic,
    asset: Asset.native(),
    amount,                     // e.g. '25'
  }))
  .addMemo(Memo.text(memo))     // e.g. 'invoice-2026-001'
  .setTimeout(30)
  .build()

tx.sign(senderKeypair)
const submitted = await server.submitTransaction(tx)
console.log(submitted.hash)`,
    inputs: [
      {
        id: 'amount',
        label: 'Amount (XLM)',
        defaultValue: '25',
        placeholder: '25',
        inputMode: 'decimal',
        maxLength: 12,
      },
      {
        id: 'memo',
        label: 'Memo (text, max 28 bytes)',
        defaultValue: 'invoice-2026-001',
        placeholder: 'invoice-2026-001',
        maxLength: 28,
      },
    ],
    run: async ({ prev, inputs }) => {
      const amount = String(inputs.amount ?? '').trim()
      const memo = String(inputs.memo ?? '').trim()
      if (!/^\d+(\.\d{1,7})?$/.test(amount) || Number(amount) <= 0) {
        throw new Error(
          "Amount must be a positive number with up to 7 decimals (Stellar's precision) — e.g. 25 or 0.5.",
        )
      }
      if (!memo) {
        throw new Error('Enter a memo — writing and verifying the memo is the point of this lesson.')
      }
      if (new TextEncoder().encode(memo).length > 28) {
        throw new Error(
          'A Stellar text memo is limited to 28 bytes — shorten the memo (e.g. "invoice-2026-001").',
        )
      }
      const { sender, recipient } = prev('step-1')
      const payment = await sendPayment(sender.secret, recipient.publicKey, amount, memo)
      return {
        state: { hash: payment.hash, memo }, // handed to step 4 via prev('step-3')
        ok: `Sent ${amount} XLM with memo “${memo}”.`,
        lines: [
          { label: 'Recipient (G…)', value: recipient.publicKey },
          { label: 'Tx hash', value: payment.hash },
        ],
        note: payment.ledger
          ? `Settled in testnet ledger ${payment.ledger}. The memo is sealed inside transaction ${payment.hash.slice(0, 8)}….`
          : undefined,
      }
    },
  },
  {
    id: 'step-4',
    title: 'Read the memo back from Horizon',
    explain:
      'This is what an invoice system or an exchange deposit scanner does: take the transaction hash, ask Horizon for the transaction record, and read memo and memo_type off it. No screenshot, no receipt — straight from the network. The explorer shows the same memo on your transaction page.',
    code: `const record = await server
  .transactions()
  .transaction(txHash)
  .call()

console.log(record.memo)       // 'invoice-2026-001'
console.log(record.memo_type)  // 'text'
console.log(record.successful) // true — settled on testnet`,
    run: async ({ prev }) => {
      const { hash, memo } = prev('step-3')
      const record = await fetchTransactionMemo(hash)
      const url = explorerTxUrl(hash)
      const matches = record.memo === memo
      return {
        ok: matches
          ? `Horizon confirms memo_type “${record.memoType}” with value “${record.memo}”.`
          : `Horizon returned memo “${record.memo}” (type “${record.memoType}”).`,
        lines: [
          { label: 'Memo', value: record.memo || '(none)' },
          { label: 'Memo type', value: record.memoType },
          { label: 'Tx hash', value: record.hash },
        ],
        note: record.createdAt ? `Settled at ${record.createdAt}.` : undefined,
        link: { href: url, label: 'Open the transaction on testnet.steexp.com' },
      }
    },
  },
]

export const lesson3 = { ...lesson, steps }
