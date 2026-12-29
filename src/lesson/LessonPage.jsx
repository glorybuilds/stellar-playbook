import React, { useMemo, useState } from 'react'
import { lesson, steps } from './lesson1.js'
import {
  createKeypair,
  fundWithFriendbot,
  sendPayment,
  checkExplorerUrl,
  explorerTxUrl,
} from './stellar.js'
import './lesson.css'

// A value + copy button. "Copied ✓" feedback for ~1.6s.
function CopyLine({ label, value, secret = false }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
    } catch {
      // Clipboard may be blocked (http/permissions) — still show the value.
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }
  return (
    <div className="copyline">
      {label && <span className="pill copy-label">{label}</span>}
      <code className={secret ? 'lesson-secret' : ''}>{value}</code>
      <button className="btn btn-mini" onClick={copy}>
        {copied ? 'Copied ✓' : 'Copy'}
      </button>
    </div>
  )
}

function StepStatus({ status, data, error, onRetry }) {
  if (status === 'running') {
    return <p className="lesson-status muted">⏳ Running for real on Stellar testnet…</p>
  }
  if (status === 'error') {
    return (
      <div className="lesson-error" role="alert">
        <p className="bad">✗ {error?.message ?? 'Something failed for real — shown here, never faked.'}</p>
        {error?.kind === 'rate-limit' && (
          <button className="btn" onClick={onRetry}>
            Retry funding
          </button>
        )}
      </div>
    )
  }
  return null
}

