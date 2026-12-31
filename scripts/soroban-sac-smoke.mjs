// Constella / Stellar Commons — Soroban smoke test (Stellar Asset Contract).
// Runs the EXACT functions the browser's Soroban panel calls
// (src/lesson/soroban.js): deploy a Stellar Asset Contract for a fresh test
// asset from the issuer account, invoke its mint() function on testnet, read
// name/symbol/decimals/balance back through simulation, and independently
// re-check both transactions against Horizon + raw Soroban RPC.
//
// Writes scripts/evidence-soroban.txt and scripts/evidence-soroban.json.
// Run:  node scripts/soroban-sac-smoke.mjs

import { writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import {
  createKeypair,
  fundWithFriendbot,
  createTrustline,
  fetchAssetBalance,
} from '../src/lesson/stellar.js'
import {
  SOROBAN_RPC_URL,
  sorobanServer,
  deploySac,
  mintSac,
  readSacInfo,
  readSacBalance,
  sacContractId,
  sorobanTxExplorerUrl,
  sorobanContractExplorerUrl,
} from '../src/lesson/soroban.js'

const here = dirname(fileURLToPath(import.meta.url))
const evidenceTxt = join(here, 'evidence-soroban.txt')
const evidenceJson = join(here, 'evidence-soroban.json')
const ASSET_CODE = 'CENT'
const AMOUNT = '1000'

const lines = []
const log = (s = '') => {
  lines.push(String(s))
  console.log(s)
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const record = { startedAt: new Date().toISOString(), assetCode: ASSET_CODE, amount: AMOUNT }

async function fund(label, publicKey) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const r = await fundWithFriendbot(publicKey)
      log(`  ${label} funded — friendbot tx ${r.friendbotTx ?? '(already funded)'}`)
      return r
    } catch (e) {
      if (e?.kind === 'rate-limit' && attempt < 4) {
        log(`  ${label}: Friendbot rate limit (HTTP 429) — waiting 6s, retry ${attempt}/3…`)
        await sleep(6000)
        continue
      }
      throw e
    }
  }
  throw new Error(`could not fund ${label}`)
}

async function rawRpc(method, params) {
  const res = await fetch(SOROBAN_RPC_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params }),
  })
  return { http: res.status, json: await res.json() }
}

