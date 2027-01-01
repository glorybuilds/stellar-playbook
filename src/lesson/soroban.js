// Soroban smart-contract helpers used by the "Soroban in one step" panel and
// by scripts/soroban-sac-smoke.mjs (same functions, so the browser and the
// evidence script exercise identical code paths).
//
// Verified against @stellar/stellar-sdk 13.3.0:
//   - rpc.Server('https://soroban-testnet.stellar.org')
//   - Operation.createStellarAssetContract({ asset }) deploys a Stellar Asset
//     Contract (SAC) for a classic asset, no WASM upload needed.
//   - Operation.invokeContractFunction({ contract, function, args })
//   - server.prepareTransaction(tx) simulates, adds footprint + auth + fee
//   - server.sendTransaction(tx) then getTransaction(hash) polling
//   - read-only calls: build tx, server.simulateTransaction(tx), read result

import {
  Address,
  Asset,
  Keypair,
  Networks,
  Operation,
  StrKey,
  TransactionBuilder,
  hash as sha256,
  nativeToScVal,
  rpc,
  scValToNative,
  xdr,
} from '@stellar/stellar-sdk'

export const SOROBAN_RPC_URL = 'https://soroban-testnet.stellar.org'
export const SOROBAN_CONTRACT_EXPLORER = 'https://stellar.expert/explorer/testnet/contract/'
export const SOROBAN_TX_EXPLORER = 'https://stellar.expert/explorer/testnet/tx/'
const NETWORK_PASSPHRASE = Networks.TESTNET

let defaultServer = null

export function sorobanServer() {
  if (!defaultServer) defaultServer = new rpc.Server(SOROBAN_RPC_URL)
  return defaultServer
}

// Deterministic contract id for a classic asset's Stellar Asset Contract.
export function sacContractId(assetCode, issuerPublic) {
  return new Asset(assetCode, issuerPublic).contractId(NETWORK_PASSPHRASE)
}

// Pure helper so the success rule is unit-testable without a network.
export function isSorobanSuccess(status) {
  return String(status) === 'SUCCESS'
}

export function sorobanTxExplorerUrl(hash) {
  return `${SOROBAN_TX_EXPLORER}${hash}`
}

export function sorobanContractExplorerUrl(contractId) {
  return `${SOROBAN_CONTRACT_EXPLORER}${contractId}`
}

// Stellar assets have 7 decimals; SAC balances are raw i128 base units.
export function formatSacAmount(raw, decimals = 7) {
  const s = String(raw)
  if (!/^-?\d+$/.test(s)) return s
  const negative = s.startsWith('-')
  const digits = negative ? s.slice(1) : s
  const d = Math.max(0, Number(decimals) || 0)
  if (d === 0) return (negative ? '-' : '') + digits
  const padded = digits.padStart(d + 1, '0')
  const whole = padded.slice(0, padded.length - d)
  const frac = padded.slice(-d)
  return `${negative ? '-' : ''}${whole}.${frac}`
}

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

// Raw JSON-RPC getTransaction. The SDK's parsed getTransaction throws
// "Bad union switch" on some host-function result metas in 13.3.0; the raw
// JSON-RPC response carries the status and ledger we need without XDR parsing.
export async function rpcGetTransaction(hash, rpcUrl = SOROBAN_RPC_URL) {
  const res = await fetch(rpcUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      jsonrpc: '2.0',
      id: 1,
      method: 'getTransaction',
      params: { hash },
    }),
  })
  if (!res.ok) throw new Error(`Soroban RPC HTTP ${res.status}`)
  const body = await res.json()
  if (body.error) throw new Error(body.error.message ?? 'Soroban RPC error')
  return body.result ?? {}
}

async function pollTransaction(hash, { attempts = 40, delayMs = 1200 } = {}) {
  let last = null
  for (let i = 0; i < attempts; i++) {
    try {
      last = await rpcGetTransaction(hash)
      if (isSorobanSuccess(last?.status)) return last
      if (String(last?.status) === 'FAILED') {
        throw new Error(`Soroban transaction ${hash} failed on testnet (status FAILED).`)
      }
    } catch (e) {
      if (/status FAILED/.test(e?.message ?? '')) throw e
      // transient RPC error — keep polling
    }
    await sleep(delayMs)
  }
  throw new Error(
    `Soroban transaction ${hash} was not confirmed after ${attempts} polls — check the explorer.`,
  )
}

