// End-to-end testnet proof for the three custom Stellar Commons contracts in
// contracts/: completion-cert, handle-registry, bounty-registry.
//
// Run from the repo root after building the contracts:
//   cargo build --manifest-path contracts/Cargo.toml --release --target wasm32v1-none
//   bun scripts/soroban-commons-proof.mjs
//
// Run it with Bun, not Node. On this machine Node v24.18.0 silently exits with
// code -1 / 4294967295 after repeated @stellar/stellar-sdk rpc.Server calls
// (reproduced with a getLatestLedger loop); Bun 1.3.14 runs the whole proof.
//
// It uses the same helpers as the browser lessons (src/lesson/soroban.js) for
// invoking and reading, deploys the WASM with Operation.uploadContractWasm +
// Operation.createCustomContract, and writes scripts/evidence-commons.{json,txt}.

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { randomBytes } from 'node:crypto'
import {
  Address,
  Asset,
  Keypair,
  Networks,
  nativeToScVal,
  scValToNative,
  xdr,
} from '@stellar/stellar-sdk'
import {
  deployCustomContract,
  invokeContract,
  readContract,
  rpcGetTransaction,
  sorobanServer,
  sorobanContractExplorerUrl,
  sorobanTxExplorerUrl,
  formatSacAmount,
  customContractId,
} from '../src/lesson/soroban.js'
import { fundWithFriendbotRetry } from '../src/lesson/stellar.js'
import { createKeypair } from '../src/lesson/stellar.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const WASM_DIR = path.join(ROOT, 'contracts', 'target', 'wasm32v1-none', 'release')
const XLM_SAC = Asset.native().contractId(Networks.TESTNET)

const txs = []
const contracts = {}
const reads = {}
const lines = []

function log(s) {
  lines.push(s)
  console.log(s)
}

function recordTx(label, res) {
  const entry = {
    label,
    hash: res.hash,
    ledger: res.ledger ?? null,
    explorerUrl: sorobanTxExplorerUrl(res.hash),
  }
  txs.push(entry)
  log(`  ${label}: ${entry.hash} (ledger ${entry.ledger})`)
  return entry
}

const addr = (s) => Address.fromString(s).toScVal()
const sym = (s) => nativeToScVal(s, { type: 'symbol' })
const i128 = (v) => nativeToScVal(BigInt(v), { type: 'i128' })

async function read(method, args, sourcePublic, contractId) {
  const res = await readContract({ sourcePublic, contractId, method, args })
  return res.value === undefined ? null : JSON.parse(JSON.stringify(res.value, (_k, v) => (typeof v === 'bigint' ? v.toString() : v)))
}

