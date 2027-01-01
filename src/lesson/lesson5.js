// Lesson 5 — "Issue a completion certificate on Soroban".
// Calls the custom `completion-cert` contract (contracts/completion-cert)
// deployed on Stellar testnet: the issuer signs issue(issuer, learner, course),
// then anyone can read the certificate back with read-only simulation.

import { Address, nativeToScVal } from '@stellar/stellar-sdk'
import { createKeypair, fundWithFriendbotRetry } from './stellar.js'
import {
  invokeContract,
  readContract,
  sorobanContractExplorerUrl,
  sorobanTxExplorerUrl,
} from './soroban.js'
import { COMMONS_PROOF } from '../pages/evidence.js'

export const COURSE = 'stellar_basics'
export const CERT_CONTRACT_ID = COMMONS_PROOF.completionCert.contractId

const addressArg = (publicKey) => Address.fromString(publicKey).toScVal()
const symbolArg = (value) => nativeToScVal(value, { type: 'symbol' })
const u64Arg = (value) => nativeToScVal(BigInt(value), { type: 'u64' })

function plain(value) {
  return JSON.parse(JSON.stringify(value, (_k, v) => (typeof v === 'bigint' ? v.toString() : v)))
}

export const lesson = {
  id: 'lesson-5',
  number: 5,
  title: 'Issue a completion certificate on Soroban',
  summary:
    'Call our own Rust smart contract on Stellar testnet: an issuer signs issue(issuer, learner, course), then read the certificate straight back from the contract with read-only simulation. Four steps, two fresh accounts.',
}