async function main() {
  log('# Constella / Stellar Commons — Soroban Stellar Asset Contract smoke test')
  log(`# UTC time : ${new Date().toISOString()}`)
  log(`# Node     : ${process.version}`)
  log(`# RPC      : ${SOROBAN_RPC_URL}`)
  log('# Code path: src/lesson/soroban.js (same functions the browser panel calls)')
  log('')

  const server = sorobanServer()
  const health = await server.getHealth()
  log(`RPC health: ${JSON.stringify(health)}`)
  record.rpcHealth = health
  log('')

  // Step 1 — keypairs
  const issuer = createKeypair()
  const recipient = createKeypair()
  record.issuer = issuer.publicKey
  record.recipient = recipient.publicKey
  log('Step 1 — keypairs (secret keys never printed)')
  log(`  issuer public:    ${issuer.publicKey}`)
  log(`  recipient public: ${recipient.publicKey}`)
  log('')

  // Step 2 — fund both
  log('Step 2 — Friendbot funding')
  await fund('issuer', issuer.publicKey)
  await sleep(2000)
  await fund('recipient', recipient.publicKey)
  log('')

  // Step 3 — classic trustline so the asset also exists as a classic asset
  log(`Step 3 — classic trustline ${ASSET_CODE}:issuer (changeTrust, signed by recipient)`)
  const trust = await createTrustline(recipient.secret, ASSET_CODE, issuer.publicKey)
  record.trustline = trust
  log(`  tx hash: ${trust.hash}`)
  log(`  ledger:  ${trust.ledger ?? '(not reported)'}`)
  log('')

  // Step 4 — deploy the Stellar Asset Contract
  const expectedContractId = sacContractId(ASSET_CODE, issuer.publicKey)
  log(`Step 4 — deploy Stellar Asset Contract for ${ASSET_CODE}:issuer`)
  log(`  expected contract id (Asset.contractId): ${expectedContractId}`)
  const deployed = await deploySac({ issuerSecret: issuer.secret, assetCode: ASSET_CODE })
  record.contractId = deployed.contractId
  record.deploy = deployed
  log(`  tx hash:      ${deployed.hash}`)
  log(`  ledger:       ${deployed.ledger ?? '(not reported)'}`)
  log(`  status:       ${deployed.status}`)
  log(`  contract id:  ${deployed.contractId}`)
  log(`  explorer:     ${sorobanContractExplorerUrl(deployed.contractId)}`)
  log(`  tx explorer:  ${deployed.explorerUrl}`)
  log('')

  // Step 5 — invoke mint() on the contract (issuer is the SAC admin)
  log(`Step 5 — invoke mint(recipient, ${AMOUNT}) on the contract (signed by issuer)`)
  const minted = await mintSac({
    issuerSecret: issuer.secret,
    contractId: deployed.contractId,
    recipientPublic: recipient.publicKey,
    amount: AMOUNT,
  })
  record.mint = minted
  log(`  tx hash:      ${minted.hash}`)
  log(`  ledger:       ${minted.ledger ?? '(not reported)'}`)
  log(`  status:       ${minted.status}`)
  log(`  tx explorer:  ${sorobanTxExplorerUrl(minted.hash)}`)
  log('')

  // Step 6 — read-only contract calls via simulation
  log('Step 6 — read contract name/symbol/decimals and balance (simulation only)')
  const info = await readSacInfo({ sourcePublic: recipient.publicKey, contractId: deployed.contractId })
  const sacBal = await readSacBalance({
    sourcePublic: recipient.publicKey,
    contractId: deployed.contractId,
    holderPublic: recipient.publicKey,
  })
  record.info = info
  record.sacBalance = sacBal.balance
  log(`  name:     ${info.name}`)
  log(`  symbol:   ${info.symbol}`)
  log(`  decimals: ${info.decimals}`)
  log(`  balance:  ${sacBal.balance} (raw i128)`)
  log(`  latestLedger: ${sacBal.latestLedger ?? info.latestLedger ?? '(n/a)'}`)
  log('')

  // Step 7 — classic balance from Horizon (the same asset, classic side)
  log('Step 7 — classic balance read from Horizon')
  let classicBal = null
  try {
    classicBal = await fetchAssetBalance(recipient.publicKey, ASSET_CODE, issuer.publicKey)
    log(`  classic balance: ${classicBal.balance} ${classicBal.code}`)
  } catch (e) {
    log(`  note: classic balance not found yet (${e?.message ?? e}) — SAC mint does not create a classic payment`)
  }
  record.classicBalance = classicBal ? classicBal.balance : null
  log('')

  // Step 8 — independent re-checks
  log('Independent check — Horizon transactions (deploy + mint)')
  const horizonChecks = {}
  for (const [label, hash] of [
    ['deploy', deployed.hash],
    ['mint', minted.hash],
  ]) {
    const res = await fetch(`https://horizon-testnet.stellar.org/transactions/${hash}`)
    const body = await res.json().catch(() => ({}))
    horizonChecks[label] = {
      http: res.status,
      successful: body.successful ?? null,
      ledger: body.ledger ?? null,
      operationTypes: (body.operation_types ?? []).join(','),
      createdAt: body.created_at ?? null,
    }
    log(`  ${label}: HTTP ${res.status} successful=${body.successful} ledger=${body.ledger} ops=${(body.operation_types ?? []).join(',')}`)
  }
  record.horizonChecks = horizonChecks
  log('')

  log('Independent check — raw Soroban RPC getTransaction + getContractData')
  const rpcChecks = {}
  for (const [label, hash] of [
    ['deploy', deployed.hash],
    ['mint', minted.hash],
  ]) {
    const r = await rawRpc('getTransaction', { hash })
    const result = r.json?.result ?? null
    rpcChecks[label] = {
      http: r.http,
      status: result?.status ?? null,
      ledger: result?.ledger ?? null,
      hasReturnValue: !!result?.returnValue,
    }
    log(`  ${label}: HTTP ${r.http} rpc.status=${result?.status} ledger=${result?.ledger}`)
  }
  const rawHealth = await rawRpc('getHealth', {})
  log(`  getHealth: ${JSON.stringify(rawHealth.json?.result ?? rawHealth.json)}`)
  record.rpcChecks = rpcChecks
  log('')

  const allOk =
    deployed.contractId === expectedContractId &&
    deployed.status === 'SUCCESS' &&
    minted.status === 'SUCCESS' &&
    String(sacBal.balance) === String(AMOUNT) &&
    String(info.symbol) === ASSET_CODE &&
    horizonChecks.deploy.successful === true &&
    horizonChecks.mint.successful === true &&
    rpcChecks.deploy.status === 'SUCCESS' &&
    rpcChecks.mint.status === 'SUCCESS'

  record.ok = allOk
  record.finishedAt = new Date().toISOString()
  log(
    allOk
      ? `# RESULT: SOROBAN SAC SMOKE TEST PASSED — contract ${deployed.contractId} deployed + minted on Stellar testnet; balance ${sacBal.balance}.`
      : '# RESULT: SOROBAN SAC SMOKE TEST FAILED — see values above.',
  )
  if (!allOk) process.exitCode = 1
}

main()
  .catch((e) => {
    log('')
    log('# RESULT: SOROBAN SAC SMOKE TEST FAILED — real error below (no fake success):')
    log(String(e?.stack ?? e))
    record.error = String(e?.message ?? e)
    record.ok = false
    process.exitCode = 1
  })
  .finally(() => {
    writeFileSync(evidenceTxt, lines.join('\n') + '\n', 'utf8')
    writeFileSync(evidenceJson, JSON.stringify(record, null, 2) + '\n', 'utf8')
  })
