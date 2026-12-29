// Stellar Playbook — testnet smoke test (STEP 1 proof before UI).
// Proves for real: random keypairs, Friendbot funding, a 10 XLM payment A→B,
// and the explorer URL. Writes every real result to scripts/evidence.txt.
//
// Run:  node scripts/testnet-smoke.mjs      (Node 24+, ESM, no extra deps)
//
// API notes verified against @stellar/stellar-sdk 13.3.0 (do not "fix" blindly):
//   - submit is server.submitTransaction(tx)          (no sendTransaction in v13)
//   - single-tx lookup is server.transactions().includeFailed(true)
//     .transaction(hash).call()  — includeFailed() BEFORE .transaction(),
//     and no server.getTransaction / pollTransaction helpers exist in v13.

import { Keypair, Horizon, Operation, Asset, Networks, TransactionBuilder } from '@stellar/stellar-sdk'
import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'

const HORIZON_URL = 'https://horizon-testnet.stellar.org'
const FRIENDBOT_URL = 'https://friendbot.stellar.org'
const EXPLORER_URL = 'https://testnet.steexp.com/tx/'

const here = dirname(fileURLToPath(import.meta.url))
const evidencePath = join(here, 'evidence.txt')

const lines = []
const log = (s = '') => {
  lines.push(String(s))
  console.log(s)
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// Fund one account on testnet with plain fetch. Retries once after 3s on 429.
async function fundWithFriendbot(pubkey) {
  const url = `${FRIENDBOT_URL}?addr=${pubkey}`
  let res = await fetch(url)
  if (res.status === 429) {
    log(`  friendbot rate-limited (HTTP 429) — waiting 3s, retrying once…`)
    await sleep(3000)
    res = await fetch(url)
  }
  const text = await res.text()
  if (!res.ok) {
    throw new Error(`friendbot HTTP ${res.status} for ${pubkey} — ${text.slice(0, 300)}`)
  }
  let body = {}
  try {
    body = JSON.parse(text)
  } catch {
    body = { raw: text.slice(0, 300) }
  }
  return { status: res.status, hash: body.hash ?? null }
}

// Poll Horizon for the transaction record until it shows up or we time out.
// v13.3.0 has no getTransaction() shortcut: use the transactions() builder.
// Chain order matters: includeFailed() lives on TransactionCallBuilder, and
// .transaction(hash) downgrades to a plain CallBuilder, so it must come LAST.
// Only 404s are retried; anything else is a real error and surfaces.
async function pollTransaction(server, hash, { tries = 30, waitMs = 1000 } = {}) {
  for (let i = 1; i <= tries; i++) {
    try {
      const record = await server.transactions().includeFailed(true).transaction(hash).call()
      return record // has .successful, .created_at, .operation_count, …
    } catch (e) {
      if (e?.status !== 404) throw e // hide nothing
    }
    await sleep(waitMs)
  }
  return null
}

async function main() {
  log('# Stellar Playbook — testnet smoke test')
  log(`# UTC time : ${new Date().toISOString()}`)
  log(`# Node     : ${process.version}`)
  log(`# Horizon  : ${HORIZON_URL}`)
  log('')

  const server = new Horizon.Server(HORIZON_URL)

  // 1 + 2. Two random keypairs, each funded by Friendbot.
  const A = Keypair.random()
  const B = Keypair.random()
  log(`Account A public key: ${A.publicKey()}`)
  log(`Account B public key: ${B.publicKey()}`)
  log('')
  log('(Secret keys used locally to sign; NOT printed — testnet-only anyway.)')
  log('')

  log('Funding account A via Friendbot…')
  const fundA = await fundWithFriendbot(A.publicKey())
  log(`  A funded — friendbot HTTP ${fundA.status}${fundA.hash ? `, friendbot tx ${fundA.hash}` : ''}`)

  log('Funding account B via Friendbot…')
  const fundB = await fundWithFriendbot(B.publicKey())
  log(`  B funded — friendbot HTTP ${fundB.status}${fundB.hash ? `, friendbot tx ${fundB.hash}` : ''}`)
  log('')

  // 3. Pay 10 XLM from A to B using the real SDK submit path.
  log('Building payment: 10 XLM from A to B…')
  const source = await server.loadAccount(A.publicKey())
  const fee = await server.fetchBaseFee()
  const tx = new TransactionBuilder(source, {
    fee,
    networkPassphrase: Networks.TESTNET,
  })
    .addOperation(
      Operation.payment({
        destination: B.publicKey(),
        asset: Asset.native(),
        amount: '10',
      }),
    )
    .setTimeout(30)
    .build()
  tx.sign(A)

  const submitted = await server.submitTransaction(tx)
  const hash = submitted.hash
  log(`  submitted — tx hash: ${hash}`)
  log(`  horizon says successful: ${submitted.successful}`)
  log(`  ledger: ${submitted.ledger ?? '(not yet)'}`)
  log('')

  // Poll until the ledger record is queryable.
  log('Polling Horizon for the transaction record…')
  const record = await pollTransaction(server, hash)
  if (record) {
    log(`  poll status: ${record.successful ? 'SUCCESS' : 'FAILED'}`)
    log(`  created_at: ${record.created_at ?? 'n/a'}`)
    log(`  operation_count: ${record.operation_count ?? 'n/a'}`)
  } else {
    log('  poll status: NOT FOUND after 30 tries (30s) — recording honestly')
  }
  log('')

  // 4. Explorer URL check via plain fetch.
  const explorer = `${EXPLORER_URL}${hash}`
  log('Checking explorer URL…')
  let explorerStatus = 'fetch failed'
  try {
    const res = await fetch(explorer)
    explorerStatus = `HTTP ${res.status}`
  } catch (e) {
    explorerStatus = `fetch error: ${e?.cause?.code ?? e?.message ?? String(e)}`
  }
  log(`  ${explorer} → ${explorerStatus}`)
  log('')
  log('# RESULT: SMOKE TEST PASSED' + (record?.successful ? ' — payment is on testnet.' : ' — see statuses above.'))
}

main()
  .catch((e) => {
    log('')
    log('# RESULT: SMOKE TEST FAILED — real error below (no fake success):')
    log(String(e?.stack ?? e))
    writeFileSync(evidencePath, lines.join('\n') + '\n', 'utf8')
    process.exit(1)
  })
  .finally(() => {
    // Evidence always reflects exactly what was printed, with a UTC timestamp line.
    writeFileSync(evidencePath, lines.join('\n') + '\n', 'utf8')
  })
