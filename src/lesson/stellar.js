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
// Returns { hash, explorerUrl, ledger, successful }; throws readable errors.
export async function sendPayment(fromSecret, toPublic, amount = '10') {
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
  const tx = new TransactionBuilder(source, {
    fee,
    networkPassphrase: Networks.TESTNET,
  })
    .addOperation(
      Operation.payment({
        destination: toPublic,
        asset: Asset.native(),
        amount: String(amount),
      }),
    )
    .setTimeout(30)
    .build()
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

// ---------- Step 4 helper: check the explorer page actually responds ----------
export async function checkExplorerUrl(url) {
  try {
    const res = await fetch(url, { mode: 'no-cors' })
    // no-cors returns an opaque response with status 0; treat "no throw" as reachable
    return res.status === 0 ? 'reachable (opaque response)' : `HTTP ${res.status}`
  } catch {
    return 'could not check from the browser (CORS) — open the link directly'
  }
}

export function explorerTxUrl(hash) {
  return `${EXPLORER_TX_URL}${hash}`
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
