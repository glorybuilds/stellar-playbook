// Consistency checks for the custom Soroban contracts evidence:
// scripts/evidence-commons.json (written by scripts/soroban-commons-proof.mjs)
// must match what the app ships in COMMONS_PROOF / Lesson 5, and the evidence
// log must record every transaction as confirmed. Pure file checks, no network.

import { describe, it, expect } from 'vitest'
import { existsSync, readFileSync } from 'node:fs'
import { fileURLToPath } from 'node:url'
import { COMMONS_PROOF } from '../src/pages/evidence.js'
import { CERT_CONTRACT_ID, COURSE } from '../src/lesson/lesson5.js'

const root = (rel) => fileURLToPath(new URL(rel, import.meta.url))
const read = (rel) => readFileSync(root(rel), 'utf8')
const HEX64 = /^[0-9a-f]{64}$/
const CONTRACT_ID = /^C[A-Z2-7]{55}$/

const evidence = JSON.parse(read('../scripts/evidence-commons.json'))
const logText = read('../scripts/evidence-commons.txt')

describe('Custom Soroban contracts evidence', () => {
  it('records three contracts and 14 confirmed transactions', () => {
    expect(Object.keys(evidence.contracts).sort()).toEqual([
      'bountyRegistry',
      'completionCert',
      'handleRegistry',
    ])
    expect(evidence.transactions).toHaveLength(14)
    expect(evidence.confirmations).toHaveLength(14)
    expect(evidence.allConfirmed).toBe(true)
    for (const c of evidence.confirmations) {
      expect(c.status, c.label).toBe('SUCCESS')
      expect(c.ok, c.label).toBe(true)
    }
    expect(logText).toContain('14/14 transactions confirmed SUCCESS at the recorded ledger')
  })

  it('every recorded transaction hash and contract id is well-formed', () => {
    for (const tx of evidence.transactions) {
      expect(tx.hash, tx.label).toMatch(HEX64)
      expect(tx.ledger, tx.label).toBeGreaterThan(0)
      expect(tx.explorerUrl, tx.label).toBe(
        `https://stellar.expert/explorer/testnet/tx/${tx.hash}`,
      )
    }
    for (const key of ['completionCert', 'handleRegistry', 'bountyRegistry']) {
      const c = evidence.contracts[key]
      expect(c.contractId, key).toMatch(CONTRACT_ID)
      expect(c.explorerUrl, key).toBe(
        `https://stellar.expert/explorer/testnet/contract/${c.contractId}`,
      )
      expect(c.wasmHash, key).toMatch(HEX64)
      expect(c.wasmBytes, key).toBeGreaterThan(1000)
    }
  })

  it('COMMONS_PROOF in the app mirrors the evidence file', () => {
    expect(COMMONS_PROOF.allConfirmed).toBe(true)
    for (const key of ['completionCert', 'handleRegistry', 'bountyRegistry']) {
      expect(COMMONS_PROOF[key].contractId).toBe(evidence.contracts[key].contractId)
      expect(COMMONS_PROOF[key].wasmHash).toBe(evidence.contracts[key].wasmHash)
      expect(COMMONS_PROOF[key].deployTx.hash).toBe(evidence.contracts[key].deployTx.hash)
    }
    expect(COMMONS_PROOF.completionCert.certificate.course).toBe(COURSE)
    expect(COMMONS_PROOF.completionCert.certificateCount).toBe(1)
    expect(COMMONS_PROOF.handleRegistry.handles.orbitdev).toBe(
      evidence.participants.handleOwner,
    )
    expect(COMMONS_PROOF.handleRegistry.handleCount).toBe(2)
    expect(COMMONS_PROOF.bountyRegistry.read.paidStatus).toBe(2)
    expect(COMMONS_PROOF.bountyRegistry.read.cancelledStatus).toBe(3)
    expect(COMMONS_PROOF.bountyRegistry.read.escrowAfterCancel).toBe('0')
  })

  it('Lesson 5 uses the exact contract that was deployed and exercised', () => {
    expect(CERT_CONTRACT_ID).toBe(evidence.contracts.completionCert.contractId)
    expect(COMMONS_PROOF.completionCert.issueTx.hash).toBe(
      evidence.transactions.find((t) => t.label.startsWith('completion-cert issue')).hash,
    )
  })

  it('ships the Rust contract sources, manifests and proof script', () => {
    for (const rel of [
      '../contracts/Cargo.toml',
      '../contracts/completion-cert/Cargo.toml',
      '../contracts/completion-cert/src/lib.rs',
      '../contracts/handle-registry/Cargo.toml',
      '../contracts/handle-registry/src/lib.rs',
      '../contracts/bounty-registry/Cargo.toml',
      '../contracts/bounty-registry/src/lib.rs',
      '../scripts/soroban-commons-proof.mjs',
      '../scripts/apply-commons-evidence.mjs',
    ]) {
      expect(existsSync(root(rel)), rel).toBe(true)
      expect(read(rel).length, rel).toBeGreaterThan(100)
    }
  })
})
