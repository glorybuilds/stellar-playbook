// Handles (demo) — the Phase 1 client-side "Verified Handles" demo (see ./registry.js for the
// honest scope: not on-chain, not server-backed). Four modes: register a
// handle, resolve handle → address (SEP-2 semantics), reverse-verify
// address → handle (the anti-spoof core), and a one-time payment tag.
import React, { useEffect, useState } from 'react'
import { nativeToScVal } from '@stellar/stellar-sdk'
import './handles.css'
import { copyText } from '../utils/clipboard.js'
import { readContract, sorobanContractExplorerUrl, sorobanTxExplorerUrl } from '../lesson/soroban.js'
import { COMMONS_PROOF } from '../pages/evidence.js'
import {
  DOMAIN,
  generateOneTimeTag,
  getAllEntries,
  register,
  resolveHandle,
  reverseLookup,
} from './registry.js'

const MODES = [
  { id: 'register', label: '1 · Register' },
  { id: 'resolve', label: '2 · Resolve' },
  { id: 'verify', label: '3 · Reverse verify' },
  { id: 'tag', label: '4 · One-time tag' },
]

function CopyLine({ label, value }) {
  const [copyState, setCopyState] = useState('idle') // idle | copied | failed

  useEffect(() => {
    if (copyState === 'idle') return undefined
    const t = window.setTimeout(() => setCopyState('idle'), 1600)
    return () => window.clearTimeout(t)
  }, [copyState])

  const copy = async () => {
    const ok = await copyText(value)
    setCopyState(ok ? 'copied' : 'failed')
  }

  return (
    <div className="copyline">
      {label ? <span className="pill">{label}</span> : null}
      <code>{value}</code>
      <button className="btn hd-copy" type="button" onClick={copy}>
        {copyState === 'copied' ? 'Copied!' : copyState === 'failed' ? 'Copy failed' : 'Copy'}
      </button>
      <span className="sr-only" aria-live="polite">
        {copyState === 'copied' ? 'Copied to clipboard' : copyState === 'failed' ? 'Copy failed' : ''}
      </span>
    </div>
  )
}

function RegisterMode({ onRegistered }) {
  const [username, setUsername] = useState('')
  const [accountId, setAccountId] = useState('')
  const [error, setError] = useState('')
  const [success, setSuccess] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    setError('')
    setSuccess(null)
    const res = register(username, accountId)
    if (!res.ok) {
      setError(res.error)
      return
    }
    setSuccess(res.entry)
    setUsername('')
    setAccountId('')
    onRegistered(res.entry)
  }

  return (
    <form className="hd-form" onSubmit={submit}>
      <p className="muted">
        Claim a username and bind it to your Stellar account ID. Saved in this browser only
        (demo registry) — one handle per address, so reverse lookup stays unambiguous. Phase 1
        checks no wallet signature: a registration is a self-declared binding, not proof of
        ownership.
      </p>
      <label>
        Username
        <input
          className="hd-input"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          placeholder="e.g. satoshi2"
          autoComplete="off"
        />
      </label>
      <label>
        Stellar account ID (56 characters, starts with G)
        <input
          className="hd-input"
          value={accountId}
          onChange={(e) => setAccountId(e.target.value)}
          placeholder="G…"
          autoComplete="off"
          spellCheck="false"
        />
      </label>
      <div>
        <button className="btn btn-primary" type="submit">
          Register handle
        </button>
      </div>
      {error ? <p className="bad hd-err">{error}</p> : null}
      {success ? (
        <div className="hd-okbox">
          <p>
            <span className="ok">Registered.</span> Your SEP-2-style address:
          </p>
          <CopyLine label="your address" value={`${success.handle}*${DOMAIN}`} />
          <CopyLine label="account_id" value={success.accountId} />
          <p className="muted">
            Stored in this browser&apos;s localStorage — not on-chain, not server-backed.
            Phase 2: a real federation server publishes this exact mapping.
          </p>
        </div>
      ) : null}
    </form>
  )
}

