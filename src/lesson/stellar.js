// All Stellar SDK + network access for the lesson lives here, so the UI stays
// clean and every network result shown on screen is real.
// Verified against @stellar/stellar-sdk 13.3.0:
//   - submit via server.submitTransaction(tx)  (v13 has no sendTransaction)
//   - single-tx lookup: server.transactions().includeFailed(true).transaction(hash).call()

import {
  Keypair,
  Horizon,
  Operation,
  Asset,
  Memo,
  Networks,
  TransactionBuilder,
} from '@stellar/stellar-sdk'

const HORIZON_URL = 'https://horizon-testnet.stellar.org'
const FRIENDBOT_URL = 'https://friendbot.stellar.org'
export const EXPLORER_TX_URL = 'https://testnet.steexp.com/tx/'

const server = new Horizon.Server(HORIZON_URL)

// ---------- Step 1: generate a keypair (client-side, no network) ----------
export function createKeypair() {
  const pair = Keypair.random()
  return { publicKey: pair.publicKey(), secret: pair.secret() }
}

// ---------- Step 2: fund an account on testnet with Friendbot ----------
// Resolves { funded: true, friendbotTx, alreadyFunded } or throws Error.
// Rate-limit errors carry err.kind === 'rate-limit' so the UI can show its
// friendly message + Retry button.
export async function fundWithFriendbot(publicKey) {
  let res
  try {
    res = await fetch(`${FRIENDBOT_URL}?addr=${publicKey}`)
  } catch {
    throw new Error('Could not reach Friendbot — check your internet connection and try again.')
  }

  if (res.status === 429) {
    const err = new Error(
      'Friendbot rate limit hit (HTTP 429) — the testnet faucet limits requests per IP. Wait a few seconds, then press Retry.',
    )
    err.kind = 'rate-limit'
    throw err
  }

  const text = await res.text().catch(() => '')
  // Funding an account that already exists is not a failure — Friendbot says so.
  if (!res.ok && /account_already_exists|already funded/i.test(text)) {
    return { funded: true, friendbotTx: null, alreadyFunded: true }
  }
  if (!res.ok) {
    throw new Error(`Friendbot funding failed (HTTP ${res.status}). ${text.slice(0, 160)}`)
  }

  let body = {}
  try {
    body = JSON.parse(text)
  } catch {
    // Funding still succeeded if HTTP 200; only the tx hash is missing.
  }
  return { funded: true, friendbotTx: body.hash ?? null, alreadyFunded: false }
}

// ---------- Step 3: pay real XLM from one account to another ----------
// Optional text memo (max 28 bytes) rides along in the transaction envelope.
// Returns { hash, explorerUrl, ledger, successful }; throws readable errors.
export async function sendPayment(fromSecret, toPublic, amount = '10', memo = '') {
  const from = Keypair.fromSecret(fromSecret)
  let source
  try {
    source = await server.loadAccount(from.publicKey())
  } catch (e) {
    if (e?.status === 404) {
      throw new Error('Sender account not found on testnet — fund it with Friendbot first (step 2).')
    }
    throw humanize(e)
  }

  const fee = await server.fetchBaseFee().catch(() => 100)
  const builder = new TransactionBuilder(source, {
    fee,
    networkPassphrase: Networks.TESTNET,
  }).addOperation(
    Operation.payment({
      destination: toPublic,
      asset: Asset.native(),
      amount: String(amount),
    }),
  )
  if (memo) builder.addMemo(Memo.text(memo))
  const tx = builder.setTimeout(30).build()
  tx.sign(from)

  try {
    const submitted = await server.submitTransaction(tx)
    const hash = submitted.hash
    return {
      hash,
      explorerUrl: `${EXPLORER_TX_URL}${hash}`,
      ledger: submitted.ledger ?? null,
      successful: submitted.successful !== false,
    }
  } catch (e) {
    throw humanize(e)
  }
}

// ---------- Step 4 helper: confirm the transaction on Horizon ----------
// Horizon's /transactions/<hash> endpoint is CORS-enabled and returns the
// authoritative record: successful, ledger, operation_types, memo. A 404 means
// the network has not seen the hash (so this never fakes "reachable").
export async function verifyTransactionOnHorizon(hash) {
  let res
  try {
    res = await fetch(`${HORIZON_URL}/transactions/${hash}`)
  } catch {
    throw new Error('Could not reach Horizon — check your internet connection and try again.')
  }
  if (res.status === 404) {
    throw new Error(
      'Horizon has not seen this transaction yet — wait a second and press Run again.',
    )
  }
  if (!res.ok) throw new Error(`Horizon transaction lookup failed (HTTP ${res.status}).`)
  const body = await res.json()
  return {
    hash: body.hash ?? hash,
    successful: body.successful === true,
    ledger: body.ledger ?? null,
    memo: body.memo ?? '',
    memoType: body.memo_type ?? 'none',
    operationTypes: Array.isArray(body.operation_types) ? body.operation_types : [],
    createdAt: body.created_at ?? null,
  }
}

// Friendbot allows a handful of requests per IP per minute, so funding two
// accounts in one lesson can hit HTTP 429 on the second call, and a transient
// network error can drop the very first request. This helper retries
// rate-limited and unreachable calls (each account independently, so an
// account that was already funded is never lost) and gives up after `attempts`.
export function isRetryableFriendbotError(e) {
  return e?.kind === 'rate-limit' || /Could not reach Friendbot/.test(e?.message ?? '')
}