function describeSendError(sent) {
  const parts = [`Soroban RPC rejected the transaction (${sent?.status ?? 'ERROR'})`]
  const result = sent?.errorResult
  if (result && typeof result.result === 'function') {
    try {
      const code = result.result().switch()?.name
      if (code) parts.push(`result: ${code}`)
    } catch {
      // ignore decoding issues
    }
  }
  const diag = sent?.diagnosticEvents?.[0]
  if (diag) {
    try {
      const event = diag.event ? diag.event() : null
      const body = event?.body?.v0?.()?.data
      if (body) parts.push(`diagnostic: ${JSON.stringify(scValToNative(body)).slice(0, 180)}`)
    } catch {
      // ignore decoding issues
    }
  }
  return new Error(parts.join(' — '))
}

// Build → prepare (simulate + assemble auth/footprint/fee) → sign → send → poll.
async function submitInvoke(server, signer, buildOperation) {
  let account
  try {
    account = await server.getAccount(signer.publicKey())
  } catch (e) {
    throw new Error(
      `Source account not found on Soroban RPC (${e?.message ?? e}). Fund it on testnet first.`,
    )
  }
  const tx = new TransactionBuilder(account, {
    fee: '100',
    networkPassphrase: NETWORK_PASSPHRASE,
  })
    .addOperation(buildOperation())
    .setTimeout(60)
    .build()

  let prepared
  try {
    prepared = await server.prepareTransaction(tx)
  } catch (e) {
    throw new Error(`Soroban simulation failed: ${e?.message ?? String(e)}`)
  }
  prepared.sign(signer)

  let sent
  try {
    sent = await server.sendTransaction(prepared)
  } catch (e) {
    throw new Error(`Could not submit to Soroban RPC: ${e?.message ?? String(e)}`)
  }
  if (sent.status === 'ERROR') throw describeSendError(sent)
  if (sent.status === 'TRY_AGAIN_LATER') {
    throw new Error('Soroban RPC is busy (TRY_AGAIN_LATER) — press Run again in a moment.')
  }

  const final = await pollTransaction(sent.hash)
  return {
    hash: sent.hash,
    ledger: final.ledger ?? null,
    status: String(final.status),
    explorerUrl: sorobanTxExplorerUrl(sent.hash),
  }
}

// Deploy the Stellar Asset Contract for ASSET_CODE:issuer. Signed by the issuer.
export async function deploySac({ issuerSecret, assetCode, server = sorobanServer() }) {
  const issuer = Keypair.fromSecret(issuerSecret)
  const asset = new Asset(assetCode, issuer.publicKey())
  const res = await submitInvoke(server, issuer, () =>
    Operation.createStellarAssetContract({ asset }),
  )
  return { ...res, contractId: asset.contractId(NETWORK_PASSPHRASE), asset: `${assetCode}:${issuer.publicKey()}` }
}

// Invoke SAC mint(to, amount) from the issuer (the SAC admin).
export async function mintSac({
  issuerSecret,
  contractId,
  recipientPublic,
  amount = '1000',
  server = sorobanServer(),
}) {
  const issuer = Keypair.fromSecret(issuerSecret)
  const args = [
    Address.fromString(recipientPublic).toScVal(),
    nativeToScVal(BigInt(amount), { type: 'i128' }),
  ]
  const res = await submitInvoke(server, issuer, () =>
    Operation.invokeContractFunction({ contract: contractId, function: 'mint', args }),
  )
  return { ...res, contractId, to: recipientPublic, amount: String(amount) }
}