function ResolveMode() {
  const [query, setQuery] = useState('')
  const [result, setResult] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    setResult(resolveHandle(query))
  }

  return (
    <form className="hd-form" onSubmit={submit}>
      <p className="muted">
        Pay a username instead of a raw G… address. A bare username or the full form
        {' '}<code>stella*{DOMAIN}</code> both work.
      </p>
      <label>
        Handle
        <input
          className="hd-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`stella or stella*${DOMAIN}`}
          autoComplete="off"
          spellCheck="false"
        />
      </label>
      <div>
        <button className="btn btn-primary" type="submit">
          Resolve
        </button>
      </div>
      {result && result.ok ? (
        <div className="hd-okbox">
          <p>
            <span className="ok">
              {result.entry.stellarAddress}
            </span>{' '}
            resolves to:
          </p>
          <CopyLine label="account_id" value={result.entry.account_id} />
          <CopyLine label="memo" value="none" />
          <p className="muted">How a real wallet resolves this (SEP-2):</p>
          <ol className="hd-steps">
            <li>
              Wallet reads <code>https://{DOMAIN}/.well-known/stellar.toml</code> — the
              domain&apos;s public Stellar info file. (In this demo the lookup is simulated in
              your browser; Phase 2 serves the real file.)
            </li>
            <li>
              stellar.toml declares <code>FEDERATION_SERVER=&quot;https://{DOMAIN}/federation&quot;</code>.
            </li>
            <li>
              Wallet queries it: <code>GET ?type=name&amp;q={result.entry.stellarAddress}</code>.
            </li>
            <li>
              Server answers <code>{'{ "account_id": "G…", "memo_type": "none" }'}</code> and the
              wallet pays that account, attaching the memo when one is present.
            </li>
          </ol>
        </div>
      ) : null}
      {result && !result.ok ? <p className="bad hd-err">{result.error}</p> : null}
    </form>
  )
}

function VerifyMode() {
  const [address, setAddress] = useState('')
  const [result, setResult] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    setResult(reverseLookup(address))
  }

  return (
    <form className="hd-form" onSubmit={submit}>
      <p className="muted">
        The anti-spoof check: paste <em>any</em> G… address before you send. No handle found =
        treat it as anonymous. Try a demo address from the list below, then paste a random one and
        watch the warning. This checks this browser&apos;s demo registry only.
      </p>
      <label>
        Stellar account ID
        <input
          className="hd-input"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="G…"
          autoComplete="off"
          spellCheck="false"
        />
      </label>
      <div>
        <button className="btn btn-primary" type="submit">
          Verify address
        </button>
      </div>
      {result && result.found ? (
        <div className="hd-okbox">
          <p>
            <span className="hd-badge hd-badge-ok">✓ Has a handle (demo)</span>
          </p>
          <p>
            This address is registered to <strong>{result.stellarAddress}</strong> in this
            browser&apos;s demo registry.
          </p>
          <CopyLine label="handle" value={result.stellarAddress} />
          <p className="muted">
            The mapping is self-declared in this browser — no wallet signature was checked, so
            ownership is not proven yet. Phase 2: wallet sign-in plus a live federation server turn
            this into a real verification.
          </p>
        </div>
      ) : null}
      {result && !result.found && result.reason === 'malformed' ? (
        <p className="bad hd-err">{result.error}</p>
      ) : null}
      {result && !result.found && result.reason === 'unknown' ? (
        <div className="hd-warnbox">
          <p className="bad">
            <strong>
              ⚠ No handle found — treat this address as anonymous and verify with the receiver
              before sending.
            </strong>
          </p>
          <p className="muted">
            Checked against this demo registry only. Phase 2: wallets run this same check against a
            live federation server, so the warning works for real addresses everywhere.
          </p>
        </div>
      ) : null}
    </form>
  )
}

