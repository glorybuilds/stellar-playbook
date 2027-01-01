// Copies scripts/evidence-commons.json into src/pages/evidence.js as the
// COMMONS_PROOF constant between the COMMONS_PROOF_START/END markers.
// Run after scripts/soroban-commons-proof.mjs succeeds:
//   node scripts/apply-commons-evidence.mjs

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT = path.resolve(__dirname, '..')
const EVIDENCE = path.join(__dirname, 'evidence-commons.json')
const TARGET = path.join(ROOT, 'src', 'pages', 'evidence.js')

const ev = JSON.parse(fs.readFileSync(EVIDENCE, 'utf8'))
const tx = (label) => {
  const t = ev.transactions.find((x) => x.label === label)
  if (!t) throw new Error(`transaction not found: ${label}`)
  return { hash: t.hash, ledger: t.ledger, explorerUrl: t.explorerUrl }
}
const contract = (c, extra) => ({
  contractId: c.contractId,
  explorerUrl: c.explorerUrl,
  wasmHash: c.wasmHash,
  wasmBytes: c.wasmBytes,
  uploadTx: c.uploadTx,
  deployTx: c.deployTx,
  ...extra,
})

const certTx = tx('completion-cert issue(issuer, learner, stellar_basics)')
const bountyCreate = tx('bounty-registry create_bounty(orbit_docs, 1 XLM)')
const bountyClaim = tx('bounty-registry claim_bounty(#1, learner)')
const bountyApprove = tx('bounty-registry approve_work(#1)')
const bountyCreate2 = tx('bounty-registry create_bounty(orbit_audit, 0.5 XLM)')
const bountyCancel = tx('bounty-registry cancel_bounty(#2)')

const proof = {
  generatedAt: ev.generatedAt,
  participants: ev.participants,
  completionCert: contract(ev.contracts.completionCert, {
    issueTx: certTx,
    certificateId: ev.reads.completionCert.certificateId,
    certificate: ev.reads.completionCert.certificate,
    certificateCount: ev.reads.completionCert.certificateCount,
    totalIssued: ev.reads.completionCert.totalIssued,
  }),
  handleRegistry: contract(ev.contracts.handleRegistry, {
    registerTx: tx('handle-registry register(orbitdev)'),
    registerSecondTx: tx('handle-registry register(constella)'),
    handles: {
      orbitdev: ev.reads.handleRegistry.orbitdev,
      constella: ev.reads.handleRegistry.constella,
    },
    reverse: {
      orbitdev: ev.reads.handleRegistry.reverseOrbit,
      constella: ev.reads.handleRegistry.reverseConstella,
    },
    handleCount: ev.reads.handleRegistry.handleCount,
  }),
  bountyRegistry: contract(ev.contracts.bountyRegistry, {
    createTx: bountyCreate,
    claimTx: bountyClaim,
    approveTx: bountyApprove,
    createSecondTx: bountyCreate2,
    cancelTx: bountyCancel,
    read: ev.reads.bountyRegistry,
  }),
  allConfirmed: ev.allConfirmed,
}

const src = fs.readFileSync(TARGET, 'utf8')
const start = src.indexOf('// COMMONS_PROOF_START')
const end = src.indexOf('// COMMONS_PROOF_END')
if (start < 0 || end < 0) throw new Error('COMMONS_PROOF markers not found in evidence.js')
const block = `// COMMONS_PROOF_START
// Custom Rust/Soroban contracts in contracts/ (completion-cert, handle-registry,
// bounty-registry), deployed and exercised on Stellar testnet by
// scripts/soroban-commons-proof.mjs. Filled from scripts/evidence-commons.json
// by scripts/apply-commons-evidence.mjs — do not hand-edit between the markers.
export const COMMONS_PROOF = ${JSON.stringify(proof, null, 2)}
// COMMONS_PROOF_END`
const next = src.slice(0, start) + block + src.slice(end + '// COMMONS_PROOF_END'.length)
fs.writeFileSync(TARGET, next)
console.log('Updated COMMONS_PROOF in src/pages/evidence.js')
console.log('  completionCert:', proof.completionCert.contractId)
console.log('  handleRegistry:', proof.handleRegistry.contractId)
console.log('  bountyRegistry:', proof.bountyRegistry.contractId)