export const steps = [
  {
    id: 'step-1',
    title: 'Create an issuer and a learner account',
    explain:
      'The completion-certificate contract stores who issued a certificate, who earned it, which course it is for and when it was awarded. Generate two testnet accounts in your browser: the issuer signs the certificate, the learner receives it.',
    code: `import { Keypair } from '@stellar/stellar-sdk'

const issuer = Keypair.random()   // signs the certificate (require_auth)
const learner = Keypair.random()  // earns it

// Our own Rust/WASM contract (contracts/completion-cert), already
// deployed on Stellar testnet:
const contractId = '${CERT_CONTRACT_ID}'`,
    run: async () => {
      const issuer = createKeypair()
      const learner = createKeypair()
      return {
        state: { issuer, learner },
        lines: [
          { label: 'Issuer public key', value: issuer.publicKey },
          { label: 'Issuer secret', value: issuer.secret, secret: true },
          { label: 'Learner public key', value: learner.publicKey },
          { label: 'Learner secret', value: learner.secret, secret: true },
          { label: 'Certificate contract', value: CERT_CONTRACT_ID },
        ],
        note: 'Both keys are testnet-only and generated locally in your browser.',
      }
    },
  },
  {
    id: 'step-2',
    title: 'Fund both accounts with Friendbot',
    explain:
      'The issuer needs XLM to pay the small Soroban fee for calling the contract, and the learner needs an existing account on testnet. Friendbot creates both with 10,000 test XLM; rate-limited calls are retried automatically.',
    code: `async function fundWithRetry(publicKey) {
  for (let i = 0; i < 4; i++) {
    const res = await fetch(
      \`https://friendbot.stellar.org?addr=\${publicKey}\`
    )
    if (res.status === 429) { await sleep(3000); continue }
    return res.json()
  }
}

await fundWithRetry(issuer.publicKey())
await fundWithRetry(learner.publicKey())`,
    run: async ({ prev }) => {
      const { issuer, learner } = prev('step-1')
      const r1 = await fundWithFriendbotRetry(issuer.publicKey)
      const r2 = await fundWithFriendbotRetry(learner.publicKey)
      const lines = []
      if (r1.friendbotTx) lines.push({ label: 'Issuer funding tx', value: r1.friendbotTx })
      if (r2.friendbotTx) lines.push({ label: 'Learner funding tx', value: r2.friendbotTx })
      return {
        ok: 'Both accounts are live on testnet with 10,000 XLM each.',
        lines,
      }
    },
  },
  {
    id: 'step-3',
    title: `Issue the ${COURSE} certificate`,
    explain:
      'The issuer signs a transaction that invokes issue(issuer, learner, "stellar_basics") on the completion-cert contract. The contract checks the issuer\u2019s signature with require_auth(), stores the certificate, increments the learner\u2019s count and returns the new certificate id.',
    code: `import { Operation, TransactionBuilder, Address, nativeToScVal, rpc } from '@stellar/stellar-sdk'

const server = new rpc.Server('https://soroban-testnet.stellar.org')
const args = [
  Address.fromString(issuerPublic).toScVal(),      // issuer (must sign)
  Address.fromString(learnerPublic).toScVal(),     // learner
  nativeToScVal('${COURSE}', { type: 'symbol' }),  // course
]

const tx = new TransactionBuilder(account, {
  fee: '100',
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.invokeContractFunction({
    contract: contractId,
    function: 'issue',
    args,
  }))
  .setTimeout(60)
  .build()

const prepared = await server.prepareTransaction(tx) // simulates + adds auth
prepared.sign(issuerKeypair)
const sent = await server.sendTransaction(prepared)`,
    run: async ({ prev }) => {
      const { issuer, learner } = prev('step-1')
      const res = await invokeContract({
        signerSecret: issuer.secret,
        contractId: CERT_CONTRACT_ID,
        method: 'issue',
        args: [addressArg(issuer.publicKey), addressArg(learner.publicKey), symbolArg(COURSE)],
      })
      const total = await readContract({
        sourcePublic: issuer.publicKey,
        contractId: CERT_CONTRACT_ID,
        method: 'total_issued',
      })
      const certificateId = Number(total.value)
      return {
        state: { certificateId },
        ok: `Certificate #${certificateId} issued and stored by the contract in ledger ${res.ledger}.`,
        lines: [
          { label: 'Issue tx', value: res.hash },
          { label: 'Ledger', value: String(res.ledger ?? 'unknown') },
          { label: 'Contract', value: CERT_CONTRACT_ID },
          { label: 'Certificate id', value: String(certificateId) },
        ],
        link: {
          href: sorobanTxExplorerUrl(res.hash),
          label: 'Open the issue transaction on stellar.expert',
        },
        extraLinks: [
          { href: sorobanContractExplorerUrl(CERT_CONTRACT_ID), label: 'Open the contract on stellar.expert' },
        ],
      }
    },
  },
  {
    id: 'step-4',
    title: 'Read the certificate back from the contract',
    explain:
      'Anyone can verify the certificate without an account or a backend: read-only simulateTransaction calls get_certificate(id) and certificate_count(learner). The contract returns the issuer, learner, course and award timestamp. Nothing is signed or submitted for these reads.',
    code: `// 1) get_certificate(id) — read-only simulation, never signs or submits
const certTx = new TransactionBuilder(sourceAccount, {
  fee: '100',
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.invokeContractFunction({
    contract: contractId,
    function: 'get_certificate',
    args: [nativeToScVal(certificateId, { type: 'u64' })],
  }))
  .setTimeout(30)
  .build()
const certSim = await server.simulateTransaction(certTx)
const cert = scValToNative(certSim.result.retval)
// { id, issuer, learner, course, awarded_at }

// 2) certificate_count(learner) — how many certificates this learner holds
const countTx = new TransactionBuilder(sourceAccount, {
  fee: '100',
  networkPassphrase: Networks.TESTNET,
})
  .addOperation(Operation.invokeContractFunction({
    contract: contractId,
    function: 'certificate_count',
    args: [Address.fromString(learnerPublic).toScVal()],
  }))
  .setTimeout(30)
  .build()
const countSim = await server.simulateTransaction(countTx)
const count = scValToNative(countSim.result.retval)`,
    run: async ({ prev }) => {
      const { issuer, learner } = prev('step-1')
      const { certificateId } = prev('step-3')
      const certRes = await readContract({
        sourcePublic: learner.publicKey,
        contractId: CERT_CONTRACT_ID,
        method: 'get_certificate',
        args: [u64Arg(certificateId)],
      })
      const countRes = await readContract({
        sourcePublic: learner.publicKey,
        contractId: CERT_CONTRACT_ID,
        method: 'certificate_count',
        args: [addressArg(learner.publicKey)],
      })
      const cert = plain(certRes.value)
      const count = Number(countRes.value)
      if (!cert || cert.issuer !== issuer.publicKey || cert.learner !== learner.publicKey) {
        throw new Error('The contract returned a certificate that does not match this run.')
      }
      return {
        ok: `The contract confirms certificate #${cert.id}: "${cert.course}" for the learner, issued by the issuer.`,
        lines: [
          { label: 'certificate id', value: String(cert.id) },
          { label: 'issuer', value: String(cert.issuer) },
          { label: 'learner', value: String(cert.learner) },
          { label: 'course', value: String(cert.course) },
          { label: 'awarded_at (unix)', value: String(cert.awarded_at) },
          { label: 'certificate_count(learner)', value: String(count) },
          { label: 'Contract', value: CERT_CONTRACT_ID },
        ],
        note: `Read-only simulation at ledger ${certRes.latestLedger ?? countRes.latestLedger ?? 'latest'} — nothing was signed or submitted for these reads.`,
        link: {
          href: sorobanContractExplorerUrl(CERT_CONTRACT_ID),
          label: 'Open the certificate contract on stellar.expert',
        },
      }
    },
  },
]

export const lesson5 = { ...lesson, steps }