async function main() {
  log(`Stellar Commons — custom Soroban contract proof (testnet)`)
  log(`time: ${new Date().toISOString()}`)
  log(`XLM SAC: ${XLM_SAC}`)

  const deployer = createKeypair() // cert issuer + bounty owner
  const learner = createKeypair() // certificate learner + bounty hunter
  const handleOwner = createKeypair() // on-chain handle owner
  const people = { deployer, learner, handleOwner }

  log('\n1. Fund three fresh testnet accounts with Friendbot')
  for (const [name, kp] of Object.entries(people)) {
    let r
    for (let attempt = 0; attempt < 5; attempt++) {
      try {
        r = await fundWithFriendbotRetry(kp.publicKey)
        break
      } catch (e) {
        if (attempt === 4) throw e
        log(`  ${name}: Friendbot attempt ${attempt + 1} failed (${e.message}); retrying in 5s`)
        await new Promise((resolve) => setTimeout(resolve, 5000))
      }
    }
    log(`  ${name}: ${kp.publicKey} (friendbot tx ${r.friendbotTx ?? 'already funded'})`)
  }
  const server = sorobanServer()

  log('\n2. Deploy the three custom contracts (upload WASM + createCustomContract)')
  const wasmFiles = {
    completionCert: 'completion_cert.wasm',
    handleRegistry: 'handle_registry.wasm',
    bountyRegistry: 'bounty_registry.wasm',
  }
  const salts = {
    completionCert: randomBytes(32),
    handleRegistry: randomBytes(32),
    bountyRegistry: randomBytes(32),
  }
  for (const [key, file] of Object.entries(wasmFiles)) {
    const wasmPath = path.join(WASM_DIR, file)
    if (!fs.existsSync(wasmPath)) throw new Error(`missing wasm: ${wasmPath} (build contracts first)`)
    const wasm = fs.readFileSync(wasmPath)
    const deployed = await deployCustomContract({
      sourceSecret: deployer.secret,
      wasm,
      salt: salts[key],
    })
    const computed = customContractId(deployer.publicKey, salts[key])
    if (computed !== deployed.contractId) throw new Error('computed contract id mismatch')
    contracts[key] = {
      contractId: deployed.contractId,
      explorerUrl: sorobanContractExplorerUrl(deployed.contractId),
      wasmBytes: wasm.length,
      wasmHash: deployed.wasmHash,
      uploadTx: recordTx(`${key} uploadContractWasm`, { hash: deployed.uploadHash, ledger: deployed.uploadLedger }),
      deployTx: recordTx(`${key} createCustomContract`, { hash: deployed.deployHash, ledger: deployed.deployLedger }),
    }
    log(`  ${key} contract: ${deployed.contractId}`)
  }

  log('\n3. Completion Certificate contract')
  const certId = contracts.completionCert.contractId
  const course = 'stellar_basics'
  const issue = await invokeContract({
    signerSecret: deployer.secret,
    contractId: certId,
    method: 'issue',
    args: [addr(deployer.publicKey), addr(learner.publicKey), sym(course)],
  })
  recordTx('completion-cert issue(issuer, learner, stellar_basics)', issue)
  const cert = await read('get_certificate', [nativeToScVal(1, { type: 'u64' })], learner.publicKey, certId)
  const certCount = await read('certificate_count', [addr(learner.publicKey)], learner.publicKey, certId)
  const totalIssued = await read('total_issued', [], learner.publicKey, certId)
  reads.completionCert = { certificateId: 1, certificate: cert, certificateCount: certCount, totalIssued }
  if (cert?.learner !== learner.publicKey || cert?.issuer !== deployer.publicKey || cert?.course !== course) {
    throw new Error('certificate read-back mismatch: ' + JSON.stringify(cert))
  }
  log(`  certificate #1: issuer=${cert.issuer} learner=${cert.learner} course=${cert.course} awarded_at=${cert.awarded_at}`)
  log(`  certificate_count(learner)=${certCount} total_issued=${totalIssued}`)

  log('\n4. Handle Registry contract')
  const handleId = contracts.handleRegistry.contractId
  for (const [ownerKp, handle] of [
    [handleOwner, 'orbitdev'],
    [deployer, 'constella'],
  ]) {
    const reg = await invokeContract({
      signerSecret: ownerKp.secret,
      contractId: handleId,
      method: 'register',
      args: [addr(ownerKp.publicKey), sym(handle)],
    })
    recordTx(`handle-registry register(${handle})`, reg)
    const resolved = await read('resolve', [sym(handle)], ownerKp.publicKey, handleId)
    if (resolved !== ownerKp.publicKey) throw new Error(`resolve(${handle}) mismatch: ${resolved}`)
    log(`  resolve(${handle}) = ${resolved}`)
  }
  const reverseOrbit = await read('reverse', [addr(handleOwner.publicKey)], handleOwner.publicKey, handleId)
  const reverseConstella = await read('reverse', [addr(deployer.publicKey)], deployer.publicKey, handleId)
  const handleCount = await read('handle_count', [], handleOwner.publicKey, handleId)
  const missing = await read('resolve', [sym('nobody')], handleOwner.publicKey, handleId)
  reads.handleRegistry = {
    orbitdev: handleOwner.publicKey,
    constella: deployer.publicKey,
    reverseOrbit: reverseOrbit,
    reverseConstella: reverseConstella,
    handleCount,
    resolveUnknown: missing,
  }
  if (reverseOrbit !== 'orbitdev' || reverseConstella !== 'constella' || Number(handleCount) !== 2) {
    throw new Error('handle registry read-back mismatch')
  }
  log(`  reverse(handleOwner)=${reverseOrbit} reverse(deployer)=${reverseConstella} handle_count=${handleCount}`)

  log('\n5. Bounty Registry contract (escrow, claim, approve, pay, cancel)')
  const bountyId = contracts.bountyRegistry.contractId
  const reward = 10_000_000n // 1.0000000 XLM raw i128
  const hunterBefore = await read('balance', [addr(learner.publicKey)], learner.publicKey, XLM_SAC)
  const create = await invokeContract({
    signerSecret: deployer.secret,
    contractId: bountyId,
    method: 'create_bounty',
    args: [addr(deployer.publicKey), sym('orbit_docs'), i128(reward), addr(XLM_SAC)],
  })
  recordTx('bounty-registry create_bounty(orbit_docs, 1 XLM)', create)
  const escrow = await read('balance', [addr(bountyId)], learner.publicKey, XLM_SAC)
  if (String(escrow) !== String(reward)) throw new Error(`escrow mismatch: ${escrow}`)

  const claim = await invokeContract({
    signerSecret: learner.secret,
    contractId: bountyId,
    method: 'claim_bounty',
    args: [nativeToScVal(1, { type: 'u64' }), addr(learner.publicKey)],
  })
  recordTx('bounty-registry claim_bounty(#1, learner)', claim)
  const claimed = await read('get_bounty', [nativeToScVal(1, { type: 'u64' })], learner.publicKey, bountyId)

  const approve = await invokeContract({
    signerSecret: deployer.secret,
    contractId: bountyId,
    method: 'approve_work',
    args: [nativeToScVal(1, { type: 'u64' })],
  })
  recordTx('bounty-registry approve_work(#1)', approve)
  const paid = await read('get_bounty', [nativeToScVal(1, { type: 'u64' })], learner.publicKey, bountyId)
  const hunterAfter = await read('balance', [addr(learner.publicKey)], learner.publicKey, XLM_SAC)
  if (Number(paid?.status) !== 2) throw new Error('bounty #1 was not paid: ' + JSON.stringify(paid))
  // The hunter signed claim_bounty, so the network fee for that call comes out
  // of the hunter's XLM balance. The delta is therefore reward minus that fee.
  const hunterDelta = BigInt(hunterAfter) - BigInt(hunterBefore)
  const hunterFee = reward - hunterDelta
  if (hunterDelta <= 0n || hunterDelta > reward || hunterFee > 1_000_000n) {
    throw new Error(`hunter balance delta mismatch: ${hunterBefore} -> ${hunterAfter}`)
  }

  // Second bounty: create then cancel to prove the refund path on-chain.
  const create2 = await invokeContract({
    signerSecret: deployer.secret,
    contractId: bountyId,
    method: 'create_bounty',
    args: [addr(deployer.publicKey), sym('orbit_audit'), i128(5_000_000n), addr(XLM_SAC)],
  })
  recordTx('bounty-registry create_bounty(orbit_audit, 0.5 XLM)', create2)
  const cancel = await invokeContract({
    signerSecret: deployer.secret,
    contractId: bountyId,
    method: 'cancel_bounty',
    args: [nativeToScVal(2, { type: 'u64' })],
  })
  recordTx('bounty-registry cancel_bounty(#2)', cancel)
  const cancelled = await read('get_bounty', [nativeToScVal(2, { type: 'u64' })], learner.publicKey, bountyId)
  const bountyCount = await read('bounty_count', [], learner.publicKey, bountyId)
  const escrowAfter = await read('balance', [addr(bountyId)], learner.publicKey, XLM_SAC)
  if (Number(cancelled?.status) !== 3 || String(escrowAfter) !== '0') {
    throw new Error('bounty #2 cancel mismatch: ' + JSON.stringify(cancelled))
  }
  reads.bountyRegistry = {
    rewardRaw: String(reward),
    rewardFormatted: formatSacAmount(reward),
    token: XLM_SAC,
    hunterBalanceBefore: String(hunterBefore),
    hunterBalanceAfter: String(hunterAfter),
    hunterDeltaRaw: String(hunterDelta),
    hunterDeltaFormatted: formatSacAmount(hunterDelta),
    hunterNetworkFeeRaw: String(hunterFee),
    hunterNetworkFeeFormatted: formatSacAmount(hunterFee),
    escrowAfterCreate: String(escrow),
    escrowAfterCancel: String(escrowAfter),
    claimedStatus: Number(claimed?.status),
    paidStatus: Number(paid?.status),
    paidHunter: paid?.hunter,
    cancelledStatus: Number(cancelled?.status),
    bountyCount: Number(bountyCount),
  }
  log(`  bounty #1 status ${claimed?.status} -> ${paid?.status}; hunter received ${formatSacAmount(reward)} XLM reward, net +${formatSacAmount(hunterDelta)} XLM after ${formatSacAmount(hunterFee)} XLM network fee`)
  log(`  bounty #2 status ${cancelled?.status}; escrow after cancel = ${escrowAfter}`)

  log('\n6. Independently confirm every transaction with raw Soroban RPC getTransaction')
  const confirmations = []
  for (const tx of txs) {
    const r = await rpcGetTransaction(tx.hash)
    const ok = String(r.status) === 'SUCCESS' && Number(r.ledger) === Number(tx.ledger)
    confirmations.push({ label: tx.label, hash: tx.hash, status: r.status, ledger: r.ledger, ok })
    if (!ok) throw new Error(`confirmation failed for ${tx.label}: ${JSON.stringify(r)}`)
  }
  log(`  ${confirmations.length}/${txs.length} transactions confirmed SUCCESS at the recorded ledger`)

  const evidence = {
    generatedAt: new Date().toISOString(),
    network: 'testnet',
    rpc: 'https://soroban-testnet.stellar.org',
    xlmSac: XLM_SAC,
    participants: {
      deployerIssuerOwner: deployer.publicKey,
      learnerHunter: learner.publicKey,
      handleOwner: handleOwner.publicKey,
    },
    contracts,
    reads,
    transactions: txs,
    confirmations,
    allConfirmed: confirmations.every((c) => c.ok),
  }
  const jsonPath = path.join(__dirname, 'evidence-commons.json')
  const txtPath = path.join(__dirname, 'evidence-commons.txt')
  fs.writeFileSync(jsonPath, JSON.stringify(evidence, null, 2))
  log(`\nWrote ${path.relative(ROOT, jsonPath)} (${txs.length} transactions, ${Object.keys(contracts).length} contracts)`)
  fs.writeFileSync(txtPath, lines.join('\n') + '\n')
}

main().catch((e) => {
  console.error('\nFAILED:', e?.stack || e)
  process.exit(1)
})