function TagMode({ presetHandle }) {
  const [handle, setHandle] = useState(presetHandle || '')
  const [result, setResult] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    if (presetHandle) setHandle(presetHandle)
  }, [presetHandle])

  const submit = (e) => {
    e.preventDefault()
    setError('')
    setResult(null)
    const res = generateOneTimeTag(handle)
    if (!res.ok) {
      setError(res.error)
      return
    }
    setResult(res)
  }

  return (
    <form className="hd-form" onSubmit={submit}>
      <p className="muted">
        For payments to a handle that many people share (exchanges, shared accounts). Works with a
        seeded demo handle (<code>stella</code>, <code>orbitaldev</code>) or one you registered.
      </p>
      <label>
        Handle
        <input
          className="hd-input"
          value={handle}
          onChange={(e) => setHandle(e.target.value)}
          placeholder="stella"
          autoComplete="off"
          spellCheck="false"
        />
      </label>
      <div>
        <button className="btn btn-primary" type="submit">
          Generate one-time tag
        </button>
      </div>
      {error ? <p className="bad hd-err">{error}</p> : null}
      {result ? (
        <div className="hd-okbox">
          <CopyLine label="one-time tag" value={result.tag} />
          <CopyLine label="memo (attach to the payment)" value={result.memo} />
          <p className="muted">
            On a real federation server (Phase 2), resolving this tag returns {result.handle}&apos;s
            account ID plus this memo exactly once, then the tag expires. Each payment gets a fresh,
            unguessable identifier — the same per-payment memo scheme exchanges already use.
          </p>
        </div>
      ) : null}
    </form>
  )
}

// Read-only window into the custom on-chain Handle Registry contract
// (contracts/handle-registry). Resolving only simulates a call — no wallet or
// signature is needed and nothing is submitted. Registering on-chain requires
// the owner's signature (a wallet, Phase 2), so writes stay in the localStorage
// demo below.
function OnChainRegistry() {
  const registry = COMMONS_PROOF?.handleRegistry
  const [handle, setHandle] = useState('orbitdev')
  const [result, setResult] = useState(null)
  const [busy, setBusy] = useState(false)
  if (!registry) return null

  const submit = async (e) => {
    e.preventDefault()
    const h = handle.trim().toLowerCase()
    if (!/^[a-z0-9_]{2,32}$/.test(h)) {
      setResult({
        error: 'Handles are 2–32 characters: lowercase letters, digits or underscore (Soroban Symbol rules).',
      })
      return
    }
    setBusy(true)
    setResult(null)
    try {
      const res = await readContract({
        sourcePublic: COMMONS_PROOF.participants.handleOwner,
        contractId: registry.contractId,
        method: 'resolve',
        args: [nativeToScVal(h, { type: 'symbol' })],
      })
      setResult({
        handle: h,
        address: res.value ? String(res.value) : null,
        ledger: res.latestLedger ?? null,
      })
    } catch (err) {
      setResult({ error: err?.message ?? String(err) })
    } finally {
      setBusy(false)
    }
  }

  return (
    <div className="card onchain-registry">
      <h3>On-chain registry — live on Stellar testnet</h3>
      <p className="muted">
        The same idea as a real Rust smart contract:{' '}
        <code>contracts/handle-registry</code> stores one handle per Stellar address and checks
        the owner&apos;s signature when a handle is registered. This box does a{' '}
        <strong>read-only resolve</strong> by simulating a contract call — no wallet, no
        signature, nothing submitted. Writing on-chain needs a wallet to sign (Phase 2), so the
        four modes below stay in this browser&apos;s demo registry.
      </p>
      <form className="hd-form" onSubmit={submit}>
        <label>
          Resolve a handle on-chain
          <input
            className="hd-input"
            value={handle}
            onChange={(e) => setHandle(e.target.value)}
            placeholder="orbitdev"
            autoComplete="off"
            spellCheck="false"
          />
        </label>
        <div>
          <button className="btn btn-primary" type="submit" disabled={busy}>
            {busy ? 'Reading contract…' : 'Resolve on-chain'}
          </button>
        </div>
      </form>
      {result?.error ? <p className="bad hd-err">{result.error}</p> : null}
      {result && !result.error ? (
        <div className="hd-okbox">
          {result.address ? (
            <>
              <p className="ok">
                On-chain resolve: <code>{result.handle}</code> → <code>{result.address}</code>
              </p>
              <p className="muted">
                Read by simulating <code>resolve(&quot;{result.handle}&quot;)</code> at ledger{' '}
                {result.ledger ?? 'latest'} — nothing was signed or submitted.
              </p>
            </>
          ) : (
            <p className="muted">
              No on-chain handle <code>{result.handle}</code> is registered.{' '}
              <code>orbitdev</code> and <code>constella</code> are registered in the testnet
              proof run — try one of those.
            </p>
          )}
        </div>
      ) : null}
      <p className="muted onchain-links">
        Contract <code>{registry.contractId}</code> ·{' '}
        <a href={sorobanContractExplorerUrl(registry.contractId)} target="_blank" rel="noreferrer">
          stellar.expert
        </a>{' '}
        · proof register tx{' '}
        <a href={sorobanTxExplorerUrl(registry.registerTx.hash)} target="_blank" rel="noreferrer">
          {registry.registerTx.hash.slice(0, 10)}…
        </a>{' '}
        (ledger {registry.registerTx.ledger}) · the registry is a read-only contract view; writing
        on-chain needs a wallet signature.
      </p>
    </div>
  )
}