export async function fundWithFriendbotRetry(publicKey, { attempts = 4, delayMs = 3000 } = {}) {
  let lastErr
  for (let i = 0; i < attempts; i++) {
    try {
      return await fundWithFriendbot(publicKey)
    } catch (e) {
      lastErr = e
      if (!isRetryableFriendbotError(e) || i === attempts - 1) throw e
      await new Promise((resolve) => setTimeout(resolve, delayMs))
    }
  }
  throw lastErr
}

export function explorerTxUrl(hash) {
  return `${EXPLORER_TX_URL}${hash}`
}

export function explorerAccountUrl(publicKey) {
  return `https://testnet.steexp.com/account/${publicKey}`
}

// Lesson 3 helper: read a settled transaction's memo back from Horizon.
// Returns { hash, memo, memoType, ledger, createdAt, successful }.
export async function fetchTransactionMemo(hash) {
  try {
    const record = await server.transactions().transaction(hash).call()
    return {
      hash: record.hash,
      memo: record.memo ?? '',
      memoType: record.memo_type ?? 'none',
      // On the SDK's TransactionRecord, `ledger` is a fetch method; the
      // ledger sequence number itself is exposed as `ledger_attr`.
      ledger: record.ledger_attr ?? null,
      createdAt: record.created_at ?? null,
      successful: record.successful !== false,
    }
  } catch (e) {
    if (e?.status === 404) {
      throw new Error('Transaction not found on testnet yet — wait a second and press Run again.')
    }
    throw humanize(e)
  }
}

// ---------- Lesson 2: issue a custom asset on testnet ----------

// Build + sign + submit a transaction from one account. Shared by the
// trustline and issuance calls below so both report the same real failures.
async function submitFrom(sourceKeypair, addOperations, notFundedMessage) {
  let source
  try {
    source = await server.loadAccount(sourceKeypair.publicKey())
  } catch (e) {
    if (e?.status === 404) throw new Error(notFundedMessage)
    throw humanize(e)
  }
  const fee = await server.fetchBaseFee().catch(() => 100)
  const tx = new TransactionBuilder(source, {
    fee,
    networkPassphrase: Networks.TESTNET,
  })
  addOperations(tx)
  const built = tx.setTimeout(30).build()
  built.sign(sourceKeypair)
  try {
    const submitted = await server.submitTransaction(built)
    return { hash: submitted.hash, ledger: submitted.ledger ?? null }
  } catch (e) {
    throw humanize(e)
  }
}

// Step 3 of Lesson 2: the distributor opts in to the asset with a trustline.
// Returns { hash, ledger, asset: 'CODE:ISSUER' }.
export async function createTrustline(distributorSecret, assetCode, issuerPublic) {
  const distributor = Keypair.fromSecret(distributorSecret)
  const asset = new Asset(assetCode, issuerPublic)
  const res = await submitFrom(
    distributor,
    (tx) => tx.addOperation(Operation.changeTrust({ asset })),
    'Distribution account not found on testnet — fund it with Friendbot first (step 2).',
  )
  return { ...res, asset: `${assetCode}:${issuerPublic}` }
}

// Step 4 of Lesson 2: the issuer pays units of its own asset to the
// distributor. On Stellar, issuing an asset IS a payment from the issuer.
// Returns { hash, ledger, code, amount }.
export async function issueAsset(issuerSecret, distributorPublic, assetCode, amount = '1000') {
  const issuer = Keypair.fromSecret(issuerSecret)
  const asset = new Asset(assetCode, issuer.publicKey())
  const res = await submitFrom(
    issuer,
    (tx) =>
      tx.addOperation(
        Operation.payment({
          destination: distributorPublic,
          asset,
          amount: String(amount),
        }),
      ),
    'Issuer account not found on testnet — fund it with Friendbot first (step 2).',
  )
  return { ...res, code: assetCode, amount: String(amount) }
}

// Step 5 of Lesson 2: read the asset balance straight from Horizon.
// Returns { balance, limit, code, issuer } or throws a readable error.
export async function fetchAssetBalance(accountPublic, assetCode, issuerPublic) {
  let account
  try {
    account = await server.loadAccount(accountPublic)
  } catch (e) {
    if (e?.status === 404) {
      throw new Error('Account not found on testnet yet — run step 2 first.')
    }
    throw humanize(e)
  }
  const bal = account.balances.find(
    (b) =>
      b.asset_type !== 'native' &&
      b.asset_code === assetCode &&
      b.asset_issuer === issuerPublic,
  )
  if (!bal) {
    throw new Error(
      `No ${assetCode} balance on this account yet — complete the trustline (step 3) and issuance (step 4) first.`,
    )
  }
  return {
    balance: bal.balance,
    limit: bal.limit,
    code: bal.asset_code,
    issuer: bal.asset_issuer,
  }
}

// Turn Horizon's structured errors into one honest, readable sentence.
function humanize(e) {
  const codes = e?.response?.data?.extras?.result_codes
  if (codes) {
    const code = codes.operations?.[0] ?? codes.transaction ?? 'unknown'
    return new Error(`Stellar rejected the transaction (result code: ${code}). This is the real error from Horizon.`)
  }
  if (e?.status === 404) {
    return new Error('Not found on testnet — was the account funded first?')
  }
  return new Error(`Network error: ${e?.message ?? String(e)}`)
}
