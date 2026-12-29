// Stellar Playbook — Lesson 2 smoke test ("Issue your own Stellar asset").
// Runs the EXACT functions the browser lesson calls (src/lesson/stellar.js):
// two keypairs, two Friendbot fundings, a changeTrust trustline, an issuance
// payment of 1,000 PLAY, and a balance read from Horizon.
// Writes every real result to scripts/evidence-lesson2.txt.
//
// Run:  node scripts/lesson2-smoke.mjs

import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  createKeypair,
  fundWithFriendbot,
  createTrustline,
  issueAsset,
  fetchAssetBalance,
  explorerAccountUrl,
} from '../src/lesson/stellar.js'

const here = dirname(fileURLToPath(import.meta.url))
const evidencePath = join(here, 'evidence-lesson2.txt')
const ASSET_CODE = 'PLAY'
const AMOUNT = '1000'

const lines = []
const log = (s = '') => {
  lines.push(String(s))
  console.log(s)
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// Friendbot allows a few requests per IP per minute; pace the two fundings.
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
  log('# Stellar Playbook — Lesson 2 smoke test (Issue your own Stellar asset)')
  log(`# UTC time : ${new Date().toISOString()}`)
  log(`# Node     : ${process.version}`)
  log('# Code path: src/lesson/stellar.js (the same functions the browser lesson runs)')
  log('')

  // Step 1 — issuer + distributor keypairs (secrets never printed).
  const issuer = createKeypair()
  const distributor = createKeypair()
  log(`Step 1 — keypairs`)
  log(`  issuer public:      ${issuer.publicKey}`)
  log(`  distributor public: ${distributor.publicKey}`)
  log(`  (secret keys used locally to sign; NOT printed — testnet-only anyway)`)
  log('')

  // Step 2 — fund both via Friendbot.
  log('Step 2 — Friendbot funding')
  await fund('issuer', issuer.publicKey)
  await sleep(1500)
  await fund('distributor', distributor.publicKey)
  log('')

  // Step 3 — trustline from the distributor for PLAY:issuer.
  log(`Step 3 — trustline ${ASSET_CODE}:issuer (changeTrust, signed by distributor)`)
  const trust = await createTrustline(distributor.secret, ASSET_CODE, issuer.publicKey)
  log(`  tx hash: ${trust.hash}`)
  log(`  ledger:  ${trust.ledger ?? '(not reported)'}`)
  log(`  asset:   ${trust.asset}`)
  log('')

  // Step 4 — issuer pays 1,000 PLAY to the distributor.
  log(`Step 4 — issue ${AMOUNT} ${ASSET_CODE} (payment from issuer to distributor)`)
  const issued = await issueAsset(issuer.secret, distributor.publicKey, ASSET_CODE, AMOUNT)
  log(`  tx hash: ${issued.hash}`)
  log(`  ledger:  ${issued.ledger ?? '(not reported)'}`)
  log('')

  // Step 5 — read the balance straight back from Horizon.
  log('Step 5 — balance read from Horizon')
  const bal = await fetchAssetBalance(distributor.publicKey, ASSET_CODE, issuer.publicKey)
  log(`  balance: ${bal.balance} ${bal.code}`)
  log(`  limit:   ${bal.limit}`)
  log(`  issuer:  ${bal.issuer}`)
  log(`  explorer: ${explorerAccountUrl(distributor.publicKey)}`)
  log('')

  // Independent re-read from Horizon's raw endpoint (not our helper code).
  const raw = await fetch(
    `https://horizon-testnet.stellar.org/accounts/${distributor.publicKey}`,
  )
  const rawJson = await raw.json()
  const rawBal = (rawJson.balances ?? []).find(
    (b) => b.asset_code === ASSET_CODE && b.asset_issuer === issuer.publicKey,
  )
  log('Independent check — raw Horizon GET /accounts/:id')
  log(`  HTTP ${raw.status}`)
  log(`  asset balance: ${rawBal ? `${rawBal.balance} ${rawBal.asset_code}` : 'NOT FOUND'}`)
  log('')

  const ok = raw.status === 200 && rawBal && Number(rawBal.balance) === Number(AMOUNT)
  log(
    ok
      ? `# RESULT: LESSON 2 SMOKE TEST PASSED — ${rawBal.balance} ${ASSET_CODE} issued and verified on testnet.`
      : '# RESULT: LESSON 2 SMOKE TEST FAILED — see values above.',
  )
  if (!ok) process.exitCode = 1
}

main()
  .catch((e) => {
    log('')
    log('# RESULT: LESSON 2 SMOKE TEST FAILED — real error below (no fake success):')
    log(String(e?.stack ?? e))
    process.exitCode = 1
  })
  .finally(() => {
    writeFileSync(evidencePath, lines.join('\n') + '\n', 'utf8')
  })