export default function HandleDemo() {
  const [mode, setMode] = useState('register')
  const [entries, setEntries] = useState([])
  const [lastRegistered, setLastRegistered] = useState('')

  const refresh = () => setEntries(getAllEntries())

  useEffect(() => {
    refresh()
  }, [])

  const onRegistered = (entry) => {
    refresh()
    setLastRegistered(entry.handle)
  }

  return (
    <section className="hd">
      <div className="hd-head">
        <h1>Handles (demo)</h1>
        <span className="pill">Verified Handles — Phase 1 client-side demo registry</span>
        <span className="pill">Phase 2: real federation server (SEP-2)</span>
      </div>
      <p className="muted">
        Stellar addresses are long, and scammers swap them. &ldquo;Verified Handles&rdquo; here is a
        Phase 1 <strong>demo</strong> of that idea: one unique username mapped to a G… address with
        SEP-2 federation-shaped lookups — pay <code>stella*{DOMAIN}</code> instead of a 56-character
        string. Everything below runs in your browser: the registry is localStorage only, not
        on-chain and not server-backed, and registrations are self-declared (no wallet signature is
        checked yet — Phase 2). The tab is labelled &ldquo;Handles (demo)&rdquo; so the name never
        overstates what is delivered.
      </p>
      <OnChainRegistry />
      <div className="hd-tabs" role="tablist" aria-label="Handle demo modes">
        {MODES.map((m) => (
          <button
            key={m.id}
            id={`hd-tab-${m.id}`}
            type="button"
            role="tab"
            aria-selected={mode === m.id}
            aria-controls="hd-mode-panel"
            tabIndex={mode === m.id ? 0 : -1}
            className={'tab' + (mode === m.id ? ' active' : '')}
            onClick={() => setMode(m.id)}
            onKeyDown={(e) => {
              if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return
              e.preventDefault()
              const at = MODES.findIndex((x) => x.id === m.id)
              const delta = e.key === 'ArrowRight' ? 1 : -1
              const next = MODES[(at + delta + MODES.length) % MODES.length]
              setMode(next.id)
              document.getElementById(`hd-tab-${next.id}`)?.focus()
            }}
          >
            {m.label}
          </button>
        ))}
      </div>
      <div
        className="card"
        role="tabpanel"
        id="hd-mode-panel"
        aria-labelledby={`hd-tab-${mode}`}
      >
        {mode === 'register' && <RegisterMode onRegistered={onRegistered} />}
        {mode === 'resolve' && <ResolveMode />}
        {mode === 'verify' && <VerifyMode />}
        {mode === 'tag' && <TagMode presetHandle={lastRegistered} />}
      </div>
      <div className="card">
        <h3>Demo users — sample keys, not accounts anyone controls</h3>
        <p>
          Seeded so you can try resolve and reverse-verify immediately. The G… keys are
          checksum-valid Stellar public keys generated for this demo; their secret keys were
          discarded, so nobody can sign for them and anything sent to one of these addresses is
          unrecoverable. Treat them as sample data, never as payment destinations.
        </p>
        <div className="hd-list">
          {entries.map((e) => (
            <div className="hd-row" key={e.handle}>
              <span className="pill">{e.source === 'seed' ? 'demo seed' : 'yours (this browser)'}</span>
              <strong>{`${e.handle}*${DOMAIN}`}</strong>
              <code>{e.accountId}</code>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