export default function LessonPage() {
  // per-step state: { status: idle|running|done|error, data, error }
  const [state, setState] = useState({})
  const [openCode, setOpenCode] = useState({})

  const stepState = (id) => state[id] ?? { status: 'idle' }
  const doneCount = useMemo(
    () => steps.filter((s) => stepState(s.id).status === 'done').length,
    [state],
  )
  const canRun = (index) =>
    index === 0 || stepState(steps[index - 1].id).status === 'done'

  const setStep = (id, patch) =>
    setState((prev) => ({ ...prev, [id]: { ...stepState(id), ...patch } }))

  const runStep = {
    'step-1': async () => {
      const kp = createKeypair()
      return kp
    },
    'step-2': async () => {
      const { publicKey } = stepState('step-1').data
      return fundWithFriendbot(publicKey)
    },
    'step-3': async () => {
      const { publicKey, secret } = stepState('step-1').data
      // Mirror the smoke test: a payment needs an existing destination,
      // so we create + fund a recipient account first (both real txs).
      const recipient = createKeypair()
      await fundWithFriendbot(recipient.publicKey)
      const payment = await sendPayment(secret, recipient.publicKey, '10')
      return { ...payment, recipientPublicKey: recipient.publicKey }
    },
    'step-4': async () => {
      const { hash } = stepState('step-3').data
      const url = explorerTxUrl(hash)
      const explorerStatus = await checkExplorerUrl(url)
      return { url, explorerStatus }
    },
  }

  const onRun = async (index) => {
    const step = steps[index]
    setStep(step.id, { status: 'running', error: undefined })
    try {
      const data = await runStep[step.id]()
      setStep(step.id, { status: 'done', data })
    } catch (e) {
      // Real errors only — the UI never fakes success.
      setStep(step.id, { status: 'error', error: e ?? new Error('Unknown error') })
    }
  }

  const toggleCode = (id) =>
    setOpenCode((prev) => ({ ...prev, [id]: !prev[id] }))

  return (
    <section className="lesson">
      <div className="lesson-head">
        <h1 className="lesson-title">{lesson.title}</h1>
        <p className="muted lesson-summary">{lesson.summary}</p>
      </div>

      <div className="lesson-warning" role="note">
        ⚠️ <strong>Secret keys shown are TESTNET-ONLY.</strong> Never paste a mainnet secret
        anywhere — not in a chat, not in a form, not here. Testnet XLM is free and worthless;
        mainnet keys move real money.
      </div>

      <div className="lesson-progress card">
        <div className="lesson-progress-row">
          <span className="pill">
            Step {Math.min(doneCount + 1, steps.length)} of {steps.length}
          </span>
          <span className="muted">
            {doneCount}/{steps.length} steps done · every run is a real testnet call
          </span>
        </div>
        <div className="lesson-bar">
          <div
            className="lesson-bar-fill"
            style={{ width: `${(doneCount / steps.length) * 100}%` }}
          />
        </div>
      </div>

      <ol className="lesson-steps">
        {steps.map((step, index) => {
          const st = stepState(step.id)
          const runnable = canRun(index)
          return (
            <li key={step.id} className={`card lesson-step ${st.status === 'done' ? 'is-done' : ''}`}>
              <div className="lesson-step-head">
                <span className={`lesson-step-num ${st.status === 'done' ? 'ok' : ''}`}>
                  {st.status === 'done' ? '✓' : index + 1}
                </span>
                <h2 className="lesson-step-title">{step.title}</h2>
                <button
                  className="btn btn-mini"
                  onClick={() => toggleCode(step.id)}
                  aria-expanded={!!openCode[step.id]}
                >
                  {openCode[step.id] ? 'Hide the code' : 'Show me the code'}
                </button>
              </div>

              <p className="lesson-explain">{step.explain}</p>

              {openCode[step.id] && <pre>{step.code}</pre>}

              <div className="lesson-run-row">
                <button
                  className="btn btn-primary"
                  disabled={!runnable || st.status === 'running'}
                  onClick={() => onRun(index)}
                >
                  {st.status === 'running'
                    ? 'Running…'
                    : st.status === 'done'
                      ? 'Run again'
                      : 'Run this step'}
                </button>
                {!runnable && (
                  <span className="muted lesson-locked">🔒 finish step {index} first</span>
                )}
              </div>

              <StepStatus
                status={st.status}
                error={st.error}
                onRetry={() => onRun(index)}
              />

              {st.status === 'done' && step.id === 'step-1' && (
                <div className="lesson-results">
                  <CopyLine label="Public key (G…)" value={st.data.publicKey} />
                  <CopyLine label="Secret (S…)" value={st.data.secret} secret />
                  <p className="muted lesson-note">
                    Generated in your browser. The secret signs your payment in step 3 and never
                    leaves this page.
                  </p>
                </div>
              )}

              {st.status === 'done' && step.id === 'step-2' && (
                <div className="lesson-results">
                  <p className="ok">
                    ✓ {st.data.alreadyFunded
                      ? 'Account already existed on testnet.'
                      : 'Account created and funded with 10,000 XLM.'}
                  </p>
                  {st.data.friendbotTx && (
                    <CopyLine label="Friendbot tx" value={st.data.friendbotTx} />
                  )}
                </div>
              )}

              {st.status === 'done' && step.id === 'step-3' && (
                <div className="lesson-results">
                  <p className="ok">✓ Payment submitted and accepted by the network.</p>
                  <CopyLine label="Recipient (G…)" value={st.data.recipientPublicKey} />
                  <CopyLine label="Tx hash" value={st.data.hash} />
                  {st.data.ledger && (
                    <p className="muted lesson-note">Settled in testnet ledger {st.data.ledger}.</p>
                  )}
                </div>
              )}

              {st.status === 'done' && step.id === 'step-4' && (
                <div className="lesson-results">
                  <p className="ok">
                    ✓ Explorer responded: {st.data.explorerStatus}
                  </p>
                  <a href={st.data.url} target="_blank" rel="noreferrer" className="lesson-link">
                    Open your transaction on testnet.steexp.com ↗
                  </a>
                  <CopyLine label="Explorer URL" value={st.data.url} />
                </div>
              )}
            </li>
          )
        })}
      </ol>

      <p className="muted lesson-foot">
        Lesson runs 100% in your browser against Stellar&apos;s public testnet — no API keys, no
        backend. Re-run it as many times as you like; every run creates fresh accounts and a new
        transaction you can verify on the explorer.
      </p>
    </section>
  )
}
