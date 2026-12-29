// Stellar Playbook — Lesson 3 smoke test ("Pay with a memo").
// Runs the EXACT functions the browser lesson calls (src/lesson/stellar.js):
// two keypairs, two Friendbot fundings, a payment with a text memo, and a
// read-back of that memo from Horizon. Writes scripts/evidence-lesson3.txt.
//
// Run:  node scripts/lesson3-smoke.mjs

import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  createKeypair,
  fundWithFriendbot,
  sendPayment,
  fetchTransactionMemo,
  explorerTxUrl,
} from '../src/lesson/stellar.js'

const here = dirname(fileURLToPath(import.meta.url))
const evidencePath = join(here, 'evidence-lesson3.txt')
const AMOUNT = '25'
const MEMO = 'invoice-2026-001'

const lines = []
const log = (s = '') => {
  lines.push(String(s))
  console.log(s)
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

async function fund(label, publicKey) {
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const r = await fundWithFriendbot(publicKey)
      log(`  ${label} funded — friendbot tx ${r.friendbotTx ?? '(already funded)'}`)
      return r
    } catch (e) {
      if (e?.kind === 'rate-limit' && attempt < 3) {
        log(`  ${label}: Friendbot rate limit (HTTP 429) — waiting 5s, retry ${attempt}/2…`)
        await sleep(5000)
        continue
      }
      throw e
    }
  }
  throw new Error(`could not fund ${label}`)
}

async function main() {
  log('# Stellar Playbook — Lesson 3 smoke test (Pay with a memo)')
  log(`# UTC time : ${new Date().toISOString()}`)
  log(`# Node     : ${process.version}`)
  log('# Code path: src/lesson/stellar.js (the same functions the browser lesson runs)')
  log('')

  const sender = createKeypair()
  const recipient = createKeypair()
  log('Step 1 — keypairs')
  log(`  sender public:    ${sender.publicKey}`)
  log(`  recipient public: ${recipient.publicKey}`)
  log('  (secret keys used locally to sign; NOT printed — testnet-only anyway)')
  log('')

  log('Step 2 — Friendbot funding')
  await fund('sender', sender.publicKey)
  await sleep(1500)
  await fund('recipient', recipient.publicKey)
  log('')

  log(`Step 3 — payment of ${AMOUNT} XLM with memo "${MEMO}"`)
  const payment = await sendPayment(sender.secret, recipient.publicKey, AMOUNT, MEMO)
  log(`  tx hash: ${payment.hash}`)
  log(`  ledger:  ${payment.ledger ?? '(not reported)'}`)
  log(`  explorer: ${explorerTxUrl(payment.hash)}`)
  log('')

  log('Step 4 — memo read back from Horizon (app helper)')
  const record = await fetchTransactionMemo(payment.hash)
  log(`  memo:      "${record.memo}"`)
  log(`  memo_type: ${record.memoType}`)
  log(`  ledger:    ${record.ledger}`)
  log(`  created:   ${record.createdAt}`)
  log('')

  // Independent check — raw Horizon endpoint, not our helper code.
  const raw = await fetch(`https://horizon-testnet.stellar.org/transactions/${payment.hash}`)
  const rawJson = await raw.json()
  log('Independent check — raw Horizon GET /transactions/:hash')
  log(`  HTTP ${raw.status}`)
  log(`  successful: ${rawJson.successful}`)
  log(`  memo:       "${rawJson.memo}" (memo_type: ${rawJson.memo_type})`)
  log(`  operations: ${rawJson.operation_count}`)
  log('')

  const ok =
    raw.status === 200 &&
    rawJson.successful === true &&
    rawJson.memo === MEMO &&
    rawJson.memo_type === 'text'
  log(
    ok
      ? `# RESULT: LESSON 3 SMOKE TEST PASSED — memo "${MEMO}" is sealed in a settled testnet transaction.`
      : '# RESULT: LESSON 3 SMOKE TEST FAILED — see values above.',
  )
  if (!ok) process.exitCode = 1
}

main()
  .catch((e) => {
    log('')
    log('# RESULT: LESSON 3 SMOKE TEST FAILED — real error below (no fake success):')
    log(String(e?.stack ?? e))
    process.exitCode = 1
  })
  .finally(() => {
    writeFileSync(evidencePath, lines.join('\n') + '\n', 'utf8')
  })