// Generic signed contract call, used by Lesson 5 (Completion Certificate).
export async function invokeContract({
  signerSecret,
  contractId,
  method,
  args = [],
  server = sorobanServer(),
}) {
  const signer = Keypair.fromSecret(signerSecret)
  const res = await submitInvoke(server, signer, () =>
    Operation.invokeContractFunction({ contract: contractId, function: method, args }),
  )
  return { ...res, contractId, method }
}

// Deterministic contract id for a custom WASM contract deployed with
// Operation.createCustomContract by `deployerPublic` with `salt` (32 bytes):
// sha256(networkId || HashIdPreimage::ContractId(Address(deployer), salt)).
export function customContractId(
  deployerPublic,
  salt = new Uint8Array(32),
  networkPassphrase = NETWORK_PASSPHRASE,
) {
  const networkId = sha256(new TextEncoder().encode(networkPassphrase))
  const preimage = xdr.HashIdPreimage.envelopeTypeContractId(
    new xdr.HashIdPreimageContractId({
      networkId,
      contractIdPreimage: xdr.ContractIdPreimage.contractIdPreimageFromAddress(
        new xdr.ContractIdPreimageFromAddress({
          address: Address.fromString(deployerPublic).toScAddress(),
          salt: Uint8Array.from(salt),
        }),
      ),
    }),
  )
  return StrKey.encodeContract(sha256(preimage.toXDR()))
}

// Upload WASM + deploy a custom contract in two signed transactions.
// Node-oriented (expects a Buffer wasm); used by scripts/soroban-commons-proof.mjs
// and verified against the same createCustomContract operation.
export async function deployCustomContract({
  sourceSecret,
  wasm,
  salt = new Uint8Array(32),
  constructorArgs = [],
  server = sorobanServer(),
}) {
  const source = Keypair.fromSecret(sourceSecret)
  const wasmHash = sha256(wasm)
  const upload = await submitInvoke(server, source, () =>
    Operation.uploadContractWasm({ wasm }),
  )
  const deploy = await submitInvoke(server, source, () =>
    Operation.createCustomContract({
      address: Address.fromString(source.publicKey()),
      wasmHash,
      salt: Uint8Array.from(salt),
      constructorArgs,
    }),
  )
  const contractId = customContractId(source.publicKey(), salt)
  return {
    contractId,
    wasmHash: wasmHash.toString('hex'),
    uploadHash: upload.hash,
    uploadLedger: upload.ledger,
    deployHash: deploy.hash,
    deployLedger: deploy.ledger,
  }
}

// Read-only contract call: simulate only, never signs or submits anything.
export async function readContract({
  sourcePublic,
  contractId,
  method,
  args = [],
  server = sorobanServer(),
}) {
  const account = await server.getAccount(sourcePublic)
  const tx = new TransactionBuilder(account, {
    fee: '100',
    networkPassphrase: NETWORK_PASSPHRASE,
  })
    .addOperation(Operation.invokeContractFunction({ contract: contractId, function: method, args }))
    .setTimeout(30)
    .build()
  const sim = await server.simulateTransaction(tx)
  if (!sim?.result) {
    throw new Error(`Read-only call ${method}() returned no result: ${sim?.error ?? 'unknown error'}`)
  }
  return { value: scValToNative(sim.result.retval), latestLedger: sim.latestLedger ?? null }
}

export async function readSacInfo({ sourcePublic, contractId, server = sorobanServer() }) {
  const [name, symbol, decimals] = await Promise.all([
    readContract({ sourcePublic, contractId, method: 'name', server }),
    readContract({ sourcePublic, contractId, method: 'symbol', server }),
    readContract({ sourcePublic, contractId, method: 'decimals', server }),
  ])
  return {
    name: String(name.value),
    symbol: String(symbol.value),
    decimals: Number(decimals.value),
    latestLedger: decimals.latestLedger ?? name.latestLedger ?? null,
  }
}

export async function readSacBalance({
  sourcePublic,
  contractId,
  holderPublic,
  server = sorobanServer(),
}) {
  const res = await readContract({
    sourcePublic,
    contractId,
    method: 'balance',
    args: [Address.fromString(holderPublic).toScVal()],
    server,
  })
  return { balance: String(res.value), latestLedger: res.latestLedger }
}
