// Verified Handles demo — Phase 1, client-side only (see ./registry.js for the
// honest scope: not on-chain, not server-backed). Four modes: register a
// handle, resolve handle → address (SEP-2 semantics), reverse-verify
// address → handle (the anti-spoof core), and a one-time payment tag.
import React, { useEffect, useState } from 'react'
import './handles.css'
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
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!copied) return undefined
    const t = window.setTimeout(() => setCopied(false), 1600)
    return () => window.clearTimeout(t)
  }, [copied])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      // Clipboard API unavailable (e.g. insecure context) — select-and-copy fallback.
      const ta = document.createElement('textarea')
      ta.value = value
      document.body.appendChild(ta)
      ta.select()
      try {
        document.execCommand('copy')
      } catch {
        /* nothing more we can do — the text is selectable */
      }
      ta.remove()
    }
    setCopied(true)
  }

  return (
    <div className="copyline">
      {label ? <span className="pill">{label}</span> : null}
      <code>{value}</code>
      <button className="btn hd-copy" type="button" onClick={copy}>
        {copied ? 'Copied!' : 'Copy'}
      </button>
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
        (demo registry) — one handle per address, so reverse verification stays unambiguous.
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
        The anti-spoof check: paste <em>any</em> G… address before you send. No verified handle =
        treat it as anonymous. Try a demo address from the list below, then paste a random one and
        watch the warning.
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
            <span className="hd-badge hd-badge-ok">✓ Verified</span>
          </p>
          <p>
            This address belongs to <strong>{result.stellarAddress}</strong>.
          </p>
          <CopyLine label="handle" value={result.stellarAddress} />
        </div>
      ) : null}
      {result && !result.found && result.reason === 'malformed' ? (
        <p className="bad hd-err">{result.error}</p>
      ) : null}
      {result && !result.found && result.reason === 'unknown' ? (
        <div className="hd-warnbox">
          <p className="bad">
            <strong>
              ⚠ No verified handle — this address is anonymous. Verify with the receiver before
              sending.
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
        <h2>Verified Handles</h2>
        <span className="pill">Phase 1: client-side demo registry</span>
        <span className="pill">Phase 2: real federation server (SEP-2)</span>
      </div>
      <p className="muted">
        Stellar addresses are long, and scammers swap them. Verified Handles binds a unique username
        to a G… address using Stellar&apos;s own SEP-2 federation standard — pay{' '}
        <code>stella*{DOMAIN}</code> instead of a 56-character string. Everything below runs in your
        browser: the registry is localStorage only, not on-chain and not server-backed in this phase.
      </p>
      <div className="hd-tabs">
        {MODES.map((m) => (
          <button
            key={m.id}
            type="button"
            className={'tab' + (mode === m.id ? ' active' : '')}
            onClick={() => setMode(m.id)}
          >
            {m.label}
          </button>
        ))}
      </div>
      <div className="card">
        {mode === 'register' && <RegisterMode onRegistered={onRegistered} />}
        {mode === 'resolve' && <ResolveMode />}
        {mode === 'verify' && <VerifyMode />}
        {mode === 'tag' && <TagMode presetHandle={lastRegistered} />}
      </div>
      <div className="card">
        <h3>Demo users — not real accounts</h3>
        <p>
          Seeded so you can try resolve and reverse-verify immediately. The G… keys are
          syntactically valid but random: they hold nothing and exist only in this demo.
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
